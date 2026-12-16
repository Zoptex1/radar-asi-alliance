#!/usr/bin/env python3
"""Mise à jour automatique du Radar ASI Alliance (GitHub Actions, environ toutes les 15 minutes).

Bibliothèque standard seulement. Chaque bloc est indépendant : si une source échoue, l'ancien
fichier est gardé (la page affiche son âge). Les contrôles de fraîcheur et de cohérence sont
faits par robot/tools.py, le même outil que le robot Claude.
Lit : Binance (data-api.binance.vision), alternative.me, Frankfurter, Gate, KuCoin, MEXC,
Blockscout (Ethereum), chaînes Telegram officielles (t.me/s), Google Actualités (RSS).
"""
import html
import json
import os
import re
import subprocess
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
os.makedirs("in", exist_ok=True)
UA = {"User-Agent": "radar-asi-alliance/3.1 (+https://github.com/Zoptex1/radar-asi-alliance)"}
NOW = int(time.time())
ISO_NOW = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
BIN = "https://data-api.binance.vision/api/v3"
FET = "0xaea46A60368A7bD060eec7DF8CBa43b7EF41Ad85"
ALERTS = []  # alertes manuelles ajoutées pendant ce passage (nouvelles annonces officielles)


def get(url, raw=False, timeout=25):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        b = r.read()
    return b.decode("utf-8", "replace") if raw else json.loads(b)


def load(path, default=None):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def save(path, obj):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=1)


def tool(cmd, path):
    r = subprocess.run([sys.executable, "robot/tools.py", cmd, path], capture_output=True, text=True)
    print("tools %s → %s" % (cmd, (r.stdout + r.stderr).strip().replace("\n", " | ")[:400]))
    return r.returncode == 0


def step(name, fn):
    try:
        fn()
    except Exception as e:
        print("%s : ÉCHEC (%s)" % (name, e))


# ---------- prix, historique, carnet ----------
def price():
    k = get("%s/klines?symbol=FETUSDT&interval=1h&startTime=%d" % (BIN, (NOW - 25 * 3600) * 1000))
    with open("in/hourly.txt", "w") as f:
        f.write("\n".join("%s, %s, %s, %s, %s, %s" % (r[0], r[1], r[2], r[3], r[4], r[7]) for r in k))
    tool("hourly", "in/hourly.txt")


def history():
    k = get("%s/uiKlines?symbol=FETUSDT&interval=1d&startTime=%d" % (BIN, (NOW - 61 * 86400) * 1000))
    with open("in/klines.txt", "w") as f:
        f.write("\n".join("%s, %s, %s, %s, %s" % (r[0], r[1], r[2], r[3], r[4]) for r in k))
    tool("history", "in/klines.txt")


def book():
    d = get("%s/depth?symbol=FETUSDT&limit=50" % BIN)
    lines = ["BIDS"] + ["%s, %s" % (p, q) for p, q in d["bids"]] + ["ASKS"] + ["%s, %s" % (p, q) for p, q in d["asks"]]
    with open("in/depth.txt", "w") as f:
        f.write("\n".join(lines))
    tool("book", "in/depth.txt")


def market():
    out = {}
    try:
        g = get("https://api.alternative.me/fng/?limit=1")["data"][0]
        out["fng"] = {"value": int(g["value"]), "label": g["value_classification"],
                      "date": datetime.fromtimestamp(int(g["timestamp"]), timezone.utc).strftime("%Y-%m-%d"), "src": "alternative.me"}
    except Exception as e:
        print("humeur :", e)
    m = load("data/market.json", {}) or {}
    fxd = (m.get("fx") or {}).get("date", "")
    if fxd < (datetime.now(timezone.utc) - timedelta(days=1)).strftime("%Y-%m-%d") and datetime.now(timezone.utc).minute < 15:
        try:
            f = get("https://api.frankfurter.dev/v1/latest?from=USD&to=CAD,EUR")
            out["fx"] = {"CAD": f["rates"]["CAD"], "EUR": f["rates"]["EUR"], "date": f["date"], "src": "Frankfurter (BCE)"}
        except Exception as e:
            print("change :", e)
    if out:
        save("in/market.json", out)
        tool("market", "in/market.json")


