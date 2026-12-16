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
  twice a day writes the daily briefing and the phone alerts. Its steps: `robot/INSTRUCTIONS.md`. If it ever
  stops, everything else keeps running, and ASI:One writes the daily briefing instead.

## Disclaimer
This dashboard informs; it does not advise buying or selling. Crypto is volatile and you can lose all your capital.
Check every piece of information at its source. Independent community project, not affiliated with the ASI Alliance,
Fetch.ai, SingularityNET, CUDOS or ASI:One. QR code library `js/qrcode.js` by Kazuhiko Arase (MIT licence).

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
  deux fois par jour, écrit le point du jour et envoie les alertes sur téléphone. Ses étapes : `robot/INSTRUCTIONS.md`.
  S'il s'arrête un jour, tout le reste continue, et ASI:One écrit le point du jour à sa place.

**Avertissement.** Ce tableau de bord informe, il ne conseille pas d'acheter ou de vendre. Les cryptomonnaies sont
volatiles et tu peux perdre tout ton capital. Projet indépendant, non affilié à l'ASI Alliance, à Fetch.ai, à
SingularityNET, à CUDOS ni à ASI:One.
