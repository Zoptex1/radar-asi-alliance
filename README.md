# ASI Alliance Radar · Radar ASI Alliance

**Live site:** https://zoptex1.github.io/radar-asi-alliance/

*[Français plus bas](#français)*

A free, independent community dashboard for the ASI Alliance (Fetch.ai, SingularityNET, CUDOS) and the FET token.
Everything in one place, explained simply, in English and French: live price, every official post on X and Telegram,
press headlines, leverage, comparison with other AI tokens, whale transfers and alerts.

The page opens in English, or in French if your phone or browser is set to French. The EN/FR button switches anytime.

## How it works
- **Live, in your browser:** price, order book and large trades (Binance, CoinGecko).
- **About every hour, for free, on its own (GitHub Actions):** price and history, leverage (Gate, KuCoin, MEXC),
  comparison (Binance), on-chain transfers and exchange flows (Blockscout), official Telegram announcements,
  official blogs, official YouTube channels, Fetch.ai network votes and staking, new versions of the alliance's
  software (GitHub), press headlines (Google News), automatic alerts, and English/French summaries by ASI:One.
  Script: `gh/update.py`, checks: `robot/tools.py`.
- **About every 2 hours:** an AI robot (Claude) also reads the official X accounts (X has no free feed), and
  twice a day writes the daily briefing. Its steps: `robot/INSTRUCTIONS.md`. If it ever stops, everything else
  keeps running, and ASI:One writes the daily briefing instead.
- **Phone alerts, free:** install the ntfy app and subscribe to `radar-asi-alliance-alerts` (English) or
  `radar-asi-alliance-alertes` (French). GitHub sends them.

## Build on it (free, no key)
- `data/agent.json`: a compact summary for agents and apps (price, daily briefing, alerts from the last 48 hours,
  the 15 latest news items, votes, staking, upcoming dates), rebuilt about every hour.
- `data/projects.json`: the ecosystem guide, every alliance project (members, products, research tools, networks, programs,
  ecosystem projects) with its status, official links and latest news. `data/archive.json`: every news item since the start.
- RSS: `data/feed.xml` (English) and `data/feed-fr.xml` (French), with every official post, network vote, software
  release and headline.
- Every other file in `data/` (price history, whales, leverage, Telegram, blogs, network…).
- `agent/`: a ready-to-host Agentverse agent that answers in ASI:One with this data (`agent/agent.py`, `agent/README.md`).
- Please link back to the Radar: https://zoptex1.github.io/radar-asi-alliance/

## Disclaimer
This dashboard informs; it does not advise buying or selling. Crypto is volatile and you can lose all your capital.
Check every piece of information at its source. Independent community project, not affiliated with the ASI Alliance,
Fetch.ai, SingularityNET, CUDOS or ASI:One. QR code library `js/qrcode.js` by Kazuhiko Arase (MIT licence).

## License
The code is under the MIT license (see `LICENSE`): you can reuse it freely, keeping the copyright notice. News items
and quotes belong to their original sources, always linked.

---

## Français

Tableau de bord communautaire et indépendant sur l'ASI Alliance (Fetch.ai, SingularityNET, CUDOS) et le jeton FET.
Tout au même endroit, expliqué simplement, en français et en anglais : prix en direct, toutes les publications
officielles sur X et Telegram, titres de presse, levier, comparaison avec les autres jetons d'IA, gros transferts et alertes.

La page s'ouvre en français si ton téléphone ou ton navigateur est en français, sinon en anglais. Le bouton EN/FR change
de langue en tout temps.

- **En direct :** le prix, le carnet d'ordres et les gros ordres.
- **Environ chaque heure, gratuitement et tout seul :** chiffres, levier, gros transferts et flux vers les bourses,
  annonces Telegram officielles, blogues officiels, chaînes YouTube officielles, votes et staking du réseau Fetch.ai,
  nouvelles versions des logiciels de l'alliance, titres de presse, alertes, et résumés en français et en anglais par ASI:One.
- **Environ toutes les 2 heures :** un robot IA (Claude) lit aussi les comptes X officiels (X n'a pas de flux gratuit) et,
  deux fois par jour, écrit le point du jour. Ses étapes : `robot/INSTRUCTIONS.md`.
- **Alertes sur téléphone, gratuites :** installe l'app ntfy et abonne-toi à `radar-asi-alliance-alertes` (français) ou
  `radar-asi-alliance-alerts` (anglais). C'est GitHub qui les envoie.
- **La bible de l'écosystème :** l'onglet Écosystème présente chaque projet de l'alliance (produits, recherche, réseaux,
  programmes, projets de l'écosystème) avec ses liens et ses nouvelles, plus les archives complètes, avec recherche
  (`data/projects.json`, `data/archive.json`).
- **Pour bâtir dessus (gratuit, sans clé) :** `data/agent.json` (résumé pour agents et applis), flux RSS `data/feed-fr.xml`
  et `data/feed.xml`, tous les fichiers du dossier `data/`, et un agent Agentverse prêt à héberger dans `agent/`, qui répond
  dans ASI:One avec ces données. Merci de mettre un lien vers le Radar.
  S'il s'arrête un jour, tout le reste continue, et ASI:One écrit le point du jour à sa place.

**Licence.** Le code est sous licence MIT (fichier `LICENSE`) : on peut le réutiliser librement en gardant la mention
de l'auteur. Les nouvelles et citations appartiennent à leurs sources, toujours en lien.

**Avertissement.** Ce tableau de bord informe, il ne conseille pas d'acheter ou de vendre. Les cryptomonnaies sont
volatiles et tu peux perdre tout ton capital. Projet indépendant, non affilié à l'ASI Alliance, à Fetch.ai, à
SingularityNET, à CUDOS ni à ASI:One.
