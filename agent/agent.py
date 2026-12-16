"""ASI Alliance Radar — agent Agentverse (compatible ASI:One).

Répond, en anglais ou en français, aux questions sur l'ASI Alliance et le jeton FET avec les données publiques du
Radar (https://zoptex1.github.io/radar-asi-alliance/), mises à jour automatiquement environ chaque heure.
Aucune clé, aucun compte, aucun coût : l'agent lit seulement le fichier public data/agent.json.

Answers questions about the ASI Alliance and FET (news, price, votes, staking, alerts, dates, videos) in English or
French, using the Radar's public data. Not financial advice.
"""
import re
from datetime import datetime, timezone
from uuid import uuid4

import requests
from uagents import Agent, Context, Protocol
from uagents_core.contrib.protocols.chat import (
    ChatAcknowledgement,
    ChatMessage,
    EndSessionContent,
    TextContent,
    chat_protocol_spec,
)

SITE = "https://zoptex1.github.io/radar-asi-alliance/"
DATA_URL = SITE + "data/agent.json"

FR_HINT = re.compile(
    r"[éèêàçùâîôû]|\b(quoi|quel|quelle|quels|quelles|nouvelles?|prix|aujourd|combien|semaine|bonjour|salut|merci|"
    r"est-ce|jeton|à venir|alertes|vidéos?|rendement|aide|c'est|les|des|du|neuf|demain)\b", re.I)
INTENTS = [
    ("help", r"^\s*(help|aide|\?|commands?|menu)\s*$|what can you|que peux[- ]tu|comment (ça|ca) marche"),
    ("price", r"\bprice|\bprix|\bcours\b|how much|combien|worth|vaut|market cap|capitalisation"),
    ("votes", r"\bvotes?\b|governance|gouvernance|proposals?|propositions?"),
    ("staking", r"stak|validat|\bapr\b|\bapy\b|rendement|yield|rewards?|récompense"),
    ("alerts", r"alert|whale|baleine|warning|danger"),
    ("dates", r"\bdates?\b|calendar|calendrier|upcoming|à venir|a venir|\bwhen\b|\bquand\b|events?|événements?|evenements?"),
    ("videos", r"videos?|vidéos?|youtube|\blive\b|en direct"),
]

TXT = {
    "en": {"latest": "Latest", "alerts": "Alerts (last 48 h)", "no_alerts": "No alert in the last 48 hours.",
           "ask": "Ask me: *news*, *price*, *votes*, *staking*, *alerts*, *dates* or *videos*.",
           "price": "**FET: ${p}** · 24 h {c24} · 7 d {c7} · 30 d {c30}", "mood": "Crypto market mood: {v}/100 ({l}).",
           "votes_none": "No vote is open on the Fetch.ai network right now.", "votes_open": "Votes open on the Fetch.ai network:",
           "latest_votes": "Latest network votes:", "ends": "ends", "status": {"voting": "voting open", "passed": "passed", "rejected": "rejected"},
           "staking": "**{b}M FET staked** on the Fetch.ai network · estimated yield **≈ {a}%/year** before the validator's commission · "
                      "{n} active validators · network inflation {i}%.",
           "check": "Check your own address and validator: {s}#token", "dates": "Coming up:", "no_dates": "No date announced in the next 30 days.",
           "videos": "Latest official videos:", "no_videos": "No recent video.", "help": "I'm the **ASI Alliance Radar** agent. I gather every "
           "official post (X, Telegram, blogs, YouTube), network votes, staking, whale alerts and press about the ASI Alliance and FET.",
           "down": "The Radar's data can't be reached right now. Try again in a few minutes, or open the site:",
           "foot": "Not financial advice · data updated about every hour"},
    "fr": {"latest": "Dernières nouvelles", "alerts": "Alertes (48 dernières heures)", "no_alerts": "Aucune alerte dans les 48 dernières heures.",
           "ask": "Demande-moi : *nouvelles*, *prix*, *votes*, *staking*, *alertes*, *dates* ou *vidéos*.",
           "price": "**FET : {p} $** · 24 h {c24} · 7 j {c7} · 30 j {c30}", "mood": "Humeur du marché crypto : {v}/100 ({l}).",
           "votes_none": "Aucun vote n'est ouvert sur le réseau Fetch.ai en ce moment.", "votes_open": "Votes ouverts sur le réseau Fetch.ai :",
           "latest_votes": "Derniers votes du réseau :", "ends": "fin le", "status": {"voting": "vote en cours", "passed": "adoptée", "rejected": "rejetée"},
           "staking": "**{b} M FET stakés** sur le réseau Fetch.ai · rendement estimé **≈ {a} %/an** avant la commission du validateur · "
                      "{n} validateurs actifs · inflation du réseau {i} %.",
           "check": "Vérifie ta propre adresse et ton validateur : {s}#token", "dates": "À venir :", "no_dates": "Aucune date annoncée dans les 30 prochains jours.",
           "videos": "Dernières vidéos officielles :", "no_videos": "Aucune vidéo récente.", "help": "Je suis l'agent du **Radar ASI Alliance**. Je regroupe "
           "chaque publication officielle (X, Telegram, blogues, YouTube), les votes du réseau, le staking, les alertes de baleines et la presse sur l'ASI Alliance et le FET.",
           "down": "Les données du Radar sont inaccessibles pour l'instant. Réessaie dans quelques minutes, ou ouvre le site :",
           "foot": "Pas un conseil financier · données mises à jour environ chaque heure"},
}
MOOD_FR = {"Extreme Fear": "peur extrême", "Fear": "peur", "Neutral": "neutre", "Greed": "avidité", "Extreme Greed": "avidité extrême"}


