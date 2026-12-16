#!/usr/bin/env python3
"""Outils du robot du Radar ASI Alliance (bibliothèque standard seulement).

Usage (depuis le dossier qui contient data/ et robot/) :
  python3 robot/tools.py hourly   in/hourly.txt      # bougies 1 h "openTime, open, high, low, close, quoteVolume" -> prix, 24 h
  python3 robot/tools.py history  in/klines.txt      # bougies 1 j "openTime, open, high, low, close"
  python3 robot/tools.py book     in/depth.txt       # "BIDS" puis "prix, quantité", puis "ASKS" ...
  python3 robot/tools.py market   in/market.json     # champs à mettre à jour (voir MARKET_KEYS)
  python3 robot/tools.py whales   in/transfers.json  # liste de transferts bruts (voir cmd_whales)
  python3 robot/tools.py news     in/news.json       # liste de nouvelles à ajouter
  python3 robot/tools.py voices   in/voices.json     # liste de publications à ajouter
  python3 robot/tools.py events   in/events.json     # liste d'événements à ajouter
  python3 robot/tools.py brief    in/brief.json      # nouveau point du jour {date, fr, en, sources}
  python3 robot/tools.py derivs   in/derivs.json     # levier : Gate, KuCoin, MEXC, Coinglass (voir cmd_derivs)
  python3 robot/tools.py peers    in/peers.json      # comparaison FET / BTC / jetons d'IA (voir cmd_peers)
  python3 robot/tools.py sources  in/sources.json    # état des sources suivies (Telegram, X, blogues)
  python3 robot/tools.py alerts   in/alerts.json     # alertes (manuelles + automatiques) ; "alerts none" sans fichier
  python3 robot/tools.py validate                    # vérifie tous les fichiers data/*.json
Chaque commande réécrit seulement son fichier data/ et affiche ce qui a changé.
"""
import json, os, re, sys, hashlib
from datetime import datetime, timezone, timedelta

D = "data"
NOW = datetime.now(timezone.utc)
ISO_NOW = NOW.strftime("%Y-%m-%dT%H:%M:%SZ")
TAGS = {"sec", "mkt", "net", "agents", "alliance", "token", "misc"}
IMPACTS = {"pos", "neg", "neu", "watch"}
WHO = {"ben", "humayun", "janet", "matt", "asi", "fetch", "snet", "cudos", "trueagi", "other"}
PLATFORMS = {"x", "substack", "youtube", "blog", "news", "linkedin", "telegram"}
KINDS = {"to_exchange", "from_exchange", "exchange_internal", "exchange_to_exchange", "from_market_maker", "to_market_maker", "wallet_to_wallet", "mint_burn"}
FNG = {"Extreme Fear", "Fear", "Neutral", "Greed", "Extreme Greed"}
EXCHANGES = ["binance", "coinbase", "okx", "okex", "bybit", "kraken", "kucoin", "gate", "bitvavo", "upbit", "bithumb", "htx", "huobi", "crypto.com", "mexc", "bitget", "bitfinex", "bitstamp", "gemini", "poloniex", "bitmart", "lbank", "korbit", "coinone", "bitpanda", "deposit"]
MAKERS = ["wintermute", "gsr", "jump", "amber", "dwf", "flow traders", "cumberland", "b2c2", "galaxy"]