# ---------- levier ----------
def derivs():
    d = {}
    try:
        st = get("https://api.gateio.ws/api/v4/futures/usdt/contract_stats?contract=FET_USDT&interval=1h&limit=26&from=%d" % (NOW - 25 * 3600))
        c = get("https://api.gateio.ws/api/v4/futures/usdt/contracts/FET_USDT")
        d["gate"] = {"stats": [[r["time"], r["open_interest"], r["open_interest_usd"], r.get("lsr_taker", 0), r.get("lsr_account", 0),
                                r.get("long_liq_usd", 0), r.get("short_liq_usd", 0), r["mark_price"]] for r in st],
                     "funding": float(c["funding_rate"])}
    except Exception as e:
        print("Gate :", e)
    try:
        k = get("https://api-futures.kucoin.com/api/v1/contracts/FETUSDTM")["data"]
        d["kucoin"] = {"mark": float(k["markPrice"]), "funding": float(k["fundingFeeRate"]), "oi_lots": float(k["openInterest"]),
                       "multiplier": float(k.get("multiplier") or 10)}
    except Exception as e:
        print("KuCoin :", e)
    try:
        x = get("https://contract.mexc.com/api/v1/contract/ticker?symbol=FET_USDT")["data"]
        d["mexc"] = {"price": float(x["lastPrice"]), "funding": float(x["fundingRate"]), "hold_vol": float(x["holdVol"]),
                     "contract_size": 10, "ts": int(x["timestamp"])}
    except Exception as e:
        print("MEXC :", e)
    if d:
        save("in/derivs.json", d)
        tool("derivs", "in/derivs.json")


# ---------- comparaison ----------
PEER_SYMS = ["FETUSDT", "BTCUSDT", "ETHUSDT", "TAOUSDT", "NEARUSDT", "RENDERUSDT", "WLDUSDT", "ICPUSDT"]


def peers():
    q = urllib.parse.quote(json.dumps(PEER_SYMS, separators=(",", ":")))
    out = {}
    for w, key in (("1d", "d1"), ("7d", "d7")):
        rows = get("%s/ticker?windowSize=%s&symbols=%s" % (BIN, w, q))
        out[key] = {"close": max(int(r["closeTime"]) for r in rows),
                    "rows": [[r["symbol"], float(r["lastPrice"]), float(r["priceChangePercent"])] for r in rows]}
    save("in/peers.json", out)
    tool("peers", "in/peers.json")


# ---------- gros transferts (Blockscout) ----------
def label(a):
    if not a:
        return None
    tags = (a.get("metadata") or {}).get("tags") or []
    for t in tags:
        if t.get("tagType") == "name" and t.get("name"):
            return t["name"]
    if a.get("name"):
        return a["name"]
    if a.get("ens_domain_name"):
        return a["ens_domain_name"]
    for t in tags:
        if t.get("name"):
            return t["name"]
    return None


def whales():
    base = "https://eth.blockscout.com/api/v2/tokens/%s/transfers" % FET
    items, params = [], ""
    for _ in range(4):
        j = get(base + params)
        page = j.get("items") or []
        for t in page:
            try:
                fet = int(t["total"]["value"]) / 10 ** int(t["total"].get("decimals") or 18)
                if fet < 100000:
                    continue
                items.append({"time": t["timestamp"], "fet": fet, "from": t["from"]["hash"], "from_label": label(t["from"]),
                              "to": t["to"]["hash"], "to_label": label(t["to"]), "hash": t["transaction_hash"]})
            except Exception:
                pass
        nxt = j.get("next_page_params")
        if not nxt or not page:
            break
        oldest = datetime.fromisoformat(page[-1]["timestamp"].replace("Z", "+00:00"))
        if datetime.now(timezone.utc) - oldest > timedelta(minutes=25):
            break
        params = "?" + urllib.parse.urlencode(nxt)
    save("in/transfers.json", items)
    tool("whales", "in/transfers.json")


# ---------- chaînes Telegram officielles ----------
TG = [("snetann", "SingularityNET Announcements", "snet"), ("Fetch_AI_Announcements", "Fetch.ai Announcements", "fetch"),
      ("CUDOSAnnouncement", "ASI:Cloud (CUDOS) Announcements", "cudos")]


def clean(s):
    s = re.sub(r"<br\s*/?>", " ", s)
    s = re.sub(r"<[^>]+>", "", s)
    return re.sub(r"\s+", " ", html.unescape(s)).strip()


def excerpt(s, n=170):
    if len(s) <= n:
        return s
    cut = s[:n].rsplit(" ", 1)[0]
    return cut.rstrip(",.;:!-–—") + "…"