def lang_of(text: str) -> str:
    return "fr" if FR_HINT.search(text or "") else "en"


def intent_of(text: str) -> str:
    for name, pat in INTENTS:
        if re.search(pat, text or "", re.I):
            return name
    return "news"


def pct(v, lg):
    if not isinstance(v, (int, float)):
        return "—"
    s = ("%+.1f" % v).replace("-", "−")
    return (s.replace(".", ",") + " %") if lg == "fr" else (s + "%")


def num(v, lg, d=0):
    s = ("{:,.%df}" % d).format(v)
    return s.replace(",", " ").replace(".", ",") if lg == "fr" else s


def day(iso, lg):
    try:
        dt = datetime.fromisoformat(str(iso).replace("Z", "+00:00"))
    except Exception:
        return str(iso)[:10]
    months_fr = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."]
    return "%d %s" % (dt.day, months_fr[dt.month - 1]) if lg == "fr" else "%s %d" % (dt.strftime("%b"), dt.day)


def build_answer(question: str, d: dict) -> str:
    lg = lang_of(question)
    T = TXT[lg]
    it = intent_of(question)
    out = []
    if it == "help":
        out += [T["help"], "", T["ask"]]
    elif it == "price":
        p = d.get("price") or {}
        price = p.get("usd")
        out.append(T["price"].format(p=("%.4f" % price).replace(".", ",") if lg == "fr" and price else ("%.4f" % price if price else "—"),
                                     c24=pct(p.get("chg24_pct"), lg), c7=pct(p.get("chg7_pct"), lg), c30=pct(p.get("chg30_pct"), lg)))
        vm = (p.get("vs_market") or {}).get(lg)
        if vm:
            out.append(vm)
        md = p.get("market_mood") or {}
        if md.get("value") is not None:
            out.append(T["mood"].format(v=md["value"], l=MOOD_FR.get(md.get("label"), md.get("label")) if lg == "fr" else md.get("label")))
    elif it == "votes":
        votes = d.get("votes") or []
        open_ = [v for v in votes if v.get("status") == "voting"]
        out.append(T["votes_open"] if open_ else T["votes_none"])
        if not open_ and votes:
            out.append(T["latest_votes"])
        for v in (open_ or votes)[:3]:
            end = (" · %s %s" % (T["ends"], day(v.get("voting_end"), lg))) if v.get("voting_end") else ""
            out.append("- #%s %s — %s%s · %s" % (v.get("id"), v.get("title"), T["status"].get(v.get("status"), v.get("status")), end, v.get("url")))
    elif it == "staking":
        s = d.get("staking")
        if s:
            out.append(T["staking"].format(b=num(s["bonded_fet"] / 1e6, lg), a=num(s["apr_est"], lg, 1), n=s.get("validators") or "—",
                                           i=num(s.get("inflation_pct") or 0, lg, 1)))
        out.append(T["check"].format(s=SITE))
    elif it == "alerts":
        al = d.get("alerts") or []
        out.append("**%s**" % T["alerts"])
        out += ["- %s — %s%s" % ((a.get("title") or {}).get(lg), (a.get("detail") or {}).get(lg) or "", (" · " + a["url"]) if a.get("url") else "")
                for a in al[:5]] or [T["no_alerts"]]
    elif it == "dates":
        ds = d.get("next_dates") or []
        out.append(T["dates"] if ds else T["no_dates"])
        out += ["- %s — %s" % (day(x.get("date"), lg), x.get(lg) or x.get("en")) for x in ds[:5]]
    elif it == "videos":
        vs = d.get("videos") or []
        out.append(T["videos"] if vs else T["no_videos"])
        out += ["- %s · %s — %s · %s" % (day(v.get("time"), lg), v.get("source"), (v.get("title") or {}).get(lg), v.get("url")) for v in vs[:3]]
    else:
        b = (d.get("brief") or {}).get(lg) or {}
        if b.get("headline"):
            out.append("**%s**" % b["headline"])
        out.append("")
        out.append("**%s**" % T["latest"])
        for n in (d.get("news") or [])[:6]:
            src = (" · " + n["source"]) if n.get("source") else ""
            out.append("- %s%s — %s · %s" % (day(n.get("time"), lg), src, (n.get("title") or {}).get(lg), n.get("url")))
        al = d.get("alerts") or []
        if al:
            out.append("")
            out.append("**%s**" % T["alerts"])
            out += ["- %s" % (a.get("title") or {}).get(lg) for a in al[:3]]
        out += ["", T["ask"]]
    out += ["", "🔗 %s" % SITE, "_%s_" % T["foot"]]
    # ASI:One lit les « $ » comme des formules mathématiques : on les échappe pour qu'ils s'affichent tels quels.
    return md_join(out).replace("$", "\\$")