def load(name, default=None):
    try:
        with open(os.path.join(D, name + ".json"), encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return default


def save(name, obj):
    with open(os.path.join(D, name + ".json"), "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=1)
    print("écrit data/%s.json" % name)


def read_in(path):
    with open(path, encoding="utf-8") as f:
        return f.read() if path.endswith(".txt") else json.load(f)


def nums(line):
    return [float(x) for x in re.findall(r"-?\d+(?:\.\d+)?(?:[eE]-?\d+)?", line)]


# ---------------- commandes ----------------
def cmd_history(path):
    rows = []
    for line in read_in(path).splitlines():
        n = nums(line)
        if len(n) >= 5 and 1e9 < n[0] < 1e10:
            n[0] = n[0] * 1000
        if len(n) >= 5 and n[0] > 1e12:
            rows.append([int(n[0]), n[1], n[2], n[3], n[4]])
    rows = sorted({r[0]: r for r in rows}.values())
    if len(rows) < 30:
        sys.exit("history: moins de 30 lignes lues, rien écrit")
    last = datetime.fromtimestamp(rows[-1][0] / 1000, timezone.utc).date()
    if (NOW.date() - last).days > 1:
        sys.exit("history: dernière bougie du %s, données périmées, rien écrit" % last)
    old = load("history", {}) or {}
    keep = [r for r in old.get("daily", []) if r[0] < rows[0][0]]
    daily = (keep + rows)[-120:]
    save("history", {"generated_at": ISO_NOW, "source": "Binance FET/USDT (bougies journalières, UTC)", "daily": daily})


def cmd_book(path):
    bids, asks, side = [], [], None
    for line in read_in(path).splitlines():
        u = line.strip().upper()
        if u.startswith("BIDS"):
            side = bids; continue
        if u.startswith("ASKS"):
            side = asks; continue
        n = nums(line)
        if side is not None and len(n) >= 2 and 0 < n[0] < 100:
            side.append((n[0], n[1]))
    bids.sort(key=lambda x: -x[0]); asks.sort(key=lambda x: x[0])
    if len(bids) < 5 or len(asks) < 5 or bids[0][0] >= asks[0][0]:
        sys.exit("book: carnet illisible, rien écrit")
    bb, ba = bids[0][0], asks[0][0]; mid = (bb + ba) / 2
    m = load("market", {}) or {}
    if m.get("price") and abs(mid / m["price"] - 1) > 0.03:
        sys.exit("book: milieu %.5f trop loin du prix %.5f (copie périmée ?), rien écrit" % (mid, m["price"]))
    b2 = sum(p * q for p, q in bids if p >= mid * 0.98); a2 = sum(p * q for p, q in asks if p <= mid * 1.02)
    wb = sorted(bids, key=lambda x: -x[0] * x[1])[:3]; wa = sorted(asks, key=lambda x: -x[0] * x[1])[:3]
    save("book", {"generated_at": ISO_NOW, "source": "Binance FET/USDT, %d niveaux" % min(len(bids), len(asks)),
                  "bid": bb, "ask": ba, "mid": round(mid, 6), "spread_pct": round((ba - bb) / mid * 100, 3),
                  "depth2": {"bids_usd": round(b2), "asks_usd": round(a2)},
                  "walls": {"bids": [[p, round(p * q)] for p, q in wb], "asks": [[p, round(p * q)] for p, q in wa]},
                  "levels": {"bids": [[p, q] for p, q in bids[:15]], "asks": [[p, q] for p, q in asks[:15]]}})


def cmd_hourly(path):
    rows = []
    for line in read_in(path).splitlines():
        n = nums(line)
        if len(n) >= 6 and n[0] > 1e12:
            rows.append([int(n[0])] + n[1:6])
        elif len(n) >= 7 and n[0] < 100 and n[1] > 1e12:
            rows.append([int(n[1])] + n[2:7])
    rows = sorted({r[0]: r for r in rows}.values())
    if len(rows) < 20:
        sys.exit("hourly: moins de 20 bougies lues, rien écrit")
    last = datetime.fromtimestamp(rows[-1][0] / 1000, timezone.utc)
    if NOW - last > timedelta(hours=2):
        sys.exit("hourly: dernière bougie à %s, données périmées, rien écrit" % last.isoformat())
    win = [r for r in rows if r[0] >= rows[-1][0] - 24 * 3600 * 1000]
    price = win[-1][4]
    ref = win[0][1]
    m = load("market", {}) or {}
    old = m.get("price")
    if old and abs(price / old - 1) > 0.4:
        sys.exit("hourly: prix %.5f trop loin de l'ancien %.5f, rien écrit" % (price, old))
    m.update({"price": price, "chg24": round((price / ref - 1) * 100, 3), "hi24": max(r[2] for r in win), "lo24": min(r[3] for r in win),
              "vol_binance_usdt": round(sum(r[5] for r in win)), "generated_at": ISO_NOW, "source": "Binance FET/USDT"})
    save("market", m)
    print("hourly: prix %.5f, 24 h %+.2f %%" % (price, m["chg24"]))


MARKET_KEYS = ["price", "chg24", "hi24", "lo24", "vol_binance_usdt", "circ", "total", "fx", "fng", "netflow"]


def cmd_market(path):
    new = read_in(path)
    m = load("market", {}) or {}
    if new.get("price") and m.get("price") and abs(new["price"] / m["price"] - 1) > 0.4:
        print("market: prix ignoré (%.5f trop loin de %.5f)" % (new["price"], m["price"])); new.pop("price", None)
        for k in ("chg24", "hi24", "lo24", "vol_binance_usdt"):
            new.pop(k, None)
    for k in MARKET_KEYS:
        if k in new and new[k] is not None:
            m[k] = new[k]
    m["generated_at"] = ISO_NOW
    m["source"] = "Binance FET/USDT"
    save("market", m)


def is_ex(label):
    l = (label or "").lower()
    return any(x in l for x in EXCHANGES)


def is_mm(label):
    l = (label or "").lower()
    return any(x in l for x in MAKERS)


def ex_name(label):
    l = (label or "").lower()
    for x in EXCHANGES:
        if x in l and x != "deposit":
            return x
    return None


def classify(fl, tl, frm, to):
    zero = "0x" + "0" * 40
    if frm == zero or to == zero:
        return "mint_burn"
    fe, te = is_ex(fl), is_ex(tl)
    if fe and te:
        a, b = ex_name(fl), ex_name(tl)
        return "exchange_internal" if (a and b and a == b) or not (a and b) else "exchange_to_exchange"
    if te:
        return "to_exchange"
    if fe:
        return "from_exchange"
    if is_mm(fl):
        return "from_market_maker"
    if is_mm(tl):
        return "to_market_maker"
    return "wallet_to_wallet"


def cmd_whales(path):
    raw = read_in(path)
    m = load("market", {}) or {}
    px = m.get("price")
    old = load("whales", {}) or {}
    minf = old.get("min_fet", 100000)
    items = {}
    for it in old.get("items", []):
        items[(it["hash"], round(it["fet"]))] = it
    flows = dict(old.get("flows") or {})
    added = 0
    for t in raw:
        try:
            fet = float(t["fet"])
            if fet < minf:
                continue
            frm, to = t["from"].lower(), t["to"].lower()
            h = t["hash"].lower()
            if not re.fullmatch(r"0x[0-9a-f]{40}", frm) or not re.fullmatch(r"0x[0-9a-f]{40}", to) or not re.fullmatch(r"0x[0-9a-f]{64}", h):
                continue
            tm = datetime.fromisoformat(t["time"].replace("Z", "+00:00")).astimezone(timezone.utc)
            fl = (t.get("from_label") or None); tl = (t.get("to_label") or None)
            key = (h, round(fet))
            if key in items:
                continue
            items[key] = {"time": tm.strftime("%Y-%m-%dT%H:%M:%SZ"), "fet": round(fet), "usd": round(fet * px) if px else None,
                          "from": frm, "from_label": fl[:60] if fl else None, "to": to, "to_label": tl[:60] if tl else None,
                          "kind": classify(fl, tl, frm, to), "hash": h}
            if items[key]["kind"] in ("to_exchange", "from_exchange"):
                side = "dep" if items[key]["kind"] == "to_exchange" else "wd"
                day = flows.setdefault(tm.strftime("%Y-%m-%d"), {"dep": 0, "wd": 0, "dep_usd": 0, "wd_usd": 0})
                day[side] += round(fet)
                day[side + "_usd"] += round(fet * px) if px else 0
            added += 1
        except Exception as e:
            print("transfert ignoré:", e)
    cut = (NOW - timedelta(days=7)).strftime("%Y-%m-%dT%H:%M:%SZ")
    lst = sorted([i for i in items.values() if i["time"] >= cut], key=lambda i: i["time"], reverse=True)[:200]
    cutd = (NOW - timedelta(days=60)).strftime("%Y-%m-%d")
    flows = {d: v for d, v in sorted(flows.items()) if d >= cutd}
    save("whales", {"generated_at": ISO_NOW, "source": "Blockscout (Ethereum), étiquettes publiques", "min_fet": minf, "items": lst,
                    "flows": flows, "flows_since": old.get("flows_since") or ISO_NOW})
    print("whales: %d ajoutés, %d gardés" % (added, len(lst)))


def norm_title(s):
    return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()[:80]


def cmd_news(path):
    new = read_in(path)
    old = load("news", {}) or {}
    items = old.get("items", [])
    seen_url = {i.get("url") for i in items}
    seen_t = {norm_title(i.get("title", {}).get("en", "")) for i in items} | {norm_title(i.get("title", {}).get("fr", "")) for i in items}
    added = 0
    for n in new:
        url = n.get("url", "")
        te, tf = norm_title(n.get("title", {}).get("en", "")), norm_title(n.get("title", {}).get("fr", ""))
        if url in seen_url or te in seen_t or tf in seen_t:
            continue
        n["id"] = hashlib.sha1(url.encode()).hexdigest()[:12]
        n["added"] = ISO_NOW
        items.append(n); seen_url.add(url); seen_t |= {te, tf}; added += 1
    cut = (NOW - timedelta(days=120)).isoformat()
    items = sorted([i for i in items if str(i.get("date", "")) >= cut[:10]], key=lambda i: str(i.get("date")), reverse=True)[:300]
    srcs = old.get("sources", [])
    save("news", {"generated_at": ISO_NOW, "items": items, "sources": srcs})
    print("news: %d ajoutées, %d au total" % (added, len(items)))


def cmd_voices(path):
    new = read_in(path)
    old = load("voices", {}) or {}
    items = old.get("items", [])
    keys = {(i.get("url"), i.get("date"), norm_title(i.get("text", {}).get("en", ""))[:40]) for i in items}
    added = 0
    for v in new:
        k = (v.get("url"), v.get("date"), norm_title(v.get("text", {}).get("en", ""))[:40])
        if k in keys:
            continue
        u = str(v.get("url"))
        if any(i.get("url") == u for i in items) and (re.search(r"/status/\d+|t\.me/[A-Za-z0-9_]+/\d+|substack\.com/p/|youtube\.com/watch", u)):
            continue
        v["added"] = ISO_NOW
        items.append(v); keys.add(k); added += 1
    items = sorted(items, key=lambda i: str(i.get("date")), reverse=True)[:80]
    save("voices", {"generated_at": ISO_NOW, "items": items})
    print("voices: %d ajoutées, %d au total" % (added, len(items)))


def cmd_events(path):
    new = read_in(path)
    old = load("events", {}) or {}
    items = old.get("items", [])
    keys = {(i.get("date", "")[:10], norm_title(i.get("title", {}).get("en", ""))) for i in items}
    for e in new:
        k = (e.get("date", "")[:10], norm_title(e.get("title", {}).get("en", "")))
        if k not in keys:
            items.append(e); keys.add(k)
    cut = (NOW - timedelta(days=7)).strftime("%Y-%m-%d")
    items = sorted([i for i in items if i.get("date", "")[:10] >= cut], key=lambda i: i.get("date"))[:30]
    save("events", {"generated_at": ISO_NOW, "items": items})


def cmd_brief(path):
    new = read_in(path)
    old = load("brief", {}) or {}
    arch = old.get("archive", [])
    cur = old.get("current")
    if cur and cur.get("date") != new.get("date"):
        arch = [cur] + [a for a in arch if a.get("date") != cur.get("date")]
    elif cur:
        arch = [a for a in arch if a.get("date") != new.get("date")]
    arch = [{"date": a.get("date"), "fr": a.get("fr"), "en": a.get("en")} for a in arch if a.get("fr") and a.get("en")][:14]
    save("brief", {"generated_at": ISO_NOW, "current": new, "archive": arch})


# ---------------- outils communs (v3) ----------------
def to_ms(x):
    x = float(x)
    return int(x * 1000) if x < 1e11 else int(x)


def iso_ms(m):
    return datetime.fromtimestamp(m / 1000, timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def parse_iso(s):
    d = datetime.fromisoformat(str(s).replace("Z", "+00:00"))
    return d if d.tzinfo else d.replace(tzinfo=timezone.utc)


def age_h(s):
    try:
        return (NOW - parse_iso(s)).total_seconds() / 3600
    except Exception:
        return 1e9


def ms_fresh(m, hours):
    now = NOW.timestamp() * 1000
    return now - hours * 3600 * 1000 <= m <= now + 600000


def mkt_price():
    return (load("market", {}) or {}).get("price")


def near_price(p, tol=0.05):
    mk = mkt_price()
    return bool(p) and (not mk or abs(float(p) / mk - 1) <= tol)


def fr_num(v, d=1):
    s = ("%+." + str(d) + "f") % v
    return s.replace(".", ",").replace("-", "−")


def en_num(v, d=1):
    return (("%+." + str(d) + "f") % v).replace("-", "−")


def pct_fr(v, d=1):
    return fr_num(v, d) + " %"


def pct_en(v, d=1):
    return en_num(v, d) + "%"


TORONTO = None
try:
    from zoneinfo import ZoneInfo
    TORONTO = ZoneInfo("America/Toronto")
except Exception:
    pass


def local_now():
    return NOW.astimezone(TORONTO) if TORONTO else NOW - timedelta(hours=5)


# ---------------- levier (dérivés) ----------------
VENUE_URL = {"Gate": "https://www.gate.com/futures/USDT/FET_USDT", "KuCoin": "https://www.kucoin.com/futures/trade/FETUSDTM",
             "MEXC": "https://futures.mexc.com/exchange/FET_USDT"}
CG_URL = "https://www.coinglass.com/currencies/FET"


def fund_level(f):
    if f is None:
        return "calm"
    if f >= 0.0005 or f <= -0.0003:
        return "hot"
    if f >= 0.0002 or f <= -0.0001:
        return "watch"
    return "calm"


def cmd_derivs(path):
    """in/derivs.json : {"gate":{"stats":[[time,oi,oi_usd,lsr_taker,lsr_account,long_liq_usd,short_liq_usd,mark],...],"funding":x},
    "kucoin":{"mark":x,"funding":x,"oi_lots":x,"multiplier":10}, "mexc":{"price":x,"funding":x,"hold_vol":x,"contract_size":10,"ts":ms},
    "coinglass":{"oi_usd":x,"oi_chg24":x,"funding":x,"liq24":x,"liq24_long":x,"liq24_short":x,"asof":"ISO UTC"}} ; chaque bloc est facultatif."""
    new = read_in(path)
    old = load("derivs", {}) or {}
    venues = {v["name"]: v for v in old.get("venues", []) if age_h(v.get("asof")) < 12}
    gate = old.get("gate") if old.get("gate") and age_h(old["gate"].get("asof")) < 12 else None
    agg = old.get("agg") if old.get("agg") and age_h(old["agg"].get("asof")) < 12 else None
    g = new.get("gate") or {}
    rows = []
    for r in g.get("stats", []) or []:
        try:
            if len(r) >= 8:
                rows.append([to_ms(r[0])] + [float(x) for x in r[1:8]])
        except Exception:
            pass
    rows = sorted({r[0]: r for r in rows}.values())
    if rows:
        last = rows[-1]
        if not ms_fresh(last[0], 3) or not near_price(last[7]):
            print("derivs: statistiques Gate périmées ou absurdes, ignorées")
        else:
            win = [r for r in rows if r[0] >= last[0] - 24 * 3600 * 1000]
            first = win[0]
            chg = (last[2] / first[2] - 1) * 100 if first[2] and len(win) >= 12 else None
            gate = {"asof": iso_ms(last[0]), "oi_usd": round(last[2]), "oi_fet": round(last[1]), "oi_chg24": round(chg, 2) if chg is not None else None,
                    "lsr_account": round(last[4], 3) if last[4] > 0 else None, "liq_long_24h": round(sum(r[5] for r in win)),
                    "liq_short_24h": round(sum(r[6] for r in win)), "series": [[r[0], round(r[2])] for r in win][-26:]}
            venues["Gate"] = {"name": "Gate", "oi_fet": round(last[1]), "oi_usd": round(last[2]), "asof": iso_ms(last[0]), "url": VENUE_URL["Gate"]}
    if g.get("funding") is not None and "Gate" in venues and abs(float(g["funding"])) < 0.05:
        venues["Gate"]["funding"] = float(g["funding"])
    k = new.get("kucoin") or {}
    try:
        if k and near_price(k.get("mark")):
            fet = float(k["oi_lots"]) * float(k.get("multiplier") or 10)
            venues["KuCoin"] = {"name": "KuCoin", "funding": float(k["funding"]), "oi_fet": round(fet), "oi_usd": round(fet * float(k["mark"])),
                                "asof": ISO_NOW, "url": VENUE_URL["KuCoin"]}
        elif k:
            print("derivs: KuCoin ignoré (prix trop loin du marché)")
    except Exception as e:
        print("derivs: KuCoin illisible", e)
    x = new.get("mexc") or {}
    try:
        if x and ms_fresh(to_ms(x["ts"]), 3) and near_price(x.get("price")):
            fet = float(x["hold_vol"]) * float(x.get("contract_size") or 10)
            venues["MEXC"] = {"name": "MEXC", "funding": float(x["funding"]), "oi_fet": round(fet), "oi_usd": round(fet * float(x["price"])),
                              "asof": iso_ms(to_ms(x["ts"])), "url": VENUE_URL["MEXC"]}
        elif x:
            print("derivs: MEXC ignoré (périmé ou prix absurde)")
    except Exception as e:
        print("derivs: MEXC illisible", e)
    c = new.get("coinglass") or {}
    try:
        if c and age_h(c.get("asof")) < 12 and float(c["oi_usd"]) > 0:
            agg = {"asof": parse_iso(c["asof"]).strftime("%Y-%m-%dT%H:%M:%SZ"), "oi_usd": round(float(c["oi_usd"])),
                   "oi_chg24": float(c["oi_chg24"]) if c.get("oi_chg24") is not None else None,
                   "funding": float(c["funding"]) if c.get("funding") is not None else None,
                   "liq24": float(c["liq24"]) if c.get("liq24") is not None else None,
                   "liq24_long": float(c["liq24_long"]) if c.get("liq24_long") is not None else None,
                   "liq24_short": float(c["liq24_short"]) if c.get("liq24_short") is not None else None, "src": "Coinglass", "url": CG_URL}
        elif c:
            print("derivs: Coinglass ignoré (relevé de plus de 12 h)")
    except Exception as e:
        print("derivs: Coinglass illisible", e)
    vl = sorted(venues.values(), key=lambda v: -(v.get("oi_usd") or 0))
    if not vl:
        sys.exit("derivs: aucune bourse lisible, rien écrit")
    fw = [(v["funding"], v.get("oi_usd") or 1) for v in vl if v.get("funding") is not None]
    favg = sum(f * w for f, w in fw) / sum(w for f, w in fw) if fw else None
    if agg and agg.get("funding") is not None:
        favg = agg["funding"] if favg is None else (favg + agg["funding"]) / 2
    oi_chg = agg["oi_chg24"] if agg and agg.get("oi_chg24") is not None else (gate or {}).get("oi_chg24")
    lv = fund_level(favg)
    if oi_chg is not None and abs(oi_chg) >= 20:
        lv = "hot" if abs(oi_chg) >= 35 else ("watch" if lv == "calm" else lv)
    fr, en = [], []
    if favg is not None:
        fp = favg * 100
        if favg >= 0.0005:
            fr.append("Financement très élevé (%s par 8 h) : beaucoup de paris à la hausse avec levier, ce qui rend le marché fragile si le prix recule." % pct_fr(fp, 3))
            en.append("Very high funding (%s per 8h): many leveraged bets on a rise, which makes the market fragile if the price drops." % pct_en(fp, 3))
        elif favg >= 0.0002:
            fr.append("Financement élevé (%s par 8 h) : les paris à la hausse dominent." % pct_fr(fp, 3))
            en.append("High funding (%s per 8h): bets on a rise dominate." % pct_en(fp, 3))
        elif favg <= -0.0003:
            fr.append("Financement très négatif (%s par 8 h) : beaucoup de paris à la baisse. Un rebond peut forcer ces vendeurs à racheter vite." % pct_fr(fp, 3))
            en.append("Very negative funding (%s per 8h): many bets on a drop. A bounce can force those sellers to buy back fast." % pct_en(fp, 3))
        elif favg <= -0.0001:
            fr.append("Financement négatif (%s par 8 h) : les paris à la baisse dominent." % pct_fr(fp, 3))
            en.append("Negative funding (%s per 8h): bets on a drop dominate." % pct_en(fp, 3))
        else:
            fr.append("Financement neutre (%s par 8 h) : pas d'excès de levier d'un côté ou de l'autre." % pct_fr(fp, 3))
            en.append("Neutral funding (%s per 8h): no excess leverage on either side." % pct_en(fp, 3))
    if oi_chg is not None:
        if oi_chg >= 20:
            fr.append("Les positions ouvertes grimpent vite (%s en 24 h) : le levier s'accumule." % pct_fr(oi_chg))
            en.append("Open interest is climbing fast (%s in 24h): leverage is building up." % pct_en(oi_chg))
        elif oi_chg <= -20:
            fr.append("Les positions ouvertes fondent (%s en 24 h) : le levier se vide." % pct_fr(oi_chg))
            en.append("Open interest is shrinking fast (%s in 24h): leverage is being flushed out." % pct_en(oi_chg))
        else:
            fr.append("Positions ouvertes assez stables sur 24 h (%s)." % pct_fr(oi_chg))
            en.append("Open interest fairly stable over 24h (%s)." % pct_en(oi_chg))
    if gate and gate.get("lsr_account"):
        r = gate["lsr_account"]; p = r / (1 + r) * 100
        fr.append("Sur Gate, %d %% des comptes parient à la hausse." % round(p))
        en.append("On Gate, %d%% of accounts are betting on a rise." % round(p))
    save("derivs", {"generated_at": ISO_NOW, "venues": vl, "gate": gate, "agg": agg, "funding_avg": round(favg, 7) if favg is not None else None,
                    "level": lv, "verdict": {"fr": " ".join(fr), "en": " ".join(en)}})
    print("derivs: %d bourses, financement moyen %s, niveau %s" % (len(vl), favg, lv))


# ---------------- comparaison ----------------
PEERS = [("FETUSDT", "FET", "fet", "ASI Alliance"), ("BTCUSDT", "BTC", "ref", "Bitcoin"), ("ETHUSDT", "ETH", "ref", "Ethereum"),
         ("TAOUSDT", "TAO", "ai", "Bittensor"), ("NEARUSDT", "NEAR", "ai", "NEAR Protocol"), ("RENDERUSDT", "RENDER", "ai", "Render"),
         ("WLDUSDT", "WLD", "ai", "Worldcoin"), ("ICPUSDT", "ICP", "ai", "Internet Computer")]


def cmd_peers(path):
    """in/peers.json : {"d1":{"close":ms,"rows":[["FETUSDT",dernier_prix,variation_%],...]},"d7":{même chose}}"""
    new = read_in(path)
    got = {}
    for win in ("d1", "d7"):
        b = new.get(win) or {}
        try:
            cl = to_ms(b.get("close"))
        except Exception:
            cl = 0
        if not ms_fresh(cl, 2):
            print("peers: fenêtre %s périmée ou sans heure de clôture, ignorée" % win); continue
        for r in b.get("rows", []):
            try:
                s = str(r[0]).upper(); got.setdefault(s, {})["px"] = float(r[1]); got[s][win] = float(r[2]); got[s]["close"] = cl
            except Exception:
                pass
    fet = got.get("FETUSDT", {})
    if "px" not in fet or not near_price(fet["px"]):
        sys.exit("peers: prix du FET absent ou trop loin du marché, rien écrit")
    items = []
    for sym, short, grp, name in PEERS:
        g = got.get(sym)
        if g and g.get("px"):
            items.append({"sym": short, "name": name, "group": grp, "price": g["px"], "chg24": g.get("d1"), "chg7": g.get("d7")})
    if len(items) < 4:
        sys.exit("peers: moins de 4 jetons lus, rien écrit")
    ai7 = [i["chg7"] for i in items if i["group"] == "ai" and i["chg7"] is not None]
    ai24 = [i["chg24"] for i in items if i["group"] == "ai" and i["chg24"] is not None]
    f7 = next((i["chg7"] for i in items if i["sym"] == "FET"), None)
    b7 = next((i["chg7"] for i in items if i["sym"] == "BTC"), None)
    a7 = sum(ai7) / len(ai7) if ai7 else None
    fr = en = ""
    if f7 is not None and b7 is not None and a7 is not None:
        db, da = f7 - b7, f7 - a7
        nums_fr = "FET %s, Bitcoin %s, jetons d'IA %s en moyenne" % (pct_fr(f7), pct_fr(b7), pct_fr(a7))
        nums_en = "FET %s, Bitcoin %s, AI tokens %s on average" % (pct_en(f7), pct_en(b7), pct_en(a7))
        if db > 3 and da > 3:
            fr = "Sur 7 jours, le FET fait mieux que le Bitcoin et que les autres jetons d'IA (%s) : il résiste mieux que le marché." % nums_fr
            en = "Over 7 days, FET is doing better than Bitcoin and the other AI tokens (%s): it is holding up better than the market." % nums_en
        elif db < -3 and da < -3:
            fr = "Sur 7 jours, le FET fait moins bien que le Bitcoin et que les autres jetons d'IA (%s) : la faiblesse vient surtout du FET lui-même." % nums_fr
            en = "Over 7 days, FET is doing worse than Bitcoin and the other AI tokens (%s): the weakness comes mostly from FET itself." % nums_en
        elif abs(da) <= 3 and db > 3:
            fr = "Sur 7 jours, le FET fait mieux que le Bitcoin, comme les autres jetons d'IA (%s) : c'est tout le secteur de l'IA qui tient mieux." % nums_fr
            en = "Over 7 days, FET is beating Bitcoin, like the other AI tokens (%s): the whole AI sector is holding up better." % nums_en
        elif abs(da) <= 3 and db < -3:
            fr = "Sur 7 jours, le FET fait moins bien que le Bitcoin, comme les autres jetons d'IA (%s) : c'est le secteur de l'IA qui est sous pression." % nums_fr
            en = "Over 7 days, FET is lagging Bitcoin, like the other AI tokens (%s): the AI sector as a whole is under pressure." % nums_en
        elif da > 3:
            fr = "Sur 7 jours, le FET suit à peu près le Bitcoin mais fait mieux que les autres jetons d'IA (%s)." % nums_fr
            en = "Over 7 days, FET roughly tracks Bitcoin but beats the other AI tokens (%s)." % nums_en
        elif da < -3:
            fr = "Sur 7 jours, le FET suit à peu près le Bitcoin mais fait moins bien que les autres jetons d'IA (%s)." % nums_fr
            en = "Over 7 days, FET roughly tracks Bitcoin but lags the other AI tokens (%s)." % nums_en
        else:
            fr = "Sur 7 jours, le FET suit à peu près le marché (%s) : ses variations viennent surtout du marché dans son ensemble." % nums_fr
            en = "Over 7 days, FET roughly tracks the market (%s): its moves come mostly from the market as a whole." % nums_en
    cl = max(g.get("close", 0) for g in got.values())
    save("peers", {"generated_at": ISO_NOW, "asof": iso_ms(cl), "source": "Binance (fenêtres glissantes de 24 h et 7 jours)", "items": items,
                   "ai_avg7": round(a7, 3) if a7 is not None else None, "ai_avg24": round(sum(ai24) / len(ai24), 3) if ai24 else None,
                   "verdict": {"fr": fr, "en": en}})
    print("peers: %d jetons, FET 7 j %s, BTC 7 j %s, IA 7 j %s" % (len(items), f7, b7, a7))


# ---------------- sources suivies ----------------
def cmd_sources(path):
    """in/sources.json : {"telegram":[{"handle":"snetann","name":"…","last_id":1709,"last_post":"AAAA-MM-JJ"}],
    "x":true, "web":[{"key":"substack","name":"…","url":"https://…","last_post":"AAAA-MM-JJ"}], "media":true}"""
    new = read_in(path)
    old = load("sources", {}) or {}
    tg = {t["handle"]: t for t in old.get("telegram", [])}
    for t in new.get("telegram", []) or []:
        h = str(t.get("handle", "")).strip()
        if not re.fullmatch(r"[A-Za-z0-9_]{4,40}", h):
            continue
        cur = tg.get(h, {"handle": h})
        cur["name"] = str(t.get("name") or cur.get("name") or h)[:60]
        if isinstance(t.get("last_id"), int) and t["last_id"] >= cur.get("last_id", 0):
            cur["last_id"] = t["last_id"]
        if t.get("last_post") and date_ok(t["last_post"]):
            cur["last_post"] = str(t["last_post"])[:10]
        cur["checked_at"] = ISO_NOW
        tg[h] = cur
    web = {w["key"]: w for w in old.get("web", [])}
    for w in new.get("web", []) or []:
        k = str(w.get("key", "")).strip()
        if not re.fullmatch(r"[a-z0-9_-]{2,30}", k) or not https(w.get("url")):
            continue
        cur = web.get(k, {"key": k})
        cur.update({"name": str(w.get("name") or k)[:60], "url": w["url"], "checked_at": ISO_NOW})
        if w.get("last_post") and date_ok(w["last_post"]):
            cur["last_post"] = str(w["last_post"])[:10]
        web[k] = cur
    out = {"generated_at": ISO_NOW, "telegram": list(tg.values()), "web": list(web.values()),
           "x_checked_at": ISO_NOW if new.get("x") else old.get("x_checked_at"),
           "media_checked_at": ISO_NOW if new.get("media") else old.get("media_checked_at")}
    save("sources", out)


# ---------------- alertes ----------------
ALERT_KINDS = {"price", "whale", "derivs", "news", "exchange", "event", "security"}
ALERT_LEVELS = {"high", "medium", "info"}
KEY_DATES = [("2026-12-17", "Athena, le mode travail approfondi d'ASI:One, se lance sur Product Hunt.", "Athena, ASI:One's deep-work mode, launches on Product Hunt.",
              "https://x.com/Fetch_ai"),
             ("2027-01-07", "Dernier jour pour retirer ses FET de Bithumb (fin à 6 h UTC, 1 h à Toronto).", "Last day to withdraw FET from Bithumb (ends 06:00 UTC).",
              "https://www.bithumb.com")]


def money_fr(v):
    if v >= 1e6:
        return ("%.1f" % (v / 1e6)).replace(".", ",") + " M$"
    return "%d k$" % round(v / 1e3)


def money_en(v):
    return ("$%.1fM" % (v / 1e6)) if v >= 1e6 else ("$%dk" % round(v / 1e3))


def cmd_alerts(path):
    manual = [] if path in ("none", "-", "") else (read_in(path) or [])
    old = load("alerts", {}) or {}
    items = old.get("items", [])
    state = old.get("state", {})
    keys = {i["id"] for i in items}
    loc = local_now()
    daytime = 7 <= loc.hour < 23
    new = []

    def add(key, level, kind, tfr, ten, dfr, den, url=None):
        if key in keys:
            return
        a = {"id": key[:80], "time": ISO_NOW, "level": level, "kind": kind, "title": {"fr": tfr[:200], "en": ten[:200]},
             "detail": {"fr": dfr[:400], "en": den[:400]}, "url": url if https(url) else None, "pushed": False}
        items.append(a); keys.add(key); new.append(a)

    m = load("market", {}) or {}
    p = m.get("price")
    if p and age_h(m.get("generated_at")) < 3:
        lp = state.get("last_price")
        if lp and age_h(state.get("last_check")) < 7:
            mv = (p / lp - 1) * 100
            if abs(mv) >= 7:
                add("move-" + NOW.strftime("%Y%m%d%H"), "high", "price",
                    "Le FET a bougé de %s en quelques heures" % pct_fr(mv), "FET moved %s in a few hours" % pct_en(mv),
                    "De %s $ à %s $ depuis le passage précédent du robot." % (("%.4f" % lp).replace(".", ","), ("%.4f" % p).replace(".", ",")),
                    "From $%.4f to $%.4f since the robot's previous run." % (lp, p), "https://www.tradingview.com/chart/?symbol=BINANCE%3AFETUSDT")
        c24 = m.get("chg24")
        if c24 is not None and abs(c24) >= 12:
            add("day-%s-%s" % (NOW.strftime("%Y%m%d"), "up" if c24 > 0 else "down"), "high", "price",
                "Le FET bouge de %s sur 24 h" % pct_fr(c24), "FET is moving %s over 24h" % pct_en(c24),
                "Prix actuel : %s $." % ("%.4f" % p).replace(".", ","), "Current price: $%.4f." % p, "https://www.tradingview.com/chart/?symbol=BINANCE%3AFETUSDT")
        daily = (load("history", {}) or {}).get("daily", [])
        today0 = int(datetime(NOW.year, NOW.month, NOW.day, tzinfo=timezone.utc).timestamp() * 1000)
        prev = [r for r in daily if r[0] < today0][-60:]
        if len(prev) >= 50:
            lo, hi = min(r[3] for r in prev), max(r[2] for r in prev)
            if p < lo:
                add("low60-" + NOW.strftime("%Y%m%d"), "high", "price", "Le FET passe sous son plus bas des 60 derniers jours",
                    "FET drops below its 60-day low", "Prix %s $, ancien plus bas %s $." % (("%.4f" % p).replace(".", ","), ("%.4f" % lo).replace(".", ",")),
                    "Price $%.4f, previous low $%.4f." % (p, lo), "https://www.tradingview.com/chart/?symbol=BINANCE%3AFETUSDT")
            elif p > hi:
                add("high60-" + NOW.strftime("%Y%m%d"), "medium", "price", "Le FET dépasse son plus haut des 60 derniers jours",
                    "FET breaks above its 60-day high", "Prix %s $, ancien plus haut %s $." % (("%.4f" % p).replace(".", ","), ("%.4f" % hi).replace(".", ",")),
                    "Price $%.4f, previous high $%.4f." % (p, hi), "https://www.tradingview.com/chart/?symbol=BINANCE%3AFETUSDT")
        state["last_price"] = p
        state["last_check"] = ISO_NOW
    for w in (load("whales", {}) or {}).get("items", []):
        try:
            if age_h(w["time"]) > 8 or not w.get("usd") or w["usd"] < 500000:
                continue
            if w["kind"] == "to_exchange":
                ex = w.get("to_label") or "une bourse"
                tfr, ten = "Gros dépôt de %s FET (≈ %s) vers %s" % (fr_num(w["fet"] / 1e6, 1).lstrip("+") + " M", money_fr(w["usd"]), ex), \
                    "Large deposit of %sM FET (≈ %s) into %s" % (("%.1f" % (w["fet"] / 1e6)), money_en(w["usd"]), w.get("to_label") or "an exchange")
                dfr, den = "Des jetons déposés sur une bourse sont prêts à être vendus. Pression possible, pas certaine.", \
                    "Tokens deposited on an exchange are ready to be sold. Possible pressure, not certain."
            elif w["kind"] == "from_exchange":
                ex = w.get("from_label") or "une bourse"
                tfr, ten = "Gros retrait de %s FET (≈ %s) de %s" % (fr_num(w["fet"] / 1e6, 1).lstrip("+") + " M", money_fr(w["usd"]), ex), \
                    "Large withdrawal of %sM FET (≈ %s) from %s" % (("%.1f" % (w["fet"] / 1e6)), money_en(w["usd"]), w.get("from_label") or "an exchange")
                dfr, den = "Un retrait signale souvent une mise de côté (portefeuille personnel, staking).", \
                    "A withdrawal often signals holding (personal wallet, staking)."
            else:
                continue
            add("whale-" + w["hash"][:20], "high" if w["usd"] >= 2e6 else "medium", "whale", tfr, ten, dfr, den, "https://etherscan.io/tx/" + w["hash"])
        except Exception:
            pass
    dv = load("derivs", {}) or {}
    if dv and age_h(dv.get("generated_at")) < 6:
        f = dv.get("funding_avg")
        if f is not None and (f >= 0.0005 or f <= -0.0003):
            add("fund-%s-%s" % ("hi" if f > 0 else "lo", NOW.strftime("%Y%m%d")), "medium", "derivs",
                "Levier : financement %s (%s par 8 h)" % ("très élevé" if f > 0 else "très négatif", pct_fr(f * 100, 3)),
                "Leverage: %s funding (%s per 8h)" % ("very high" if f > 0 else "very negative", pct_en(f * 100, 3)),
                (dv.get("verdict") or {}).get("fr", ""), (dv.get("verdict") or {}).get("en", ""), CG_URL)
        ag = dv.get("agg") or {}
        oc = ag.get("oi_chg24") if ag.get("oi_chg24") is not None else (dv.get("gate") or {}).get("oi_chg24")
        if oc is not None and abs(oc) >= 25:
            add("oi-" + NOW.strftime("%Y%m%d"), "medium", "derivs", "Levier : positions ouvertes %s en 24 h" % pct_fr(oc),
                "Leverage: open interest %s in 24h" % pct_en(oc), (dv.get("verdict") or {}).get("fr", ""), (dv.get("verdict") or {}).get("en", ""), CG_URL)
        if ag.get("liq24") and ag["liq24"] >= 2e6:
            add("liq-" + NOW.strftime("%Y%m%d"), "medium", "derivs", "Liquidations : %s effacés en 24 h" % money_fr(ag["liq24"]),
                "Liquidations: %s wiped out in 24h" % money_en(ag["liq24"]), "Des positions à levier ont été fermées de force.",
                "Leveraged positions were force-closed.", CG_URL)
    if daytime:
        tomorrow = (loc + timedelta(days=1)).strftime("%Y-%m-%d")
        evs = [(d, a, b, u) for d, a, b, u in KEY_DATES]
        for e in (load("events", {}) or {}).get("items", []):
            try:
                evs.append((e["date"][:10], e["title"]["fr"], e["title"]["en"], e.get("url")))
            except Exception:
                pass
        for d, a, b, u in evs:
            if d == tomorrow:
                add("ev-%s-%s" % (d, norm_title(b)[:30]), "medium", "event", "Demain : " + a, "Tomorrow: " + b,
                    "Rappel du calendrier du Radar.", "Reminder from the Radar's calendar.", u)
    for a in manual:
        try:
            if a.get("level") not in ALERT_LEVELS or a.get("kind") not in ALERT_KINDS or not https(a.get("url")):
                print("alerte manuelle ignorée (niveau, type ou lien)"); continue
            if not bil(a.get("title"), 200) or not bil(a.get("detail"), 400, empty=True):
                print("alerte manuelle ignorée (texte)"); continue
            add("m-" + hashlib.sha1(a["url"].encode()).hexdigest()[:14], a["level"], a["kind"], a["title"]["fr"], a["title"]["en"],
                a["detail"]["fr"], a["detail"]["en"], a["url"])
        except Exception as e:
            print("alerte manuelle ignorée", e)
    cut = (NOW - timedelta(days=30)).strftime("%Y-%m-%dT%H:%M:%SZ")
    items = sorted([i for i in items if i["time"] >= cut], key=lambda i: i["time"], reverse=True)[:60]
    save("alerts", {"generated_at": ISO_NOW, "items": items, "state": state})
    print("alerts: %d nouvelle(s), %d gardée(s) (notifications : commande notify)" % (len(new), len(items)))


def cmd_notify(path=None):
    """Alertes à envoyer sur le téléphone de Jam, sans doublon. L'état est gardé dans data/robot.json (écrit par le robot Claude)."""
    rb = load("robot", {}) or {}
    done = list(rb.get("notified") or [])
    loc = local_now()
    daytime = 7 <= loc.hour < 23
    push = [a for a in (load("alerts", {}) or {}).get("items", []) if a.get("id") not in done and age_h(a.get("time")) < 12
            and (a.get("level") == "high" or (a.get("level") == "medium" and daytime))]
    done += [a["id"] for a in push]
    save("robot", {"generated_at": ISO_NOW, "notified": done[-300:], "last_notify": ISO_NOW if push else rb.get("last_notify"),
                   "runs": int(rb.get("runs") or 0) + 1})
    if push:
        print("A POUSSER :")
        for a in sorted(push, key=lambda a: a.get("level") != "high"):
            print(" - [%s] %s : %s" % ("IMPORTANT" if a["level"] == "high" else "à surveiller", a["title"]["fr"], a["detail"]["fr"]))
    else:
        print("RIEN A POUSSER")


def cmd_facts(path=None):
    """Résumé des chiffres frais pour le point du jour du robot Claude (lecture seule)."""
    m = load("market", {}) or {}
    pe = load("peers", {}) or {}
    dv = load("derivs", {}) or {}
    w = load("whales", {}) or {}
    n = load("network", {}) or {}
    items = pe.get("items", [])
    fet = next((i for i in items if i.get("sym") == "FET"), {})
    btc = next((i for i in items if i.get("sym") == "BTC"), {})
    ai = [i["chg7"] for i in items if i.get("group") == "ai" and isinstance(i.get("chg7"), (int, float))]
    d = (load("history", {}) or {}).get("daily") or []
    chg30 = round((m["price"] / d[-31][4] - 1) * 100, 1) if m.get("price") and len(d) >= 31 and d[-31][4] else None
    cut = (NOW - timedelta(hours=24)).strftime("%Y-%m-%dT%H:%M:%SZ")
    dep = sum(i.get("usd") or 0 for i in w.get("items", []) if i.get("kind") == "to_exchange" and i.get("time", "") >= cut)
    wd = sum(i.get("usd") or 0 for i in w.get("items", []) if i.get("kind") == "from_exchange" and i.get("time", "") >= cut)
    loc = local_now()
    today = loc.strftime("%Y-%m-%d")
    lim = (loc + timedelta(days=30)).strftime("%Y-%m-%d")
    dates = [{"date": dd, "fr": a, "en": b, "url": u} for dd, a, b, u in KEY_DATES if today <= dd <= lim]
    for e in (load("events", {}) or {}).get("items", []):
        try:
            if today <= e["date"][:10] <= lim:
                dates.append({"date": e["date"][:10], "fr": e["title"]["fr"], "en": e["title"]["en"], "url": e.get("url")})
        except Exception:
            pass
    out = {"date_toronto": today, "heure_toronto": loc.strftime("%H:%M"), "prix_usd": m.get("price"), "var_24h_pct": m.get("chg24"),
           "var_7j_pct": fet.get("chg7"), "var_30j_pct": chg30, "bitcoin_7j_pct": btc.get("chg7"),
           "jetons_ia_7j_moyenne_pct": round(sum(ai) / len(ai), 1) if ai else None, "comparaison": (pe.get("verdict") or {}).get("fr"),
           "humeur_marche_sur_100": (m.get("fng") or {}).get("value") if isinstance(m.get("fng"), dict) else m.get("fng"),
           "levier": (dv.get("verdict") or {}).get("fr"), "gros_transferts_24h_usd": {"vers_les_bourses": round(dep), "depuis_les_bourses": round(wd),
           "note": "transferts de 100 000 FET et plus sur Ethereum (Blockscout)"},
           "staking": n.get("staking"), "votes": [{"id": p.get("id"), "titre": p.get("title"), "statut": p.get("status"), "fin": p.get("voting_end"), "lien": p.get("url")}
                                                  for p in n.get("proposals", []) if p.get("status") == "voting" or age_h(p.get("submit")) < 72],
           "versions_recentes": [{"logiciel": r.get("label", {}).get("fr"), "version": r.get("tag"), "nom": r.get("name"), "date": r.get("date"), "lien": r.get("url")}
                                 for r in n.get("releases", []) if age_h(r.get("date")) < 72],
           "dates_a_venir": sorted(dates, key=lambda x: x["date"]),
           "fraicheur_h": {k: round(age_h((load(k, {}) or {}).get("generated_at")), 1) for k in ("market", "peers", "derivs", "whales", "network")}}
    print(json.dumps(out, ensure_ascii=False, indent=1))


# ---------------- validation ----------------
ERR = []


def err(f, msg):
    ERR.append("%s: %s" % (f, msg))


def iso_ok(s):
    try:
        datetime.fromisoformat(str(s).replace("Z", "+00:00")); return True
    except Exception:
        return False


def date_ok(s):
    s = str(s)
    return bool(re.fullmatch(r"\d{4}-\d{2}-\d{2}", s)) or iso_ok(s)


def txt_ok(s, mx, empty=False):
    return isinstance(s, str) and (empty or s.strip() != "") and len(s) <= mx and "<" not in s and ">" not in s


def bil(o, mx, empty=False):
    return isinstance(o, dict) and txt_ok(o.get("fr"), mx, empty) and txt_ok(o.get("en"), mx, empty)


def https(u):
    return isinstance(u, str) and u.startswith("https://") and len(u) < 600 and " " not in u and "<" not in u and '"' not in u


def future(s, days=2):
    try:
        d = datetime.fromisoformat(str(s).replace("Z", "+00:00"))
        if d.tzinfo is None:
            d = d.replace(tzinfo=timezone.utc)
        return d > NOW + timedelta(days=days)
    except Exception:
        return False


def v_market(m):
    f = "market"
    if not iso_ok(m.get("generated_at")): err(f, "generated_at")
    p = m.get("price")
    if not isinstance(p, (int, float)) or not (0 < p < 100): err(f, "price")
    for k in ("hi24", "lo24", "chg24", "vol_binance_usdt", "circ", "total"):
        if k in m and m[k] is not None and not isinstance(m[k], (int, float)): err(f, k)
    if m.get("hi24") and m.get("lo24") and m["lo24"] > m["hi24"]: err(f, "lo24 > hi24")
    if "fng" in m and m["fng"]:
        g = m["fng"]
        if not isinstance(g.get("value"), int) or not 0 <= g["value"] <= 100 or g.get("label") not in FNG: err(f, "fng")
    if "fx" in m and m["fx"]:
        for c in ("CAD", "EUR"):
            if c in m["fx"] and not (isinstance(m["fx"][c], (int, float)) and 0.3 < m["fx"][c] < 3): err(f, "fx " + c)
    if "netflow" in m and m["netflow"]:
        n = m["netflow"]
        if not iso_ok(n.get("asof")): err(f, "netflow.asof")
        for k in ("d1", "d30", "dep30", "wd30"):
            if not isinstance(n.get(k), (int, float)): err(f, "netflow." + k)
        if "url" in n and not https(n["url"]): err(f, "netflow.url")


def v_history(h):
    f = "history"
    if not iso_ok(h.get("generated_at")): err(f, "generated_at")
    d = h.get("daily")
    if not isinstance(d, list) or len(d) < 30: err(f, "daily < 30"); return
    prev = 0
    for r in d:
        if not (isinstance(r, list) and len(r) == 5 and all(isinstance(x, (int, float)) for x in r)): err(f, "ligne %r" % (r,)); return
        if r[0] <= prev: err(f, "ordre des dates"); return
        prev = r[0]
        if min(r[1:]) <= 0 or r[2] < r[3]: err(f, "valeurs %r" % (r,)); return


def v_news(n):
    f = "news"
    if not iso_ok(n.get("generated_at")): err(f, "generated_at")
    it = n.get("items")
    if not isinstance(it, list) or len(it) > 300: err(f, "items"); return
    for i, x in enumerate(it):
        p = "item %d" % i
        if not date_ok(x.get("date")) or future(x.get("date")): err(f, p + " date")
        if x.get("tag") not in TAGS: err(f, p + " tag")
        if x.get("impact") not in IMPACTS: err(f, p + " impact")
        if not bil(x.get("title"), 220): err(f, p + " title")
        if not bil(x.get("summary"), 420): err(f, p + " summary")
        if not txt_ok(x.get("source_name"), 80): err(f, p + " source_name")
        if not https(x.get("url")): err(f, p + " url")


def v_brief_obj(b, f, p, need_sources):
    if not date_ok(b.get("date")): err(f, p + " date")
    for lg in ("fr", "en"):
        x = b.get(lg)
        if not isinstance(x, dict): err(f, p + " " + lg); continue
        if not txt_ok(x.get("headline"), 260): err(f, p + " %s.headline" % lg)
        pts = x.get("points")
        if not isinstance(pts, list) or not 2 <= len(pts) <= 7 or not all(txt_ok(s, 320) for s in pts): err(f, p + " %s.points" % lg)
        w = x.get("watch", [])
        if not isinstance(w, list) or len(w) > 4 or not all(txt_ok(s, 240) for s in w): err(f, p + " %s.watch" % lg)
    if need_sources:
        s = b.get("sources")
        if not isinstance(s, list) or not 1 <= len(s) <= 10 or not all(isinstance(z, list) and len(z) == 2 and txt_ok(z[0], 60) and https(z[1]) for z in s): err(f, p + " sources")


def v_brief(b):
    f = "brief"
    if not iso_ok(b.get("generated_at")): err(f, "generated_at")
    if not isinstance(b.get("current"), dict): err(f, "current"); return
    v_brief_obj(b["current"], f, "current", True)
    a = b.get("archive", [])
    if not isinstance(a, list) or len(a) > 14: err(f, "archive"); return
    for i, x in enumerate(a):
        v_brief_obj(x, f, "archive %d" % i, False)


def v_voices(v):
    f = "voices"
    if not iso_ok(v.get("generated_at")): err(f, "generated_at")
    it = v.get("items")
    if not isinstance(it, list) or len(it) > 80: err(f, "items"); return
    for i, x in enumerate(it):
        p = "item %d" % i
        if x.get("who") not in WHO: err(f, p + " who")
        if x.get("platform") not in PLATFORMS: err(f, p + " platform")
        if not date_ok(x.get("date")) or future(x.get("date")): err(f, p + " date")
        if not bil(x.get("text"), 320): err(f, p + " text")
        if not https(x.get("url")): err(f, p + " url")


def v_whales(w):
    f = "whales"
    if not iso_ok(w.get("generated_at")): err(f, "generated_at")
    v_flows(w)
    it = w.get("items")
    if not isinstance(it, list) or len(it) > 200: err(f, "items"); return
    for i, x in enumerate(it):
        p = "item %d" % i
        if not iso_ok(x.get("time")): err(f, p + " time")
        if not isinstance(x.get("fet"), (int, float)) or x["fet"] <= 0: err(f, p + " fet")
        for k in ("from", "to"):
            if not re.fullmatch(r"0x[0-9a-f]{40}", str(x.get(k))): err(f, p + " " + k)
        if not re.fullmatch(r"0x[0-9a-f]{64}", str(x.get("hash"))): err(f, p + " hash")
        if x.get("kind") not in KINDS: err(f, p + " kind")
        for k in ("from_label", "to_label"):
            if x.get(k) is not None and not txt_ok(x[k], 60): err(f, p + " " + k)


def v_book(b):
    f = "book"
    if not iso_ok(b.get("generated_at")): err(f, "generated_at")
    try:
        assert 0 < b["bid"] < b["ask"] < 100 and b["spread_pct"] >= 0
        for s in ("bids", "asks"):
            lv = b["levels"][s]
            assert 5 <= len(lv) <= 50 and all(len(r) == 2 and r[0] > 0 and r[1] >= 0 for r in lv)
            assert all(len(r) == 2 for r in b["walls"][s])
        assert b["levels"]["bids"][0][0] >= b["levels"]["bids"][-1][0]
        assert b["levels"]["asks"][0][0] <= b["levels"]["asks"][-1][0]
    except Exception:
        err(f, "structure")


def v_events(e):
    f = "events"
    if not iso_ok(e.get("generated_at")): err(f, "generated_at")
    it = e.get("items")
    if not isinstance(it, list) or len(it) > 30: err(f, "items"); return
    for i, x in enumerate(it):
        p = "item %d" % i
        if not date_ok(x.get("date")): err(f, p + " date")
        if not bil(x.get("title"), 160): err(f, p + " title")
        if not bil(x.get("note"), 260, empty=True): err(f, p + " note")
        if not isinstance(x.get("firm"), bool): err(f, p + " firm")
        if not https(x.get("url")): err(f, p + " url")


def v_derivs(d):
    f = "derivs"
    if not iso_ok(d.get("generated_at")): err(f, "generated_at")
    vs = d.get("venues")
    if not isinstance(vs, list) or not 1 <= len(vs) <= 10: err(f, "venues"); return
    for i, v in enumerate(vs):
        p = "venue %d" % i
        if not txt_ok(v.get("name"), 30): err(f, p + " name")
        if v.get("funding") is not None and not (isinstance(v["funding"], (int, float)) and abs(v["funding"]) < 0.05): err(f, p + " funding")
        if not isinstance(v.get("oi_usd"), (int, float)) or v["oi_usd"] < 0: err(f, p + " oi_usd")
        if not iso_ok(v.get("asof")): err(f, p + " asof")
        if not https(v.get("url")): err(f, p + " url")
    if d.get("level") not in ("calm", "watch", "hot"): err(f, "level")
    if not bil(d.get("verdict"), 700): err(f, "verdict")
    if d.get("funding_avg") is not None and not (isinstance(d["funding_avg"], (int, float)) and abs(d["funding_avg"]) < 0.05): err(f, "funding_avg")
    g = d.get("gate")
    if g is not None:
        if not iso_ok(g.get("asof")): err(f, "gate.asof")
        s = g.get("series", [])
        if not isinstance(s, list) or len(s) > 30 or not all(isinstance(r, list) and len(r) == 2 and all(isinstance(x, (int, float)) for x in r) for r in s): err(f, "gate.series")
    a = d.get("agg")
    if a is not None:
        if not iso_ok(a.get("asof")) or not isinstance(a.get("oi_usd"), (int, float)): err(f, "agg")
        if "url" in a and not https(a["url"]): err(f, "agg.url")


def v_peers(d):
    f = "peers"
    if not iso_ok(d.get("generated_at")) or not iso_ok(d.get("asof")): err(f, "dates")
    it = d.get("items")
    if not isinstance(it, list) or not 4 <= len(it) <= 12: err(f, "items"); return
    for i, x in enumerate(it):
        p = "item %d" % i
        if not txt_ok(x.get("sym"), 10) or not txt_ok(x.get("name"), 40): err(f, p + " nom")
        if x.get("group") not in ("fet", "ref", "ai"): err(f, p + " group")
        if not isinstance(x.get("price"), (int, float)) or x["price"] <= 0: err(f, p + " price")
        for k in ("chg24", "chg7"):
            if x.get(k) is not None and not (isinstance(x[k], (int, float)) and -100 < x[k] < 1000): err(f, p + " " + k)
    if not bil(d.get("verdict"), 500, empty=True): err(f, "verdict")


def v_flows(w):
    f = "whales"
    fl = w.get("flows")
    if fl is None:
        return
    if not isinstance(fl, dict) or len(fl) > 62: err(f, "flows"); return
    for d, v in fl.items():
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(d)) or not isinstance(v, dict): err(f, "flows " + str(d)[:12]); continue
        for k in ("dep", "wd", "dep_usd", "wd_usd"):
            if not isinstance(v.get(k), (int, float)) or v[k] < 0: err(f, "flows %s %s" % (d, k))
    if w.get("flows_since") is not None and not iso_ok(w["flows_since"]): err(f, "flows_since")


def v_network(d):
    f = "network"
    if not iso_ok(d.get("generated_at")): err(f, "generated_at")
    stk = d.get("staking")
    if stk is not None:
        if not isinstance(stk.get("bonded_fet"), (int, float)) or stk["bonded_fet"] <= 0: err(f, "staking.bonded_fet")
        if not isinstance(stk.get("apr_est"), (int, float)) or not 0 < stk["apr_est"] < 60: err(f, "staking.apr_est")
        if not iso_ok(stk.get("asof")): err(f, "staking.asof")
        if stk.get("url") is not None and not https(stk["url"]): err(f, "staking.url")
    props = d.get("proposals")
    if not isinstance(props, list) or len(props) > 20: err(f, "proposals"); props = []
    for i, x in enumerate(props):
        p = "proposal %d" % i
        if not str(x.get("id", "")).isdigit(): err(f, p + " id")
        if not txt_ok(x.get("title"), 200): err(f, p + " title")
        if x.get("status") not in ("voting", "passed", "rejected", "deposit", "failed", "other"): err(f, p + " status")
        if not https(x.get("url")): err(f, p + " url")
        for k in ("submit", "voting_end"):
            if x.get(k) is not None and not iso_ok(x[k]): err(f, p + " " + k)
    rel = d.get("releases")
    if not isinstance(rel, list) or len(rel) > 30: err(f, "releases"); rel = []
    for i, x in enumerate(rel):
        p = "release %d" % i
        if not str(x.get("url", "")).startswith("https://github.com/"): err(f, p + " url")
        if not iso_ok(x.get("date")): err(f, p + " date")
        if not bil(x.get("label"), 80): err(f, p + " label")
        if not txt_ok(x.get("tag"), 40): err(f, p + " tag")


def v_push(d):
    f = "push"
    if not iso_ok(d.get("generated_at")): err(f, "generated_at")
    if not isinstance(d.get("sent"), list) or len(d["sent"]) > 300: err(f, "sent")


def v_robot(d):
    f = "robot"
    if not iso_ok(d.get("generated_at")): err(f, "generated_at")
    if not isinstance(d.get("notified"), list) or len(d["notified"]) > 300: err(f, "notified")


def v_alerts(d):
    f = "alerts"
    if not iso_ok(d.get("generated_at")): err(f, "generated_at")
    it = d.get("items")
    if not isinstance(it, list) or len(it) > 60: err(f, "items"); return
    for i, x in enumerate(it):
        p = "item %d" % i
        if not txt_ok(x.get("id"), 80): err(f, p + " id")
        if not iso_ok(x.get("time")): err(f, p + " time")
        if x.get("level") not in ALERT_LEVELS: err(f, p + " level")
        if x.get("kind") not in ALERT_KINDS: err(f, p + " kind")
        if not bil(x.get("title"), 200): err(f, p + " title")
        if not bil(x.get("detail"), 400, empty=True): err(f, p + " detail")
        if x.get("url") is not None and not https(x["url"]): err(f, p + " url")
        if not isinstance(x.get("pushed"), bool): err(f, p + " pushed")


def v_sources(d):
    f = "sources"
    if not iso_ok(d.get("generated_at")): err(f, "generated_at")
    for i, t in enumerate(d.get("telegram", [])):
        if not re.fullmatch(r"[A-Za-z0-9_]{4,40}", str(t.get("handle"))) or not txt_ok(t.get("name"), 60) or not iso_ok(t.get("checked_at")): err(f, "telegram %d" % i)
        if "last_id" in t and not isinstance(t["last_id"], int): err(f, "telegram %d last_id" % i)
    for i, w in enumerate(d.get("web", [])):
        if not txt_ok(w.get("name"), 60) or not https(w.get("url")) or not iso_ok(w.get("checked_at")): err(f, "web %d" % i)
    for k in ("x_checked_at", "media_checked_at"):
        if d.get(k) is not None and not iso_ok(d[k]): err(f, k)


CHECKS = {"market": v_market, "history": v_history, "news": v_news, "brief": v_brief, "voices": v_voices, "whales": v_whales, "book": v_book, "events": v_events,
          "derivs": v_derivs, "peers": v_peers, "alerts": v_alerts, "sources": v_sources, "network": v_network, "robot": v_robot, "push": v_push}
OPTIONAL = {"derivs", "peers", "alerts", "sources", "network", "robot", "push"}


def cmd_validate():
    ok = []
    for name, fn in CHECKS.items():
        before = len(ERR)
        obj = load(name)
        if obj is None and name in OPTIONAL:
            print("absent (facultatif): data/%s.json" % name); continue
        if obj is None:
            err(name, "illisible ou absent")
        else:
            try:
                fn(obj)
            except Exception as e:
                err(name, "exception %s" % e)
        if len(ERR) == before:
            ok.append(name)
    print("VALIDES:", " ".join("data/%s.json" % n for n in ok))
    if ERR:
        print("ERREURS:")
        for e in ERR[:60]:
            print(" -", e)
        sys.exit(1)
    print("tout est valide")


if __name__ == "__main__":
    cmds = {"hourly": cmd_hourly, "history": cmd_history, "book": cmd_book, "market": cmd_market, "whales": cmd_whales, "news": cmd_news,
            "voices": cmd_voices, "events": cmd_events, "brief": cmd_brief, "derivs": cmd_derivs, "peers": cmd_peers, "sources": cmd_sources,
            "alerts": cmd_alerts, "notify": cmd_notify, "facts": cmd_facts}
    if len(sys.argv) >= 2 and sys.argv[1] == "validate":
        cmd_validate()
    elif len(sys.argv) >= 3 and sys.argv[1] in cmds:
        cmds[sys.argv[1]](sys.argv[2])
    else:
        print(__doc__); sys.exit(2)
