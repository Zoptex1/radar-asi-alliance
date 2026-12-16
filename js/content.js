/* Radar ASI Alliance — contenu éditorial bilingue (fr / en).
   Le robot de mise à jour ne touche jamais ce fichier : il écrit seulement dans data/*.json.
   Pour ajouter une nouvelle vérifiée : ajoute un objet au début de NEWS (fr et en). */
window.RADAR = (function(){
var R = {};
R.VERSION = "3.1";
R.AS_OF_ISO = "2026-12-16";
R.AS_OF = {fr:"16 déc. 2026", en:"Dec 16, 2026"};
R.CONTRACT = "0xaea46A60368A7bD060eec7DF8CBa43b7EF41Ad85";
R.SUPPLY = {circ:2311508384, total:2714000000, ath:3.45, athDate:{fr:"28 mars 2024", en:"Mar 28, 2024"}, atl:0.00817, atlDate:{fr:"13 mars 2020", en:"Mar 13, 2020"}};
/* Relevé de secours si data/market.json manque (Binance, 16 déc. 2026, 02 h 40 UTC) */
R.SNAP = {price:0.0828, chg24:0.976, hi24:0.0853, lo24:0.0797, vol:4433255, generated_at:"2026-12-16T02:45:00Z"};
R.BITHUMB_END = Date.UTC(2027,0,7,6,0,0);
/* Adresses de soutien (dons en FET). Vides = section cachée. */
R.SUPPORT = {eth:"", native:"fetch1g88eaggrdf75phw0gew7424kptvv4a822phr3j"};
R.ASI_ONE = "https://asi1.ai";
R.SITE = "https://zoptex1.github.io/radar-asi-alliance/";
R.REPO = "https://github.com/Zoptex1/radar-asi-alliance";
/* Pseudo de l'agent du Radar sur Agentverse / ASI:One (ex. "@RadarASI"). Laisser null tant qu'il n'est pas en ligne. */
R.AGENT_HANDLE = "@asiallianceradar";
R.AGENT_URL = "https://asi1.ai/ai/agent1qtupt6zyuxpc32um8v7pdudls44wg3clhqeg2a4mhtfzuwva7y385ke0jkg";

R.TABS = [
 ["today",{fr:"Aujourd'hui",en:"Today"}],["learn",{fr:"Débuter",en:"Start here"}],["news",{fr:"Nouvelles",en:"News"}],
 ["voices",{fr:"Voix de l'alliance",en:"Alliance voices"}],["whales",{fr:"Baleines",en:"Whales"}],["book",{fr:"Carnet d'ordres",en:"Order book"}],["levier",{fr:"Levier",en:"Leverage"}],["compare",{fr:"Comparer",en:"Compare"}],
 ["calendar",{fr:"Calendrier",en:"Calendar"}],["chain",{fr:"ASI Chain",en:"ASI Chain"}],["alliance",{fr:"Alliance",en:"Alliance"}],
 ["token",{fr:"Jeton FET",en:"FET token"}],["risks",{fr:"Risques",en:"Risks"}],["resources",{fr:"Ressources",en:"Resources"}]
];

R.LEAD = {
 today:{fr:"Le point du jour, le prix et ce qui s'en vient, au même endroit.",en:"Today's briefing, the price and what's coming, in one place."},
 learn:{fr:"L'ASI Alliance et le jeton FET expliqués simplement, sans jargon.",en:"The ASI Alliance and the FET token explained simply, without jargon."},
 news:{fr:"Toutes les nouvelles au même endroit : comptes X et chaînes Telegram officiels, blogues, vidéos YouTube, votes du réseau, nouvelles versions des logiciels, médias et bourses, du plus récent au plus ancien.",en:"All the news in one place: official X accounts and Telegram channels, blogs, YouTube videos, network votes, new software versions, media and exchanges, newest first."},
 voices:{fr:"Ce que disent les dirigeants et les comptes officiels de l'alliance.",en:"What the alliance's leaders and official accounts are saying."},
 whales:{fr:"Les très gros ordres et mouvements de FET.",en:"The very large FET orders and transfers."},
 book:{fr:"Les ordres d'achat et de vente en attente pour FET/USDT sur Binance.",en:"Pending buy and sell orders for FET/USDT on Binance."},
 levier:{fr:"Les paris avec effet de levier sur le FET : qui parie à la hausse, qui parie à la baisse, et le risque de mouvements brusques.",en:"Leveraged bets on FET: who is betting up, who is betting down, and the risk of sudden moves."},
 compare:{fr:"Le FET comparé au Bitcoin, à l'Ethereum et aux autres jetons d'intelligence artificielle.",en:"FET compared with Bitcoin, Ethereum and other artificial-intelligence tokens."},
 calendar:{fr:"Ce qui s'en vient, et ce qui vient de se passer.",en:"What's coming up, and what just happened."},
 chain:{fr:"La blockchain de l'alliance, bâtie pour que les agents IA se paient entre eux.",en:"The alliance's blockchain, built so AI agents can pay each other."},
 alliance:{fr:"Qui dirige, qui fait partie du groupe, et ce que chacun fabrique.",en:"Who leads, who is in the group, and what each member builds."},
 token:{fr:"Offre, adresse officielle, staking, calculatrices et rareté du jeton.",en:"Supply, official address, staking, calculators and scarcity."},
 risks:{fr:"Ce qui peut mal tourner, dit franchement.",en:"What could go wrong, said plainly."},
 resources:{fr:"Sources officielles, outils, données et soutien au Radar.",en:"Official sources, tools, data and support for the Radar."}
};

R.WHY = {
 today:{fr:["Voir en 30 secondes où en est le FET: le point du jour, le prix, ce qui a bougé et ce qui s'en vient. C'est la page à ouvrir le matin.","Lis d'abord « Le point du jour ». Les variations montrent la tendance, les jauges montrent si le prix est haut ou bas dans sa fourchette, et « Santé des données » dit l'heure de chaque mise à jour."],
        en:["See where FET stands in 30 seconds: today's briefing, the price, what moved and what's next. This is the page to open in the morning.","Start with \"Today's briefing\". The changes show the trend, the gauges show whether the price is high or low in its range, and \"Data health\" gives the time of each update."]},
 learn:{fr:["Comprendre de zéro ce qu'est l'ASI Alliance, à quoi sert le jeton FET et pourquoi son prix bouge.","Ouvre les sections dans l'ordre, puis la FAQ. Un mot inconnu? Cherche-le dans le glossaire tout en bas."],
        en:["Understand from scratch what the ASI Alliance is, what the FET token is for and why its price moves.","Open the sections in order, then the FAQ. Unknown word? Look it up in the glossary at the bottom."]},
 news:{fr:["Ne rien manquer : chaque annonce officielle (X, Telegram, blogues), chaque article et chaque décision qui touche l'alliance ou le jeton, au même endroit, avec la source.","Filtre par source : X, Telegram, blogues, médias, vidéos, votes du réseau ou versions des logiciels (Dev). « Nouveau » montre ce qui est arrivé depuis ta dernière visite. Le site relit ses sources environ chaque heure, et les comptes X environ toutes les 2 heures; « Vérifié » veut dire écrit et sourcé à la main."],
        en:["Miss nothing: every official announcement (X, Telegram, blogs), every article and every decision affecting the alliance or the token, in one place, with the source.","Filter by source: X, Telegram, blogs, media, videos, network votes or software versions (Dev). \"New\" shows what arrived since your last visit. The site rereads its sources about every hour, and the X accounts about every 2 hours; \"Verified\" means written and sourced by hand."]},
 voices:{fr:["Suivre au même endroit Ben Goertzel, Humayun Sheikh et les comptes officiels de l'alliance, sans fouiller X, Substack ou YouTube.","Chaque publication est résumée en une phrase avec un lien vers l'original. Le robot les repère par recherche publique: certaines peuvent arriver avec quelques heures de retard."],
        en:["Follow Ben Goertzel, Humayun Sheikh and the alliance's official accounts in one place, without digging through X, Substack or YouTube.","Each post is summarised in one sentence with a link to the original. The robot finds them through public search, so some may arrive a few hours late."]},
 whales:{fr:["Repérer quand de très gros acteurs achètent, vendent ou déplacent du FET. Un gros transfert vers une bourse peut précéder une vente; un retrait peut signaler une mise de côté.","Regarde la direction des transferts et le solde net vers les bourses. Un seul mouvement ne veut rien dire: c'est la répétition qui compte."],
        en:["Spot when very large players buy, sell or move FET. A big transfer to an exchange can come before a sale; a withdrawal can signal holding.","Look at the direction of transfers and the net balance into exchanges. One move means little: repetition is what counts."]},
 book:{fr:["Voir les ordres déjà posés qui attendent d'être exécutés: les prix où des acheteurs et des vendeurs sont prêts à agir.","Le vert montre les offres d'achat (support), le rouge les offres de vente (résistance). Un gros « mur » peut freiner le prix, mais il peut être retiré à tout moment."],
        en:["See orders already placed and waiting to be filled: the prices where buyers and sellers are ready to act.","Green shows buy offers (support), red shows sell offers (resistance). A big \"wall\" can slow the price, but it can be pulled at any time."]},
 levier:{fr:["Voir si les traders empruntent beaucoup pour parier sur le FET. Quand trop de monde parie du même côté avec de l'argent emprunté, une petite variation peut forcer des fermetures en chaîne (liquidations) et faire bouger le prix très vite.","Le financement dit qui paie qui : positif, les paris à la hausse dominent; négatif, les paris à la baisse dominent. Les positions ouvertes montrent combien de levier est en jeu. « Calme » est la situation normale."],
        en:["See whether traders are borrowing heavily to bet on FET. When too many people bet the same way with borrowed money, a small move can force chain closures (liquidations) and move the price very fast.","Funding tells who pays whom: positive, bets on a rise dominate; negative, bets on a drop dominate. Open interest shows how much leverage is at stake. \"Calm\" is the normal situation."]},
 compare:{fr:["Savoir si un mouvement du FET vient du FET lui-même ou de tout le marché. Si tout baisse, ce n'est pas une mauvaise nouvelle propre au FET; si le FET baisse seul, il faut chercher pourquoi.","Les barres montrent la variation sur 7 jours, le FET est surligné. À droite de la ligne, ça monte; à gauche, ça baisse. La phrase « En clair » résume la comparaison."],
        en:["Know whether a FET move comes from FET itself or from the whole market. If everything falls, it is not bad news specific to FET; if FET falls alone, look for the reason.","The bars show the 7-day change, with FET highlighted. Right of the line means up; left means down. The \"In plain words\" sentence sums up the comparison."]},
 calendar:{fr:["Savoir à l'avance les dates qui peuvent faire bouger le prix: lancements, fins de retraits, déblocages de jetons.","Les dates en couleur chaude sont des échéances fermes. « À confirmer » veut dire que la date n'est pas officielle."],
        en:["Know in advance the dates that can move the price: launches, withdrawal deadlines, token unlocks.","Warm-coloured dates are firm deadlines. \"To be confirmed\" means the date is not official."]},
 chain:{fr:["Suivre ASI Chain, la blockchain que l'alliance construit pour que des agents IA se paient entre eux. Son succès peut donner une vraie utilité au FET.","Regarde l'étape en cours (testnet), ce qui manque encore et la date visée pour la version finale. Les retards sont la principale chose à surveiller."],
        en:["Follow ASI Chain, the blockchain the alliance is building so AI agents can pay each other. Its success can give FET real utility.","Check the current stage (testnet), what's still missing and the target date for the final version. Delays are the main thing to watch."]},
 alliance:{fr:["Savoir qui dirige l'alliance, qui en fait partie, qui l'a quittée et ce que chaque projet fabrique.","La chronologie montre comment on est arrivé ici. Les produits listés sont ceux dont l'usage réel peut nourrir la demande de FET."],
        en:["Know who runs the alliance, who is in it, who left and what each project builds.","The timeline shows how we got here. The products listed are those whose real use can drive demand for FET."]},
 token:{fr:["Connaître le jeton lui-même: offre, bourses, staking, rareté, et faire tes propres calculs.","Vérifie toujours l'adresse du contrat avant d'envoyer des fonds. Le staking se fait sur le réseau natif Fetch.ai, pas sur la version Ethereum du jeton."],
        en:["Know the token itself: supply, exchanges, staking, scarcity, and run your own numbers.","Always check the contract address before sending funds. Staking happens on the native Fetch.ai network, not on the Ethereum version of the token."]},
 risks:{fr:["Voir franchement ce qui peut mal tourner, pour ne pas être surpris. Un bon tableau de bord montre aussi les mauvaises nouvelles.","Chaque risque a une gravité et une explication. La liste anti-arnaques en bas te protège des pièges les plus courants."],
        en:["See plainly what could go wrong, so nothing catches you off guard. A good dashboard shows the bad news too.","Each risk has a severity and an explanation. The anti-scam list at the bottom protects you from the most common traps."]},
 resources:{fr:["Retrouver les sources officielles et les outils pour vérifier toi-même ce que dit ce tableau de bord.","Préfère toujours un lien officiel à un lien reçu en message. Cette page explique aussi d'où viennent les données et à quelle fréquence elles changent."],
        en:["Find the official sources and tools to check for yourself what this dashboard says.","Always prefer an official link to one received in a message. This page also explains where the data comes from and how often it changes."]}
};

R.TAGS = {sec:{fr:"Sécurité",en:"Security"},mkt:{fr:"Marché",en:"Market"},net:{fr:"Réseau",en:"Network"},agents:{fr:"Agents",en:"Agents"},alliance:{fr:"Alliance",en:"Alliance"},token:{fr:"Jeton",en:"Token"},misc:{fr:"Divers",en:"Other"}};
R.IMP = {pos:{fr:"Effet positif",en:"Positive",c:"var(--good)"},neg:{fr:"Effet négatif",en:"Negative",c:"var(--bad)"},neu:{fr:"Neutre",en:"Neutral",c:"var(--info)"},watch:{fr:"À surveiller",en:"Watch",c:"var(--warn)"},unk:{fr:"Non évalué",en:"Not rated",c:"var(--ink3)"}};

/* ---------- Nouvelles vérifiées (du plus récent au plus ancien) ---------- */
R.NEWS = [
 {d:"2026-12-15",tag:"agents",imp:"pos",src:[["Fetch.ai (X)","https://x.com/Fetch_ai"]],
  fr:{t:"Fetch.ai lance Athena, le mode « travail approfondi » d'ASI:One, sur Product Hunt le 17 déc.",s:"Athena fait de la recherche (web, nouvelles, articles scientifiques, données), de l'analyse (Python, SQL, modèles financiers) et produit des livrables. Un lancement public sur Product Hunt peut amener beaucoup de nouveaux utilisateurs à ASI:One."},
  en:{t:"Fetch.ai to launch Athena, ASI:One's deep-work mode, on Product Hunt on Dec 17",s:"Athena does research (web, news, academic papers, data), analysis (Python, SQL, financial modelling) and produces deliverables. A public Product Hunt launch could bring many new users to ASI:One."}},
 {d:"2026-12-14",tag:"mkt",imp:"watch",src:[["Blockchain.News","https://blockchain.news/news/20261214-price-prediction-fet-009-pivot-oversold-rsi-and-negative"]],
  fr:{t:"Le FET reste sous pression: indicateurs en zone de survente et financement négatif",s:"Autour de 0,08–0,09 $, l'indice RSI est très bas (≈ 23,5) et le taux de financement des contrats à terme sur Binance est négatif: plus de traders parient à la baisse qu'à la hausse. Le volume au comptant reste faible."},
  en:{t:"FET stays under pressure: oversold indicators and negative funding",s:"Around $0.08–0.09, the RSI is very low (≈ 23.5) and the funding rate on Binance futures is negative: more traders are betting on a drop than a rise. Spot volume remains light."}},
 {d:"2026-12-08",tag:"net",imp:"pos",src:[["CryptoNews","https://cryptonews.net/news/altcoins/33871131/"],["Bitrue","https://www.bitrue.com/blog/asi-chain-testnet-guide"],["TokenPost","https://www.tokenpost.com/news/investing/71749"]],
  fr:{t:"Le testnet public d'ASI Chain ouvre",s:"Bâtie avec SingularityNET et F1R3FLY, la blockchain blockDAG pour agents IA accepte maintenant contrats, nœuds et paiements de test. Les contrats MeTTa et les shards reliés viendront ensuite. Mainnet visé au 2e semestre 2027, sous réserve d'audits. Le FET a pourtant perdu 11 % en 24 h ce jour-là."},
  en:{t:"ASI Chain public testnet opens",s:"Built with SingularityNET and F1R3FLY, the blockDAG chain for AI agents now accepts test contracts, nodes and payments. MeTTa contracts and linked shards come later. Mainnet targeted for H2 2027, pending audits. FET still lost 11% in 24 hours that day."}},
 {d:"2026-12-08",tag:"agents",imp:"neu",src:[["CoinMarketCap","https://coinmarketcap.com/cmc-ai/artificial-superintelligence-alliance/latest-updates/"]],
  fr:{t:"Omega Hive ouvre en alpha, sur invitation",s:"Un espace de travail pour agents IA ouvre avec 100 places. Son déploiement sur ASI Chain est prévu au début de 2027."},
  en:{t:"Omega Hive opens in invite-only alpha",s:"An AI agent workspace opens with 100 seats. Its deployment on ASI Chain is planned for early 2027."}},
 {d:"2026-12-07",tag:"mkt",imp:"neg",src:[["Coinotag","https://en.coinotag.com/bithumb-delists-fetch-ai-fet-trading-ends-december-7"],["Wisevoter","https://wisevoter.com/world/2026/12/09/asi-alliance-opens-asi-chain-testnet"]],
  fr:{t:"Bithumb et Digital X cessent de supporter le FET",s:"Le trading s'arrête à Bithumb le 7 décembre; Digital X invoque des problèmes de sécurité non résolus. Des acheteurs coréens disparaissent. Retraits possibles jusqu'au 7 janvier 2027."},
  en:{t:"Bithumb and Digital X drop FET",s:"Trading ends on Bithumb on December 7; Digital X cites unresolved security concerns. Korean buyers drop out. Withdrawals remain open until January 7, 2027."}},
 {d:"2026-12-04",tag:"mkt",imp:"neg",src:[["PrimeXBT","https://primexbt.com/news/crypto-fear-and-greed-index-hits-record-low-of-4-after-bitcoin-sell-off/"],["Crypto Briefing","https://www.cryptobriefing.com/bitcoin-falls-below-41000-first-time-since-2024/"],["Forklog","https://forklog.com/en/bitcoin-rebounds-nearly-17-from-local-low-after-record-capitulation/"]],
  fr:{t:"Krach du marché crypto: le FET perd 18 % en une journée",s:"Le Bitcoin chute sous 50 000 $ puis touche environ 41 000 $; l'indice de peur atteint un plancher record et 21 des 100 plus grosses cryptos font un plus bas historique le même jour. Le FET passe d'environ 0,118 $ à 0,096 $ (données Binance). Ce recul vient du marché entier, pas d'une nouvelle propre à l'alliance."},
  en:{t:"Crypto market crash: FET loses 18% in a day",s:"Bitcoin falls below $50,000 then touches about $41,000; the fear index hits a record low and 21 of the top 100 cryptos set all-time lows the same day. FET drops from about $0.118 to $0.096 (Binance data). This came from the whole market, not from alliance news."}},
 {d:"2026-11-13",tag:"net",imp:"pos",src:[["CoinMarketCap","https://coinmarketcap.com/cmc-ai/artificial-superintelligence-alliance/latest-updates/"]],
  fr:{t:"Mise à jour du portefeuille ASI:Chain",s:"Le portefeuille gère plusieurs comptes, des fichiers de clés chiffrés et le passage de jetons vers le testnet."},
  en:{t:"ASI:Chain wallet update",s:"The wallet now handles multiple accounts, encrypted key files and bridging tokens to the testnet."}},
 {d:"2026-11-05",tag:"mkt",imp:"watch",src:[["Coinotag","https://en.coinotag.com/bithumb-delists-fetch-ai-fet-trading-ends-december-7"]],
  fr:{t:"Bithumb annonce le retrait du FET",s:"La bourse avait mis le FET sur sa liste d'avertissement le 21 septembre après les incidents de sécurité, puis prolongé son examen le 23 octobre avant de trancher."},
  en:{t:"Bithumb announces FET delisting",s:"The exchange had put FET on its warning list on September 21 after the security incidents, extended its review on October 23, then decided."}},
 {d:"2026-09-20",tag:"sec",imp:"neg",src:[["KuCoin","https://www.kucoin.com/news/flash/fetch-ai-releases-on-chain-attack-analysis-collaborates-with-singularitynet-to-deactivate-impacted-wallets-and-contracts"],["CryptoSlate","https://cryptoslate.com/?p=564447"],["MPost","https://mpost.io/key-compromise-behind-fetch-ai-linked-bridge-attack-drives-losses-to-16-77m/"]],
  fr:{t:"Faille du pont: environ 8,7 M FET retirés d'un convertisseur",s:"Cause: le vol de la clé de signature du serveur du pont SingularityNET (Ethereum–Cardano). L'attaquant a vidé un contrat de conversion (≈ 1,56 M$) et touché d'autres jetons. Fetch.ai dit que ses contrats principaux ne sont pas touchés; analyse préliminaire publiée, conversions AGIX vers FET en pause."},
  en:{t:"Bridge exploit: about 8.7M FET drained from a converter",s:"Cause: the theft of the SingularityNET bridge server's signing key (Ethereum–Cardano). The attacker emptied a conversion contract (≈ $1.56M) and hit other tokens. Fetch.ai says its core contracts were not affected; a preliminary analysis is out and AGIX-to-FET conversions are paused."}},
 {d:"2026-06-14",w:{fr:"mi-2026",en:"mid-2026"},tag:"agents",imp:"neu",src:[["Crypto Briefing","https://cryptobriefing.com/fetch-ai-agent-marketplace-3-million-agents/"],["Forkast","https://forkast.news/beyond-the-token-merger-analyzing-the-asi-alliances-decentralized-ai-stack/"]],
  fr:{t:"Agentverse revendique 2,7 à 3 M d'agents",s:"C'est un nombre d'agents enregistrés. Une vérification indépendante publiée début 2026 en donne une image plus modeste: l'usage actif compte plus que l'inscription."},
  en:{t:"Agentverse claims 2.7 to 3M agents",s:"That counts registered agents. An independent audit published in early 2026 paints a more modest picture: active use matters more than sign-ups."}},
 {d:"2026-05-20",tag:"agents",imp:"pos",src:[["Crypto Briefing","https://cryptobriefing.com/fetch-ai-agent-marketplace-3-million-agents/"]],
  fr:{t:"Agent Launch arrive sur BNB Chain",s:"Des agents IA peuvent créer et échanger leurs propres jetons. Plus de 150 000 agents y ont été déployés."},
  en:{t:"Agent Launch arrives on BNB Chain",s:"AI agents can create and trade their own tokens. Over 150,000 agents have been deployed there."}},
 {d:"2026-04-15",w:{fr:"avr. 2026",en:"Apr 2026"},tag:"net",imp:"pos",src:[["Datawallet","https://datawallet.com/crypto/artificial-superintelligence-alliance-asi-explained"]],
  fr:{t:"Partenariat Matterhorn pour attirer des développeurs",s:"Un environnement de développement conçu pour l'IA arrive sur ASI:Chain, avec l'objectif de 20 000 développeurs d'ici la fin de 2026."},
  en:{t:"Matterhorn partnership to attract developers",s:"An AI-first development environment comes to ASI:Chain, aiming for 20,000 developers by the end of 2026."}},
 {d:"2026-02-15",w:{fr:"févr. 2026",en:"Feb 2026"},tag:"agents",imp:"pos",src:[["ASI Alliance","https://superintelligence.io/the-asicreate-closed-alpha-building-the-future-of-decentralized-ai-one-agent-at-a-time"]],
  fr:{t:"ASI:Create entre en alpha fermée",s:"Plateforme visuelle pour construire et héberger des agents IA, avec calcul fourni par ASI:Cloud. Une bêta plus large doit suivre."},
  en:{t:"ASI:Create enters closed alpha",s:"A visual platform to build and host AI agents, with compute from ASI:Cloud. A wider beta is to follow."}},
 {d:"2026-01-15",tag:"agents",imp:"pos",src:[["SiliconANGLE","https://siliconangle.com/2026/01/15/fetch-ai-launches-fetchcoder-v2-help-developers-ship-autonomous-agents/"]],
  fr:{t:"FetchCoder V2 pour les développeurs",s:"Un outil qui aide à écrire et publier des agents autonomes, branché sur ASI:One et Agentverse."},
  en:{t:"FetchCoder V2 for developers",s:"A tool that helps write and ship autonomous agents, wired into ASI:One and Agentverse."}},
 {d:"2026-01-10",tag:"token",imp:"pos",src:[["DEV Community","https://dev.to/mrnasdog/fet-inflation-analysis-july-2026-capped-supply-burn-edges-out-the-drip-561j"]],
  fr:{t:"Premier rachat-destruction « Earn & Burn »",s:"Environ 5 M FET détruits. Le programme consacre environ 25 % des revenus de l'écosystème à racheter puis brûler du FET. Chiffres d'une analyse communautaire, à vérifier."},
  en:{t:"First \"Earn & Burn\" buyback",s:"About 5M FET burned. The programme puts about 25% of ecosystem revenue into buying back and burning FET. Figures from a community analysis, to be checked."}},
 {d:"2025-12-17",tag:"net",imp:"pos",src:[["BlockEden","https://blockeden.xyz/blog/2026/03/10/asi-alliance-chain-launch-decentralized-ai-mega-merger/"]],
  fr:{t:"ASI:Cloud sort de la bêta",s:"Le service de calcul GPU décentralisé (CUDOS et SingularityNET) passe en production; c'est aujourd'hui la principale source de revenus de l'alliance."},
  en:{t:"ASI:Cloud exits beta",s:"The decentralised GPU compute service (CUDOS and SingularityNET) goes to production; it is now the alliance's main revenue source."}},
 {d:"2025-12-12",tag:"mkt",imp:"pos",src:[["Binance Japan","https://www.binance.com/en-JP/support/announcement/55af5ced422f49dcadbf30c42467a896"]],
  fr:{t:"Binance Japon inscrit le FET",s:"Le FET devient échangeable au comptant, par conversion et par Binance Pay sur la filiale japonaise."},
  en:{t:"Binance Japan lists FET",s:"FET becomes tradable on spot, via Convert and Binance Pay on the Japanese subsidiary."}},
 {d:"2025-12-01",w:{fr:"déc. 2025",en:"Dec 2025"},tag:"agents",imp:"pos",src:[["BSC News","https://bsc.news/post/fetch-ai-agentic-shopping"]],
  fr:{t:"Paiements entre IA en USDC et en FET",s:"Les agents peuvent régler des achats en USDC ou en FET, et Agentverse devient compatible avec le protocole agent-à-agent de Google."},
  en:{t:"AI-to-AI payments in USDC and FET",s:"Agents can settle purchases in USDC or FET, and Agentverse becomes compatible with Google's agent-to-agent protocol."}},
 {d:"2025-11-19",tag:"agents",imp:"pos",src:[["VentureBeat","https://venturebeat.com/ai/the-google-search-of-ai-agents-fetch-launches-asi-one-and-business-tier-for"]],
  fr:{t:"ASI:One en bêta et lancement de Fetch Business",s:"ASI:One est un assistant personnel qui coordonne plusieurs agents. Fetch Business permet aux entreprises de faire vérifier leurs agents officiels."},
  en:{t:"ASI:One beta and Fetch Business launch",s:"ASI:One is a personal assistant that coordinates many agents. Fetch Business lets companies get their official agents verified."}},
 {d:"2025-11-13",tag:"net",imp:"pos",src:[["Yellow","https://yellow.com/news/artificial-superintelligence-alliance-unveils-devnet-for-ai-native-blockchain-applications"],["Robotics & Automation News","https://roboticsandautomationnews.com/2025/11/17/singularitynet-launches-asichain-devnet-and-hyperon-agi-framework-to-build-open-decentralised-ai-systems/96700/"]],
  fr:{t:"DevNet d'ASI:Chain et Hyperon Alpha 1 au Web Summit de Lisbonne",s:"Première phase publique du réseau (explorateur, faucet, portail) et premier jalon du cadre de recherche AGI Hyperon."},
  en:{t:"ASI:Chain DevNet and Hyperon Alpha 1 at Web Summit Lisbon",s:"First public phase of the network (explorer, faucet, portal) and first milestone of the Hyperon AGI research framework."}},
 {d:"2025-10-16",tag:"alliance",imp:"watch",src:[["BeInCrypto","https://beincrypto.com/fetch-ai-ceo-class-action-ocean-asi-alliance"],["Datawallet","https://datawallet.com/crypto/artificial-superintelligence-alliance-asi-explained"]],
  fr:{t:"Action en justice après le départ d'Ocean",s:"Le PDG de Fetch.ai a annoncé financer un recours pour les détenteurs lésés. Les sources se contredisent sur l'issue: Datawallet le dit non réglé à la mi-2026, d'autres parlent d'un règlement."},
  en:{t:"Legal action after Ocean's exit",s:"Fetch.ai's CEO said he would fund a suit for harmed holders. Sources disagree on the outcome: Datawallet says it was unresolved in mid-2026, others report a settlement."}},
 {d:"2025-10-09",tag:"alliance",imp:"neg",src:[["The Block","https://www.theblock.co/post/373977/ocean-protocol-withdraws-from-artificial-superintelligence-alliance"]],
  fr:{t:"Ocean Protocol quitte l'alliance",s:"La fondation Ocean retire ses administrateurs et suspend l'échange OCEAN contre FET. L'alliance dit que sa technologie n'est pas touchée."},
  en:{t:"Ocean Protocol leaves the alliance",s:"The Ocean foundation withdraws its directors and suspends OCEAN-to-FET swaps. The alliance says its technology is unaffected."}}
];

/* ---------- Calendrier (c = couleur) ---------- */
R.CAL = [
 {k:"up",iso:"2026-12-17T08:00:00Z",c:"var(--good)",fr:{w:"17 déc. 2026",t:"Lancement d'Athena (ASI:One) sur Product Hunt",p:"Fetch.ai présente le mode « travail approfondi » d'ASI:One au grand public.",b:"Annoncé"},en:{w:"Dec 17, 2026",t:"Athena (ASI:One) launches on Product Hunt",p:"Fetch.ai presents ASI:One's deep-work mode to a broad audience.",b:"Announced"}},
 {k:"up",c:"var(--warn)",fr:{w:"≈ 28 déc. 2026",t:"Déblocage mensuel de FET (migration AGIX)",p:"Environ 2,6 M FET se débloquaient le 28 juin 2026, et le calendrier semble mensuel. Vérifie sur Tokenomist.",b:"À confirmer"},en:{w:"≈ Dec 28, 2026",t:"Monthly FET unlock (AGIX migration)",p:"About 2.6M FET unlocked on June 28, 2026, and the schedule looks monthly. Check Tokenomist.",b:"To be confirmed"}},
 {k:"up",iso:"2027-01-07T06:00:00Z",c:"var(--bad)",fr:{w:"7 janv. 2027",t:"Fin des retraits de FET chez Bithumb",p:"15 h à Séoul, 1 h du matin à Toronto. Après, les FET restés là-bas ne pourront plus sortir.",b:"Date officielle"},en:{w:"Jan 7, 2027",t:"Bithumb FET withdrawals close",p:"3 pm in Seoul, 1 am in New York. After that, FET left there can no longer be withdrawn.",b:"Official"}},
 {k:"up",c:"var(--info)",fr:{w:"Début 2027",t:"Omega Hive sur ASI Chain",p:"Déploiement prévu de l'espace de travail pour agents.",b:"Prévu"},en:{w:"Early 2027",t:"Omega Hive on ASI Chain",p:"Planned deployment of the agent workspace.",b:"Planned"}},
 {k:"up",c:"var(--warn)",fr:{w:"Dès que publié",t:"Rapport final sur la faille du pont",p:"Une analyse préliminaire est sortie en septembre; pas de rapport final trouvé à ce jour.",b:"À confirmer"},en:{w:"When published",t:"Final bridge exploit report",p:"A preliminary analysis came out in September; no final report found so far.",b:"To be confirmed"}},
 {k:"up",c:"var(--info)",fr:{w:"Sans date",t:"Testnet 2 d'ASI Chain",p:"Doit relier les shards directement entre eux.",b:"Sans date"},en:{w:"No date",t:"ASI Chain Testnet 2",p:"Is meant to link shards directly to each other.",b:"No date"}},
 {k:"up",c:"var(--info)",fr:{w:"2e sem. 2027",t:"Mainnet d'ASI Chain",p:"Cible provisoire, sous réserve d'audits. Les objectifs précédents (fin 2026, début 2027) ont glissé.",b:"Provisoire"},en:{w:"H2 2027",t:"ASI Chain mainnet",p:"Tentative target, pending audits. Earlier targets (late 2026, early 2027) slipped.",b:"Tentative"}},
 {k:"past",c:"var(--good)",fr:{w:"8 déc. 2026",t:"Ouverture du testnet public d'ASI Chain",p:"Fait.",b:"Fait"},en:{w:"Dec 8, 2026",t:"ASI Chain public testnet opens",p:"Done.",b:"Done"}},
 {k:"past",c:"var(--ink3)",fr:{w:"7 déc. 2026",t:"Fin du trading du FET chez Bithumb",p:"Fait.",b:"Fait"},en:{w:"Dec 7, 2026",t:"FET trading ends on Bithumb",p:"Done.",b:"Done"}},
 {k:"past",c:"var(--ink3)",fr:{w:"4 déc. 2026",t:"Krach du marché crypto",p:"Peur record sur tout le marché.",b:"Fait"},en:{w:"Dec 4, 2026",t:"Crypto market crash",p:"Record fear across the market.",b:"Done"}}
];

/* ---------- ASI Chain ---------- */
R.CHAIN_CARDS = [
 {c:"var(--good)",fr:["En ligne","Testnet public","Ouvert le 8 décembre 2026: contrats, nœuds, portefeuille et faucet de jetons de test."],en:["Live","Public testnet","Open since December 8, 2026: contracts, nodes, wallet and test-token faucet."]},
 {c:"var(--warn)",fr:["Provisoire","Mainnet: 2e semestre 2027","Cible révisée, sous réserve d'audits."],en:["Tentative","Mainnet: H2 2027","Revised target, pending audits."]},
 {c:"var(--info)",fr:["Pas encore","Contrats MeTTa et shards reliés","Arrivent avec le Testnet 2."],en:["Not yet","MeTTa contracts and linked shards","Coming with Testnet 2."]},
 {c:"var(--bad)",fr:["Pas encore","Protection quantique","Promise avant le mainnet; rien sur le testnet actuel."],en:["Not yet","Quantum resistance","Promised before mainnet; nothing on the current testnet."]}
];
R.ROADMAP = [
 {c:"var(--good)",fr:["Fait","nov. 2025","DevNet public","Premier réseau d'essai ouvert aux développeurs."],en:["Done","Nov 2025","Public DevNet","First test network open to developers."]},
 {c:"var(--good)",fr:["Fait","8 déc. 2026","Testnet public","Plus proche des conditions réelles. Consensus CBC Casper (preuve d'enjeu)."],en:["Done","Dec 8, 2026","Public testnet","Closer to real conditions. CBC Casper consensus (proof of stake)."]},
 {c:"var(--info)",fr:["À venir","Sans date","Testnet 2","Communication directe entre shards."],en:["Next","No date","Testnet 2","Direct communication between shards."]},
 {c:"var(--warn)",fr:["À venir","2e sem. 2027","Mainnet","Production, sous réserve d'audits. Le FET doit devenir le jeton de frais."],en:["Next","H2 2027","Mainnet","Production, pending audits. FET is to become the fee token."]}
];
R.CHAIN_PLAIN = {
 fr:"<p>Une blockchain classique traite les transactions une par une, comme une seule caisse. ASI Chain est <b>découpée en « shards »</b>, plusieurs caisses qui travaillent en parallèle, chacune réglée pour son usage.</p><p>Elle est aussi <b>blockDAG</b>: plusieurs blocs peuvent être créés en même temps. Ses contrats s'écrivent en MeTTa, le langage de la recherche en IA de SingularityNET.</p><p>Au mainnet, le FET doit servir de jeton de frais du réseau: chaque transaction d'agent en consommerait un peu.</p>",
 en:"<p>A classic blockchain processes transactions one by one, like a single checkout. ASI Chain is <b>split into \"shards\"</b>, several checkouts working in parallel, each tuned for its use.</p><p>It is also a <b>blockDAG</b>: several blocks can be created at the same time. Its contracts are written in MeTTa, the language of SingularityNET's AI research.</p><p>At mainnet, FET is to be the network's fee token: every agent transaction would use a little.</p>"
};

/* ---------- Alliance ---------- */
R.MEMBERS = [
 {c:"var(--good)",fr:["Fetch.ai","Membre","Agents IA autonomes: Agentverse, ASI:One, uAgents, Fetch Business. Émetteur d'origine du jeton FET. Dirigé par Humayun Sheikh, président de l'alliance."],en:["Fetch.ai","Member","Autonomous AI agents: Agentverse, ASI:One, uAgents, Fetch Business. Original issuer of FET. Led by Humayun Sheikh, chairman of the alliance."]},
 {c:"var(--good)",fr:["SingularityNET","Membre","Marché de services d'IA et recherche vers l'AGI (Hyperon, MeTTa). Dirigé par Ben Goertzel, PDG de l'alliance. AGIX converti en FET à 0,43335."],en:["SingularityNET","Member","AI services marketplace and AGI research (Hyperon, MeTTa). Led by Ben Goertzel, CEO of the alliance. AGIX converted to FET at 0.43335."]},
 {c:"var(--good)",fr:["CUDOS","Membre","Calcul GPU décentralisé, cœur d'ASI:Cloud. A rejoint l'alliance en 2024 (Matt Hawkins, PDG)."],en:["CUDOS","Member","Decentralised GPU compute, the core of ASI:Cloud. Joined in 2024 (Matt Hawkins, CEO)."]},
 {c:"var(--bad)",fr:["Ocean Protocol","Parti le 9 oct. 2025","Données décentralisées. Conversion à 0,43323 FET par OCEAN avant son départ."],en:["Ocean Protocol","Left Oct 9, 2025","Decentralised data. Converted at 0.43323 FET per OCEAN before leaving."]}
];
R.GOV = [
 {fr:["Ben Goertzel","PDG de l'alliance, PDG et scientifique en chef de SingularityNET"],en:["Ben Goertzel","CEO of the alliance, CEO and chief scientist of SingularityNET"]},
 {fr:["Humayun Sheikh","Président de l'alliance, PDG de Fetch.ai"],en:["Humayun Sheikh","Chairman of the alliance, CEO of Fetch.ai"]},
 {fr:["Janet Adams","Directrice des opérations de SingularityNET, membre du conseil"],en:["Janet Adams","COO of SingularityNET, council member"]},
 {fr:["Matt Hawkins","PDG et fondateur de CUDOS"],en:["Matt Hawkins","CEO and founder of CUDOS"]},
 {fr:["Bruce Pon, Trent McConaghy","Ocean Protocol: partis avec la fondation en oct. 2025"],en:["Bruce Pon, Trent McConaghy","Ocean Protocol: left with the foundation in Oct 2025"]}
];
R.TIMELINE = [
 {c:"var(--accent)",src:[["Business Wire","https://www.businesswire.com/news/home/20240327003765/en/"]],fr:["27 mars 2024","L'alliance est annoncée","Fetch.ai, SingularityNET et Ocean annoncent la fusion de leurs jetons. Le FET touche 3,45 $ le lendemain."],en:["Mar 27, 2024","The alliance is announced","Fetch.ai, SingularityNET and Ocean announce their token merger. FET hits $3.45 the next day."]},
 {c:"var(--accent)",src:[["SingularityNET","https://medium.com/singularitynet/singularitynet-operations-h1-2024-update-380d629ff059"]],fr:["Avril 2024","Les détenteurs d'AGIX votent oui","Plus de 76 % pour la fusion, au-dessus du seuil de 65 %."],en:["April 2024","AGIX holders vote yes","Over 76% in favour, above the 65% threshold."]},
 {c:"var(--accent)",src:[["CoinDesk","https://www.coindesk.com/price/fetchai"]],fr:["Juin–juil. 2024","La fusion se concrétise","AGIX et OCEAN deviennent du FET (0,433350 et 0,433226)."],en:["Jun–Jul 2024","The merger happens","AGIX and OCEAN become FET (0.433350 and 0.433226)."]},
 {c:"var(--accent)",src:[["ASI Alliance","https://superintelligence.io/about/team"]],fr:["Automne 2024","CUDOS rejoint l'alliance","Le calcul GPU décentralisé s'ajoute."],en:["Autumn 2024","CUDOS joins","Decentralised GPU compute is added."]},
 {c:"var(--info)",src:[["The Block","https://www.theblock.co/amp/post/343216/fetch-ai-asi-alliance-launch-web3-native-llm-agentic-ai"]],fr:["2025","ASI-1 Mini et ASI:Train","Premier modèle de langage de l'alliance, puis des modèles spécialisés."],en:["2025","ASI-1 Mini and ASI:Train","The alliance's first language model, then specialised models."]},
 {c:"var(--bad)",src:[["The Block","https://www.theblock.co/post/373977/ocean-protocol-withdraws-from-artificial-superintelligence-alliance"]],fr:["9 oct. 2025","Ocean quitte","Premier choc de confiance."],en:["Oct 9, 2025","Ocean leaves","The first confidence shock."]},
 {c:"var(--info)",src:[["Yellow","https://yellow.com/news/artificial-superintelligence-alliance-unveils-devnet-for-ai-native-blockchain-applications"]],fr:["Nov.–déc. 2025","DevNet, Hyperon, ASI:One, ASI:Cloud","Réseau d'essai, cadre AGI, assistant en bêta, calcul en production."],en:["Nov–Dec 2025","DevNet, Hyperon, ASI:One, ASI:Cloud","Test network, AGI framework, assistant beta, compute in production."]},
 {c:"var(--info)",src:[["Datawallet","https://datawallet.com/crypto/artificial-superintelligence-alliance-asi-explained"]],fr:["Janv.–mai 2026","Rareté et agents","Rachats-destructions, FetchCoder V2, ASI:Create, Matterhorn, Agent Launch."],en:["Jan–May 2026","Scarcity and agents","Buybacks, FetchCoder V2, ASI:Create, Matterhorn, Agent Launch."]},
 {c:"var(--bad)",src:[["CryptoSlate","https://cryptoslate.com/?p=564447"]],fr:["19–20 sept. 2026","Faille du pont","Une clé volée vide un convertisseur; conversions AGIX suspendues."],en:["Sep 19–20, 2026","Bridge exploit","A stolen key drains a converter; AGIX conversions paused."]},
 {c:"var(--warn)",src:[["Bitrue","https://www.bitrue.com/blog/asi-chain-testnet-guide"]],fr:["4–8 déc. 2026","Krach, Bithumb, testnet","Peur record sur le marché, retrait de Bithumb, puis ouverture du testnet."],en:["Dec 4–8, 2026","Crash, Bithumb, testnet","Record market fear, Bithumb delisting, then the testnet opens."]}
];
R.STACK = [
 {fr:["ASI:One","Assistant IA qui orchestre des agents; mode Athena pour le travail approfondi.","Utilisateurs actifs"],en:["ASI:One","AI assistant that orchestrates agents; Athena mode for deep work.","Active users"]},
 {fr:["Agentverse","Annuaire et hébergement d'agents.","Agents réellement actifs"],en:["Agentverse","Agent directory and hosting.","Truly active agents"]},
 {fr:["uAgents / FetchCoder","Outils pour écrire et publier un agent.","Développeurs actifs"],en:["uAgents / FetchCoder","Tools to write and publish an agent.","Active developers"]},
 {fr:["Fetch Business","Vérification des agents officiels des marques.","Marques inscrites"],en:["Fetch Business","Verification of brands' official agents.","Brands signed up"]},
 {fr:["ASI:Cloud","Calcul GPU décentralisé, principal moteur de revenus.","Revenus, utilisation"],en:["ASI:Cloud","Decentralised GPU compute, main revenue engine.","Revenue, utilisation"]},
 {fr:["ASI:Create / ASI:Train","Construire des agents, entraîner des modèles spécialisés.","Passage en bêta ouverte"],en:["ASI:Create / ASI:Train","Build agents, train specialised models.","Move to open beta"]},
 {fr:["Hyperon / MeTTa","Cadre de recherche open source vers l'AGI (SingularityNET).","Jalons de recherche"],en:["Hyperon / MeTTa","Open-source AGI research framework (SingularityNET).","Research milestones"]},
 {fr:["Omega Hive","Espace de travail pour agents, en alpha sur invitation.","Ouverture plus large"],en:["Omega Hive","Agent workspace, invite-only alpha.","Wider opening"]},
 {fr:["ASI Chain","Blockchain L1 blockDAG pour agents, en testnet.","Testnet 2, date du mainnet"],en:["ASI Chain","L1 blockDAG chain for agents, on testnet.","Testnet 2, mainnet date"]}
];

/* ---------- Voix : personnes et comptes ---------- */
R.PEOPLE = [
 {id:"ben",name:"Ben Goertzel",role:{fr:"PDG de l'ASI Alliance et de SingularityNET",en:"CEO of the ASI Alliance and SingularityNET"},links:[["X","https://x.com/bengoertzel"],["Substack","https://bengoertzel.substack.com"],["Site","https://goertzel.org"]]},
 {id:"humayun",name:"Humayun Sheikh",role:{fr:"Président de l'alliance, PDG de Fetch.ai",en:"Alliance chairman, CEO of Fetch.ai"},links:[["X","https://x.com/HMsheikh4"]]},
 {id:"janet",name:"Janet Adams",role:{fr:"COO de SingularityNET, conseil de l'alliance",en:"COO of SingularityNET, alliance council"},links:[["Équipe / Team","https://superintelligence.io/about/team"]]},
 {id:"matt",name:"Matt Hawkins",role:{fr:"PDG de CUDOS",en:"CEO of CUDOS"},links:[["CUDOS","https://cudos.org"]]}
];
R.ACCOUNTS = [
 ["asi","ASI Alliance","https://x.com/ASI_Alliance"],["fetch","Fetch.ai","https://x.com/Fetch_ai"],["snet","SingularityNET","https://x.com/SingularityNET"],
 ["trueagi","TrueAGI","https://x.com/true_agi"],["sophia","SophiaVerse","https://x.com/SophiaVerse_AI"],["sfi","Singularity Finance","https://x.com/Singularity_Fi"],
 ["cudos","ASI:Cloud (CUDOS)","https://x.com/CUDOS_"],["asione","ASI:One","https://x.com/asi1_official"],["agentverse","Agentverse","https://x.com/Agentverse_ai"],
 ["tgsnet","SingularityNET Announcements (Telegram)","https://t.me/snetann"],["tgfetch","Fetch.ai Announcements (Telegram)","https://t.me/Fetch_AI_Announcements"],["tgcudos","ASI:Cloud Announcements (Telegram)","https://t.me/CUDOSAnnouncement"],["tg","ASI Alliance (Telegram)","https://t.me/ASI_Alliance"]
];
/* Sources suivies par le robot (affichées dans Nouvelles) */
R.TG_CHANNELS = [["snetann","SingularityNET Announcements"],["Fetch_AI_Announcements","Fetch.ai Announcements"],["CUDOSAnnouncement","ASI:Cloud (CUDOS) Announcements"]];
R.X_ACCOUNTS = [["ASI_Alliance","ASI Alliance"],["SingularityNET","SingularityNET"],["Fetch_ai","Fetch.ai"],["CUDOS_","ASI:Cloud (CUDOS)"],["asi1_official","ASI:One"],["Agentverse_ai","Agentverse"],["bengoertzel","Ben Goertzel"],["HMsheikh4","Humayun Sheikh"],["true_agi","TrueAGI"],["Singularity_Fi","Singularity Finance"],["SophiaVerse_AI","SophiaVerse"]];
R.NTFY = {fr:"radar-asi-alliance-alertes",en:"radar-asi-alliance-alerts"};
R.YT_CHANNELS = [["UC4Ifwf-4s7OHl4ycAUtuxrQ","ASI Alliance","yt-asi"],["UCbTE8vfz5zuEK5uRnc2yjrw","SingularityNET","yt-snet"],["UCrEQK_X2Vm1kCtftlRoodXA","Fetch.ai","yt-fetch"],["UCbS48Q09D5xMDCVX0T_OeCw","ASI:Cloud (CUDOS)","yt-cudos"]];
R.DEV_REPOS = [["fetchai/fetchd",{fr:"Réseau Fetch.ai (nœuds)",en:"Fetch.ai network (nodes)"}],["fetchai/uAgents",{fr:"uAgents",en:"uAgents"}],["asi-alliance/asi-chain",{fr:"ASI Chain",en:"ASI Chain"}],["F1R3FLY-io/f1r3fly",{fr:"F1R3FLY (ASI Chain)",en:"F1R3FLY (ASI Chain)"}],["trueagi-io/hyperon-experimental",{fr:"Hyperon et MeTTa",en:"Hyperon and MeTTa"}],["singnet/snet-daemon",{fr:"Plateforme SingularityNET",en:"SingularityNET platform"}]];
R.WEB_SOURCES = [["asi-blog",{fr:"Blogue de l'ASI Alliance",en:"ASI Alliance blog"},"https://superintelligence.io/blog/"],["snet-blog",{fr:"Blogue de SingularityNET",en:"SingularityNET blog"},"https://singularitynet.io/blog/"],["substack",{fr:"Substack de Ben Goertzel",en:"Ben Goertzel's Substack"},"https://bengoertzel.substack.com"]];
R.WHO = {ben:"Ben Goertzel",humayun:"Humayun Sheikh",janet:"Janet Adams",matt:"Matt Hawkins",asi:"ASI Alliance",fetch:"Fetch.ai",snet:"SingularityNET",cudos:"CUDOS",trueagi:"TrueAGI",other:"—"};

/* ---------- Jeton ---------- */
R.TOKEN_ID = [
 {fr:["Symbole","FET (le changement vers « ASI » n'a jamais été complété)"],en:["Ticker","FET (the switch to \"ASI\" was never completed)"]},
 {fr:["Offre maximale","≈ 2,714 milliards de FET, plafonnée"],en:["Max supply","≈ 2.714 billion FET, capped"]},
 {fr:["Plus haut historique","3,45 $ le 28 mars 2024"],en:["All-time high","$3.45 on Mar 28, 2024"]},
 {fr:["Plus bas historique","0,00817 $ le 13 mars 2020"],en:["All-time low","$0.00817 on Mar 13, 2020"]},
 {fr:["Réseaux","Ethereum (ERC-20), réseau natif Fetch.ai (Cosmos), copies sur BNB Chain et Cardano"],en:["Networks","Ethereum (ERC-20), native Fetch.ai network (Cosmos), copies on BNB Chain and Cardano"]},
 {fr:["Décimales","18"],en:["Decimals","18"]},
 {fr:["À quoi il sert","Frais et dépôts d'agents, staking, gouvernance, paiements entre agents (avec l'USDC). À terme, jeton de frais d'ASI Chain."],en:["What it's for","Agent fees and deposits, staking, governance, agent-to-agent payments (alongside USDC). Later, ASI Chain's fee token."]}
];
R.STAKING = [
 {fr:["Rendement estimé","≈ 7 % par an (StakingRewards, déc. 2026), non garanti"],en:["Estimated yield","≈ 7% a year (StakingRewards, Dec 2026), not guaranteed"]},
 {fr:["Part du jeton misée","≈ 23,5 %"],en:["Share staked","≈ 23.5%"]},
 {fr:["Validateurs actifs","71"],en:["Active validators","71"]},
 {fr:["Délai de retrait","21 jours sans rendement ni échange possible"],en:["Unbonding","21 days with no yield and no trading"]},
 {fr:["Pénalités (slashing)","Si un validateur triche ou tombe en panne, une partie des mises déléguées peut être détruite"],en:["Slashing","If a validator cheats or goes down, part of the delegated stake can be destroyed"]},
 {fr:["Outil officiel","Portefeuille ASI Alliance (extension Chrome ou Firefox)"],en:["Official tool","ASI Alliance Wallet (Chrome or Firefox extension)"]}
];
R.SCARCITY = [
 {fr:["Earn & Burn","≈ 25 % des revenus de l'écosystème servent à racheter et détruire du FET (analyse communautaire)."],en:["Earn & Burn","≈ 25% of ecosystem revenue buys back and burns FET (community analysis)."]},
 {fr:["Déblocages","FET réservés à la migration AGIX libérés par petits lots, ≈ 2,6 M par mois selon les relevés de juin."],en:["Unlocks","FET reserved for the AGIX migration released in small batches, ≈ 2.6M a month per June data."]},
 {fr:["Inflation du protocole","Aucune: offre plafonnée."],en:["Protocol inflation","None: capped supply."]}
];

/* ---------- Risques ---------- */
R.RISKS = [
 {c:"var(--bad)",fr:["Élevé","Marché crypto en peur extrême","L'indice de peur est autour de 5–6 sur 100 depuis le krach du 4 décembre. Quand tout le marché vend, même les bonnes nouvelles ne suffisent pas.","alternative.me, PrimeXBT"],en:["High","Crypto market in extreme fear","The fear index has sat around 5–6 out of 100 since the December 4 crash. When the whole market sells, even good news isn't enough.","alternative.me, PrimeXBT"]},
 {c:"var(--bad)",fr:["Élevé","Liquidité et délistages","Bithumb et Digital X ont retiré le FET. Moins de bourses, c'est moins d'acheteurs et plus de volatilité.","Coinotag"],en:["High","Liquidity and delistings","Bithumb and Digital X dropped FET. Fewer exchanges means fewer buyers and more volatility.","Coinotag"]},
 {c:"var(--bad)",fr:["Élevé","Sécurité des ponts","Une clé volée a suffi à vider un convertisseur en septembre. Évite ponts et conversions pendant une pause annoncée.","CryptoSlate, KuCoin"],en:["High","Bridge security","One stolen key was enough to drain a converter in September. Avoid bridges and conversions during an announced pause.","CryptoSlate, KuCoin"]},
 {c:"var(--warn)",fr:["Moyen","Usage réel versus chiffres annoncés","Les millions d'agents sont des inscriptions; une vérification indépendante est plus prudente. Sans paiements réels en FET, la demande ne suit pas.","Forkast"],en:["Medium","Real use versus headline numbers","The millions of agents are sign-ups; an independent audit is more cautious. Without real FET payments, demand doesn't follow.","Forkast"]},
 {c:"var(--warn)",fr:["Moyen","Retards techniques","Le mainnet visé pour fin 2026 ou début 2027 est maintenant prévu au 2e semestre 2027.","CryptoNews"],en:["Medium","Technical delays","The mainnet once aimed at late 2026 or early 2027 is now planned for H2 2027.","CryptoNews"]},
 {c:"var(--warn)",fr:["Moyen","Cohésion de l'alliance","Ocean est parti; l'issue de l'action en justice n'est pas claire selon les sources.","Datawallet, BlockEden"],en:["Medium","Alliance cohesion","Ocean left; sources disagree on the outcome of the legal action.","Datawallet, BlockEden"]},
 {c:"var(--warn)",fr:["Moyen","Dilution par les déblocages","Des FET se débloquent chaque mois. Peu à la fois, mais constant.","Tokenomist"],en:["Medium","Dilution from unlocks","FET unlocks every month. Small each time, but steady.","Tokenomist"]},
 {c:"var(--info)",fr:["Général","Volatilité et levier","Le FET est à environ 97 % sous son sommet. Le levier amplifie les mouvements dans les deux sens.","Binance"],en:["General","Volatility and leverage","FET is about 97% below its peak. Leverage amplifies moves both ways.","Binance"]}
];
R.SCAMS = {
 fr:["Personne de l'alliance ne te demandera ta phrase secrète (seed) ni tes clés privées.","Méfie-toi des « airdrops », « récupérations » ou offres de conversion reçues par message.","Vérifie l'adresse du contrat FET (onglet Jeton FET) avant d'ajouter le jeton ou d'envoyer des fonds.","Ne signe jamais une transaction que tu ne comprends pas.","Un compte qui promet des gains garantis est une arnaque.","Après la faille de septembre, attends l'annonce officielle avant toute conversion AGIX vers FET.","Ce Radar ne te demandera jamais d'argent ni de connexion à ton portefeuille."],
 en:["Nobody from the alliance will ever ask for your seed phrase or private keys.","Beware of \"airdrops\", \"recovery\" or swap offers received by message.","Check the FET contract address (FET token tab) before adding the token or sending funds.","Never sign a transaction you don't understand.","An account promising guaranteed gains is a scam.","After the September exploit, wait for the official announcement before any AGIX-to-FET conversion.","This Radar will never ask you for money or to connect your wallet."]
};

/* ---------- Baleines : contexte de secours ---------- */
R.WHALE_CTX = {asOf:{fr:"15 déc. 2026, 23 h 10 UTC",en:"Dec 15, 2026, 23:10 UTC"},src:["Coinglass","https://www.coinglass.com/exchange-netflow/FET"]};

/* ---------- Liens ---------- */
R.LINKS = [
 ["off",{fr:"Site de l'alliance",en:"Alliance website"},"superintelligence.io","https://superintelligence.io"],
 ["off",{fr:"Documentation de l'alliance",en:"Alliance docs"},"docs.superintelligence.io","https://docs.superintelligence.io/"],
 ["off",{fr:"ASI:One",en:"ASI:One"},"asi1.ai","https://asi1.ai"],
 ["off",{fr:"Documentation ASI Chain",en:"ASI Chain docs"},"docs.asichain.io","https://docs.asichain.io/explorer/usage/"],
 ["off",{fr:"Portefeuille du testnet",en:"Testnet wallet"},"wallet.testnet.asichain.io","https://wallet.testnet.asichain.io"],
 ["off",{fr:"Agentverse",en:"Agentverse"},"docs.agentverse.ai","https://docs.agentverse.ai/documentation/getting-started/overview"],
 ["off",{fr:"ASI:Cloud",en:"ASI:Cloud"},"cudos.org","https://cudos.org"],
 ["off",{fr:"Guide de staking",en:"Staking guide"},"network.fetch.ai","https://network.fetch.ai/docs/guides/network/how-to-stake"],
 ["off",{fr:"Forum de la communauté",en:"Community forum"},"community.superintelligence.io","https://community.superintelligence.io"],
 ["mkt",{fr:"Prix et marchés",en:"Prices and markets"},"CoinGecko","https://www.coingecko.com/en/coins/fetch"],
 ["mkt",{fr:"Actualités et analyses",en:"News and analysis"},"CoinMarketCap","https://coinmarketcap.com/cmc-ai/artificial-superintelligence-alliance/latest-updates/"],
 ["mkt",{fr:"Flux vers les bourses",en:"Exchange flows"},"Coinglass","https://www.coinglass.com/exchange-netflow/FET"],
 ["mkt",{fr:"Échanges sur Uniswap",en:"Uniswap trades"},"DEX Screener","https://dexscreener.com/ethereum/0xaea46A60368A7bD060eec7DF8CBa43b7EF41Ad85"],
 ["chain",{fr:"Jeton FET sur Ethereum",en:"FET on Ethereum"},"Etherscan","https://etherscan.io/token/0xaea46A60368A7bD060eec7DF8CBa43b7EF41Ad85"],
 ["chain",{fr:"Transferts étiquetés",en:"Labelled transfers"},"Blockscout","https://eth.blockscout.com/token/0xaea46A60368A7bD060eec7DF8CBa43b7EF41Ad85"],
 ["chain",{fr:"Déblocages et destructions",en:"Unlocks and burns"},"Tokenomist","https://www.tokenomist.ai/fetch-ai/burn"],
 ["chain",{fr:"Rendement du staking",en:"Staking yield"},"StakingRewards","https://www.stakingrewards.com/asset/fetch-ai"]
];
R.LINKGROUP = {off:{fr:"Officiel",en:"Official"},mkt:{fr:"Marché",en:"Market"},chain:{fr:"Chaîne",en:"On-chain"}};

/* ---------- ASI:One : questions suggérées par onglet ---------- */
R.ASK = {
 today:{fr:["Quelles sont les nouvelles les plus importantes sur l'ASI Alliance et le jeton FET cette semaine?","Pourquoi le prix du FET a-t-il baissé en décembre 2026?"],en:["What are the most important ASI Alliance and FET token news this week?","Why did the FET price fall in December 2026?"]},
 learn:{fr:["Explique-moi simplement ce qu'est l'ASI Alliance et à quoi sert le jeton FET.","Quelle est la différence entre Fetch.ai, SingularityNET et CUDOS?"],en:["Explain simply what the ASI Alliance is and what the FET token is for.","What is the difference between Fetch.ai, SingularityNET and CUDOS?"]},
 news:{fr:["Résume les annonces récentes de Fetch.ai, SingularityNET et de l'ASI Alliance.","Qu'est-ce qu'Athena dans ASI:One et à quoi ça sert?"],en:["Summarise the recent announcements from Fetch.ai, SingularityNET and the ASI Alliance.","What is Athena in ASI:One and what is it for?"]},
 voices:{fr:["Quelles sont les idées principales de Ben Goertzel sur une AGI bénéfique et décentralisée?","Quelle est la vision de Humayun Sheikh pour les agents IA de Fetch.ai?"],en:["What are Ben Goertzel's main ideas about beneficial, decentralised AGI?","What is Humayun Sheikh's vision for Fetch.ai's AI agents?"]},
 whales:{fr:["Comment interpréter des transferts de FET vers les bourses?","Qu'est-ce qu'un teneur de marché comme Wintermute et pourquoi déplace-t-il des jetons?"],en:["How should I read FET transfers into exchanges?","What is a market maker like Wintermute and why does it move tokens?"]},
 levier:{fr:["Qu'est-ce que le taux de financement des contrats perpétuels et comment l'interpréter?","Comment des liquidations en chaîne peuvent-elles faire bouger le prix d'une crypto très vite?"],en:["What is the funding rate of perpetual contracts and how should I read it?","How can chains of liquidations move a crypto's price very fast?"]},
 compare:{fr:["Comment se compare le FET aux autres jetons d'IA comme TAO ou RENDER?","Pourquoi les cryptos d'IA bougent-elles souvent ensemble?"],en:["How does FET compare with other AI tokens like TAO or RENDER?","Why do AI cryptos often move together?"]},
 book:{fr:["Comment lire un carnet d'ordres et repérer un mur de vente?","Qu'est-ce que l'écart (spread) et pourquoi c'est important?"],en:["How do I read an order book and spot a sell wall?","What is the spread and why does it matter?"]},
 calendar:{fr:["Quelles sont les prochaines étapes d'ASI Chain avant le mainnet?","Quand se terminent les retraits de FET sur Bithumb?"],en:["What are ASI Chain's next steps before mainnet?","When do FET withdrawals close on Bithumb?"]},
 chain:{fr:["Qu'est-ce qu'ASI Chain et en quoi est-elle différente d'Ethereum?","Comment essayer le testnet d'ASI Chain sans risque?"],en:["What is ASI Chain and how is it different from Ethereum?","How can I try the ASI Chain testnet safely?"]},
 alliance:{fr:["Qui dirige l'ASI Alliance et comment fonctionne sa gouvernance?","Pourquoi Ocean Protocol a-t-il quitté l'alliance?"],en:["Who runs the ASI Alliance and how does its governance work?","Why did Ocean Protocol leave the alliance?"]},
 token:{fr:["Comment staker mes FET de façon sécuritaire avec le portefeuille ASI Alliance?","Combien de FET existe-t-il et quel est le calendrier des déblocages?"],en:["How do I stake my FET safely with the ASI Alliance Wallet?","How many FET exist and what is the unlock schedule?"]},
 risks:{fr:["Quels sont les principaux risques du jeton FET en ce moment?","Comment éviter les arnaques autour du FET?"],en:["What are the main risks for the FET token right now?","How do I avoid scams around FET?"]},
 resources:{fr:["Où trouver les annonces officielles de l'ASI Alliance?","Comment vérifier l'adresse officielle du contrat FET?"],en:["Where do I find official ASI Alliance announcements?","How do I verify the official FET contract address?"]}
};

/* ---------- Guide Débuter ---------- */
R.GUIDE = {
 fr:[
 ["En 30 secondes",true,"<p>Aujourd'hui, l'intelligence artificielle appartient surtout à quelques géantes. L'<b>ASI Alliance</b> regroupe des projets qui veulent bâtir une IA <b>ouverte, que personne ne contrôle seul</b>, où des programmes d'IA (les « agents ») se trouvent, travaillent ensemble et se paient entre eux.</p><p>Le <b>FET</b> est la monnaie de ce monde: on s'en sert pour payer, sécuriser le réseau et voter. Son prix monte quand plus de gens en veulent et baisse quand plus de gens en vendent.</p>"],
 ["Pourquoi l'alliance existe",false,"<p>Trois projets bâtissaient chacun un coin de la même idée: <b>Fetch.ai</b> (agents autonomes), <b>SingularityNET</b> (services d'IA et recherche vers l'AGI) et <b>Ocean Protocol</b> (données). En 2024, ils ont fusionné leurs jetons. CUDOS (calcul GPU) les a rejoints; Ocean est parti en octobre 2025.</p><p>Le but affiché: arriver à une intelligence artificielle générale (AGI) de façon ouverte et décentralisée, puis à une superintelligence bénéfique.</p>"],
 ["Qu'est-ce qu'un agent IA?",false,"<p>Un agent est un petit programme d'IA qui agit pour toi: réserver, comparer, surveiller. <b>Agentverse</b> est l'annuaire où les agents se trouvent et se paient. <b>ASI:One</b> est la porte d'entrée pour les humains: tu demandes, il appelle les bons agents. Son mode <b>Athena</b> fait du travail approfondi (recherche, analyse, livrables).</p>"],
 ["À quoi sert le jeton FET?",false,"<p>• <b>Payer</b> des frais et déposer une garantie pour des agents.<br>• <b>Staker</b>: confier ses FET à un validateur contre ≈ 7 % par an.<br>• <b>Voter</b> sur l'avenir du protocole.<br>• <b>Payer entre agents</b>, avec l'USDC.</p><p>À terme, le FET doit devenir le <b>jeton de frais d'ASI Chain</b>: chaque transaction d'agent en consommerait un peu. Cette partie n'existe encore qu'en testnet.</p>"],
 ["Comment l'argent circule",false,"<p>L'idée: plus d'agents utiles, plus d'utilisateurs, plus de paiements, plus de demande de FET. Le programme <b>Earn &amp; Burn</b> consacre environ 25 % des revenus de l'écosystème à racheter et détruire du FET.</p><p>Le point faible: les chiffres d'usage sont surtout des inscriptions et des phases de test. La preuve viendra des paiements réels.</p>"],
 ["Pourquoi le prix bouge",false,"<p>• <b>Le marché crypto global</b>: quand le Bitcoin chute, presque tout chute (comme le 4 décembre 2026).<br>• <b>Les nouvelles</b>: lancements, incidents, départs.<br>• <b>Les bourses</b>: une inscription ajoute des acheteurs, un retrait en enlève.<br>• <b>Les baleines</b>: un gros vendeur fait baisser le prix.<br>• <b>Les déblocages</b>: de nouveaux FET arrivent.<br>• <b>Le levier</b>: amplifie tout.</p>"],
 ["Comment lire ce tableau de bord",false,"<p>Chaque onglet commence par « À quoi ça sert » et « Comment le lire ». Le bouton <b>ASI:One</b> en bas à droite te propose des questions toutes prêtes à poser à l'IA officielle de l'écosystème.</p>"],
 ["Ce que ce tableau de bord ne fait pas",false,"<p>Il ne prédit pas le prix, ne dit pas quand acheter ou vendre et ne voit pas les ordres cachés. Il montre ce qui est public et vérifiable, le plus clairement possible.</p>"]],
 en:[
 ["In 30 seconds",true,"<p>Today, artificial intelligence mostly belongs to a few giants. The <b>ASI Alliance</b> brings together projects that want to build AI that is <b>open and controlled by no one alone</b>, where AI programs (\"agents\") find each other, work together and pay each other.</p><p><b>FET</b> is the currency of that world: it pays, secures the network and votes. Its price rises when more people want it and falls when more people sell.</p>"],
 ["Why the alliance exists",false,"<p>Three projects were each building one corner of the same idea: <b>Fetch.ai</b> (autonomous agents), <b>SingularityNET</b> (AI services and AGI research) and <b>Ocean Protocol</b> (data). In 2024 they merged their tokens. CUDOS (GPU compute) joined; Ocean left in October 2025.</p><p>The stated goal: reach artificial general intelligence (AGI) in an open, decentralised way, then beneficial superintelligence.</p>"],
 ["What is an AI agent?",false,"<p>An agent is a small AI program that acts for you: booking, comparing, monitoring. <b>Agentverse</b> is the directory where agents find and pay each other. <b>ASI:One</b> is the front door for humans: you ask, it calls the right agents. Its <b>Athena</b> mode does deep work (research, analysis, deliverables).</p>"],
 ["What is FET for?",false,"<p>• <b>Paying</b> fees and deposits for agents.<br>• <b>Staking</b>: delegating FET to a validator for ≈ 7% a year.<br>• <b>Voting</b> on the protocol's future.<br>• <b>Agent-to-agent payments</b>, alongside USDC.</p><p>Later, FET is to become <b>ASI Chain's fee token</b>: every agent transaction would use a little. That part only exists on testnet so far.</p>"],
 ["How the money flows",false,"<p>The idea: more useful agents, more users, more payments, more demand for FET. The <b>Earn &amp; Burn</b> programme puts about 25% of ecosystem revenue into buying back and burning FET.</p><p>The weak spot: usage numbers are mostly sign-ups and test phases. Proof will come from real payments.</p>"],
 ["Why the price moves",false,"<p>• <b>The whole crypto market</b>: when Bitcoin drops, almost everything drops (as on December 4, 2026).<br>• <b>News</b>: launches, incidents, departures.<br>• <b>Exchanges</b>: a listing adds buyers, a delisting removes them.<br>• <b>Whales</b>: a big seller pushes the price down.<br>• <b>Unlocks</b>: new FET reaches the market.<br>• <b>Leverage</b>: amplifies everything.</p>"],
 ["How to read this dashboard",false,"<p>Each tab opens with \"What it's for\" and \"How to read it\". The <b>ASI:One</b> button at the bottom right offers ready-made questions to ask the ecosystem's official AI.</p>"],
 ["What this dashboard does not do",false,"<p>It doesn't predict the price, doesn't say when to buy or sell and can't see hidden orders. It shows what is public and verifiable, as clearly as possible.</p>"]]
};

/* ---------- FAQ ---------- */
R.FAQ = {
 fr:[
 ["Le FET et l'ASI, c'est la même chose?","Oui. Le jeton s'échange toujours sous le symbole FET; le changement de symbole vers ASI n'a jamais été complété. Beaucoup de sites l'affichent sous le nom « Artificial Superintelligence Alliance »."],
 ["Qu'est-il arrivé à mes AGIX et OCEAN?","Ils ont été convertis en FET aux taux 0,433350 (AGIX) et 0,433226 (OCEAN). Les conversions AGIX vers FET sont en pause depuis la faille de septembre: attends l'annonce officielle. Ocean a quitté l'alliance et suspendu l'échange OCEAN contre FET."],
 ["Mes FET sont-ils touchés par la faille de septembre?","La faille visait un contrat de conversion, grâce à une clé volée du pont SingularityNET. Fetch.ai dit que ses contrats principaux ne sont pas touchés. Des FET dans ton propre portefeuille ou sur une bourse ne sont pas concernés par cette faille précise. Ne signe aucune transaction de « récupération » reçue par message."],
 ["J'ai des FET chez Bithumb, je fais quoi?","Retire-les avant le 7 janvier 2027, 15 h heure de Séoul (1 h du matin à Toronto), vers ton propre portefeuille ou une autre bourse. Après, ils resteront bloqués là-bas."],
 ["Pourquoi le prix baisse malgré de bonnes nouvelles?","Parce que le marché crypto entier est en peur extrême depuis le krach du 4 décembre, que deux bourses coréennes ont retiré le FET et que plus de jetons entrent sur les bourses qu'il n'en sort. Une bonne nouvelle agit sur des semaines, la peur du marché sur des jours."],
 ["Comment staker mes FET?","Avec le portefeuille ASI Alliance, sur le réseau natif Fetch.ai: choisis un validateur et délègue. Compte 21 jours pour récupérer tes jetons, et garde un peu de FET pour les frais. Suis seulement le guide officiel."],
 ["Qu'est-ce qu'ASI:One?","L'assistant IA de Fetch.ai, conçu pour coordonner des agents. Tu peux lui poser des questions comme à un chatbot. Le bouton ASI:One de ce Radar copie une question prête à l'emploi et ouvre ASI:One."],
 ["Ce site est-il officiel?","Non. Le Radar est un tableau de bord communautaire indépendant, sans lien avec l'ASI Alliance, Fetch.ai, SingularityNET ou CUDOS. Il cite ses sources pour que tu puisses tout vérifier."],
 ["D'où viennent les données et à quelle fréquence?","Prix, historique et carnet d'ordres: Binance. Flux vers les bourses: Coinglass. Transferts: Blockscout. Nouvelles et publications: recherche publique. Un robot met tout à jour plusieurs fois par jour; chaque bloc affiche l'heure de sa dernière mise à jour."],
 ["Comment être averti des grosses nouvelles?","En haut de « Aujourd'hui », le bandeau Alertes montre ce que le robot a repéré : gros mouvement de prix, gros dépôt de FET sur une bourse, levier extrême, annonce officielle, date importante le lendemain. Pour les annonces officielles à la minute près, active aussi les notifications des comptes X et des chaînes Telegram officiels listés dans « Nouvelles »."]],
 en:[
 ["Are FET and ASI the same thing?","Yes. The token still trades under the FET ticker; the switch to ASI was never completed. Many sites list it as \"Artificial Superintelligence Alliance\"."],
 ["What happened to my AGIX and OCEAN?","They were converted to FET at 0.433350 (AGIX) and 0.433226 (OCEAN). AGIX-to-FET conversions have been paused since the September exploit: wait for the official announcement. Ocean left the alliance and suspended OCEAN-to-FET swaps."],
 ["Is my FET affected by the September exploit?","The exploit hit a conversion contract, using a stolen SingularityNET bridge key. Fetch.ai says its core contracts are not affected. FET in your own wallet or on an exchange is not concerned by this specific exploit. Never sign a \"recovery\" transaction received by message."],
 ["I have FET on Bithumb, what do I do?","Withdraw it before January 7, 2027, 3 pm Seoul time (1 am in New York), to your own wallet or another exchange. After that it will stay stuck there."],
 ["Why is the price falling despite good news?","Because the whole crypto market has been in extreme fear since the December 4 crash, two Korean exchanges dropped FET and more tokens are flowing into exchanges than out. Good news works over weeks; market fear works over days."],
 ["How do I stake my FET?","With the ASI Alliance Wallet, on the native Fetch.ai network: pick a validator and delegate. Allow 21 days to get your tokens back, and keep a little FET for fees. Follow only the official guide."],
 ["What is ASI:One?","Fetch.ai's AI assistant, built to coordinate agents. You can ask it questions like any chatbot. This Radar's ASI:One button copies a ready-made question and opens ASI:One."],
 ["Is this site official?","No. The Radar is an independent community dashboard, not affiliated with the ASI Alliance, Fetch.ai, SingularityNET or CUDOS. It cites its sources so you can check everything."],
 ["Where does the data come from, and how often?","Price, history and order book: Binance. Exchange flows: Coinglass. Transfers: Blockscout. News and posts: public search. A robot updates everything several times a day; each block shows the time of its last update."],
 ["How do I get warned about big news?","At the top of \"Today\", the Alerts box shows what the robot spotted: big price move, large FET deposit on an exchange, extreme leverage, official announcement, important date the next day. For official announcements to the minute, also turn on notifications for the official X accounts and Telegram channels listed under \"News\"."]]
};

/* ---------- Glossaire ---------- */
R.GLOSSARY = {
 fr:[["Agent IA","Programme d'IA qui accomplit des tâches seul."],["AGI","Intelligence artificielle générale: capable de presque tout ce que fait un humain."],["ASI","Superintelligence artificielle, au-delà de l'humain; aussi le nom d'usage de l'alliance."],["ASI:One","Assistant IA de Fetch.ai qui coordonne des agents."],["Athena","Mode « travail approfondi » d'ASI:One: recherche, analyse, livrables."],["Blockchain","Registre public et partagé que personne ne peut modifier en secret."],["blockDAG","Blockchain où plusieurs blocs peuvent naître en même temps."],["Shard","Morceau d'une blockchain qui traite une partie du travail en parallèle."],["MeTTa","Langage de l'alliance pour les contrats et la recherche en IA."],["Devnet / Testnet / Mainnet","Réseau d'essai pour développeurs / réseau de test réaliste / réseau final avec vraie valeur."],["Validateur","Opérateur qui vérifie les transactions et sécurise le réseau."],["Staking","Verrouiller des jetons pour sécuriser le réseau, contre des récompenses."],["Délégation","Staker en confiant ses jetons à un validateur."],["Unbonding","Délai (21 jours ici) avant de récupérer des jetons misés."],["Slashing","Pénalité qui détruit une partie des mises si un validateur triche."],["Gas / frais","Petite somme payée pour qu'une transaction soit traitée."],["ERC-20","Standard des jetons sur Ethereum."],["Pont (bridge)","Outil qui fait passer des jetons d'une blockchain à une autre; cible fréquente de piratage."],["Convertisseur","Contrat qui échange un jeton contre un autre."],["Délistage","Retrait d'un jeton d'une bourse."],["Carnet d'ordres","Liste des ordres d'achat et de vente en attente."],["Ordre limite","Ordre posé à un prix précis, qui attend."],["Mur","Très gros ordre limite qui peut freiner le prix."],["Écart (spread)","Différence entre le meilleur prix d'achat et de vente."],["Liquidité","Facilité à acheter ou vendre sans faire bouger le prix."],["Baleine","Détenteur ou trader très gros."],["Teneur de marché","Firme qui place des ordres des deux côtés pour fournir de la liquidité (ex.: Wintermute)."],["Flux net","Entrées moins sorties de jetons sur les bourses."],["Capitalisation","Prix × jetons en circulation."],["FDV","Prix × offre totale, comme si tout circulait."],["Déblocage","Libération programmée de jetons verrouillés."],["Brûlage (burn)","Destruction définitive de jetons."],["Futures perpétuels","Contrats pour parier sur le prix avec levier."],["Taux de financement","Paiement entre acheteurs et vendeurs de futures; négatif = les vendeurs dominent."],["Indice de peur et d'avidité","Mesure de l'humeur du marché crypto, de 0 (peur extrême) à 100 (avidité extrême)."],["RSI","Indicateur de vitesse du prix; sous 30 = « survente »."],["Phrase secrète (seed)","Mots qui donnent accès à ton portefeuille. Ne jamais partager."],["DYOR","« Do your own research »: vérifie par toi-même."],["Contrat perpétuel", "Pari sur le prix d'une crypto sans date de fin, souvent avec de l'argent emprunté."],["Effet de levier", "Emprunter pour parier plus gros que sa mise. Les gains et les pertes sont multipliés."],["Positions ouvertes", "Valeur totale des paris à levier encore en cours (en anglais: open interest)."],["Liquidation", "Fermeture forcée d'un pari à levier quand la perte dépasse la mise. Des liquidations en chaîne accélèrent les mouvements."],["Short squeeze", "Remontée rapide qui force les parieurs à la baisse à racheter, ce qui fait encore monter le prix."]],
 en:[["AI agent","An AI program that completes tasks on its own."],["AGI","Artificial general intelligence: able to do almost anything a human can."],["ASI","Artificial superintelligence, beyond human level; also the alliance's short name."],["ASI:One","Fetch.ai's AI assistant that coordinates agents."],["Athena","ASI:One's deep-work mode: research, analysis, deliverables."],["Blockchain","A public, shared ledger no one can secretly change."],["blockDAG","A blockchain where several blocks can be created at once."],["Shard","A slice of a blockchain that handles part of the work in parallel."],["MeTTa","The alliance's language for contracts and AI research."],["Devnet / Testnet / Mainnet","Developer test network / realistic test network / final network with real value."],["Validator","An operator who verifies transactions and secures the network."],["Staking","Locking tokens to secure the network, in exchange for rewards."],["Delegation","Staking by entrusting your tokens to a validator."],["Unbonding","The delay (21 days here) before staked tokens come back."],["Slashing","A penalty that destroys part of the stake if a validator cheats."],["Gas / fees","A small amount paid to get a transaction processed."],["ERC-20","The token standard on Ethereum."],["Bridge","A tool that moves tokens between blockchains; a frequent hacking target."],["Converter","A contract that swaps one token for another."],["Delisting","Removal of a token from an exchange."],["Order book","The list of pending buy and sell orders."],["Limit order","An order placed at a set price, waiting to be filled."],["Wall","A very large limit order that can slow the price."],["Spread","The gap between the best buy and sell prices."],["Liquidity","How easily you can buy or sell without moving the price."],["Whale","A very large holder or trader."],["Market maker","A firm that places orders on both sides to provide liquidity (e.g. Wintermute)."],["Net flow","Tokens flowing into exchanges minus tokens flowing out."],["Market cap","Price × circulating tokens."],["FDV","Price × total supply, as if everything circulated."],["Unlock","A scheduled release of locked tokens."],["Burn","Permanent destruction of tokens."],["Perpetual futures","Contracts to bet on the price with leverage."],["Funding rate","A payment between futures buyers and sellers; negative = sellers dominate."],["Fear & Greed Index","A gauge of crypto market mood, from 0 (extreme fear) to 100 (extreme greed)."],["RSI","A price-momentum indicator; under 30 = \"oversold\"."],["Seed phrase","Words that unlock your wallet. Never share them."],["DYOR","\"Do your own research\"."],["Perpetual contract", "A bet on a crypto's price with no end date, often with borrowed money."],["Leverage", "Borrowing to bet more than your stake. Gains and losses are multiplied."],["Open interest", "The total value of leveraged bets still open."],["Liquidation", "The forced closing of a leveraged bet when the loss exceeds the stake. Chains of liquidations speed up moves."],["Short squeeze", "A fast rise that forces those betting on a drop to buy back, pushing the price even higher."]]
};
return R;
})();