def telegram():
    old = load("data/tg.json", {}) or {}
    items = {i["url"]: i for i in old.get("items", [])}
    chans = {c["handle"]: c for c in old.get("channels", [])}
    for h, name, who in TG:
        try:
            page = get("https://t.me/s/%s" % h, raw=True)
            prev = chans.get(h, {}).get("last_id", 0)
            last_id, last_post = prev, chans.get(h, {}).get("last_post")
            for b in page.split('<div class="tgme_widget_message_wrap')[1:]:
                m = re.search(r'data-post="([^"/]+)/(\d+)"', b)
                tm = re.search(r'<time datetime="([^"]+)"', b)
                tx = re.search(r'<div class="tgme_widget_message_text[^"]*"[^>]*>(.*?)</div>', b, re.S)
                if not m or not tm:
                    continue
                text = clean(tx.group(1)) if tx else ""
                if not text:
                    continue
                pid = int(m.group(2))
                dt = datetime.fromisoformat(tm.group(1)).astimezone(timezone.utc)
                url = "https://t.me/%s/%d" % (h, pid)
                was = items.get(url, {})
                items[url] = {"channel": h, "who": who, "id": pid, "time": dt.strftime("%Y-%m-%dT%H:%M:%SZ"), "text": excerpt(text),
                              "url": url, "added": was.get("added") or ISO_NOW}
                if pid > last_id:
                    last_id, last_post = pid, dt.strftime("%Y-%m-%d")
                if prev and pid > prev and not was and datetime.now(timezone.utc) - dt < timedelta(hours=6):
                    ALERTS.append({"level": "medium", "kind": "news",
                                   "title": {"fr": "Nouvelle annonce officielle : %s" % name, "en": "New official announcement: %s" % name},
                                   "detail": {"fr": excerpt(text, 300), "en": excerpt(text, 300)}, "url": url})
            chans[h] = {"handle": h, "name": name, "last_id": last_id, "last_post": last_post, "checked_at": ISO_NOW}
        except Exception as e:
            print("Telegram %s : %s" % (h, e))
    lst = sorted(items.values(), key=lambda i: i["time"], reverse=True)[:40]
    save("data/tg.json", {"generated_at": ISO_NOW, "channels": list(chans.values()), "items": lst})
    print("telegram : %d publications gardées" % len(lst))


# ---------- blogues officiels et Substack ----------
OFFICIAL_FEEDS = [("snet-blog", "SingularityNET (blogue)", "snet", "https://singularitynet.io/feed/", "https://singularitynet.io/blog/")]


def official():
    old = load("data/official.json", {}) or {}
    items = {i["url"]: i for i in old.get("items", [])}
    srcs = {s["key"]: s for s in old.get("sources", [])}
    now = datetime.now(timezone.utc)

    def add(key, name, who, platform, title, link, dt, first_run):
        was = items.get(link, {})
        items[link] = {"who": who, "platform": platform, "source": name, "time": dt.strftime("%Y-%m-%dT%H:%M:%SZ"), "title": title[:220],
                       "url": link, "added": was.get("added") or ISO_NOW}
        if not was and not first_run and now - dt < timedelta(hours=6):
            ALERTS.append({"level": "medium", "kind": "news", "title": {"fr": "Nouvelle publication officielle : %s" % name,
                           "en": "New official post: %s" % name}, "detail": {"fr": title[:300], "en": title[:300]}, "url": link})

    for key, name, who, feed, home in OFFICIAL_FEEDS:
        try:
            root = ET.fromstring(get(feed, raw=True, timeout=40))
            first_run, last = key not in srcs, srcs.get(key, {}).get("last_post")
            for it in list(root.iter("item"))[:10]:
                title, link = clean(it.findtext("title") or ""), (it.findtext("link") or "").strip()
                dt = parsedate_to_datetime(it.findtext("pubDate")).astimezone(timezone.utc)
                if not title or not link.startswith("https://") or dt > now + timedelta(hours=1):
                    continue
                add(key, name, who, "blog", title, link, dt, first_run)
                if not last or dt.strftime("%Y-%m-%d") > last:
                    last = dt.strftime("%Y-%m-%d")
            srcs[key] = {"key": key, "name": name, "url": home, "checked_at": ISO_NOW, "last_post": last}
        except Exception as e:
            print("blogue %s : %s" % (key, e))
    try:
        arr = get("https://bengoertzel.substack.com/api/v1/archive?sort=new&limit=5")
        first_run, last = "substack" not in srcs, srcs.get("substack", {}).get("last_post")
        for p in arr:
            link, title = p.get("canonical_url") or "", clean(p.get("title") or "")
            dt = datetime.fromisoformat(str(p.get("post_date")).replace("Z", "+00:00")).astimezone(timezone.utc)
            if not title or not link.startswith("https://") or dt > now + timedelta(hours=1):
                continue
            add("substack", "Substack de Ben Goertzel", "ben", "substack", title, link, dt, first_run)
            if not last or dt.strftime("%Y-%m-%d") > last:
                last = dt.strftime("%Y-%m-%d")
        srcs["substack"] = {"key": "substack", "name": "Substack de Ben Goertzel", "url": "https://bengoertzel.substack.com", "checked_at": ISO_NOW,
                            "last_post": last}
    except Exception as e:
        print("Substack : %s" % e)
    lst = sorted(items.values(), key=lambda i: i["time"], reverse=True)[:40]
    save("data/official.json", {"generated_at": ISO_NOW, "sources": list(srcs.values()), "items": lst})
    print("blogues : %d publications gardées" % len(lst))