def md_join(lines) -> str:
    """Une ligne vide entre les paragraphes (sinon ASI:One les colle), les puces d'une liste restent groupées."""
    res = []
    for x in lines:
        if x is None:
            continue
        if res and x != "" and res[-1] != "" and not (x.startswith("- ") and res[-1].startswith("- ")):
            res.append("")
        res.append(x)
    return "\n".join(res)


def fetch_data() -> dict:
    r = requests.get(DATA_URL, timeout=10, headers={"User-Agent": "RadarASI-agent/1.0"})
    r.raise_for_status()
    return r.json()


agent = Agent()
protocol = Protocol(spec=chat_protocol_spec)


@protocol.on_message(ChatMessage)
async def handle_chat(ctx: Context, sender: str, msg: ChatMessage):
    await ctx.send(sender, ChatAcknowledgement(timestamp=datetime.now(timezone.utc), acknowledged_msg_id=msg.msg_id))
    question = " ".join(item.text for item in msg.content if isinstance(item, TextContent)).strip()
    try:
        answer = build_answer(question, fetch_data())
    except Exception as e:
        ctx.logger.warning("Radar data unavailable: %s" % e)
        answer = "%s %s" % (TXT[lang_of(question)]["down"], SITE)
    await ctx.send(sender, ChatMessage(timestamp=datetime.now(timezone.utc), msg_id=uuid4(),
                                       content=[TextContent(type="text", text=answer), EndSessionContent(type="end-session")]))


@protocol.on_message(ChatAcknowledgement)
async def handle_ack(ctx: Context, sender: str, msg: ChatAcknowledgement):
    pass


agent.include(protocol, publish_manifest=True)
