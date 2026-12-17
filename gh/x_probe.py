"""Essai : ASI:One (recherche web) voit-il les publications X récentes ? N'écrit rien, affiche seulement."""
import json, os, re, urllib.request, urllib.error

KEY = os.environ.get("ASI_API_KEY", "")
ACCOUNTS = ["Fetch_ai", "SingularityNET", "ASI_Alliance"]
PROMPT = ("List the 5 most recent public posts (December 2026) from the X account @%s. For each give: exact date, "
          "the full status URL (https://x.com/%s/status/<number>), and a one-sentence summary. "
          "If you cannot actually see the posts, say exactly 'CANNOT SEE X' and invent nothing.")

def ask(handle, model="asi1", extra=None):
    body = {"model": model, "messages": [{"role": "user", "content": PROMPT % (handle, handle)}],
            "max_tokens": 900}
    body.update(extra if extra is not None else {"web_search": True})
    req = urllib.request.Request("https://api.asi1.ai/v1/chat/completions", data=json.dumps(body).encode(),
                                 headers={"Authorization": "Bearer " + KEY, "Content-Type": "application/json",
                                          "User-Agent": "radar-asi-alliance/1.0"})
    try:
        r = json.load(urllib.request.urlopen(req, timeout=90))
        return r["choices"][0]["message"]["content"]
    except urllib.error.HTTPError as e:
        return "ERREUR HTTP %s : %s" % (e.code, e.read().decode("utf-8", "replace").replace(KEY, "***")[:400])
    except Exception as e:
        return "ERREUR : %s" % str(e).replace(KEY, "***")[:300]

if not KEY:
    raise SystemExit("pas de clé ASI_API_KEY")
VARIANTS = [("asi1", {"web_search": True}), ("asi1-mini", {"web_search": True}), ("asi1", {})]
for m, ex in VARIANTS[:3]:
    print("##", m, ex, "->", ask("Fetch_ai", m, ex)[:250].replace("\n", " "))
for h in ACCOUNTS:
    txt = ask(h)
    ids = sorted(set(re.findall(r"status/(\d{15,20})", txt)))
    print("=" * 60, "\n@" + h, "| numéros de publication trouvés :", ids, "\n", txt[:1500])
