"""Essai : ASI:One (recherche web) voit-il les publications X récentes ? N'écrit rien, affiche seulement."""
import json, os, re, urllib.request

KEY = os.environ.get("ASI_API_KEY", "")
ACCOUNTS = ["Fetch_ai", "SingularityNET", "ASI_Alliance"]
PROMPT = ("List the 5 most recent public posts (December 2026) from the X account @%s. For each give: exact date, "
          "the full status URL (https://x.com/%s/status/<number>), and a one-sentence summary. "
          "If you cannot actually see the posts, say exactly 'CANNOT SEE X' and invent nothing.")

def ask(handle):
    body = {"model": "asi1", "messages": [{"role": "user", "content": PROMPT % (handle, handle)}],
            "web_search": True, "temperature": 0.1, "max_tokens": 900}
    req = urllib.request.Request("https://api.asi1.ai/v1/chat/completions", data=json.dumps(body).encode(),
                                 headers={"Authorization": "Bearer " + KEY, "Content-Type": "application/json",
                                          "User-Agent": "radar-asi-alliance/1.0"})
    try:
        r = json.load(urllib.request.urlopen(req, timeout=90))
        return r["choices"][0]["message"]["content"]
    except Exception as e:
        return "ERREUR : %s" % str(e).replace(KEY, "***")[:300]

if not KEY:
    raise SystemExit("pas de clé ASI_API_KEY")
for h in ACCOUNTS:
    txt = ask(h)
    ids = sorted(set(re.findall(r"status/(\d{15,20})", txt)))
    print("=" * 60, "\n@" + h, "| numéros de publication trouvés :", ids, "\n", txt[:1500])
