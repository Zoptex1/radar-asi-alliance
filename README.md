# ASI Alliance Radar · Radar ASI Alliance

**Live site:** https://zoptex1.github.io/radar-asi-alliance/

*[Français plus bas](#français)*

A free, independent community dashboard for the ASI Alliance (Fetch.ai, SingularityNET, CUDOS) and the FET token.
Everything in one place, explained simply, in English and French: live price, every official post on X and Telegram,
press headlines, leverage, comparison with other AI tokens, whale transfers and alerts.

The page opens in English, or in French if your phone or browser is set to French. The EN/FR button switches anytime.

## How it works
- **Live, in your browser:** price, order book and large trades (Binance, CoinGecko).
- **About every 15 minutes, on its own (GitHub Actions):** price and history, leverage (Gate, KuCoin, MEXC),
  comparison (Binance), on-chain transfers (Blockscout), official Telegram announcements, press headlines
  (Google News) and automatic alerts. Script: `gh/update.py`, checks: `robot/tools.py`.
- **About every 4 hours:** an AI robot (Claude) also reads the official X accounts and blogs, then writes the
  English and French summaries and the daily briefing.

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
- **Environ toutes les 15 minutes, tout seul :** chiffres, levier, gros transferts, annonces Telegram officielles,
  titres de presse et alertes.
- **Environ toutes les 4 heures :** un robot IA (Claude) lit aussi les comptes X officiels et les blogues, puis écrit
  les résumés en français et en anglais et le point du jour.

**Avertissement.** Ce tableau de bord informe, il ne conseille pas d'acheter ou de vendre. Les cryptomonnaies sont
volatiles et tu peux perdre tout ton capital. Projet indépendant, non affilié à l'ASI Alliance, à Fetch.ai, à
SingularityNET, à CUDOS ni à ASI:One.