# ---------- titres de presse (Google Actualités) ----------
QUERY = '"ASI Alliance" OR "Fetch.ai" OR SingularityNET OR "FET token" OR "ASI:One" OR "ASI Chain" OR Agentverse OR "Ben Goertzel" OR "Humayun Sheikh"'
SKIP = re.compile(r"price prediction|prédiction|could (reach|hit|soar|explode)|will (reach|hit|soar|explode)|to the moon|100x|1000x|"
                  r"buy now|presale|pré-?vente|best crypto to buy|top \d+ (ai )?(coins|cryptos)", re.I)


def norm(s):
    return re.sub(r"[^a-z0-9à-ÿ]+", " ", (s or "").lower()).strip()[:80]


def headlines():
    old = load("data/headlines.json", {}) or {}
    items = {norm(i["t"]): i for i in old.get("items", [])}
    for hl, gl, lang in (("en-US", "US", "en"), ("fr-CA", "CA", "fr")):
        try:
            url = "https://news.google.com/rss/search?q=%s&hl=%s&gl=%s&ceid=%s:%s" % (urllib.parse.quote(QUERY + " when:3d"), hl, gl, gl, lang)
            root = ET.fromstring(get(url, raw=True))
            for it in root.iter("item"):
                title = (it.findtext("title") or "").strip()
                src_el = it.find("source")
                src = (src_el.text or "").strip() if src_el is not None else ""
                if src and title.endswith(" - " + src):
                    title = title[: -len(" - " + src)].strip()
                link = (it.findtext("link") or "").strip()
                try:
                    dt = parsedate_to_datetime(it.findtext("pubDate")).astimezone(timezone.utc)
                except Exception:
                    continue
                if not title or not link.startswith("https://") or SKIP.search(title):
                    continue
                if datetime.now(timezone.utc) - dt > timedelta(days=4) or dt > datetime.now(timezone.utc) + timedelta(hours=1):
                    continue
                k = norm(title)
                if k in items:
                    continue
                items[k] = {"t": title[:220], "src": src[:60] or "Google Actualités", "url": link, "time": dt.strftime("%Y-%m-%dT%H:%M:%SZ"),
                            "lang": lang, "added": ISO_NOW}
        except Exception as e:
            print("titres %s : %s" % (lang, e))
    cut = (datetime.now(timezone.utc) - timedelta(days=5)).strftime("%Y-%m-%dT%H:%M:%SZ")
    lst = sorted([i for i in items.values() if i["time"] >= cut], key=lambda i: i["time"], reverse=True)[:60]
    save("data/headlines.json", {"generated_at": ISO_NOW, "items": lst})
    print("titres : %d gardés" % len(lst))


# ---------- alertes ----------
def alerts():
    save("in/alerts.json", ALERTS[:5])
    tool("alerts", "in/alerts.json")


if __name__ == "__main__":
    for name, fn in (("prix", price), ("historique", history), ("carnet", book), ("marché", market), ("levier", derivs),
                     ("comparaison", peers), ("baleines", whales), ("telegram", telegram), ("blogues", official), ("titres", headlines), ("alertes", alerts)):
        step(name, fn)
    subprocess.run([sys.executable, "robot/tools.py", "validate"])
