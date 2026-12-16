# Radar ASI Alliance

Tableau de bord communautaire et indépendant sur l'ASI Alliance (Fetch.ai, SingularityNET, CUDOS) et le jeton FET.
Tout au même endroit, expliqué simplement, en français et en anglais : prix en direct, nouvelles de toutes les sources
officielles (X, Telegram, blogues), presse, levier, comparaison avec les autres jetons d'IA, gros transferts et alertes.

**Le site :** https://zoptex1.github.io/radar-asi-alliance/

## Comment ça marche
- **En direct, dans ton navigateur :** le prix, le carnet d'ordres et les gros ordres (Binance, CoinGecko).
- **Environ toutes les 15 minutes, tout seul (GitHub Actions) :** prix et historique, levier (Gate, KuCoin, MEXC),
  comparaison (Binance), gros transferts on-chain (Blockscout), annonces des chaînes Telegram officielles,
  titres de presse (Google Actualités), alertes automatiques. Script : `gh/update.py`, vérifications : `robot/tools.py`.
- **Environ toutes les 4 heures :** un robot IA (Claude) lit aussi les comptes X officiels et les blogues, puis écrit
  les résumés en français et en anglais et le point du jour.

## Avertissement
Ce tableau de bord informe, il ne conseille pas d'acheter ou de vendre. Les cryptomonnaies sont volatiles et tu peux
perdre tout ton capital. Vérifie chaque information à sa source.

Projet communautaire indépendant, non affilié à l'ASI Alliance, à Fetch.ai, à SingularityNET, à CUDOS ni à ASI:One.
La bibliothèque de codes QR `js/qrcode.js` est de Kazuhiko Arase (licence MIT).
