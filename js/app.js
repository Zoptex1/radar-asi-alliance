(function(){
"use strict";
var R=window.RADAR;
/* ============================ LANGUE ============================ */
var LANG=(function(){try{var s=localStorage.getItem("radar_lang");if(s==="fr"||s==="en")return s}catch(e){}return /^fr/i.test(navigator.language||"")?"fr":"en"})();
function L(o){if(o==null)return "";if(typeof o!=="object")return String(o);return o[LANG]!=null?o[LANG]:(o.fr!=null?o.fr:(o.en!=null?o.en:""))}
var T={
fr:{why_a:"À quoi ça sert",why_b:"Comment le lire",live:"En direct",updated:"Mis à jour",ago_now:"à l'instant",ago_min:"il y a {n} min",ago_h:"il y a {n} h",ago_d:"il y a {n} j",in_d:"dans {n} j",
 brief:"Le point du jour",brief_watch:"À surveiller",brief_ai:"Rédigé automatiquement par une IA ({m}) à partir des sources citées. Ce n'est pas un conseil financier.",brief_arch:"Points précédents",brief_none:"Le premier point du jour arrive avec le prochain passage du robot.",
 risk_liq:"RISQUE DE LIQUIDITÉ",bithumb_banner:"Bithumb (Corée) a arrêté le trading du FET le 7 déc. Retraits possibles jusqu'au 7 janv. 2027, 15 h à Séoul (1 h à Toronto).",
 price_live:"Prix en direct (Binance FET/USDT et CoinGecko).",price_robot:"Prix relevé sur Binance par le robot {t}. Le direct à la seconde fonctionne quand la page est hébergée sur un site web.",price_snap:"Dernier prix connu (Binance).",live_links:"Prix à la seconde :",
 cur:"Devise",chart_var:"Variation sur la période: {v}",chart_none:"Graphique indisponible pour l'instant.",chart_live_only:"Le graphique sur 24 h demande le mode direct.",
 r24:"Écart 24 h",r30:"Écart 30 jours",ess:"L'essentiel",
 k_mcap:"Capitalisation",k_mcap_n:"Prix × offre en circulation",k_fdv:"Valeur diluée (FDV)",k_fdv_n:"Si toute l'offre circulait",k_vol:"Volume 24 h",k_vol_bn:"Sur Binance (FET/USDT)",k_vol_all:"Tous marchés",k_circ:"En circulation",k_circ_n:"{p} % de l'offre maximale",k_ath:"Distance du sommet",k_ath_n:"Sommet 3,45 $ ({d})",k_fng:"Humeur du marché crypto",k_fng_n:"Indice de peur et d'avidité (marché entier)",
 fng:{"Extreme Fear":"Peur extrême","Fear":"Peur","Neutral":"Neutre","Greed":"Avidité","Extreme Greed":"Avidité extrême"},
 next:"Prochaines dates",latest_news:"Dernières nouvelles",latest_voices:"Ils ont dit",see_all:"Tout voir",
 supply:"Offre du jeton",supply_sub:"Part du FET déjà en circulation",supply_in:"En circulation",supply_out:"Pas encore en circulation",
 markets:"Où le FET se négocie",markets_sub:"Principales bourses, par volume",markets_none:"Le détail par bourse s'affiche en mode direct. Liste complète sur CoinGecko.",
 health:"Santé des données",health_sub:"L'heure de chaque mise à jour",h_price:"Prix",h_hist:"Historique des prix",h_brief:"Point du jour",h_news:"Nouvelles automatiques",h_voices:"Voix de l'alliance",h_whales:"Transferts on-chain",h_book:"Carnet d'ordres",h_flow:"Flux vers les bourses",h_edit:"Chronique vérifiée",h_none:"Pas encore",h_live:"En direct",h_asof:"À jour au {d}",robot_note:"Un robot met les données à jour 2 fois par jour (matin et soir), tout seul.",robot_note_gh:"Le prix bouge en direct. Les chiffres, les annonces Telegram et les titres de presse se mettent à jour tout seuls environ chaque heure; le point du jour 2 fois par jour et les publications X environ toutes les 2 heures.",
 guide:"Le guide",faq:"Questions fréquentes",glossary:"Glossaire",gl_search:"Chercher un mot…",gl_none:"Aucun mot trouvé.",
 asi_title:"Poser une question à ASI:One",asi_lead:"ASI:One est l'assistant IA de Fetch.ai. Choisis une question ou écris la tienne : ASI:One s'ouvre et y répond tout de suite, avec une recherche web. Pas besoin de compte pour essayer.",asi_own:"Ou écris ta propre question",asi_own_ph:"Ta question sur l'ASI Alliance ou le FET…",asi_open:"Poser à ASI:One ↗",asi_copied:"Question copiée. Colle-la dans ASI:One.",asi_nocopy:"Copie la question à la main, puis colle-la dans ASI:One.",asi_athena:"Nouveau: Athena, le mode « travail approfondi » d'ASI:One, arrive sur Product Hunt le 17 décembre.",asi_indep:"Le Radar est indépendant d'ASI:One et de Fetch.ai.",asi_btn:"Demander à ASI:One",src_video:"Vidéos",src_gov:"Votes",src_dev:"Dev",gov_t:"Vote #{id} sur le réseau Fetch.ai : {t}",gov_voting:"Vote en cours jusqu'au {d}. Oui : {y}.",gov_passed:"Adoptée le {d}.",gov_rejected:"Rejetée le {d}.",gov_other:"Statut : {s} ({d}).",gov_end:"Fin du vote #{id} sur le réseau Fetch.ai : {t}",dev_t:"{l} : nouvelle version {v}",dev_pre:"préversion",c_auto:"Automatique",net_title:"Votes et mises à jour du réseau",net_sub:"Lus automatiquement chaque heure : votes du réseau Fetch.ai et nouvelles versions des logiciels de l'alliance",net_bonded:"FET stakés",net_share:"≈ {p} % de l'offre totale",net_apr:"Rendement estimé",net_apr_n:"Par an, avant la commission du validateur (souvent 5 à 10 % des gains). Non garanti.",net_infl:"Inflation du réseau",net_infl_n:"Nouveaux FET créés chaque année sur le réseau natif pour payer le staking",net_read:"Calculé sur le réseau Fetch.ai {t}",al_phone:"📲 Reçois ces alertes sur ton téléphone, gratuitement : installe l'app <b>ntfy</b> (Google Play ou App Store), puis abonne-toi au sujet {t}.",k_stk:"Staking (rendement estimé)",k_stk_n:"{b} M FET stakés · avant commission",k_vote:"Votes du réseau",k_vote_on:"{n} vote(s) en cours",k_vote_none:"Aucun vote en cours",k_vote_last:"Dernier : proposition #{id}",net_val:"Validateurs actifs",net_val_n:"Nœuds qui valident le réseau et reçoivent les délégations",net_votes:"Derniers votes",net_dev:"Dernières versions des logiciels",net_how:"Les détenteurs qui stakent leurs FET votent sur les changements du réseau (mises à jour, paramètres). Une nouvelle version du logiciel des nœuds peut corriger une faille de sécurité.",w_flow_calc:"Calculé par le Radar : transferts de 100 000 FET et plus sur Ethereum vers ou depuis une bourse connue, relevé {t}",w_flow_since:"Depuis le {d}",w_d7:"7 jours",h_yt:"Vidéos YouTube",h_gov:"Votes du réseau",h_dev:"Versions des logiciels",srcs_yt:"Chaînes YouTube officielles",srcs_net:"Réseau et développement",srcs_gov:"Votes du réseau Fetch.ai",share_btn:"Partager",share_foot:"Le Radar t'est utile ? Partage-le",share_text:"Toutes les nouvelles de l'ASI Alliance et du FET sur une seule page gratuite : X, Telegram, blogues, prix, baleines, levier. Sans connexion, sans pub.",share_copied:"Lien copié : colle-le où tu veux.",close:"Fermer",
 n_search:"Chercher…",n_all:"Tout",n_auto:"Auto",n_ver:"Vérifié",n_more:"Voir plus",n_none_t:"Rien ne correspond",n_none:"Essaie un autre filtre.",n_tags:"Tous",
 n_robot_ok:"VEILLE AUTOMATIQUE",n_robot_old:"VEILLE EN RETARD",n_robot_txt:"Dernier passage du robot {t}. Il ajoute les nouvelles repérées et les résume en français et en anglais.",n_robot_old_txt:" Le robot n'est pas passé depuis plus de 8 h.",n_robot_none:"VEILLE AUTOMATIQUE EN ROUTE",n_robot_none_txt:"La chronique vérifiée ci-dessous est à jour au {d}. Le robot ajoute les nouvelles automatiques à chaque passage.",
 v_people:"Les dirigeants",v_feed:"Leurs dernières prises de parole",v_all:"Tous",v_official:"Comptes officiels",v_accounts:"Suivre les comptes officiels",v_note:"Le robot repère les publications par recherche publique et les résume en une phrase, avec un lien vers l'original. X ne permet pas de lire les fils gratuitement par robot: certaines publications peuvent manquer ou arriver en retard.",v_none:"Aucune publication pour ce filtre.",
 plat:{x:"X",substack:"Substack",youtube:"YouTube",blog:"Blogue",news:"Entrevue",linkedin:"LinkedIn",telegram:"Telegram"},
 w_live:"Gros ordres sur Binance",w_live_sub:"Transactions réellement exécutées, en direct",w_thr:"Seuil",w_buy:"Achats agressifs",w_sell:"Ventes agressives",w_n:"{n} transactions analysées",w_wait_t:"Mode direct requis",w_wait:"Les gros ordres en temps réel s'affichent quand la page est hébergée sur un site web. En attendant, regarde les transferts on-chain ci-dessous.",w_none_t:"Aucun gros ordre pour l'instant",w_none:"Baisse le seuil ou attends.",buy:"ACHAT",sell:"VENTE",
 w_chain:"Gros transferts on-chain",w_chain_sub:"FET sur Ethereum, adresses étiquetées publiquement (Blockscout)",w_chain_note:"Échantillon relevé {t}: les transferts d'au moins {m} FET vus pendant les dernières minutes avant le passage du robot.",w_chain_none_t:"Aucun gros transfert dans le dernier échantillon",w_chain_none:"Rien au-dessus du seuil pendant la fenêtre lue.",
 w_when:"Quand",w_type:"Type",w_route:"De → vers",
 kinds:{to_exchange:"Vers une bourse",from_exchange:"Sortie d'une bourse",exchange_internal:"Interne à une bourse",exchange_to_exchange:"Entre bourses",from_market_maker:"D'un teneur de marché",to_market_maker:"Vers un teneur de marché",wallet_to_wallet:"Entre portefeuilles",mint_burn:"Création ou destruction"},
 w_flow:"Flux net vers les bourses",w_flow_sub:"Coinglass, relevé {t}",w_d1:"Dernières 24 h",w_d30:"30 jours",w_dep:"Dépôts",w_wd:"Retraits",w_days:"Jours d'entrée nette",w_flow_read:"Positif = plus de FET entrent sur les bourses qu'il n'en sort, donc plus de jetons prêts à être vendus.",
 w_how:"Comment interpréter",w_how_txt:"<p><b>Vers une bourse:</b> les jetons sont prêts à être vendus. Pression de vente possible, pas certaine.</p><p><b>Sortie d'une bourse:</b> souvent une mise de côté (portefeuille personnel, staking).</p><p><b>Teneur de marché</b> (ex.: Wintermute): fournit de la liquidité aux bourses; ses mouvements ne sont pas des paris directionnels.</p><p><b>Interne à une bourse:</b> réorganisation des portefeuilles de la bourse, sans effet sur le prix.</p><p><b>Limites:</b> les ventes de gré à gré et les ordres cachés ne sont pas visibles.</p>",
 b_best_bid:"Meilleur achat",b_best_bid_n:"Prix le plus haut offert par un acheteur",b_best_ask:"Meilleure vente",b_best_ask_n:"Prix le plus bas demandé par un vendeur",b_spread:"Écart",b_spread_n:"Plus c'est petit, plus c'est liquide",b_imb:"Équilibre à ±2 %",b_imb_v:"{p} % achat",b_imb_n:"Achat {b} · Vente {a}",
 b_depth:"Profondeur",b_depth_sub:"Montant cumulé des ordres selon le prix",b_walls:"Gros murs",b_walls_sub:"Les plus gros ordres en attente de chaque côté",b_wb:"Murs d'achat (support)",b_wa:"Murs de vente (résistance)",b_ladder:"Échelle des prix",b_ladder_sub:"Meilleurs niveaux de chaque côté",b_p:"Prix",b_q:"FET",b_c:"Cumul",
 b_snap:"Photo du carnet prise par le robot {t}. Le carnet en direct (toutes les 3 secondes) fonctionne quand la page est hébergée sur un site web.",b_none_t:"Carnet indisponible",b_none:"Aucune photo du carnet pour l'instant.",b_know:"À savoir",b_know_txt:"Un ordre limite peut être retiré à tout moment: un gros mur n'est pas une garantie. Ce carnet ne montre que Binance, pas les autres bourses ni les échanges décentralisés, et pas les ordres cachés (« iceberg »).",
 c_robot:"Repéré par le robot",c_in:"dans {n} j",
 ch_plain:"En clair",ch_road:"Feuille de route",ch_try:"Essayer le testnet",ch_try_sub:"Pour les curieux, avec de faux jetons",ch_try_txt:"1. Ouvre le <a href=\"https://wallet.testnet.asichain.io\" target=\"_blank\" rel=\"noopener\">portefeuille du testnet</a>. 2. Crée un portefeuille et note la phrase de 12 mots hors ligne. 3. Demande des jetons de test au faucet. N'utilise jamais la phrase secrète de ton vrai portefeuille.",
 a_gov:"Gouvernance",a_gov_sub:"Une fondation de droit singapourien guidée par un conseil. Chaque projet reste une entité indépendante. Les détenteurs de jetons votent les grandes décisions.",a_tl:"Chronologie",a_stack:"Produits à surveiller",a_stack_sub:"Là où la demande réelle pour le FET peut naître",a_prod:"Produit",a_what:"Ce que c'est",a_signal:"Signal à suivre",
 t_contract:"Adresse officielle du contrat (Ethereum)",t_contract_sub:"Vérifie toujours cette adresse avant d'ajouter le jeton ou d'envoyer des fonds",copy:"Copier",copied:"Copié",copy_fail:"Sélectionne et copie à la main",etherscan:"Voir sur Etherscan",t_id:"Fiche d'identité",t_supply:"Offre et rareté",t_staking:"Staking: gagner un rendement en misant ses FET",t_staking_sub:"Sur le réseau natif Fetch.ai, pas sur la version Ethereum du jeton",t_staking_warn:"Si tes FET sont sur Ethereum ou sur une bourse, il faut d'abord les transférer vers le portefeuille ASI Alliance sur le réseau Fetch.ai. Suis seulement le <a href=\"https://network.fetch.ai/docs/guides/network/how-to-stake\" target=\"_blank\" rel=\"noopener\">guide officiel</a>. Le rendement n'est pas garanti.",
 calc:"Calculatrices",calc_sub:"Pour faire tes propres calculs, au prix affiché",calc_val:"Valeur de mes FET",calc_qty:"Quantité de FET",calc_stk:"Estimation de staking",calc_apr:"Rendement annuel (%)",calc_months:"Durée (mois)",calc_stk_res:"≈ {f} FET de récompense, soit {v} au prix actuel",calc_stk_note:"Estimation simple, sans intérêts composés ni commission du validateur. Non garanti.",calc_conv:"Conversion AGIX / OCEAN vers FET",calc_from:"Jeton d'origine",calc_conv_res:"= {f} FET",calc_conv_note:"Taux fixes de la fusion. Les conversions AGIX sont en pause depuis septembre 2026.",
 sup_title:"Soutenir le Radar en FET",sup_txt:"Le Radar est gratuit, sans publicité et indépendant. Si il t'est utile, tu peux envoyer un don en FET à l'adresse ci-dessous. Vérifie toujours le réseau avant d'envoyer.",sup_eth:"FET sur Ethereum (ERC-20)",sup_native:"FET sur le réseau natif Fetch.ai (adresse fetch1…). Depuis une bourse, choisis le réseau Fetch.ai / ASI, pas Ethereum.",
 r_risks:"Les risques actuels",r_sev:"Gravité",r_risk:"Risque",r_why:"Pourquoi",r_src:"Source",r_scams:"Liste anti-arnaques",
 res_links:"Liens utiles",res_data:"D'où viennent les données",res_d:"Donnée",res_s:"Source",res_f:"Fréquence",res_about:"À propos du Radar",res_about_txt:"<p>Le <b>Radar ASI Alliance</b> est un tableau de bord <b>communautaire et indépendant</b>. Il n'est pas affilié à l'ASI Alliance, à Fetch.ai, à SingularityNET, à CUDOS ni à ASI:One, et ne parle pas en leur nom.</p><p>Les résumés automatiques sont rédigés par une IA à partir de sources publiques citées. Une erreur? Signale-la avec le bouton de commentaire de la page.</p><p>Rien ici n'est un conseil financier.</p>",
 data_rows:[["Prix, historique, carnet","Binance (FET/USDT)","Auto, plusieurs fois par jour · direct si hébergé"],["Flux vers les bourses","Calculé à partir de Blockscout (100 000 FET et plus)","Auto, plusieurs fois par jour"],["Vidéos YouTube","Chaînes officielles (RSS)","Auto, plusieurs fois par jour"],["Votes et staking","Réseau Fetch.ai (API publique)","Auto, plusieurs fois par jour"],["Versions des logiciels","GitHub","Auto, plusieurs fois par jour"],["Transferts on-chain","Blockscout (Ethereum)","Auto, plusieurs fois par jour"],["Humeur du marché","alternative.me","Auto, plusieurs fois par jour"],["Taux de change","Frankfurter (BCE)","Auto, une fois par jour"],["Nouvelles et blogues","Recherche publique, blogue de l'alliance, Substack","Auto, plusieurs fois par jour"],["Annonces Telegram","Chaînes officielles, lues directement","Auto, plusieurs fois par jour"],["Publications X","Recherche publique, 11 comptes officiels","Robot Claude, environ toutes les 2 h"],["Levier","Gate, KuCoin, MEXC, Coinglass","Auto, plusieurs fois par jour"],["Comparaison","Binance","Auto, plusieurs fois par jour"],["Alertes","Calculées automatiquement","Auto, plusieurs fois par jour"],["Chronique, calendrier, fiches","Écrit à la main avec sources","À jour au {d}"]],
 foot_warn:"<b>Avertissement.</b> Ce tableau de bord informe, il ne conseille pas d'acheter ou de vendre. Les cryptomonnaies sont volatiles et tu peux perdre tout ton capital. Vérifie chaque information à sa source.",foot_indep:"Tableau de bord communautaire indépendant, non affilié à l'ASI Alliance, Fetch.ai, SingularityNET, CUDOS ou ASI:One.",foot_meta:"Version {v} · chronique vérifiée au {d} · données mises à jour par robot 2 fois par jour.",foot_meta_gh:"Version {v} · chronique vérifiée au {d} · prix en direct, données automatiques environ chaque heure.",
 lang_btn:"EN",lang_label:"Switch to English",tabs_label:"Onglets",snapshot_short:"Instantané",
 al_title:"Alertes",al_none:"Aucune alerte dans les dernières 48 h : rien d'anormal repéré.",al_note:"Vérifié automatiquement plusieurs fois par jour : gros mouvements de prix, gros dépôts sur les bourses, levier, annonces officielles et dates proches.",al_lvl:{high:"Important",medium:"À surveiller",info:"Info"},al_kind:{price:"Prix",whale:"Baleine",derivs:"Levier",news:"Annonce",exchange:"Bourse",event:"Calendrier",security:"Sécurité"},al_link:"Détails",
 new_badge:"NOUVEAU",new_since:"{n} nouveauté(s) depuis ta dernière visite",new_see:"Voir",
 src_all:"Tout",src_new:"Nouveau",src_x:"X",src_tg:"Telegram",src_web:"Blogues",src_media:"Médias",src_ver:"Vérifié",see_orig:"Voir l'original",
 srcs_title:"Sources suivies",srcs_sub:"Ce que les robots lisent à chaque passage et quand ils l'ont vérifié",srcs_tg:"Chaînes Telegram officielles · lues directement",srcs_x:"Comptes X officiels · trouvés par recherche publique",srcs_web:"Blogues et infolettres",srcs_media:"Médias, sites crypto et bourses · recherche publique",srcs_last:"dernière publication {d}",srcs_checked:"vérifié {t}",srcs_never:"pas encore vérifié",srcs_note:"X ne permet pas de lire les comptes gratuitement par robot : le Radar trouve les publications X par recherche publique, parfois avec quelques heures de retard. Les chaînes Telegram officielles sont lues directement. Pour être averti à la minute près, active aussi les notifications de ces comptes dans X et Telegram.",
 lv_plain:"En clair",lv_level:{calm:"Calme",watch:"À surveiller",hot:"Chaud"},lv_oi:"Positions ouvertes",lv_oi_all:"Toutes bourses (Coinglass) · 24 h {c}",lv_oi_part:"Gate, KuCoin et MEXC seulement",lv_fund:"Financement moyen",lv_fund_n:"Par 8 h, pondéré par la taille de chaque bourse",lv_liq:"Liquidations 24 h",lv_liq_n:"Paris hausse {l} · baisse {s}",lv_liq_gate:"Sur Gate seulement",lv_long:"Comptes à la hausse",lv_long_n:"Sur Gate · {r} compte(s) à la hausse pour 1 à la baisse",lv_tbl:"Par bourse",lv_ex:"Bourse",lv_f:"Financement (8 h)",lv_oif:"Positions ouvertes",lv_total:"Total, toutes bourses",lv_chart:"Positions ouvertes sur Gate, 24 h",lv_chart_sub:"En dollars US, une valeur par heure",lv_how:"Comment lire",
 lv_how_txt:"<p><b>Financement :</b> toutes les 8 heures, un côté paie l'autre. Positif = les paris à la hausse paient (ils dominent). Négatif = les paris à la baisse paient. Autour de 0,01 % ou moins, c'est normal.</p><p><b>Positions ouvertes :</b> l'argent engagé dans des paris à levier. Si elles montent vite, le levier s'accumule; si elles fondent, le levier se vide.</p><p><b>Liquidations :</b> paris fermés de force parce que la perte dépasse la mise. Beaucoup de liquidations d'un seul côté peuvent emballer le prix.</p><p><b>Limites :</b> Binance, Bybit et OKX bloquent la lecture gratuite par robot. Le total de toutes les bourses vient de Coinglass quand son relevé a moins de 12 h.</p>",
 lv_none:"Les données de levier arrivent avec le prochain passage du robot.",lv_asof:"Relevé {t}",
 cp_plain:"En clair",cp_chart:"Variation sur 7 jours",cp_chart_sub:"Binance, 7 jours glissants, en dollars US. Le FET est surligné.",cp_tbl:"Le détail",cp_tok:"Jeton",cp_price:"Prix",cp_24:"24 h",cp_7:"7 j",cp_ai:"Moyenne des jetons d'IA (7 j)",cp_ai_n:"TAO, NEAR, RENDER, WLD et ICP",cp_btc:"FET contre Bitcoin (7 j)",cp_btc_n:"FET {f} · Bitcoin {b}",cp_better:"Mieux",cp_worse:"Moins bien",cp_same:"Pareil",cp_grp:{fet:"ASI Alliance",ref:"Référence",ai:"Jeton d'IA"},cp_why:"Pourquoi comparer",
 cp_why_txt:"<p>Les cryptos bougent souvent toutes ensemble. Comparer le FET au Bitcoin et aux autres jetons d'IA montre si une hausse ou une baisse vient du FET lui-même (une nouvelle, un dépôt de baleine) ou de tout le marché.</p><p><b>Jetons d'IA suivis :</b> Bittensor (TAO), NEAR, Render (RENDER), Worldcoin (WLD) et Internet Computer (ICP). Les variations sont glissantes : du même moment il y a 24 h ou 7 jours jusqu'au relevé.</p>",
 cp_none:"La comparaison arrive avec le prochain passage du robot.",cp_asof:"Relevé {t}",
 k_fund:"Levier (financement)",k_fund_n:"{l} · par 8 h",k_vsbtc:"FET contre Bitcoin (7 j)",
 h_derivs:"Levier",h_peers:"Comparaison",h_tg:"Telegram officiel",h_x:"Comptes X",h_alerts:"Alertes"},
en:{why_a:"What it's for",why_b:"How to read it",live:"Live",updated:"Updated",ago_now:"just now",ago_min:"{n} min ago",ago_h:"{n} h ago",ago_d:"{n} d ago",in_d:"in {n} d",
 brief:"Today's briefing",brief_watch:"To watch",brief_ai:"Written automatically by an AI ({m}) from the cited sources. Not financial advice.",brief_arch:"Previous briefings",brief_none:"The first briefing arrives with the robot's next run.",
 risk_liq:"LIQUIDITY RISK",bithumb_banner:"Bithumb (Korea) stopped FET trading on Dec 7. Withdrawals stay open until Jan 7, 2027, 3 pm Seoul (1 am New York).",
 price_live:"Live price (Binance FET/USDT and CoinGecko).",price_robot:"Price read on Binance by the robot {t}. Second-by-second live mode works when the page is hosted on a website.",price_snap:"Last known price (Binance).",live_links:"Second-by-second price:",
 cur:"Currency",chart_var:"Change over the period: {v}",chart_none:"Chart unavailable for now.",chart_live_only:"The 24h chart needs live mode.",
 r24:"24h range",r30:"30-day range",ess:"Key facts",
 k_mcap:"Market cap",k_mcap_n:"Price × circulating supply",k_fdv:"Fully diluted value",k_fdv_n:"If the whole supply circulated",k_vol:"24h volume",k_vol_bn:"On Binance (FET/USDT)",k_vol_all:"All markets",k_circ:"Circulating",k_circ_n:"{p}% of max supply",k_ath:"Distance from peak",k_ath_n:"Peak $3.45 ({d})",k_fng:"Crypto market mood",k_fng_n:"Fear & Greed Index (whole market)",
 fng:{"Extreme Fear":"Extreme fear","Fear":"Fear","Neutral":"Neutral","Greed":"Greed","Extreme Greed":"Extreme greed"},
 next:"Next dates",latest_news:"Latest news",latest_voices:"What they said",see_all:"See all",
 supply:"Token supply",supply_sub:"Share of FET already circulating",supply_in:"Circulating",supply_out:"Not yet circulating",
 markets:"Where FET trades",markets_sub:"Main exchanges, by volume",markets_none:"The per-exchange list shows in live mode. Full list on CoinGecko.",
 health:"Data health",health_sub:"When each part was last updated",h_price:"Price",h_hist:"Price history",h_brief:"Today's briefing",h_news:"Automatic news",h_voices:"Alliance voices",h_whales:"On-chain transfers",h_book:"Order book",h_flow:"Exchange flows",h_edit:"Verified chronicle",h_none:"Not yet",h_live:"Live",h_asof:"As of {d}",robot_note:"A robot updates the data twice a day (morning and evening), on its own.",robot_note_gh:"The price moves live. Figures, Telegram announcements and press headlines update on their own about every hour; the daily briefing twice a day and X posts about every 2 hours.",
 guide:"The guide",faq:"FAQ",glossary:"Glossary",gl_search:"Search a word…",gl_none:"No word found.",
 asi_title:"Ask ASI:One",asi_lead:"ASI:One is Fetch.ai's AI assistant. Pick a question or write your own: ASI:One opens and answers right away, with a web search. No account needed to try.",asi_own:"Or write your own question",asi_own_ph:"Your question about the ASI Alliance or FET…",asi_open:"Ask ASI:One ↗",asi_copied:"Question copied. Paste it into ASI:One.",asi_nocopy:"Copy the question by hand, then paste it into ASI:One.",asi_athena:"New: Athena, ASI:One's deep-work mode, launches on Product Hunt on December 17.",asi_indep:"The Radar is independent from ASI:One and Fetch.ai.",asi_btn:"Ask ASI:One",src_video:"Videos",src_gov:"Votes",src_dev:"Dev",gov_t:"Vote #{id} on the Fetch.ai network: {t}",gov_voting:"Voting open until {d}. Yes: {y}.",gov_passed:"Passed on {d}.",gov_rejected:"Rejected on {d}.",gov_other:"Status: {s} ({d}).",gov_end:"End of vote #{id} on the Fetch.ai network: {t}",dev_t:"{l}: new version {v}",dev_pre:"pre-release",c_auto:"Automatic",net_title:"Network votes and updates",net_sub:"Read automatically every hour: Fetch.ai network votes and new versions of the alliance's software",net_bonded:"FET staked",net_share:"≈ {p}% of total supply",net_apr:"Estimated yield",net_apr_n:"Per year, before the validator's commission (often 5 to 10% of rewards). Not guaranteed.",net_infl:"Network inflation",net_infl_n:"New FET created each year on the native network to pay for staking",net_read:"Computed from the Fetch.ai network {t}",al_phone:"📲 Get these alerts on your phone, free: install the <b>ntfy</b> app (Google Play or App Store), then subscribe to the topic {t}.",k_stk:"Staking (estimated yield)",k_stk_n:"{b}M FET staked · before commission",k_vote:"Network votes",k_vote_on:"{n} vote(s) open",k_vote_none:"No vote open",k_vote_last:"Latest: proposal #{id}",net_val:"Active validators",net_val_n:"Nodes that validate the network and receive delegations",net_votes:"Latest votes",net_dev:"Latest software versions",net_how:"Holders who stake their FET vote on network changes (upgrades, parameters). A new version of the node software can fix a security flaw.",w_flow_calc:"Computed by the Radar: transfers of 100,000 FET or more on Ethereum to or from a known exchange, read {t}",w_flow_since:"Since {d}",w_d7:"7 days",h_yt:"YouTube videos",h_gov:"Network votes",h_dev:"Software versions",srcs_yt:"Official YouTube channels",srcs_net:"Network and development",srcs_gov:"Fetch.ai network votes",share_btn:"Share",share_foot:"Find the Radar useful? Share it",share_text:"All ASI Alliance & FET news on one free page: X, Telegram, blogs, price, whales, leverage. No login, no ads.",share_copied:"Link copied: paste it anywhere.",close:"Close",
 n_search:"Search…",n_all:"All",n_auto:"Auto",n_ver:"Verified",n_more:"Show more",n_none_t:"Nothing matches",n_none:"Try another filter.",n_tags:"All",
 n_robot_ok:"AUTOMATIC NEWS",n_robot_old:"NEWS ROBOT LATE",n_robot_txt:"Robot's last run {t}. It adds the news it finds and summarises it in English and French.",n_robot_old_txt:" The robot hasn't run for over 8 hours.",n_robot_none:"AUTOMATIC NEWS ON ITS WAY",n_robot_none_txt:"The verified chronicle below is current as of {d}. The robot adds automatic news on every run.",
 v_people:"The leaders",v_feed:"What they've said lately",v_all:"All",v_official:"Official accounts",v_accounts:"Follow the official accounts",v_note:"The robot finds posts through public search and sums each up in one sentence, with a link to the original. X doesn't allow free robot reading of timelines, so some posts may be missing or late.",v_none:"No posts for this filter.",
 plat:{x:"X",substack:"Substack",youtube:"YouTube",blog:"Blog",news:"Interview",linkedin:"LinkedIn",telegram:"Telegram"},
 w_live:"Large orders on Binance",w_live_sub:"Trades actually executed, live",w_thr:"Threshold",w_buy:"Aggressive buys",w_sell:"Aggressive sells",w_n:"{n} trades analysed",w_wait_t:"Live mode required",w_wait:"Real-time large orders show when the page is hosted on a website. Meanwhile, check the on-chain transfers below.",w_none_t:"No large orders yet",w_none:"Lower the threshold or wait.",buy:"BUY",sell:"SELL",
 w_chain:"Large on-chain transfers",w_chain_sub:"FET on Ethereum, publicly labelled addresses (Blockscout)",w_chain_note:"Sample taken {t}: transfers of at least {m} FET seen in the last minutes before the robot's run.",w_chain_none_t:"No large transfer in the latest sample",w_chain_none:"Nothing above the threshold in the window read.",
 w_when:"When",w_type:"Type",w_route:"From → to",
 kinds:{to_exchange:"Into an exchange",from_exchange:"Out of an exchange",exchange_internal:"Inside an exchange",exchange_to_exchange:"Between exchanges",from_market_maker:"From a market maker",to_market_maker:"To a market maker",wallet_to_wallet:"Wallet to wallet",mint_burn:"Mint or burn"},
 w_flow:"Net flow into exchanges",w_flow_sub:"Coinglass, read {t}",w_d1:"Last 24h",w_d30:"30 days",w_dep:"Deposits",w_wd:"Withdrawals",w_days:"Net-inflow days",w_flow_read:"Positive = more FET enters exchanges than leaves, so more tokens are ready to sell.",
 w_how:"How to read it",w_how_txt:"<p><b>Into an exchange:</b> tokens are ready to be sold. Possible selling pressure, not certain.</p><p><b>Out of an exchange:</b> often holding (personal wallet, staking).</p><p><b>Market maker</b> (e.g. Wintermute): supplies liquidity to exchanges; its moves are not directional bets.</p><p><b>Inside an exchange:</b> the exchange reshuffling its wallets, no price effect.</p><p><b>Limits:</b> OTC sales and hidden orders are not visible.</p>",
 b_best_bid:"Best bid",b_best_bid_n:"Highest price a buyer offers",b_best_ask:"Best ask",b_best_ask_n:"Lowest price a seller asks",b_spread:"Spread",b_spread_n:"The smaller, the more liquid",b_imb:"Balance within ±2%",b_imb_v:"{p}% buy",b_imb_n:"Buy {b} · Sell {a}",
 b_depth:"Depth",b_depth_sub:"Cumulative order size by price",b_walls:"Big walls",b_walls_sub:"The largest pending orders on each side",b_wb:"Buy walls (support)",b_wa:"Sell walls (resistance)",b_ladder:"Price ladder",b_ladder_sub:"Best levels on each side",b_p:"Price",b_q:"FET",b_c:"Total",
 b_snap:"Order book snapshot taken by the robot {t}. The live book (every 3 seconds) works when the page is hosted on a website.",b_none_t:"Order book unavailable",b_none:"No order book snapshot yet.",b_know:"Good to know",b_know_txt:"A limit order can be pulled at any time: a big wall is no guarantee. This book only shows Binance, not other exchanges or DEXs, and not hidden (\"iceberg\") orders.",
 c_robot:"Found by the robot",c_in:"in {n} d",
 ch_plain:"In plain words",ch_road:"Roadmap",ch_try:"Try the testnet",ch_try_sub:"For the curious, with fake tokens",ch_try_txt:"1. Open the <a href=\"https://wallet.testnet.asichain.io\" target=\"_blank\" rel=\"noopener\">testnet wallet</a>. 2. Create a wallet and write the 12-word phrase down offline. 3. Request test tokens from the faucet. Never use the seed phrase of your real wallet.",
 a_gov:"Governance",a_gov_sub:"A Singapore-law foundation guided by a council. Each project stays an independent entity. Token holders vote on major decisions.",a_tl:"Timeline",a_stack:"Products to watch",a_stack_sub:"Where real demand for FET can come from",a_prod:"Product",a_what:"What it is",a_signal:"Signal to watch",
 t_contract:"Official contract address (Ethereum)",t_contract_sub:"Always check this address before adding the token or sending funds",copy:"Copy",copied:"Copied",copy_fail:"Select and copy by hand",etherscan:"View on Etherscan",t_id:"ID card",t_supply:"Supply and scarcity",t_staking:"Staking: earning yield by staking FET",t_staking_sub:"On the native Fetch.ai network, not on the Ethereum version of the token",t_staking_warn:"If your FET is on Ethereum or an exchange, first move it to the ASI Alliance Wallet on the Fetch.ai network. Follow only the <a href=\"https://network.fetch.ai/docs/guides/network/how-to-stake\" target=\"_blank\" rel=\"noopener\">official guide</a>. Yield is not guaranteed.",
 calc:"Calculators",calc_sub:"Run your own numbers, at the price shown",calc_val:"Value of my FET",calc_qty:"Amount of FET",calc_stk:"Staking estimate",calc_apr:"Annual yield (%)",calc_months:"Duration (months)",calc_stk_res:"≈ {f} FET in rewards, worth {v} at today's price",calc_stk_note:"Simple estimate, no compounding or validator commission. Not guaranteed.",calc_conv:"AGIX / OCEAN to FET conversion",calc_from:"Original token",calc_conv_res:"= {f} FET",calc_conv_note:"Fixed merger rates. AGIX conversions have been paused since September 2026.",
 sup_title:"Support the Radar in FET",sup_txt:"The Radar is free, ad-free and independent. If it helps you, you can send a FET donation to the address below. Always check the network before sending.",sup_eth:"FET on Ethereum (ERC-20)",sup_native:"FET on the native Fetch.ai network (fetch1… address). From an exchange, pick the Fetch.ai / ASI network, not Ethereum.",
 r_risks:"Current risks",r_sev:"Severity",r_risk:"Risk",r_why:"Why",r_src:"Source",r_scams:"Anti-scam checklist",
 res_links:"Useful links",res_data:"Where the data comes from",res_d:"Data",res_s:"Source",res_f:"Frequency",res_about:"About the Radar",res_about_txt:"<p>The <b>ASI Alliance Radar</b> is an <b>independent community</b> dashboard. It is not affiliated with the ASI Alliance, Fetch.ai, SingularityNET, CUDOS or ASI:One, and does not speak for them.</p><p>Automatic summaries are written by an AI from cited public sources. Spotted an error? Report it with the page's comment button.</p><p>Nothing here is financial advice.</p>",
 data_rows:[["Price, history, order book","Binance (FET/USDT)","Auto, several times a day · live if hosted"],["Exchange flows","Computed from Blockscout (100,000 FET or more)","Auto, several times a day"],["YouTube videos","Official channels (RSS)","Auto, several times a day"],["Votes and staking","Fetch.ai network (public API)","Auto, several times a day"],["Software versions","GitHub","Auto, several times a day"],["On-chain transfers","Blockscout (Ethereum)","Auto, several times a day"],["Market mood","alternative.me","Auto, several times a day"],["Exchange rates","Frankfurter (ECB)","Auto, daily"],["News and blogs","Public search, alliance blog, Substack","Auto, several times a day"],["Telegram announcements","Official channels, read directly","Auto, several times a day"],["X posts","Public search, 11 official accounts","Claude robot, about every 2 h"],["Leverage","Gate, KuCoin, MEXC, Coinglass","Auto, several times a day"],["Comparison","Binance","Auto, several times a day"],["Alerts","Computed automatically","Auto, several times a day"],["Chronicle, calendar, fact sheets","Written by hand with sources","As of {d}"]],
 foot_warn:"<b>Disclaimer.</b> This dashboard informs; it does not advise buying or selling. Crypto is volatile and you can lose all your capital. Check every piece of information at its source.",foot_indep:"Independent community dashboard, not affiliated with the ASI Alliance, Fetch.ai, SingularityNET, CUDOS or ASI:One.",foot_meta:"Version {v} · chronicle verified as of {d} · data updated by robot twice a day.",foot_meta_gh:"Version {v} · chronicle verified as of {d} · live price, automatic data about every hour.",
 lang_btn:"FR",lang_label:"Passer en français",tabs_label:"Tabs",snapshot_short:"Snapshot",
 al_title:"Alerts",al_none:"No alerts in the last 48 hours: nothing unusual spotted.",al_note:"Checked automatically several times a day: big price moves, large exchange deposits, leverage, official announcements and upcoming dates.",al_lvl:{high:"Important",medium:"Watch",info:"Info"},al_kind:{price:"Price",whale:"Whale",derivs:"Leverage",news:"Announcement",exchange:"Exchange",event:"Calendar",security:"Security"},al_link:"Details",
 new_badge:"NEW",new_since:"{n} new item(s) since your last visit",new_see:"See",
 src_all:"All",src_new:"New",src_x:"X",src_tg:"Telegram",src_web:"Blogs",src_media:"Media",src_ver:"Verified",see_orig:"See the original",
 srcs_title:"Sources followed",srcs_sub:"What the robots read on each run and when they last checked",srcs_tg:"Official Telegram channels · read directly",srcs_x:"Official X accounts · found through public search",srcs_web:"Blogs and newsletters",srcs_media:"Media, crypto sites and exchanges · public search",srcs_last:"last post {d}",srcs_checked:"checked {t}",srcs_never:"not checked yet",srcs_note:"X doesn't allow free robot reading of accounts: the Radar finds X posts through public search, sometimes a few hours late. The official Telegram channels are read directly. To be warned to the minute, also turn on notifications for these accounts in X and Telegram.",
 lv_plain:"In plain words",lv_level:{calm:"Calm",watch:"Watch",hot:"Hot"},lv_oi:"Open interest",lv_oi_all:"All exchanges (Coinglass) · 24h {c}",lv_oi_part:"Gate, KuCoin and MEXC only",lv_fund:"Average funding",lv_fund_n:"Per 8h, weighted by each exchange's size",lv_liq:"24h liquidations",lv_liq_n:"Long bets {l} · short {s}",lv_liq_gate:"On Gate only",lv_long:"Accounts betting up",lv_long_n:"On Gate · {r} account(s) long for 1 short",lv_tbl:"By exchange",lv_ex:"Exchange",lv_f:"Funding (8h)",lv_oif:"Open interest",lv_total:"Total, all exchanges",lv_chart:"Open interest on Gate, 24h",lv_chart_sub:"In US dollars, one value per hour",lv_how:"How to read it",
 lv_how_txt:"<p><b>Funding:</b> every 8 hours, one side pays the other. Positive = bets on a rise pay (they dominate). Negative = bets on a drop pay. Around 0.01% or less is normal.</p><p><b>Open interest:</b> the money committed to leveraged bets. If it climbs fast, leverage is building; if it shrinks, leverage is being flushed out.</p><p><b>Liquidations:</b> bets force-closed because the loss exceeds the stake. Many liquidations on one side can make the price run.</p><p><b>Limits:</b> Binance, Bybit and OKX block free robot reading. The all-exchange total comes from Coinglass when its reading is under 12 hours old.</p>",
 lv_none:"Leverage data arrives with the robot's next run.",lv_asof:"Read {t}",
 cp_plain:"In plain words",cp_chart:"7-day change",cp_chart_sub:"Binance, rolling 7 days, in US dollars. FET is highlighted.",cp_tbl:"The details",cp_tok:"Token",cp_price:"Price",cp_24:"24h",cp_7:"7d",cp_ai:"AI token average (7d)",cp_ai_n:"TAO, NEAR, RENDER, WLD and ICP",cp_btc:"FET vs Bitcoin (7d)",cp_btc_n:"FET {f} · Bitcoin {b}",cp_better:"Better",cp_worse:"Worse",cp_same:"Same",cp_grp:{fet:"ASI Alliance",ref:"Benchmark",ai:"AI token"},cp_why:"Why compare",
 cp_why_txt:"<p>Cryptos often move all together. Comparing FET with Bitcoin and other AI tokens shows whether a rise or a drop comes from FET itself (news, a whale deposit) or from the whole market.</p><p><b>AI tokens followed:</b> Bittensor (TAO), NEAR, Render (RENDER), Worldcoin (WLD) and Internet Computer (ICP). Changes are rolling: from the same moment 24 hours or 7 days ago up to the reading.</p>",
 cp_none:"The comparison arrives with the robot's next run.",cp_asof:"Read {t}",
 k_fund:"Leverage (funding)",k_fund_n:"{l} · per 8h",k_vsbtc:"FET vs Bitcoin (7d)",
 h_derivs:"Leverage",h_peers:"Comparison",h_tg:"Official Telegram",h_x:"X accounts",h_alerts:"Alerts"}
};
/* Textes ajoutés : Mon staking, développeurs, soutien */
(function(fr,en){var k;for(k in fr)T.fr[k]=fr[k];for(k in en)T.en[k]=en[k]})({
 eco_search:"Chercher un projet ou une nouvelle (ex. FabricPC, Omega Hive, staking)…",eco_count:"{n} projets · {m} nouvelles en archives depuis le {d} · mis à jour {t}",eco_count0:"{n} projets",
 eco_news:"{n} nouvelle(s)",eco_30:"{n} ce mois-ci",eco_last:"dernière {t}",eco_none:"Aucune nouvelle repérée pour l'instant.",eco_all_news:"Toutes ses nouvelles",eco_empty:"Aucun projet ne correspond. Les nouvelles qui en parlent sont peut-être plus bas, dans les archives.",
 eco_loading:"Chargement de la liste des projets…",eco_go:"Voir les {n} projets de l'écosystème →",
 arc_title:"Archives complètes",arc_sub:"Chaque nouvelle repérée par le Radar, gardée pour toujours, de la plus récente à la plus ancienne. Cherche avec la case en haut, ou touche « Toutes ses nouvelles » sur un projet.",
 arc_for:"Nouvelles sur {p}",arc_clear:"Toutes les archives",arc_none:"Aucune nouvelle ne correspond.",arc_loading:"Chargement des archives…",arc_n:"{n} nouvelle(s)",
 arc_kind:{telegram:"Telegram",blog:"Blogue",video:"Vidéo",press:"Presse",x:"X",substack:"Substack",youtube:"YouTube",news:"Vérifié",vote:"Vote",release:"Version"},
 my_title:"Mon staking",my_sub:"Colle ton adresse fetch1… pour voir tes FET stakés, tes récompenses en attente, tes retraits en cours et l'état de tes validateurs. Lecture seule : rien ne bouge dans ton portefeuille.",my_lab:"Ton adresse publique fetch1…",my_btn:"Vérifier",
 my_priv:"Ton adresse n'est ni enregistrée ni envoyée au Radar : ton navigateur interroge directement le réseau Fetch.ai. Ne colle jamais ta phrase secrète (seed) ni ta clé privée, ici ou ailleurs.",
 my_bad:"Ce n'est pas une adresse fetch1… valide. Vérifie qu'elle est complète (44 caractères).",my_eth:"C'est une adresse Ethereum (0x…). Le staking natif se fait sur le réseau Fetch.ai, avec une adresse fetch1…. Les FET de cette adresse sur Ethereum :",my_eth_link:"voir sur Etherscan ↗",
 my_load:"Lecture du réseau Fetch.ai…",my_err:"Le réseau Fetch.ai ne répond pas pour l'instant. Réessaie dans une minute.",my_web:"Fonctionne sur le site web du Radar :",
 my_liquid:"Disponible",my_liquid_n:"FET non stakés sur cette adresse",my_staked:"Staké",my_staked_n:"Chez {n} validateur(s)",my_rew:"Récompenses en attente",my_rew_n:"À réclamer dans ton portefeuille (Keplr, ASI Wallet…)",
 my_unb:"En retrait",my_unb_n:"FET en cours de déstaking, bloqués jusqu'à la date indiquée",my_year:"Gains estimés par an",my_year_n:"≈ {a} %/an après la commission de tes validateurs. Estimation, non garantie.",
 my_vals:"Tes validateurs",my_unbs:"Retraits en cours",my_comm:"commission {c} %",my_rew_v:"récompenses {r}",my_free:"libres le {d}",
 my_ok:"Actif",my_inactive:"Inactif",my_jailed:"Exclu (jailed)",my_warn:"⚠️ Au moins un de tes validateurs ne rapporte rien en ce moment. Tu peux redéléguer tes FET vers un validateur actif depuis ton portefeuille.",
 my_none:"Aucun FET staké sur cette adresse.",my_mint:"Voir cette adresse sur Mintscan ↗",
 dev_title:"Pour les développeurs et les agents",dev_sub:"Les données du Radar sont publiques, gratuites et sans clé, mises à jour environ chaque heure. Construis dessus : bot Telegram ou Discord, agent, widget, site.",
 dev_json:"Résumé pour agents et applis (JSON)",dev_json_n:"Prix, point du jour, alertes des 48 dernières heures, 15 dernières nouvelles, votes, staking, dates à venir.",
 dev_rssfr:"Flux RSS de toutes les nouvelles (français)",dev_rssen:"Flux RSS de toutes les nouvelles (anglais)",dev_rss_n:"Publications officielles X, Telegram, blogues et YouTube, votes, nouvelles versions et presse, dans ton lecteur RSS.",
 dev_all:"Tous les fichiers et le code",dev_all_n:"Prix, historique, baleines, levier, Telegram, blogues, réseau… dans le dossier data/ du dépôt GitHub, avec le code du Radar et de son agent.",
 dev_open:"ouvrir&nbsp;↗",dev_cite:"Libre d'utilisation : merci de mettre un lien vers le Radar.",
 dev_agent:"Demande au Radar dans ASI:One",dev_agent_n:"L'agent {h} répond en français ou en anglais avec les données du Radar : nouvelles, prix, votes, staking, alertes, dates.",dev_agent_q:"quoi de neuf aujourd'hui ?",dev_agent_btn:"Parler à l'agent dans ASI:One ↗",sheet_agent:"Ou demande directement à l'agent du Radar ({h}) : il répond avec les données à jour du Radar.",sheet_agent_go:"Ouvrir l'agent ↗",
 foot_support:"♥ Soutenir le Radar"
},{
 eco_search:"Search a project or a news item (e.g. FabricPC, Omega Hive, staking)…",eco_count:"{n} projects · {m} news items archived since {d} · updated {t}",eco_count0:"{n} projects",
 eco_news:"{n} news item(s)",eco_30:"{n} this month",eco_last:"latest {t}",eco_none:"No news spotted yet.",eco_all_news:"All its news",eco_empty:"No project matches. News about it may be further down, in the archive.",
 eco_loading:"Loading the project list…",eco_go:"See the {n} ecosystem projects →",
 arc_title:"Full archive",arc_sub:"Every news item the Radar has spotted, kept forever, newest first. Search with the box at the top, or tap \"All its news\" on a project.",
 arc_for:"News about {p}",arc_clear:"Whole archive",arc_none:"No news item matches.",arc_loading:"Loading the archive…",arc_n:"{n} news item(s)",
 arc_kind:{telegram:"Telegram",blog:"Blog",video:"Video",press:"Press",x:"X",substack:"Substack",youtube:"YouTube",news:"Verified",vote:"Vote",release:"Release"},
 my_title:"My staking",my_sub:"Paste your fetch1… address to see your staked FET, pending rewards, ongoing unstaking and the health of your validators. Read-only: nothing moves in your wallet.",my_lab:"Your public fetch1… address",my_btn:"Check",
 my_priv:"Your address is not saved or sent to the Radar: your browser asks the Fetch.ai network directly. Never paste your secret phrase (seed) or private key, here or anywhere.",
 my_bad:"This is not a valid fetch1… address. Check that it is complete (44 characters).",my_eth:"This is an Ethereum address (0x…). Native staking happens on the Fetch.ai network, with a fetch1… address. This address's FET on Ethereum:",my_eth_link:"view on Etherscan ↗",
 my_load:"Reading the Fetch.ai network…",my_err:"The Fetch.ai network is not answering right now. Try again in a minute.",my_web:"Works on the Radar's website:",
 my_liquid:"Available",my_liquid_n:"Unstaked FET on this address",my_staked:"Staked",my_staked_n:"With {n} validator(s)",my_rew:"Pending rewards",my_rew_n:"Claim them in your wallet (Keplr, ASI Wallet…)",
 my_unb:"Unstaking",my_unb_n:"FET being unstaked, locked until the date shown",my_year:"Estimated yearly rewards",my_year_n:"≈ {a}%/year after your validators' commission. An estimate, not guaranteed.",
 my_vals:"Your validators",my_unbs:"Ongoing unstaking",my_comm:"commission {c}%",my_rew_v:"rewards {r}",my_free:"free on {d}",
 my_ok:"Active",my_inactive:"Inactive",my_jailed:"Jailed",my_warn:"⚠️ At least one of your validators is earning nothing right now. You can redelegate your FET to an active validator from your wallet.",
 my_none:"No FET staked on this address.",my_mint:"View this address on Mintscan ↗",
 dev_title:"For developers and agents",dev_sub:"The Radar's data is public, free and needs no key, updated about every hour. Build on it: a Telegram or Discord bot, an agent, a widget, a website.",
 dev_json:"Summary for agents and apps (JSON)",dev_json_n:"Price, daily briefing, alerts from the last 48 hours, the 15 latest news items, votes, staking, upcoming dates.",
 dev_rssfr:"RSS feed of all the news (French)",dev_rssen:"RSS feed of all the news (English)",dev_rss_n:"Official posts from X, Telegram, blogs and YouTube, votes, new releases and press, in your RSS reader.",
 dev_all:"All the files and the code",dev_all_n:"Price, history, whales, leverage, Telegram, blogs, network… in the data/ folder of the GitHub repository, with the code of the Radar and its agent.",
 dev_open:"open&nbsp;↗",dev_cite:"Free to use: please link back to the Radar.",
 dev_agent:"Ask the Radar in ASI:One",dev_agent_n:"The {h} agent answers in English or French with the Radar's data: news, price, votes, staking, alerts, dates.",dev_agent_q:"what's new today?",dev_agent_btn:"Talk to the agent in ASI:One ↗",sheet_agent:"Or ask the Radar's own agent ({h}) directly: it answers with the Radar's latest data.",sheet_agent_go:"Open the agent ↗",
 foot_support:"♥ Support the Radar"
});
function t(k,v){var s=T[LANG][k];if(s==null)s=T.fr[k];if(s==null)return k;if(v&&typeof s==="string")Object.keys(v).forEach(function(n){s=s.split("{"+n+"}").join(v[n])});return s}
function loc(){return LANG==="fr"?"fr-CA":"en-US"}

/* ============================ OUTILS ============================ */
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function safeUrl(u){return /^https:\/\//i.test(String(u||""))?String(u):"#"}
function each(sel,fn){Array.prototype.forEach.call(document.querySelectorAll(sel),fn)}
var nf=function(o){return new Intl.NumberFormat(loc(),o)};
var cur="USD",fx=1;
function money(n,dec){if(n==null||isNaN(n))return "—";return nf({style:"currency",currency:cur,currencyDisplay:"narrowSymbol",minimumFractionDigits:dec,maximumFractionDigits:dec}).format(n*fx)}
function big(n){if(n==null||isNaN(n))return "—";return nf({style:"currency",currency:cur,currencyDisplay:"narrowSymbol",notation:"compact",maximumFractionDigits:1}).format(n*fx)}
function usdBig(n){return nf({style:"currency",currency:"USD",currencyDisplay:"narrowSymbol",notation:"compact",maximumFractionDigits:2}).format(n)}
function cnt(n){return nf({notation:"compact",maximumFractionDigits:2}).format(n)}
function num(n,d){return nf({minimumFractionDigits:d,maximumFractionDigits:d}).format(n)}
function pct(n){if(n==null||isNaN(n))return "—";return (n>0?"+":"")+num(n,1)+(LANG==="fr"?" %":"%")}
function ts(x){if(x==null)return NaN;if(typeof x==="number")return x;return Date.parse(x)}
function ago(x){var s=(Date.now()-ts(x))/1000;if(isNaN(s))return "—";if(s<0)s=0;if(s<90)return t("ago_now");if(s<3600)return t("ago_min",{n:Math.round(s/60)});if(s<172800)return t("ago_h",{n:Math.round(s/3600)});return t("ago_d",{n:Math.round(s/86400)})}
function fmtDate(iso){if(!iso)return "";var d=new Date(iso);if(isNaN(d))return esc(iso);var o={day:"numeric",month:"short",year:"numeric"};if(String(iso).length<=10)o.timeZone="UTC";return d.toLocaleDateString(loc(),o)}
function fmtTime(x){return new Date(ts(x)).toLocaleString(loc(),{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}
function jget(url,ms){var ctl=new AbortController(),tm=setTimeout(function(){ctl.abort()},ms||8000);return fetch(url,{signal:ctl.signal,cache:"no-store"}).then(function(r){clearTimeout(tm);if(!r.ok)throw new Error(r.status);return r.json()})}
var BINH=["https://api.binance.com","https://data-api.binance.vision"],WSH=["wss://stream.binance.com:9443","wss://data-stream.binance.vision"];
function bget(path){return jget(BINH[0]+path).catch(function(){return jget(BINH[1]+path)})}
function tagKey(x){if(!x)return "misc";x=String(x).toLowerCase();if(R.TAGS[x])return x;var m={"sécurité":"sec","security":"sec","marché":"mkt","market":"mkt","réseau":"net","network":"net","agents":"agents","alliance":"alliance","jeton":"token","token":"token"};return m[x]||"misc"}

/* ============================ ÉTAT ============================ */
var D={market:null,history:null,news:null,brief:null,voices:null,whales:null,book:null,events:null,derivs:null,peers:null,alerts:null,sources:null,tg:null,headlines:null,official:null,network:null};
var GH=/\.github\.io$/i.test(location.hostname);
var VIS=null;
function showVisits(){var e=$("footVisits");if(!e||VIS==null)return;e.textContent=(LANG==="fr"?"Visites : ":"Visits: ")+VIS.toLocaleString(loc())+(LANG==="fr"?" · compteur anonyme, sans cookies ni données personnelles":" · anonymous counter, no cookies, no personal data")}
function countVisit(){if(!GH||!window.fetch)return;var day=new Date().toISOString().slice(0,10),seen=null;try{seen=localStorage.getItem("radar_visit")}catch(e){}
  var op=(seen===day)?"get":"hit";
  fetch("https://abacus.jasoncameron.dev/"+op+"/zoptex1-radar-asi/visits").then(function(r){return r.json()}).then(function(j){if(j&&typeof j.value==="number"){VIS=j.value;if(op==="hit"){try{localStorage.setItem("radar_visit",day)}catch(e){}}showVisits()}}).catch(function(){})}

if(GH){try{[["manifest","manifest.webmanifest"],["apple-touch-icon","icon-192.png"]].forEach(function(x){var l=document.createElement("link");l.rel=x[0];l.href=x[1];document.head.appendChild(l)})}catch(e){}}
var SEEN=(function(){try{var v=+localStorage.getItem("radar_seen");return v>0?v:0}catch(e){return 0}})();
function markSeen(){try{localStorage.setItem("radar_seen",String(Date.now()))}catch(e){}}
function isNew(x){return SEEN>0&&!!x&&!!x.added&&ts(x.added)>SEEN}
var S={price:R.SNAP.price,chg24:R.SNAP.chg24,hi24:R.SNAP.hi24,lo24:R.SNAP.lo24,vol:R.SNAP.vol,volAll:null,circ:R.SUPPLY.circ,total:R.SUPPLY.total,fng:null,at:R.SNAP.generated_at};
var st={live:false,ws:false,book:false,fx:{USD:1}};
var trades={buy:0,sell:0,bigBuy:0,bigSell:0,big:[],n:0},THRESH=10000;
var series=[],rangeDays=30,liveSeries=false;

/* ============================ PANNEAUX ============================ */
var SHARE_ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>';
function shareBtn(label){return '<button class="sharebtn" type="button" data-share="1">'+SHARE_ICO+esc(label)+'</button>'}
function shareRadar(){var url=R.SITE,txt=t("share_text");function fb(){copyText(txt+" "+url,function(ok){toast(ok?t("share_copied"):url)})}
  try{if(navigator.share){navigator.share({title:"ASI Alliance Radar",text:txt,url:url}).catch(function(e){if(!e||e.name!=="AbortError")fb()});return}}catch(e){}fb()}
function head(id){var w=R.WHY[id];return '<div class="ph"><div class="phrow"><h1>'+esc(L(R.TABS.filter(function(x){return x[0]===id})[0][1]))+'</h1>'+(id==="today"?shareBtn(t("share_btn")):'')+'</div><p>'+esc(L(R.LEAD[id]))+'</p></div><div class="why"><div><b>'+t("why_a")+'</b><p>'+esc(L(w)[0])+'</p></div><div><b>'+t("why_b")+'</b><p>'+esc(L(w)[1])+'</p></div></div>'}
function kv(rows){return '<tbody>'+rows.map(function(r){var x=L(r);return '<tr><td class="muted" style="width:36%">'+esc(x[0])+'</td><td>'+esc(x[1])+'</td></tr>'}).join("")+'</tbody>'}
var B={};
B.today=function(){return head("today")+
 '<section class="card alerts" id="alertsBox"></section>'+
 '<section class="card brief gap" id="brief"></section>'+
 '<div class="banner bad gap"><b style="color:var(--bad)">'+t("risk_liq")+'</b><span class="muted" style="font-size:14px">'+t("bithumb_banner")+'</span><span class="cd mono" id="cd">—</span></div>'+
 '<div class="grid-hero"><div class="card">'+
  '<div class="pricehead"><div><div class="coin"><b>FET</b> Artificial Superintelligence Alliance</div><div class="price" id="price">—</div></div><span class="chg" id="chg24"></span><span class="chg" id="chg7"></span><span class="chg" id="chg30"></span>'+
  '<span style="margin-left:auto" class="seg" id="curseg" role="group" aria-label="'+t("cur")+'"><button type="button" data-c="USD" aria-pressed="true">USD</button><button type="button" data-c="CAD" aria-pressed="false">CAD</button><button type="button" data-c="EUR" aria-pressed="false">EUR</button></span></div>'+
  '<div class="faint" id="priceNote" style="font-size:12.5px"></div>'+
  '<div class="livelinks">'+t("live_links")+' <a href="https://www.tradingview.com/chart/?symbol=BINANCE%3AFETUSDT" target="_blank" rel="noopener">TradingView ↗</a> · <a href="https://www.coingecko.com/en/coins/fetch" target="_blank" rel="noopener">CoinGecko ↗</a></div>'+
  '<div class="toolbar"><div class="seg" id="rngseg" role="group"><button type="button" data-r="1" aria-pressed="false">24 h</button><button type="button" data-r="7" aria-pressed="false">7 j</button><button type="button" data-r="30" aria-pressed="true">30 j</button><button type="button" data-r="60" aria-pressed="false">60 j</button></div><span class="faint mono" id="chartMeta" style="font-size:12px"></span></div>'+
  '<div id="chartbox"><div class="tip" id="tip"></div></div>'+
  '<div class="rng"><div class="lab"><span>'+t("r24")+'</span><span class="mono" id="r24t"></span></div><div class="bar"><i id="r24m" style="left:50%"></i></div></div>'+
  '<div class="rng"><div class="lab"><span>'+t("r30")+'</span><span class="mono" id="r30t"></span></div><div class="bar"><i id="r30m" style="left:50%"></i></div></div>'+
 '</div><div class="card"><h2>'+t("next")+'</h2><ul class="mini" id="nextEv"></ul><h2 class="gap">'+t("latest_voices")+' <a class="more" href="#voices">'+t("see_all")+'</a></h2><ul class="mini" id="miniVoices"></ul></div></div>'+
 '<div class="kpis gap" id="kpis"></div>'+
 '<div class="grid2 gap"><div class="card"><h2>'+t("latest_news")+' <a class="more" href="#news">'+t("see_all")+'</a></h2><ul class="mini" id="miniNews"></ul></div>'+
 '<div class="card"><h2>'+t("supply")+'</h2><div class="sub">'+t("supply_sub")+'</div><div class="supply supplybar"></div><div class="legend supplyleg"></div><h2 class="gap">'+t("markets")+'</h2><div class="sub">'+t("markets_sub")+'</div><div class="tw" id="markets"><div class="empty">'+t("markets_none")+'</div></div></div></div>'+
 '<div class="card gap"><h2>'+t("health")+'</h2><div class="sub">'+t("health_sub")+'</div><div class="fresh" id="fresh"></div><p class="faint" style="font-size:12.5px;margin:10px 0 0">'+t(GH?"robot_note_gh":"robot_note")+'</p></div>'};
B.learn=function(){return head("learn")+
 '<h2 class="sec">'+t("guide")+'</h2>'+L(R.GUIDE).map(function(g){return '<details class="acc"'+(g[1]?' open':'')+'><summary>'+esc(g[0])+'</summary><div class="in">'+g[2]+'</div></details>'}).join("")+
 '<div class="card asi gap"><h2>'+t("asi_title")+'</h2><p class="muted" style="margin:4px 0 12px;font-size:14px">'+t("asi_lead")+'</p><div class="asiq" data-tab="learn"></div></div>'+
 '<h2 class="sec">'+t("faq")+'</h2>'+L(R.FAQ).map(function(f){return '<details class="acc"><summary>'+esc(f[0])+'</summary><div class="in"><p>'+esc(f[1])+'</p></div></details>'}).join("")+
 '<h2 class="sec">'+t("glossary")+'</h2><div class="filters"><input type="search" id="glq" placeholder="'+esc(t("gl_search"))+'" aria-label="'+esc(t("glossary"))+'"></div><div class="gl" id="gl"></div>'};
B.news=function(){var srcs=[["all","src_all"],["new","src_new"],["x","src_x"],["tg","src_tg"],["web","src_web"],["media","src_media"],["video","src_video"],["gov","src_gov"],["dev","src_dev"],["ver","src_ver"]];return head("news")+'<div id="newsBanner"></div><div class="filters"><input type="search" id="nq" placeholder="'+esc(t("n_search"))+'" aria-label="'+esc(t("n_search"))+'"><div class="seg" id="nsrc" role="group">'+srcs.map(function(x){return '<button type="button" data-s="'+x[0]+'" aria-pressed="'+(nview.src===x[0])+'">'+t(x[1])+'</button>'}).join("")+'</div></div><div class="filters" id="nfilters" role="group"></div><div class="feed" id="feed"></div><div style="text-align:center;margin-top:14px"><button class="chip" id="more" type="button">'+t("n_more")+'</button></div><div class="card gap"><h2>'+t("srcs_title")+'</h2><div class="sub">'+t("srcs_sub")+'</div><div id="srcs"></div><p class="faint small" style="margin:12px 0 0">'+t("srcs_note")+'</p></div><details class="acc gap" id="archWrap"><summary>'+t("brief_arch")+'</summary><div class="in" id="arch"></div></details>'};
B.voices=function(){return head("voices")+'<h2 class="sec" style="margin-top:0">'+t("v_people")+'</h2><div class="grid4" id="people"></div><h2 class="sec">'+t("v_feed")+'</h2><div class="filters" id="vfilters" role="group"></div><div class="feed" id="vfeed"></div><p class="faint" style="font-size:12.5px">'+t("v_note")+'</p><div class="card gap"><h2>'+t("v_accounts")+'</h2><div class="acclinks" id="accounts"></div></div>'};
B.whales=function(){return head("whales")+
 '<div class="grid2"><div class="card"><h2>'+t("w_flow")+'</h2><div class="sub" id="flowsub"></div><div class="kpis" id="flowk"></div><p class="faint" style="font-size:12.5px;margin:10px 0 0">'+t("w_flow_read")+'</p></div>'+
 '<div class="card"><h2>'+t("w_how")+'</h2><div class="muted howto">'+t("w_how_txt")+'</div></div></div>'+
 '<div class="card gap"><h2>'+t("w_chain")+'</h2><div class="sub">'+t("w_chain_sub")+'</div><div id="onchain"></div></div>'+
 '<div class="card gap"><h2>'+t("w_live")+'</h2><div class="sub">'+t("w_live_sub")+'</div><div class="toolbar"><label class="muted" style="font-size:13px">'+t("w_thr")+' <select id="thr"><option value="5000">5 000 $</option><option value="10000" selected>10 000 $</option><option value="25000">25 000 $</option><option value="50000">50 000 $</option><option value="100000">100 000 $</option></select></label><span class="faint mono" id="tcount" style="font-size:12px"></span></div><div class="lab muted" style="display:flex;justify-content:space-between;font-size:12.5px"><span>'+t("w_buy")+' <b class="pos mono" id="tBuy">—</b></span><span>'+t("w_sell")+' <b class="neg mono" id="tSell">—</b></span></div><div class="tally" id="tally"></div><div class="flow" id="bigflow"></div></div>'};
B.book=function(){return head("book")+'<div id="bookNote"></div><div class="kpis" id="bkpis"></div><div class="grid2 gap"><div class="card"><h2>'+t("b_depth")+'</h2><div class="sub">'+t("b_depth_sub")+'</div><div id="depth"></div></div><div class="card"><h2>'+t("b_walls")+'</h2><div class="sub">'+t("b_walls_sub")+'</div><div id="walls"></div></div></div><div class="card gap"><h2>'+t("b_ladder")+'</h2><div class="sub">'+t("b_ladder_sub")+'</div><div class="book" id="ladder"></div></div><div class="card gap"><h2>'+t("b_know")+'</h2><p class="muted" style="margin:0;font-size:14px">'+t("b_know_txt")+'</p></div>'};
B.levier=function(){return head("levier")+'<div id="lvBody"></div><div class="card gap"><h2>'+t("lv_how")+'</h2><div class="muted howto">'+t("lv_how_txt")+'</div></div>'};
B.compare=function(){return head("compare")+'<div id="cpBody"></div><div class="card gap"><h2>'+t("cp_why")+'</h2><div class="muted howto">'+t("cp_why_txt")+'</div></div>'};
B.calendar=function(){return head("calendar")+'<div class="cal" id="cal"></div>'};
B.chain=function(){return head("chain")+'<div class="grid4" id="chainc"></div><div class="grid2 gap"><div class="card"><h2>'+t("ch_plain")+'</h2><div class="muted plain">'+L(R.CHAIN_PLAIN)+'</div></div><div class="card"><h2>'+t("ch_road")+'</h2><ul class="tl" id="road"></ul></div></div><div class="card gap"><h2>'+t("ch_try")+'</h2><div class="sub">'+t("ch_try_sub")+'</div><div class="muted" style="font-size:14px">'+t("ch_try_txt")+'</div></div>'};
B.eco=function(){return head("eco")+'<div class="filters"><input type="search" id="eq" placeholder="'+esc(t("eco_search"))+'" aria-label="'+esc(t("eco_search"))+'"><div class="seg" id="eorg" role="group">'+R.EORG.map(function(o){return '<button type="button" data-o="'+o[0]+'" aria-pressed="'+(eview.org===o[0])+'">'+esc(L(o[1]))+'</button>'}).join("")+'</div></div><p class="faint small" id="ecoStats" style="margin:0 0 12px"></p><div class="ecogrid" id="ecoGrid"><div class="empty">'+t("eco_loading")+'</div></div><div class="card gap" id="arcCard"><h2 id="arcHead">'+t("arc_title")+'</h2><div class="sub">'+t("arc_sub")+'</div><div class="feed" id="arcFeed"><div class="empty">'+t("arc_loading")+'</div></div><div style="text-align:center;margin-top:14px"><button class="chip" id="arcMore" type="button">'+t("n_more")+'</button></div></div>'};
B.alliance=function(){return head("alliance")+'<div class="grid4" id="members"></div><div class="grid2 gap"><div class="card"><h2>'+t("a_gov")+'</h2><div class="sub">'+t("a_gov_sub")+'</div><div class="tw"><table id="gov"></table></div></div><div class="card"><h2>'+t("a_tl")+'</h2><ul class="tl" id="tline"></ul></div></div><div class="card gap"><h2>'+t("a_stack")+'</h2><div class="sub">'+t("a_stack_sub")+'</div><div class="tw"><table id="stack"></table></div><p style="margin:12px 0 0"><a class="chip" href="#eco" id="ecoGo">'+esc(t("eco_go",{n:(D.projects&&D.projects.count)||"40+"}))+'</a></p></div>'};
B.token=function(){return head("token")+
 '<div class="card"><h2>'+t("t_contract")+'</h2><div class="sub">'+t("t_contract_sub")+'</div><div class="mono addr">'+esc(R.CONTRACT)+'<button class="copy" data-copy="'+esc(R.CONTRACT)+'" type="button">'+t("copy")+'</button> <a href="https://etherscan.io/token/'+esc(R.CONTRACT)+'" target="_blank" rel="noopener" style="font-size:12.5px;margin-left:8px">'+t("etherscan")+'</a></div></div>'+
 '<div class="card gap"><h2>'+t("calc")+'</h2><div class="sub">'+t("calc_sub")+'</div><div class="calcs">'+
  '<div class="calc"><h3>'+t("calc_val")+'</h3><label>'+t("calc_qty")+'<input type="number" inputmode="decimal" min="0" id="cvQty" value="1000"></label><div class="res mono" id="cvRes"></div></div>'+
  '<div class="calc"><h3>'+t("calc_stk")+'</h3><label>'+t("calc_qty")+'<input type="number" inputmode="decimal" min="0" id="csQty" value="1000"></label><div class="two"><label>'+t("calc_apr")+'<input type="number" inputmode="decimal" min="0" max="100" step="0.1" id="csApr" value="7"></label><label>'+t("calc_months")+'<input type="number" inputmode="numeric" min="1" max="120" id="csMo" value="12"></label></div><div class="res mono" id="csRes"></div><p class="faint">'+t("calc_stk_note")+'</p></div>'+
  '<div class="calc"><h3>'+t("calc_conv")+'</h3><label>'+t("calc_qty")+'<input type="number" inputmode="decimal" min="0" id="ccQty" value="1000"></label><label>'+t("calc_from")+'<select id="ccFrom"><option value="0.43335">AGIX</option><option value="0.433226">OCEAN</option></select></label><div class="res mono" id="ccRes"></div><p class="faint">'+t("calc_conv_note")+'</p></div>'+
 '</div></div>'+
 '<div class="grid2 gap"><div class="card"><h2>'+t("t_id")+'</h2><div class="tw"><table>'+kv(R.TOKEN_ID)+'</table></div></div><div class="card"><h2>'+t("t_supply")+'</h2><div class="supply supplybar"></div><div class="legend supplyleg"></div><div class="tw gap"><table>'+kv(R.SCARCITY)+'</table></div></div></div>'+
 '<div class="card gap"><h2>'+t("t_staking")+'</h2><div class="sub">'+t("t_staking_sub")+'</div><div id="stkLive"></div><div class="tw"><table id="stkTable">'+kv(R.STAKING)+'</table></div><div class="banner warn gap" style="margin-bottom:0"><span class="muted" style="font-size:14px">'+t("t_staking_warn")+'</span></div></div>'+myStakeCard()+
 '<div class="card gap"><h2>'+t("net_title")+'</h2><div class="sub">'+t("net_sub")+'</div><div id="netBox"><div class="empty">—</div></div></div>'+supportCard()};
B.risks=function(){return head("risks")+'<div class="card"><h2>'+t("r_risks")+'</h2><div class="tw"><table class="stack" id="risk"></table></div></div><div class="card gap"><h2>'+t("r_scams")+'</h2><ul class="scams">'+L(R.SCAMS).map(function(s){return '<li>'+esc(s)+'</li>'}).join("")+'</ul></div>'};
B.resources=function(){return head("resources")+'<h2 class="sec" style="margin-top:0">'+t("res_links")+'</h2><div class="links" id="links"></div><div class="grid2 gap"><div class="card"><h2>'+t("res_data")+'</h2><div class="tw"><table class="stack" id="dsrc"></table></div></div><div class="card"><h2>'+t("res_about")+'</h2><div class="muted plain">'+t("res_about_txt")+'</div></div></div>'+devCard()+supportCard()};
function supportCard(){
  var s=R.SUPPORT;if(!s||(!s.eth&&!s.native))return "";
  var row=function(lab,a){return a?'<div class="supr"><div class="faint" style="font-size:12.5px">'+t(lab)+'</div><div class="mono addr">'+esc(a)+'<button class="copy" data-copy="'+esc(a)+'" type="button">'+t("copy")+'</button></div><div class="qr" data-qr="'+esc(a)+'"></div></div>':""};
  return '<div class="card gap support"><h2>'+t("sup_title")+'</h2><p class="muted" style="font-size:14px;margin:4px 0 12px">'+t("sup_txt")+'</p><div class="sups">'+row("sup_eth",s.eth)+row("sup_native",s.native)+'</div></div>';
}

/* ============================ MON STAKING (lecture seule, dans le navigateur) ============================ */
var FETCH_REST="https://rest-fetchhub.fetch.ai",myReq=0;
function myStakeCard(){
  return '<div class="card gap" id="myStk"><h2>'+t("my_title")+'</h2><div class="sub">'+t("my_sub")+'</div>'+
  '<form class="myf" id="myForm" autocomplete="off" novalidate><label class="sr" for="myAddr">'+esc(t("my_lab"))+'</label><input id="myAddr" type="text" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="80" placeholder="fetch1…"><button class="go" type="submit">'+t("my_btn")+'</button></form>'+
  '<div id="myRes" aria-live="polite"></div><p class="faint small" style="margin:10px 0 0">'+t("my_priv")+'</p></div>';
}
function af(c){return c&&c.amount?Number(c.amount)/1e18:0}
function afet(list){return af((list||[]).filter(function(b){return b.denom==="afet"})[0])}
function fetAmt(x){return (!x?"0":x<1e-4?"< "+num(1e-4,4):num(x,x>=100?0:x>=1?2:4))+" FET"}
function siteLine(){return GH?'':'<p class="muted small" style="margin:6px 0 0">'+t("my_web")+' <a href="'+R.SITE+'#token" target="_blank" rel="noopener">'+esc(R.SITE.replace("https://",""))+' ↗</a></p>'}
function myStake(raw){
  var out=$("myRes");if(!out)return;var addr=String(raw||"").trim().toLowerCase();
  if(/^0x[0-9a-f]{40}$/.test(addr)){out.innerHTML='<p class="muted small">'+t("my_eth")+' <a href="https://etherscan.io/token/'+esc(R.CONTRACT)+'?a='+esc(addr)+'" target="_blank" rel="noopener">'+t("my_eth_link")+'</a></p>';return}
  if(!/^fetch1[02-9ac-hj-np-z]{38}$/.test(addr)){out.innerHTML='<p class="neg small">'+t("my_bad")+'</p>';return}
  var q=++myReq;out.innerHTML='<p class="faint small">'+t("my_load")+'</p>';
  var g=function(p){return fetch(FETCH_REST+p,{cache:"no-store"}).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json()})};
  Promise.all([g("/cosmos/bank/v1beta1/balances/"+addr),g("/cosmos/staking/v1beta1/delegations/"+addr+"?pagination.limit=100"),g("/cosmos/distribution/v1beta1/delegators/"+addr+"/rewards"),g("/cosmos/staking/v1beta1/delegators/"+addr+"/unbonding_delegations")]).then(function(r){
    var dels=(r[1].delegation_responses||[]).map(function(d){return {v:d.delegation.validator_address,fet:af(d.balance)}}).filter(function(d){return d.fet>0}).sort(function(a,b){return b.fet-a.fet});
    var rewBy={};(r[2].rewards||[]).forEach(function(x){rewBy[x.validator_address]=afet(x.reward)});
    var unb=[];(r[3].unbonding_responses||[]).forEach(function(u){(u.entries||[]).forEach(function(e){unb.push({v:u.validator_address,fet:Number(e.balance)/1e18,end:e.completion_time})})});
    var need={};dels.concat(unb).forEach(function(d){need[d.v]=1});
    return Promise.all(Object.keys(need).map(function(v){return g("/cosmos/staking/v1beta1/validators/"+v).then(function(x){return x.validator},function(){return null})})).then(function(vs){
      if(q!==myReq)return;var V={};vs.forEach(function(v){if(v)V[v.operator_address]=v});
      renderMy(addr,afet(r[0].balances),dels,afet(r[2].total),rewBy,unb,V);
    });
  }).catch(function(){if(q!==myReq)return;out.innerHTML='<p class="neg small">'+t("my_err")+'</p>'+siteLine()});
}
function renderMy(addr,bal,dels,rew,rewBy,unb,V){
  var out=$("myRes");if(!out)return;
  var staked=dels.reduce(function(s,d){return s+d.fet},0),unbT=unb.reduce(function(s,u){return s+u.fet},0);
  var k=D.network&&D.network.staking,apr=k&&k.apr_est,yr=0,warn=false;
  var st=function(v){return !v?["?","var(--ink3)"]:v.jailed?[t("my_jailed"),"var(--bad)"]:v.status==="BOND_STATUS_BONDED"?[t("my_ok"),"var(--good)"]:[t("my_inactive"),"var(--warn)"]};
  var comm=function(v){return v&&v.commission?Number(v.commission.commission_rates.rate):null};
  dels.forEach(function(d){var v=V[d.v],c=comm(v);if(!v||v.jailed||v.status!=="BOND_STATUS_BONDED"){warn=true;return}if(apr)yr+=d.fet*apr/100*(1-(c==null?0.05:c))});
  var val=function(f){var x=f*(S.price||0);return x>=0.01?"≈ "+money(x,x>=100?0:2):""};
  var tiles=[[t("my_liquid"),fetAmt(bal),val(bal)+(val(bal)?" · ":"")+t("my_liquid_n")],[t("my_staked"),fetAmt(staked),val(staked)+(val(staked)?" · ":"")+t("my_staked_n",{n:dels.length})],[t("my_rew"),fetAmt(rew),val(rew)+(val(rew)?" · ":"")+t("my_rew_n")]];
  if(unbT>0)tiles.push([t("my_unb"),fetAmt(unbT),t("my_unb_n")]);
  if(apr&&staked>0)tiles.push([t("my_year"),"≈ "+fetAmt(yr),t("my_year_n",{a:num(staked?yr/staked*100:0,1)})]);
  var name=function(v,a){return esc(v&&v.description&&v.description.moniker?v.description.moniker:a.slice(0,14)+"…")};
  var vl=dels.map(function(d){var v=V[d.v],s=st(v),c=comm(v);return '<li><span class="pill" style="--c:'+s[1]+'">'+esc(s[0])+'</span><span><b>'+name(v,d.v)+'</b> · '+esc(fetAmt(d.fet))+'<br><span class="faint small">'+(c!=null?esc(t("my_comm",{c:num(c*100,c*100%1?1:0)}))+' · ':'')+esc(t("my_rew_v",{r:fetAmt(rewBy[d.v]||0)}))+'</span></span></li>'}).join("");
  var ul=unb.sort(function(a,b){return ts(a.end)-ts(b.end)}).map(function(u){return '<li><span class="mono when">'+esc(fmtDate(u.end))+'</span><span>'+esc(fetAmt(u.fet))+' · '+name(V[u.v],u.v)+'<br><span class="faint small">'+esc(t("my_free",{d:fmtDate(u.end)}))+'</span></span></li>'}).join("");
  out.innerHTML='<div class="kpis" style="margin-top:12px">'+tiles.map(function(i){return kpiHtml(i)}).join("")+'</div>'+
    (warn?'<div class="banner warn gap" style="margin-bottom:0"><span class="muted" style="font-size:14px">'+t("my_warn")+'</span></div>':'')+
    (dels.length?'<h3 class="srch">'+t("my_vals")+'</h3><ul class="mini">'+vl+'</ul>':'<p class="muted small" style="margin:12px 0 0">'+t("my_none")+'</p>')+
    (ul?'<h3 class="srch">'+t("my_unbs")+'</h3><ul class="mini">'+ul+'</ul>':'')+
    '<p class="small" style="margin:12px 0 0"><a href="https://www.mintscan.io/fetchai/address/'+esc(addr)+'" target="_blank" rel="noopener">'+t("my_mint")+'</a></p>';
}
/* ============================ DÉVELOPPEURS ET AGENTS ============================ */
function devCard(){
  var row=function(k,n,p){var u=R.SITE+p;return '<div class="devr"><div class="k">'+t(k)+'</div><div class="faint small">'+t(n)+'</div><div class="mono addr small">'+esc(u)+'<button class="copy" data-copy="'+esc(u)+'" type="button">'+t("copy")+'</button> <a href="'+esc(u)+'" target="_blank" rel="noopener">'+t("dev_open")+'</a></div></div>'};
  var h=R.AGENT_HANDLE,ag=h?'<div class="devr"><div class="k">'+t("dev_agent")+'</div><div class="faint small">'+t("dev_agent_n",{h:esc(h)})+'</div><a class="go" style="margin-top:8px" href="'+esc(safeUrl(R.AGENT_URL||asiUrl(h+" "+t("dev_agent_q"))))+'" target="_blank" rel="noopener">'+esc(t("dev_agent_btn",{h:h}))+'</a></div>':'';
  return '<div class="card gap" id="devCard"><h2>'+t("dev_title")+'</h2><div class="sub">'+t("dev_sub")+'</div>'+ag+row("dev_json","dev_json_n","data/agent.json")+row(LANG==="fr"?"dev_rssfr":"dev_rssen","dev_rss_n",LANG==="fr"?"data/feed-fr.xml":"data/feed.xml")+row(LANG==="fr"?"dev_rssen":"dev_rssfr","dev_rss_n",LANG==="fr"?"data/feed.xml":"data/feed-fr.xml")+
  '<div class="devr"><div class="k">'+t("dev_all")+'</div><div class="faint small">'+t("dev_all_n")+'</div><a class="small" href="'+esc(R.REPO)+'" target="_blank" rel="noopener">'+esc(R.REPO.replace("https://",""))+' ↗</a></div><p class="faint small" style="margin:12px 0 0">'+t("dev_cite")+'</p></div>';
}
function goSupport(){try{history.pushState(null,"","#resources")}catch(_){location.hash="resources";return}show("resources",false);var c=document.querySelector("#p-resources .support");if(c&&c.scrollIntoView)setTimeout(function(){c.scrollIntoView({behavior:"smooth",block:"start"})},40)}
/* ============================ RENDUS ============================ */
function renderBrief(){
  var el=$("brief");if(!el)return;var b=D.brief&&D.brief.current;
  if(!b||!b[LANG]){el.innerHTML='<h2>'+t("brief")+'</h2><p class="muted">'+t("brief_none")+'</p>';return}
  var x=b[LANG];
  el.innerHTML='<div class="bhead"><h2>'+t("brief")+'</h2><span class="faint mono">'+t("updated")+' '+esc(ago(D.brief.generated_at))+'</span></div><p class="headline">'+esc(x.headline)+'</p><ul class="bpts">'+(x.points||[]).map(function(p){return '<li>'+esc(p)+'</li>'}).join("")+'</ul>'+
   ((x.watch&&x.watch.length)?'<h3>'+t("brief_watch")+'</h3><ul class="bpts watch">'+x.watch.map(function(p){return '<li>'+esc(p)+'</li>'}).join("")+'</ul>':'')+
   '<p class="faint small">'+t("brief_ai",{m:b.by||"Claude"})+((b.sources&&b.sources.length)?' · '+b.sources.map(function(s){return '<a href="'+esc(safeUrl(s[1]))+'" target="_blank" rel="noopener">'+esc(s[0])+'</a>'}).join(" · "):'')+'</p>';
  var a=$("arch");if(a){var ar=(D.brief.archive||[]).filter(function(z){return z&&z[LANG]});a.innerHTML=ar.length?ar.map(function(z){return '<div class="arch"><b class="mono">'+esc(fmtDate(z.date))+'</b> '+esc(z[LANG].headline)+'</div>'}).join(""):'<p class="faint">—</p>'}
}
function setChg(el,label,v){if(!el)return;if(v==null||isNaN(v)){el.style.display="none";return}el.style.display="";el.textContent=(label?label+" ":"")+pct(v);el.className="chg "+(v>=0?"pos":"neg")}
function dailyRows(){return (D.history&&D.history.daily)||[]}
function changeVsDays(n){var d=dailyRows();if(d.length<n+1)return null;var ref=d[d.length-1-n][4];return ref?(S.price/ref-1)*100:null}
function range30(){var d=dailyRows().slice(-30);if(!d.length)return null;return [Math.min.apply(null,d.map(function(r){return r[3]})),Math.max.apply(null,d.map(function(r){return r[2]}))]}
function setRange(bar,txt,lo,hi,p){if(!$(bar)||!(hi>lo))return;$(bar).style.left=Math.max(0,Math.min(100,(p-lo)/(hi-lo)*100))+"%";$(txt).textContent=money(lo,4)+"  →  "+money(hi,4)}
function renderPrice(){
  if($("tkPrice"))$("tkPrice").textContent=money(S.price,4);setChg($("tkChg"),"",S.chg24);
  if(!$("price"))return;
  $("price").textContent=money(S.price,4);
  setChg($("chg24"),"24 h",S.chg24);var c7=peer7();setChg($("chg7"),LANG==="fr"?"7 j":"7d",c7!=null?c7:changeVsDays(7));setChg($("chg30"),LANG==="fr"?"30 j":"30d",changeVsDays(30));
  $("priceNote").textContent=st.live?t("price_live"):(D.market?t("price_robot",{t:ago(S.at)}):t("price_snap"));
  setRange("r24m","r24t",S.lo24,S.hi24,S.price);var r=range30();if(r)setRange("r30m","r30t",r[0],r[1],S.price);
  each("#curseg button",function(b){var c=b.dataset.c;b.disabled=!st.fx[c];b.setAttribute("aria-pressed",String(c===cur))});
  renderKpis();renderSupply();renderStatus();
}
function renderStatus(){
  var s=$("status");if(!s)return;var fresh=D.market?(Date.now()-ts(D.market.generated_at))<6*3600e3:false;
  s.className="status"+(st.live?" live":(fresh?" ok":""));
  $("statusText").textContent=st.live?t("live"):(D.market?t("updated")+" "+ago(D.market.generated_at):t("snapshot_short"));
}
function renderKpis(){
  var el=$("kpis");if(!el)return;
  var items=[[t("k_mcap"),big(S.price*S.circ),t("k_mcap_n")],[t("k_fdv"),big(S.price*S.total),t("k_fdv_n")],
    [t("k_vol"),S.volAll?big(S.volAll):big(S.vol),S.volAll?t("k_vol_all"):t("k_vol_bn")],[t("k_circ"),cnt(S.circ)+" FET",t("k_circ_n",{p:num(S.circ/S.total*100,1)})],
    [t("k_ath"),pct((S.price/R.SUPPLY.ath-1)*100),t("k_ath_n",{d:L(R.SUPPLY.athDate)})]];
  if(S.fng)items.push([t("k_fng"),S.fng.value+" / 100",(T[LANG].fng[S.fng.label]||S.fng.label)+" · "+t("k_fng_n")]);
  var dv=D.derivs;if(dv&&dv.funding_avg!=null&&Date.now()-ts(dv.generated_at)<12*3600e3)items.push([t("k_fund"),fmtFund(dv.funding_avg),t("k_fund_n",{l:T[LANG].lv_level[dv.level]||""}),"#levier"]);
  var pf=peerSym("FET"),pb=peerSym("BTC");if(pf&&pb&&pf.chg7!=null&&pb.chg7!=null){var dl=pf.chg7-pb.chg7;items.push([t("k_vsbtc"),dl>3?t("cp_better"):(dl<-3?t("cp_worse"):t("cp_same")),t("cp_btc_n",{f:pct(pf.chg7),b:pct(pb.chg7)}),"#compare"])}
  var N=D.network,sk=N&&N.staking;if(sk)items.push([t("k_stk"),"≈ "+num(sk.apr_est,1)+" %",t("k_stk_n",{b:num(sk.bonded_fet/1e6,0)}),"#token"]);
  if(N&&N.proposals){var vo=N.proposals.filter(function(p){return p.status==="voting"});items.push([t("k_vote"),vo.length?t("k_vote_on",{n:vo.length}):t("k_vote_none"),vo.length?vo[0].title:t("k_vote_last",{id:(N.proposals[0]||{}).id||"—"}),"#token"])}
  el.innerHTML=items.map(kpiHtml).join("");
}
function renderSupply(){
  var c=S.circ/S.total*100;
  each(".supplybar",function(e){e.innerHTML='<i style="width:'+c+'%;background:var(--accent)"></i><i style="flex:1;background:var(--line2)"></i>'});
  each(".supplyleg",function(e){e.innerHTML='<span style="--c:var(--accent)">'+t("supply_in")+' '+cnt(S.circ)+' ('+num(c,1)+(LANG==="fr"?' %':'%')+')</span><span style="--c:var(--line2)">'+t("supply_out")+' '+cnt(S.total-S.circ)+'</span>'});
}
/* --- Calendrier fusionné --- */
function allEvents(){
  var out=R.CAL.map(function(c){var x=L(c);return {k:c.k,iso:c.iso,c:c.c,w:x.w,t:x.t,p:x.p,b:x.b,robot:false}});
  ((D.network&&D.network.proposals)||[]).forEach(function(p){if(p.status!=="voting"||!p.voting_end)return;out.push({k:"up",iso:p.voting_end,c:"var(--warn)",w:fmtDate(p.voting_end),t:t("gov_end",{id:p.id,t:p.title}),p:p.summary||"",b:t("c_auto"),robot:true,url:p.url})});
  ((D.events&&D.events.items)||[]).forEach(function(e){if(!e||!e.date)return;var past=Date.parse(e.date)<Date.now()-864e5;out.push({k:past?"past":"up",iso:e.date,c:e.firm?"var(--good)":"var(--info)",w:fmtDate(e.date),t:L(e.title),p:L(e.note),b:t("c_robot"),robot:true,url:e.url})});
  return out;
}
function daysTo(iso){return Math.ceil((Date.parse(iso)-Date.now())/864e5)}
function renderCal(){
  var el=$("cal");if(!el)return;
  var ev=allEvents(),up=ev.filter(function(e){return e.k!=="past"}),past=ev.filter(function(e){return e.k==="past"});
  up.sort(function(a,b){return (a.iso?Date.parse(a.iso):9e15)-(b.iso?Date.parse(b.iso):9e15)});
  el.innerHTML=up.concat(past).map(function(c){
    var extra="";if(c.iso&&c.k!=="past"){var d=daysTo(c.iso);if(d>0)extra=' <span class="mono" style="color:'+c.c+'">('+t("c_in",{n:d})+')</span>'}
    return '<div class="row '+(c.k==="past"?"past":"")+'"><div class="when" style="color:'+c.c+'">'+esc(c.w)+'</div><div><h3>'+esc(c.t)+extra+'</h3><p>'+esc(c.p)+(c.url?' <a href="'+esc(safeUrl(c.url))+'" target="_blank" rel="noopener">↗</a>':'')+'</p></div><span class="pill" style="--c:'+c.c+'">'+esc(c.b)+'</span></div>';
  }).join("");
}
function renderNext(){
  var el=$("nextEv");if(!el)return;
  var up=allEvents().filter(function(e){return e.k!=="past"&&e.iso&&Date.parse(e.iso)>Date.now()-36e5}).sort(function(a,b){return Date.parse(a.iso)-Date.parse(b.iso)}).slice(0,3);
  el.innerHTML=up.map(function(e){var d=daysTo(e.iso);return '<li><span class="mono when" style="color:'+e.c+'">'+esc(e.w)+'</span><span>'+esc(e.t)+(d>0?' <span class="faint mono">· '+t("c_in",{n:d})+'</span>':'')+'</span></li>'}).join("")||'<li class="faint">—</li>';
}
/* --- Nouvelles --- */
var nview={tag:"all",src:"all",q:"",lim:30};
var eview={org:"all",q:"",proj:null,lim:30};
var OFFICIAL_HOSTS=/(^|\.)(superintelligence\.io|fetch\.ai|singularitynet\.io|cudos\.org|asi1\.ai|substack\.com|agentverse\.ai)$/i;
function hostOf(u){try{return new URL(u).hostname}catch(e){return ""}}
function dayTs(d){var x=String(d||"");return x.length<=10?Date.parse(x+"T12:00:00Z"):ts(x)}
function allNews(){
  var out=[];
  R.NEWS.forEach(function(n){var x=L(n);out.push({ts:Date.parse(n.d+"T12:00:00Z"),when:n.w?L(n.w):fmtDate(n.d),type:"ver",tag:n.tag,imp:n.imp,t:x.t,s:x.s,src:n.src})});
  ((D.news&&D.news.items)||[]).forEach(function(a){
    var tt=dayTs(a.date);if(isNaN(tt))return;
    var title=typeof a.title==="object"?L(a.title):(LANG==="fr"?(a.title_fr||a.title):(a.title_en||a.title));
    var sum=typeof a.summary==="object"?L(a.summary):(LANG==="fr"?(a.summary_fr||""):(a.summary_en||""));
    if(!title)return;
    out.push({ts:tt,when:fmtDate(a.date),type:OFFICIAL_HOSTS.test(hostOf(a.url))?"web":"media",tag:tagKey(a.tag),imp:R.IMP[a.impact]?a.impact:"unk",t:title,s:sum,src:[[a.source_name||"Source",a.url]],added:a.added});
  });
  ((D.headlines&&D.headlines.items)||[]).forEach(function(h){var tt=ts(h.time);if(!h.t||isNaN(tt))return;var ti=h.t,lg=h.lang;
    if(LANG==="fr"&&h.lang==="en"&&h.t_fr){ti=h.t_fr;lg=null}
    if(LANG==="en"&&h.lang==="fr"){if(!h.t_en)return;ti=h.t_en;lg=null}
    out.push({ts:tt,when:fmtDate(h.time),type:"media",tag:"misc",imp:"unk",t:ti,s:"",src:[[h.src||"Source",h.url]],added:h.added,lang:lg,head:true})});
  var seen={};out=out.filter(function(n){var k=n.t.toLowerCase().replace(/[^a-z0-9à-ÿ]+/g," ").trim().slice(0,70);if(seen[k])return false;seen[k]=1;return true});
  var su={};voices().forEach(function(v){if(su[v.url]&&/\/status\/|t\.me\/|\/p\//.test(v.url))return;su[v.url]=1;
    out.push({ts:dayTs(v.date),when:fmtDate(v.date),type:v.platform==="x"?"x":(v.platform==="telegram"?"tg":"web"),voice:true,who:v.who,plat:v.platform,t:R.WHO[v.who]||R.WHO.other,s:L(v.text),url:v.url,added:v.added})});
  ((D.official&&D.official.items)||[]).forEach(function(x){if(!x||!x.url||su[x.url]||!x.title)return;su[x.url]=1;var fr=LANG==="fr"&&x.title_fr;out.push({ts:ts(x.time),when:fmtDate(x.time),type:x.platform==="youtube"?"video":"web",voice:true,who:x.who,plat:x.platform||"blog",t:R.WHO[x.who]||x.source||R.WHO.other,s:fr?x.title_fr:x.title,url:x.url,added:x.added,lang:fr?null:"en"})});
  ((D.tg&&D.tg.items)||[]).forEach(function(x){if(!x||!x.url||su[x.url]||!x.text)return;su[x.url]=1;out.push({ts:ts(x.time),when:fmtDate(x.time),type:"tg",voice:true,who:x.who,plat:"telegram",t:R.WHO[x.who]||R.WHO.other,s:x.sum?L(x.sum):x.text,url:x.url,added:x.added,lang:x.sum?null:"en"})});
  netNews().forEach(function(n){out.push(n)});
  out.sort(function(a,b){return (b.ts-a.ts)||((ts(b.added)||0)-(ts(a.added)||0))});return out;
}
function govLine(p){var d=fmtDate(p.voting_end||p.submit),tl=p.tally||{},tot=(tl.yes||0)+(tl.no||0)+(tl.abstain||0)+(tl.no_with_veto||0);
  if(p.status==="voting")return t("gov_voting",{d:d,y:tot?Math.round((tl.yes||0)/tot*100)+" %":"—"});
  return t(p.status==="passed"?"gov_passed":(p.status==="rejected"?"gov_rejected":"gov_other"),{d:d,s:p.status})}
function netNews(){var N=D.network,out=[];if(!N)return out;
  (N.proposals||[]).forEach(function(p){var tt=ts(p.submit);if(!p.title||isNaN(tt))return;
    out.push({ts:tt,when:fmtDate(p.submit),type:"gov",tag:"net",imp:p.status==="voting"?"watch":"neu",t:t("gov_t",{id:p.id,t:p.title}),s:govLine(p)+(p.summary?" "+p.summary:""),src:[["Mintscan",p.url]],added:p.submit})});
  (N.releases||[]).forEach(function(r){var tt=ts(r.date);if(isNaN(tt))return;var nm=r.name&&r.name!==r.tag?r.name:"";
    out.push({ts:tt,when:fmtDate(r.date),type:"dev",tag:"net",imp:"neu",t:t("dev_t",{l:L(r.label),v:r.tag}),s:nm+(r.pre?(nm?" · ":"")+t("dev_pre"):""),src:[["GitHub",r.url]],added:r.added})});
  return out}
function newsItem(n){
  var nb=isNew(n)?'<span class="newb">'+t("new_badge")+'</span>':'';
  var lg=n.lang&&n.lang!==LANG?' <span class="tag">'+esc(n.lang.toUpperCase())+'</span>':'';
  if(n.voice){var pl=(T[LANG].plat[n.plat]||n.plat||"");return '<article class="item voice '+esc(n.type)+'"><div class="d">'+esc(n.when)+'</div><div><h3>'+esc(n.t)+' <span class="tag">'+esc(pl)+'</span>'+lg+nb+'</h3><p>'+esc(n.s)+'</p><div class="meta src"><a href="'+esc(safeUrl(n.url))+'" target="_blank" rel="noopener">'+t("see_orig")+' ↗</a></div></div></article>'}
  var i=R.IMP[n.imp]||R.IMP.unk;
  return '<article class="item" style="--c:'+i.c+'"><div class="d">'+esc(n.when)+'</div><div><h3>'+esc(n.t)+lg+nb+'</h3>'+(n.s?'<p>'+esc(n.s)+'</p>':'')+'<div class="meta">'+(n.head?'':'<span class="tag">'+esc(L(R.TAGS[n.tag]||R.TAGS.misc))+'</span><span class="pill" style="--c:'+i.c+'">'+esc(L(i))+'</span>')+'<span class="auto">'+t({ver:"src_ver",web:"src_web",gov:"src_gov",dev:"src_dev"}[n.type]||"src_media")+'</span><span class="src faint">'+(n.src||[]).map(function(s){return '<a href="'+esc(safeUrl(s[1]))+'" target="_blank" rel="noopener">'+esc(s[0])+'</a>'}).join(" · ")+'</span></div></div></article>';
}
function renderNews(){
  var feed=$("feed");
  var all=allNews();
  var mini=$("miniNews");if(mini)mini.innerHTML=all.filter(function(n){return !n.voice}).slice(0,5).map(function(n){var i=R.IMP[n.imp]||R.IMP.unk;return '<li><span class="mono when" style="color:'+i.c+'">'+esc(n.when)+'</span><span>'+esc(n.t)+(isNew(n)?' <span class="newb">'+t("new_badge")+'</span>':'')+'</span></li>'}).join("");
  if(!feed)return;
  var nNew=all.filter(isNew).length,bn=document.querySelector('#nsrc button[data-s="new"]');
  if(bn){bn.textContent=t("src_new")+(nNew?" ("+nNew+")":"");bn.style.display=nNew?"":"none";if(!nNew&&nview.src==="new")nview.src="all"}
  each("#nsrc button",function(x){x.setAttribute("aria-pressed",String(x.dataset.s===nview.src))});
  var tags=["all"].concat(Object.keys(R.TAGS).filter(function(k){return all.some(function(n){return !n.voice&&!n.head&&n.tag===k})}));
  $("nfilters").innerHTML=tags.map(function(k){return '<button type="button" class="chip" data-t="'+k+'" aria-pressed="'+(nview.tag===k)+'">'+esc(k==="all"?t("n_tags"):L(R.TAGS[k]))+'</button>'}).join("");
  var q=nview.q.toLowerCase();
  var list=all.filter(function(n){
    if(nview.tag!=="all"&&(n.voice||n.head||n.tag!==nview.tag))return false;
    if(nview.src==="new"){if(!isNew(n))return false}else if(nview.src!=="all"&&n.type!==nview.src)return false;
    return !q||(n.t+" "+n.s).toLowerCase().indexOf(q)>=0});
  feed.innerHTML=list.slice(0,nview.lim).map(newsItem).join("")||'<div class="empty"><b>'+t("n_none_t")+'</b>'+t("n_none")+'</div>';
  $("more").style.display=list.length>nview.lim?"":"none";
  var nb=$("newsBanner"),g=D.sources&&D.sources.generated_at||(D.news&&D.news.generated_at);
  var since=nNew?' <button type="button" class="chip" id="seeNew">'+esc(t("new_since",{n:nNew}))+' →</button>':'';
  if(g){var old=(Date.now()-ts(g))>8*3600e3;nb.innerHTML='<div class="banner '+(old?'warn':'info')+'"><b>'+t(old?"n_robot_old":"n_robot_ok")+'</b><span class="muted" style="font-size:14px">'+t("n_robot_txt",{t:ago(g)})+(old?t("n_robot_old_txt"):"")+'</span>'+since+'</div>'}
  else nb.innerHTML='<div class="banner info"><b>'+t("n_robot_none")+'</b><span class="muted" style="font-size:14px">'+t("n_robot_none_txt",{d:L(R.AS_OF)})+'</span>'+since+'</div>';
  renderSources();
}
function renderSources(){
  var el=$("srcs");if(!el)return;var S2=D.sources||{},tg={},wb={};
  (S2.telegram||[]).forEach(function(x){tg[x.handle]=x});(S2.web||[]).forEach(function(x){wb[x.key]=x});
  ((D.tg&&D.tg.channels)||[]).forEach(function(x){var o=tg[x.handle];if(!o||ts(x.checked_at)>ts(o.checked_at))tg[x.handle]=x});
  ((D.official&&D.official.sources)||[]).forEach(function(x){var o=wb[x.key];if(!o||ts(x.checked_at)>ts(o.checked_at))wb[x.key]=x});
  function chk(at){return at?t("srcs_checked",{t:ago(at)}):t("srcs_never")}
  var h='<h3 class="srch">'+t("srcs_tg")+'</h3><div class="srcl">'+R.TG_CHANNELS.map(function(c){var x=tg[c[0]]||{};return '<a href="https://t.me/'+esc(c[0])+'" target="_blank" rel="noopener"><b>'+esc(c[1])+'</b><small>t.me/'+esc(c[0])+'</small><small>'+(x.last_post?esc(t("srcs_last",{d:fmtDate(x.last_post)}))+' · ':'')+esc(chk(x.checked_at))+'</small></a>'}).join("")+'</div>';
  h+='<h3 class="srch">'+t("srcs_x")+' <span class="faint mono">· '+esc(chk(S2.x_checked_at))+'</span></h3><div class="srcl">'+R.X_ACCOUNTS.map(function(a){return '<a href="https://x.com/'+esc(a[0])+'" target="_blank" rel="noopener"><b>'+esc(a[1])+'</b><small>@'+esc(a[0])+'</small></a>'}).join("")+'</div>';
  h+='<h3 class="srch">'+t("srcs_web")+'</h3><div class="srcl">'+R.WEB_SOURCES.map(function(w){var x=wb[w[0]]||{};return '<a href="'+esc(safeUrl(w[2]))+'" target="_blank" rel="noopener"><b>'+esc(L(w[1]))+'</b><small>'+esc(w[2].replace("https://","").replace(/\/$/,""))+'</small><small>'+(x.last_post?esc(t("srcs_last",{d:fmtDate(x.last_post)}))+' · ':'')+esc(chk(x.checked_at))+'</small></a>'}).join("")+'</div>';
  h+='<h3 class="srch">'+t("srcs_yt")+'</h3><div class="srcl">'+R.YT_CHANNELS.map(function(c){var x=wb[c[2]]||{};return '<a href="https://www.youtube.com/channel/'+esc(c[0])+'" target="_blank" rel="noopener"><b>'+esc(c[1])+'</b><small>YouTube</small><small>'+(x.last_post?esc(t("srcs_last",{d:fmtDate(x.last_post)}))+' · ':'')+esc(chk(x.checked_at))+'</small></a>'}).join("")+'</div>';
  var nk=(D.network&&D.network.checked)||{};
  h+='<h3 class="srch">'+t("srcs_net")+'</h3><div class="srcl"><a href="https://www.mintscan.io/fetchai/proposals" target="_blank" rel="noopener"><b>'+esc(t("srcs_gov"))+'</b><small>rest-fetchhub.fetch.ai</small><small>'+esc(chk(nk.gov))+'</small></a>'+R.DEV_REPOS.map(function(r){return '<a href="https://github.com/'+esc(r[0])+'/releases" target="_blank" rel="noopener"><b>'+esc(L(r[1]))+'</b><small>github.com/'+esc(r[0])+'</small><small>'+esc(chk(nk.dev))+'</small></a>'}).join("")+'</div>';
  var mc=S2.media_checked_at;if(D.headlines&&D.headlines.generated_at&&(!mc||ts(D.headlines.generated_at)>ts(mc)))mc=D.headlines.generated_at;
  h+='<h3 class="srch">'+t("srcs_media")+' <span class="faint mono">· '+esc(chk(mc))+'</span></h3>';
  el.innerHTML=h;
}
/* --- Écosystème : la « bible » des projets et les archives complètes --- */
function fold(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\u2019/g,"'")}
function bil(s){s=String(s||"");var i=s.indexOf(" / ");return i>0?(LANG==="fr"?s.slice(0,i):s.slice(i+3)):s}
function ecoProj(id){return ((D.projects&&D.projects.projects)||[]).filter(function(x){return x.id===id})[0]}
function ecoCard(p){
  var s=R.EST[p.st]||R.EST.live,stx=p.status?L(p.status):L(s),org=(R.EORG.filter(function(o){return o[0]===p.org})[0]||[0,{fr:p.org,en:p.org}])[1];
  var links=(p.links||[]).map(function(l){var u=String(l[1]||""),lab=bil(l[0]);return u.charAt(0)==="#"?'<a class="chip" href="'+esc(u)+'">'+esc(lab)+'</a>':'<a class="chip" href="'+esc(safeUrl(u))+'" target="_blank" rel="noopener">'+esc(lab)+' ↗</a>'}).join("");
  var ms=p.mentions||[],news;
  if(ms.length)news='<details class="ecomen"><summary>'+esc(t("eco_news",{n:p.n_all}))+(p.n30?' · '+esc(t("eco_30",{n:p.n30})):'')+' · '+esc(t("eco_last",{t:ago(p.last)}))+'</summary><ul>'+ms.map(function(m){var tt=m.title||{};return '<li><span class="mono faint">'+esc(fmtDate(m.time))+'</span> <a href="'+esc(safeUrl(m.url))+'" target="_blank" rel="noopener">'+esc(tt[LANG]||tt.en||"")+'</a>'+(m.source?' <span class="faint">· '+esc(m.source)+'</span>':'')+'</li>'}).join("")+'</ul><button type="button" class="chip" data-proj="'+esc(p.id)+'">'+esc(t("eco_all_news"))+(p.n_all>ms.length?' ('+p.n_all+')':'')+' →</button></details>';
  else news='<p class="faint small" style="margin:0">'+t("eco_none")+'</p>';
  return '<article class="card eco" id="eco-'+esc(p.id)+'"><div class="ecohd"><h3>'+esc(bil(p.name))+'</h3><span class="pill" style="--c:'+s.c+'">'+esc(stx)+'</span></div><div class="faint small ecometa">'+esc(L(org))+' · '+esc(L(R.ECAT[p.cat]||{fr:p.cat,en:p.cat}))+'</div><p>'+esc(L(p.desc))+'</p>'+(links?'<div class="ecolinks">'+links+'</div>':'')+news+'</article>';
}
function arcItem(i){
  var tt=i.title||{},kinds=T[LANG].arc_kind||{};
  var chips=(i.p||[]).filter(function(id){return id!=="fet-token"&&id!==eview.proj}).slice(0,4).map(function(id){var p=ecoProj(id);return p?'<button type="button" class="tag ptag" data-proj="'+esc(id)+'">'+esc(bil(p.name))+'</button>':''}).join("");
  return '<article class="item"><div class="d">'+esc(fmtDate(i.time))+'</div><div><h3><a href="'+esc(safeUrl(i.url))+'" target="_blank" rel="noopener">'+esc(tt[LANG]||tt.en||"")+'</a></h3><div class="meta src"><span class="tag">'+esc(kinds[i.kind]||i.kind||"")+'</span>'+(i.source?'<span class="faint">'+esc(i.source)+'</span>':'')+chips+'</div></div></article>';
}
var arcLoading=false;
function loadArchive(){if(arcLoading||D.archive)return;arcLoading=true;loadJson("archive").then(function(a){arcLoading=false;if(a&&a.items){D.archive=a;renderEco()}})}
function renderEco(){
  var grid=$("ecoGrid");if(!grid)return;
  var P=(D.projects&&D.projects.projects)||[],q=fold(eview.q.trim());
  each("#eorg button",function(x){x.setAttribute("aria-pressed",String(x.dataset.o===eview.org))});
  if(P.length){
    var ps=P.filter(function(p){if(eview.org!=="all"&&p.org!==eview.org)return false;return !q||fold(p.name+" "+p.desc.fr+" "+p.desc.en+" "+p.id).indexOf(q)>=0});
    grid.innerHTML=ps.map(ecoCard).join("")||'<div class="empty">'+t("eco_empty")+'</div>';
    var pj=D.projects;$("ecoStats").textContent=pj.archive_since?t("eco_count",{n:pj.count,m:pj.archive_count,d:fmtDate(pj.archive_since),t:ago(pj.generated_at)}):t("eco_count0",{n:pj.count});
  }
  var A=D.archive&&D.archive.items;
  if(!A){if(curTab==="eco")loadArchive();return}
  var list=A.filter(function(i){if(eview.proj&&(i.p||[]).indexOf(eview.proj)<0)return false;if(!q)return true;var tt=i.title||{};return fold((tt.fr||"")+" "+(tt.en||"")+" "+(i.source||"")).indexOf(q)>=0});
  var pp=eview.proj&&ecoProj(eview.proj);
  $("arcHead").innerHTML=pp?esc(t("arc_for",{p:bil(pp.name)}))+' <span class="faint small">('+esc(t("arc_n",{n:list.length}))+')</span> <button type="button" class="chip" id="arcClear">'+esc(t("arc_clear"))+'</button>':esc(t("arc_title"))+' <span class="faint small">('+esc(t("arc_n",{n:list.length}))+')</span>';
  $("arcFeed").innerHTML=list.slice(0,eview.lim).map(arcItem).join("")||'<div class="empty">'+t("arc_none")+'</div>';
  $("arcMore").style.display=list.length>eview.lim?"":"none";
}
/* --- Alertes --- */
function alertsRecent(h){return ((D.alerts&&D.alerts.items)||[]).filter(function(a){return a&&a.time&&Date.now()-ts(a.time)<h*3600e3}).sort(function(a,b){return ts(b.time)-ts(a.time)})}
function phoneLine(){var tp=R.NTFY[LANG]||R.NTFY.en;return '<p class="faint small phone" style="margin:8px 0 0">'+t("al_phone",{t:'<a href="https://ntfy.sh/'+esc(tp)+'" target="_blank" rel="noopener">'+esc(tp)+'</a>'})+' <button class="copy" type="button" data-copy="'+esc(tp)+'">'+t("copy")+'</button></p>'}
function renderAlerts(){
  var tab=document.querySelector('#tabs a[data-t="today"]');
  if(tab){var n=alertsRecent(24).filter(function(a){return a.level!=="info"}).length,b=tab.querySelector(".tbadge");if(n){if(!b){b=document.createElement("span");b.className="tbadge";tab.appendChild(b)}b.textContent=n;b.setAttribute("aria-label",n+" "+t("al_title"))}else if(b)b.remove()}
  var el=$("alertsBox");if(!el)return;var A=alertsRecent(48);
  var hd='<div class="alhead"><h2>'+t("al_title")+'</h2>'+(D.alerts?'<span class="faint mono small">'+t("updated")+' '+esc(ago(D.alerts.generated_at))+'</span>':'')+'</div>';
  if(!A.length){el.className="card alerts calm";el.innerHTML=hd+'<p class="muted" style="margin:4px 0 0;font-size:14px">'+t("al_none")+'</p><p class="faint small" style="margin:6px 0 0">'+t("al_note")+'</p>'+phoneLine();return}
  var col={high:"var(--bad)",medium:"var(--warn)",info:"var(--info)"};
  el.className="card alerts";
  el.innerHTML=hd+'<ul class="allist">'+A.slice(0,4).map(function(a){var c=col[a.level]||col.info;return '<li style="--c:'+c+'"><div class="alt"><span class="pill" style="--c:'+c+'">'+esc(T[LANG].al_lvl[a.level]||a.level)+'</span><span class="tag">'+esc(T[LANG].al_kind[a.kind]||a.kind)+'</span><span class="faint mono small">'+esc(ago(a.time))+'</span></div><b>'+esc(L(a.title))+'</b>'+(L(a.detail)?'<p>'+esc(L(a.detail))+'</p>':'')+(a.url?'<a class="small" href="'+esc(safeUrl(a.url))+'" target="_blank" rel="noopener">'+t("al_link")+' ↗</a>':'')+'</li>'}).join("")+'</ul><p class="faint small" style="margin:8px 0 0">'+t("al_note")+'</p>'+phoneLine();
}
/* --- Levier et comparaison --- */
function kpiHtml(i){var tag=i[3]?'a':'div';return '<'+tag+' class="kpi"'+(i[3]?' href="'+i[3]+'"':'')+'><div class="k">'+esc(i[0])+'</div><div class="v">'+esc(i[1])+'</div><div class="n">'+esc(i[2])+'</div></'+tag+'>'}
function fmtFund(f){if(f==null||isNaN(f))return "—";var v=f*100;return (v>0?"+":(v<0?"−":""))+num(Math.abs(v),4)+(LANG==="fr"?" %":"%")}
function cls(v){return v>0?"pos":(v<0?"neg":"")}
function peerSym(sym){var p=D.peers;if(!p||!p.items||Date.now()-ts(p.generated_at)>12*3600e3)return null;return p.items.filter(function(x){return x.sym===sym})[0]||null}
function peer7(){var p=D.peers,f=peerSym("FET");if(!f||f.chg7==null||Date.now()-ts(p.asof||p.generated_at)>6*3600e3)return null;return f.chg7}
function renderLevier(){
  var el=$("lvBody");if(!el)return;var d=D.derivs;
  if(!d||!d.venues||!d.venues.length){el.innerHTML='<div class="empty">'+t("lv_none")+'</div>';return}
  var lvc={calm:"var(--good)",watch:"var(--warn)",hot:"var(--bad)"}[d.level]||"var(--info)",agg=d.agg&&Date.now()-ts(d.agg.asof)<12*3600e3?d.agg:null,g=d.gate;
  var h='<section class="card verdict" style="--c:'+lvc+'"><div class="bhead"><h2>'+t("lv_plain")+' <span class="pill" style="--c:'+lvc+'">'+esc(T[LANG].lv_level[d.level]||d.level)+'</span></h2><span class="faint mono small">'+esc(t("lv_asof",{t:ago(d.generated_at)}))+'</span></div><p class="vtxt">'+esc(L(d.verdict))+'</p></section>';
  var part=d.venues.reduce(function(a,v){return a+(v.oi_usd||0)},0),k=[];
  k.push([t("lv_oi"),usdBig(agg?agg.oi_usd:part),agg?t("lv_oi_all",{c:agg.oi_chg24!=null?pct(agg.oi_chg24):"—"}):t("lv_oi_part")+(g&&g.oi_chg24!=null?" · Gate 24 h "+pct(g.oi_chg24):"")]);
  k.push([t("lv_fund"),fmtFund(d.funding_avg),t("lv_fund_n")]);
  if(agg&&agg.liq24!=null)k.push([t("lv_liq"),usdBig(agg.liq24),t("lv_liq_n",{l:usdBig(agg.liq24_long||0),s:usdBig(agg.liq24_short||0)})]);
  else if(g)k.push([t("lv_liq"),usdBig((g.liq_long_24h||0)+(g.liq_short_24h||0)),t("lv_liq_gate")+" · "+t("lv_liq_n",{l:usdBig(g.liq_long_24h||0),s:usdBig(g.liq_short_24h||0)})]);
  if(g&&g.lsr_account)k.push([t("lv_long"),num(g.lsr_account/(1+g.lsr_account)*100,0)+(LANG==="fr"?" %":"%"),t("lv_long_n",{r:num(g.lsr_account,2)})]);
  h+='<div class="kpis gap">'+k.map(kpiHtml).join("")+'</div>';
  var sm='style="font-size:11.5px"';
  h+='<div class="grid2 gap"><div class="card"><h2>'+t("lv_tbl")+'</h2><div class="tw"><table class="lvt"><thead><tr><th>'+t("lv_ex")+'</th><th class="r">'+t("lv_f")+'</th><th class="r">'+t("lv_oif")+'</th></tr></thead><tbody>'+
   d.venues.map(function(v){return '<tr><td><a href="'+esc(safeUrl(v.url))+'" target="_blank" rel="noopener">'+esc(v.name)+' ↗</a><div class="faint" '+sm+'>'+esc(ago(v.asof))+'</div></td><td class="r mono">'+fmtFund(v.funding)+'</td><td class="r mono">'+cnt(v.oi_fet||0)+' FET<div class="faint" '+sm+'>≈ '+usdBig(v.oi_usd||0)+'</div></td></tr>'}).join("")+
   (agg?'<tr><td><a href="'+esc(safeUrl(agg.url))+'" target="_blank" rel="noopener">Coinglass ↗</a><div class="faint" '+sm+'>'+t("lv_total")+' · '+esc(ago(agg.asof))+'</div></td><td class="r mono">'+fmtFund(agg.funding)+'</td><td class="r mono">≈ '+usdBig(agg.oi_usd)+'</td></tr>':'')+
   '</tbody></table></div></div><div class="card"><h2>'+t("lv_chart")+'</h2><div class="sub">'+t("lv_chart_sub")+'</div><div class="minichart" id="oiChart"><div class="tip" id="oiTip"></div></div></div></div>';
  el.innerHTML=h;drawOi();
}
function drawOi(){var g=D.derivs&&D.derivs.gate;lineChart($("oiChart"),$("oiTip"),g&&g.series,function(v){return usdBig(v)},function(x){return new Date(x).toLocaleString(loc(),{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})})}
function lineChart(box,tip,pts,fv,ft){
  if(!box||!box.clientWidth)return;
  Array.prototype.forEach.call(box.querySelectorAll("svg,.empty"),function(n){n.remove()});
  if(!pts||pts.length<2){var e=document.createElement("div");e.className="empty";e.textContent="—";box.appendChild(e);return}
  var W=box.clientWidth,H=box.clientHeight||190,pl=6,pr=60,pt=10,pb=22,xs=pts.map(function(p){return p[0]}),ys=pts.map(function(p){return p[1]});
  var x0=xs[0],x1=xs[xs.length-1],lo=Math.min.apply(null,ys),hi=Math.max.apply(null,ys),pad=(hi-lo)*.15||hi*.02;lo-=pad;hi+=pad;
  function X(v){return pl+(v-x0)/(x1-x0)*(W-pl-pr)}function Y(v){return pt+(1-(v-lo)/(hi-lo))*(H-pt-pb)}
  var NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 "+W+" "+H);svg.setAttribute("role","img");svg.setAttribute("aria-label",t("lv_chart"));
  var g="";for(var i=0;i<=3;i++){var v=lo+(hi-lo)*i/3,y=Y(v);g+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'" stroke="#232c47"/><text x="'+(W-pr+8)+'" y="'+(y+4)+'" fill="#7a85a8" font-size="11" font-family="JetBrains Mono,monospace">'+esc(fv(v))+'</text>'}
  var d="";pts.forEach(function(p,i){d+=(i?"L":"M")+X(p[0]).toFixed(1)+" "+Y(p[1]).toFixed(1)});
  g+='<path d="'+d+'" fill="none" stroke="#8b8cff" stroke-width="2" stroke-linejoin="round"/>';
  [0,.5,1].forEach(function(f,k){var tt=x0+(x1-x0)*f;g+='<text x="'+X(tt)+'" y="'+(H-6)+'" fill="#7a85a8" font-size="11" text-anchor="'+(k===0?"start":k===2?"end":"middle")+'">'+esc(new Date(tt).toLocaleTimeString(loc(),{hour:"2-digit",minute:"2-digit"}))+'</text>'});
  g+='<line class="cx" y1="'+pt+'" y2="'+(H-pb)+'" stroke="#7a85a8" stroke-dasharray="3 3" style="display:none"/><circle class="cd" r="5" fill="#8b8cff" stroke="#0a0e1a" stroke-width="2" style="display:none"/><rect class="hit" x="'+pl+'" y="0" width="'+(W-pl-pr)+'" height="'+H+'" fill="transparent"/>';
  svg.innerHTML=g;box.insertBefore(svg,tip);
  var hit=svg.querySelector(".hit"),cx=svg.querySelector(".cx"),cd=svg.querySelector(".cd");
  function move(ev){var r=svg.getBoundingClientRect(),px=(ev.touches?ev.touches[0].clientX:ev.clientX)-r.left,tv=x0+(px-pl)/(W-pl-pr)*(x1-x0),idx=0,best=1e18;xs.forEach(function(x,i){var dd=Math.abs(x-tv);if(dd<best){best=dd;idx=i}});var p=pts[idx],x=X(p[0]),y=Y(p[1]);cx.setAttribute("x1",x);cx.setAttribute("x2",x);cx.style.display="";cd.setAttribute("cx",x);cd.setAttribute("cy",y);cd.style.display="";tip.style.display="block";tip.innerHTML=esc(fv(p[1]))+"<small>"+esc(ft(p[0]))+"</small>";tip.style.left=Math.min(Math.max(x-tip.offsetWidth/2,0),W-tip.offsetWidth)+"px";tip.style.top=Math.max(y-54,0)+"px"}
  hit.addEventListener("mousemove",move);hit.addEventListener("touchmove",move,{passive:true});hit.addEventListener("touchstart",move,{passive:true});hit.addEventListener("mouseleave",function(){cx.style.display="none";cd.style.display="none";tip.style.display="none"});
}
function renderCompare(){
  var el=$("cpBody");if(!el)return;var p=D.peers;
  if(!p||!p.items||!p.items.length){el.innerHTML='<div class="empty">'+t("cp_none")+'</div>';return}
  var it=p.items,fet=it.filter(function(x){return x.sym==="FET"})[0],btc=it.filter(function(x){return x.sym==="BTC"})[0];
  var h='<section class="card verdict" style="--c:var(--accent)"><div class="bhead"><h2>'+t("cp_plain")+'</h2><span class="faint mono small">'+esc(t("cp_asof",{t:ago(p.asof||p.generated_at)}))+'</span></div><p class="vtxt">'+esc(L(p.verdict))+'</p></section>';
  var k=[];
  if(fet&&btc&&fet.chg7!=null&&btc.chg7!=null){var dl=fet.chg7-btc.chg7;k.push([t("cp_btc"),dl>3?t("cp_better"):(dl<-3?t("cp_worse"):t("cp_same")),t("cp_btc_n",{f:pct(fet.chg7),b:pct(btc.chg7)})])}
  if(p.ai_avg7!=null)k.push([t("cp_ai"),pct(p.ai_avg7),t("cp_ai_n")]);
  h+='<div class="kpis gap">'+k.map(kpiHtml).join("")+'</div>';
  var rows=it.filter(function(r){return r.chg7!=null}).slice().sort(function(a,b){return b.chg7-a.chg7}),mx=Math.max.apply(null,[5].concat(rows.map(function(r){return Math.abs(r.chg7)})));
  function pr(r){return money(r.price,r.price<1?4:2)}
  h+='<div class="card gap"><h2>'+t("cp_chart")+'</h2><div class="sub">'+t("cp_chart_sub")+'</div><div class="bars" id="cpBars">'+rows.map(function(r){var w=Math.abs(r.chg7)/mx*50,up=r.chg7>=0,tip=r.name+" · "+pr(r)+" · "+t("cp_24")+" "+pct(r.chg24)+" · "+t("cp_7")+" "+pct(r.chg7);
    return '<div class="brow'+(r.sym==="FET"?" me":"")+'" tabindex="0" data-tip="'+esc(tip)+'" aria-label="'+esc(tip)+'"><span class="bl">'+esc(r.sym)+'</span><span class="btrack"><b class="zero"></b><i class="'+(up?"up":"dn")+'" style="'+(up?"left":"right")+':50%;width:'+w.toFixed(2)+'%"></i></span><span class="bv mono">'+pct(r.chg7)+'</span></div>'}).join("")+'<div class="tip" id="cpTip"></div></div></div>';
  h+='<div class="card gap"><h2>'+t("cp_tbl")+'</h2><div class="tw"><table class="cpt"><thead><tr><th>'+t("cp_tok")+'</th><th class="r">'+t("cp_price")+'</th><th class="r">'+t("cp_24")+'</th><th class="r">'+t("cp_7")+'</th></tr></thead><tbody>'+
   it.map(function(r){return '<tr'+(r.sym==="FET"?' class="me"':'')+'><td><b>'+esc(r.sym)+'</b> <span class="faint">'+esc(r.name)+'</span>'+(r.group!=="fet"?'<div class="faint" style="font-size:11.5px">'+esc(T[LANG].cp_grp[r.group]||"")+'</div>':'')+'</td><td class="r mono">'+pr(r)+'</td><td class="r mono '+cls(r.chg24)+'">'+pct(r.chg24)+'</td><td class="r mono '+cls(r.chg7)+'">'+pct(r.chg7)+'</td></tr>'}).join("")+'</tbody></table></div></div>';
  el.innerHTML=h;
}
/* --- Voix --- */
var vview="all";
function voices(){return ((D.voices&&D.voices.items)||[]).filter(function(v){return v&&v.date&&v.url&&v.text}).sort(function(a,b){return ts(b.date)-ts(a.date)})}
function voiceItem(v,compact){
  var who=R.WHO[v.who]||v.who_name||R.WHO.other,pl=(T[LANG].plat[v.platform]||v.platform||"");
  if(compact)return '<li><span class="mono when">'+esc(fmtDate(v.date))+'</span><span><b>'+esc(who)+'</b> · '+esc(L(v.text))+' <a href="'+esc(safeUrl(v.url))+'" target="_blank" rel="noopener">'+esc(pl)+' ↗</a></span></li>';
  return '<article class="item voice"><div class="d">'+esc(fmtDate(v.date))+'</div><div><h3>'+esc(who)+' <span class="tag">'+esc(pl)+'</span></h3><p>'+esc(L(v.text))+'</p><div class="meta src"><a href="'+esc(safeUrl(v.url))+'" target="_blank" rel="noopener">'+(LANG==="fr"?"Voir l'original":"See the original")+' ↗</a></div></div></article>';
}
function renderVoices(){
  var all=voices();
  var mini=$("miniVoices");if(mini)mini.innerHTML=allNews().filter(function(n){return n.voice}).slice(0,3).map(function(n){var pl=(T[LANG].plat[n.plat]||n.plat||"");return '<li><span class="mono when">'+esc(n.when)+'</span><span><b>'+esc(n.t)+'</b> · '+esc(n.s)+' <a href="'+esc(safeUrl(n.url))+'" target="_blank" rel="noopener">'+esc(pl)+' ↗</a></span></li>'}).join("")||'<li class="faint">—</li>';
  var pe=$("people");if(!pe)return;
  pe.innerHTML=R.PEOPLE.map(function(p){var n=all.filter(function(v){return v.who===p.id}).length;return '<div class="stat person"><h3>'+esc(p.name)+'</h3><p>'+esc(L(p.role))+'</p><div class="plinks">'+p.links.map(function(l){return '<a href="'+esc(safeUrl(l[1]))+'" target="_blank" rel="noopener">'+esc(l[0])+'</a>'}).join("")+'</div>'+(n?'<div class="faint small">'+n+' '+(LANG==="fr"?"publication(s) ici":"post(s) here")+'</div>':'')+'</div>'}).join("");
  var fl=[["all",t("v_all")]].concat(R.PEOPLE.filter(function(p){return all.some(function(v){return v.who===p.id})}).map(function(p){return [p.id,p.name]}));
  if(all.some(function(v){return !R.PEOPLE.some(function(p){return p.id===v.who})}))fl.push(["official",t("v_official")]);
  $("vfilters").innerHTML=fl.map(function(f){return '<button type="button" class="chip" data-v="'+f[0]+'" aria-pressed="'+(vview===f[0])+'">'+esc(f[1])+'</button>'}).join("");
  var list=all.filter(function(v){if(vview==="all")return true;if(vview==="official")return !R.PEOPLE.some(function(p){return p.id===v.who});return v.who===vview});
  $("vfeed").innerHTML=list.slice(0,60).map(function(v){return voiceItem(v,false)}).join("")||'<div class="empty">'+t("v_none")+'</div>';
  $("accounts").innerHTML=R.ACCOUNTS.map(function(a){return '<a href="'+esc(safeUrl(a[2]))+'" target="_blank" rel="noopener">'+esc(a[1])+'<small>'+esc(a[2].replace("https://",""))+'</small></a>'}).join("");
}
/* --- Baleines --- */
function short(a){return a?a.slice(0,6)+"…"+a.slice(-4):"?"}
function calcFlows(){var W=D.whales;if(!W||!W.generated_at)return null;
  var r={d1:{dep:0,wd:0},d7:{dep:0,wd:0},since:W.flows_since,asof:W.generated_at},c1=Date.now()-864e5;
  (W.items||[]).forEach(function(i){if(ts(i.time)<c1||!i.usd)return;if(i.kind==="to_exchange")r.d1.dep+=i.usd;else if(i.kind==="from_exchange")r.d1.wd+=i.usd});
  var c7=new Date(Date.now()-6*864e5).toISOString().slice(0,10);Object.keys(W.flows||{}).forEach(function(d){if(d>=c7){r.d7.dep+=W.flows[d].dep_usd||0;r.d7.wd+=W.flows[d].wd_usd||0}});
  return r}
function renderFlow(){
  var el=$("flowk");if(!el)return;var f=D.market&&D.market.netflow;
  if(!f||Date.now()-ts(f.asof)>24*3600e3){var c=calcFlows();if(!c){el.innerHTML='<div class="empty">—</div>';$("flowsub").textContent="";return}
    var sg2=function(v){return (v>0?"+":"")+usdBig(v)},sinceTxt=c.since&&Date.now()-ts(c.since)<7*864e5?t("w_flow_since",{d:fmtDate(c.since)}):t("w_d7");
    $("flowsub").innerHTML=esc(t("w_flow_calc",{t:ago(c.asof)}))+' · <a href="https://eth.blockscout.com/token/'+esc(R.CONTRACT)+'" target="_blank" rel="noopener">Blockscout ↗</a>';
    el.innerHTML=[[t("w_d1"),c.d1],[sinceTxt,c.d7]].map(function(i){var n=i[1].dep-i[1].wd,v=sg2(n);return '<div class="kpi"><div class="k">'+esc(i[0])+'</div><div class="v '+(n>0?"neg":(n<0?"pos":""))+'">'+esc(v)+'</div><div class="n">'+esc(t("w_dep")+" "+usdBig(i[1].dep)+" · "+t("w_wd")+" "+usdBig(i[1].wd))+'</div></div>'}).join("");return}
  $("flowsub").innerHTML=esc(t("w_flow_sub",{t:ago(f.asof)}))+' · <a href="'+esc(safeUrl(f.url||R.WHALE_CTX.src[1]))+'" target="_blank" rel="noopener">Coinglass ↗</a>';
  var sg=function(v){return (v>0?"+":"")+usdBig(v)};
  var k=[[t("w_d1"),sg(f.d1),(f.d1_dep!=null?t("w_dep")+" "+usdBig(f.d1_dep)+" · "+t("w_wd")+" "+usdBig(f.d1_wd):"")],[t("w_d30"),sg(f.d30),t("w_dep")+" "+usdBig(f.dep30)+" · "+t("w_wd")+" "+usdBig(f.wd30)]];
  if(f.days)k.push([t("w_days"),f.days_in+" / "+f.days,""]);
  el.innerHTML=k.map(function(i){return '<div class="kpi"><div class="k">'+esc(i[0])+'</div><div class="v '+(String(i[1]).charAt(0)==="+"?"neg":(String(i[1]).charAt(0)==="-"||String(i[1]).charAt(0)==="−"?"pos":""))+'">'+esc(i[1])+'</div><div class="n">'+esc(i[2])+'</div></div>'}).join("");
}
function renderNetwork(){
  var N=D.network,sl=$("stkLive"),nb=$("netBox");if(!N)return;var k=N.staking;
  if(sl&&k){var tot=S.total||(D.market&&D.market.total),sh=tot?Math.round(k.bonded_fet/tot*1000)/10:null;
    sl.innerHTML='<div class="kpis">'+[[t("net_bonded"),num(k.bonded_fet/1e6,0)+" M FET",sh!=null?t("net_share",{p:num(sh,1)}):""],[t("net_apr"),"≈ "+num(k.apr_est,1)+" %",t("net_apr_n")],[t("net_infl"),num(k.inflation_pct,1)+" %",t("net_infl_n")]].concat(k.validators?[[t("net_val"),String(k.validators),t("net_val_n")]]:[]).map(function(i){return '<div class="kpi"><div class="k">'+esc(i[0])+'</div><div class="v">'+esc(i[1])+'</div><div class="n">'+esc(i[2])+'</div></div>'}).join("")+'</div><p class="faint small" style="margin:8px 0 12px">'+esc(t("net_read",{t:ago(k.asof)}))+' · <a href="'+esc(safeUrl(k.url))+'" target="_blank" rel="noopener">Mintscan ↗</a></p>';
    var tb=$("stkTable");if(tb)tb.innerHTML=kv(R.STAKING.filter(function(r){return ["Estimated yield","Share staked"].concat(k.validators?["Active validators"]:[]).indexOf(r.en[0])<0}))}
  if(!nb)return;
  var col={voting:"var(--warn)",passed:"var(--good)",rejected:"var(--bad)"};
  var pv=(N.proposals||[]).slice(0,4).map(function(p){return '<li><span class="mono when" style="color:'+(col[p.status]||"var(--ink3)")+'">#'+esc(p.id)+'</span><span><a href="'+esc(safeUrl(p.url))+'" target="_blank" rel="noopener">'+esc(p.title)+' ↗</a><br><span class="faint small">'+esc(govLine(p))+'</span></span></li>'}).join("");
  var rv=(N.releases||[]).slice(0,5).map(function(r){return '<li><span class="mono when">'+esc(fmtDate(r.date))+'</span><span><a href="'+esc(safeUrl(r.url))+'" target="_blank" rel="noopener">'+esc(L(r.label))+' · '+esc(r.tag)+' ↗</a>'+(r.name&&r.name!==r.tag?'<br><span class="faint small">'+esc(r.name)+'</span>':'')+'</span></li>'}).join("");
  nb.innerHTML='<h3 class="srch">'+t("net_votes")+'</h3><ul class="mini">'+(pv||'<li class="faint">—</li>')+'</ul><h3 class="srch">'+t("net_dev")+'</h3><ul class="mini">'+(rv||'<li class="faint">—</li>')+'</ul><p class="faint small" style="margin:10px 0 0">'+t("net_how")+'</p>';
}
function renderOnchain(){
  var el=$("onchain");if(!el)return;var W=D.whales;
  if(!W||!W.generated_at){el.innerHTML='<div class="empty">—</div>';return}
  var K=T[LANG].kinds,col={to_exchange:"var(--bad)",from_exchange:"var(--good)",exchange_internal:"var(--ink3)",exchange_to_exchange:"var(--info)",from_market_maker:"var(--info)",to_market_maker:"var(--info)",wallet_to_wallet:"var(--ink2)",mint_burn:"var(--warn)"};
  var rows=(W.items||[]).slice().sort(function(a,b){return ts(b.time)-ts(a.time)}).slice(0,30);
  var html='<p class="faint small" style="margin:0 0 10px">'+esc(t("w_chain_note",{t:ago(W.generated_at),m:cnt(W.min_fet||100000)}))+'</p>';
  html+=rows.length?'<div class="tw"><table class="stack"><thead><tr><th>'+t("w_when")+'</th><th>'+t("w_type")+'</th><th class="r">FET</th><th>'+t("w_route")+'</th></tr></thead><tbody>'+rows.map(function(w){var k=K[w.kind]||K.wallet_to_wallet;return '<tr><td class="mono">'+esc(fmtTime(w.time))+'</td><td><span class="pill" style="--c:'+(col[w.kind]||"var(--ink2)")+'">'+esc(k)+'</span></td><td class="r mono">'+cnt(w.fet)+(w.usd?'<div class="faint" style="font-size:11.5px">≈ '+usdBig(w.usd)+'</div>':'')+'</td><td class="mono" style="font-size:12px"><a href="https://etherscan.io/tx/'+esc(String(w.hash||"").replace(/[^0-9a-fx]/gi,""))+'" target="_blank" rel="noopener">'+esc(w.from_label||short(w.from))+' → '+esc(w.to_label||short(w.to))+'</a></td></tr>'}).join("")+'</tbody></table></div>':'<div class="empty"><b>'+t("w_chain_none_t")+'</b>'+t("w_chain_none")+'</div>';
  el.innerHTML=html;
}
function renderBig(){
  var f=$("bigflow");if(!f)return;
  var tot=trades.buy+trades.sell;
  $("tBuy").textContent=tot?money(trades.bigBuy,0):"—";$("tSell").textContent=tot?money(trades.bigSell,0):"—";
  var bt=trades.bigBuy+trades.bigSell;$("tally").innerHTML=bt?'<i style="width:'+(trades.bigBuy/bt*100)+'%;background:var(--good)"></i><i style="flex:1;background:var(--bad)"></i>':'';
  $("tcount").textContent=trades.n?t("w_n",{n:trades.n}):"";
  var rows=trades.big.filter(function(x){return x.usd>=THRESH}).slice(0,60);
  if(!rows.length){f.innerHTML=st.ws?'<div class="empty"><b>'+t("w_none_t")+'</b>'+t("w_none")+'</div>':'<div class="empty"><b>'+t("w_wait_t")+'</b>'+t("w_wait")+'</div>';return}
  f.innerHTML=rows.map(function(x){return '<div class="tr '+(x.buy?'buy':'sell')+'"><span class="mono faint">'+new Date(x.ts).toLocaleTimeString(loc(),{hour:"2-digit",minute:"2-digit",second:"2-digit"})+'</span><span><span class="s '+(x.buy?'pos':'neg')+'">'+t(x.buy?"buy":"sell")+'</span> <span class="mono">'+cnt(x.q)+' FET @ '+num(x.p*fx,4)+'</span></span><b class="mono">'+money(x.usd,0)+'</b></div>'}).join("");
}
function addTrade(p,q,tm,buy){var usd=p*q;trades.n++;if(buy)trades.buy+=usd;else trades.sell+=usd;if(usd>=5000){trades.big.unshift({p:p,q:q,ts:tm,buy:buy,usd:usd});if(trades.big.length>400)trades.big.pop()}}
function recomputeBig(){trades.bigBuy=0;trades.bigSell=0;trades.big.forEach(function(x){if(x.usd>=THRESH){if(x.buy)trades.bigBuy+=x.usd;else trades.bigSell+=x.usd}})}
/* --- Carnet --- */
var bookTimer=null;
function startBook(){if(bookTimer)return;var go=function(){bget("/api/v3/depth?symbol=FETUSDT&limit=100").then(function(d){st.book=true;renderBookData(d.bids.map(function(x){return [+x[0],+x[1]]}),d.asks.map(function(x){return [+x[0],+x[1]]}),null);renderFresh()}).catch(function(){st.book=false;stopBook();renderBookSnap()})};go();bookTimer=setInterval(go,3000)}
function stopBook(){if(bookTimer){clearInterval(bookTimer);bookTimer=null}}
function renderBookSnap(){
  var b=D.book;if(!$("bookNote"))return;
  if(!b||!b.levels){$("bookNote").innerHTML='<div class="empty"><b>'+t("b_none_t")+'</b>'+t("b_none")+'</div>';return}
  renderBookData(b.levels.bids,b.levels.asks,b);
}
function renderBookData(bids,asks,snap){
  if(!$("bookNote")||!bids||!asks||!bids.length||!asks.length)return;
  $("bookNote").innerHTML=snap?'<div class="banner info"><span class="muted" style="font-size:14px">'+esc(t("b_snap",{t:ago(snap.generated_at)}))+'</span></div>':'';
  var bb=bids[0][0],ba=asks[0][0],mid=(bb+ba)/2,spr=ba-bb,bs=0,as_=0;
  if(snap&&snap.depth2){bs=snap.depth2.bids_usd;as_=snap.depth2.asks_usd}else{bids.forEach(function(l){if(l[0]>=mid*0.98)bs+=l[0]*l[1]});asks.forEach(function(l){if(l[0]<=mid*1.02)as_+=l[0]*l[1]})}
  var imb=bs/(bs+as_)*100;
  $("bkpis").innerHTML=[[t("b_best_bid"),num(bb*fx,4),t("b_best_bid_n")],[t("b_best_ask"),num(ba*fx,4),t("b_best_ask_n")],[t("b_spread"),num(spr/mid*100,3)+(LANG==="fr"?" %":"%"),t("b_spread_n")],[t("b_imb"),t("b_imb_v",{p:num(imb,0)}),t("b_imb_n",{b:big(bs),a:big(as_)})]].map(function(i){return '<div class="kpi"><div class="k">'+esc(i[0])+'</div><div class="v">'+esc(i[1])+'</div><div class="n">'+esc(i[2])+'</div></div>'}).join("");
  var cb=0,ca=0,rb=bids.map(function(l){cb+=l[0]*l[1];return [l[0],l[1],l[0]*l[1],cb]}),ra=asks.map(function(l){ca+=l[0]*l[1];return [l[0],l[1],l[0]*l[1],ca]});
  var n=Math.min(12,rb.length,ra.length),mx=Math.max(rb[n-1][3],ra[n-1][3]);
  function side(rows,c){return '<div><div class="lv h"><span>'+t("b_p")+'</span><span>'+t("b_q")+'</span><span>'+t("b_c")+'</span></div>'+rows.slice(0,n).map(function(r){return '<div class="lv '+c+'" style="--w:'+(r[3]/mx*100)+'%"><span>'+num(r[0]*fx,4)+'</span><span>'+cnt(r[1])+'</span><span>'+big(r[3])+'</span></div>'}).join("")+'</div>'}
  $("ladder").innerHTML=side(rb,"b")+side(ra,"a");
  var wb=snap&&snap.walls?snap.walls.bids:rb.slice().sort(function(a,b){return b[2]-a[2]}).slice(0,3).map(function(r){return [r[0],r[2]]});
  var wa=snap&&snap.walls?snap.walls.asks:ra.slice().sort(function(a,b){return b[2]-a[2]}).slice(0,3).map(function(r){return [r[0],r[2]]});
  function walls(rows,c,lab){return '<h3 style="font-size:13.5px;margin:0 0 6px;color:var(--'+c+')">'+lab+'</h3>'+rows.map(function(r){return '<div class="tr" style="grid-template-columns:1fr auto;margin-bottom:6px"><span class="mono">'+num(r[0]*fx,4)+' <span class="faint">('+(r[0]>=mid?"+":"")+num((r[0]/mid-1)*100,2)+(LANG==="fr"?" %":"%")+')</span></span><b class="mono">'+big(r[1])+'</b></div>'}).join("")}
  $("walls").innerHTML=walls(wb,"good",t("b_wb"))+'<div style="height:10px"></div>'+walls(wa,"bad",t("b_wa"));
  drawDepth(rb,ra,mid);
}
function drawDepth(rb,ra,mid){
  var box=$("depth");if(!box)return;var W=box.clientWidth,H=box.clientHeight;if(!W)return;
  var pl=8,pr=8,pt=8,pb=22,x0=rb[rb.length-1][0],x1=ra[ra.length-1][0],ymax=Math.max(rb[rb.length-1][3],ra[ra.length-1][3]);
  function X(p){return pl+(p-x0)/(x1-x0)*(W-pl-pr)}function Y(v){return pt+(1-v/ymax)*(H-pt-pb)}
  function path(rows){var d="M"+X(rows[0][0])+" "+Y(0);rows.forEach(function(r){d+=" L"+X(r[0])+" "+Y(r[3])});d+=" L"+X(rows[rows.length-1][0])+" "+Y(0)+" Z";return d}
  var g='<path d="'+path(rb)+'" fill="rgba(62,207,142,.22)" stroke="#3ecf8e" stroke-width="2"/><path d="'+path(ra)+'" fill="rgba(255,107,122,.22)" stroke="#ff6b7a" stroke-width="2"/><line x1="'+X(mid)+'" x2="'+X(mid)+'" y1="'+pt+'" y2="'+(H-pb)+'" stroke="#6f7a9c" stroke-dasharray="3 3"/>';
  [x0,mid,x1].forEach(function(p,i){g+='<text x="'+X(p)+'" y="'+(H-6)+'" fill="#7a85a8" font-size="11" text-anchor="'+(i==0?'start':i==2?'end':'middle')+'" font-family="JetBrains Mono,monospace">'+num(p*fx,4)+'</text>'});
  g+='<rect id="dhit" x="'+pl+'" y="0" width="'+(W-pl-pr)+'" height="'+H+'" fill="transparent"/>';
  box.innerHTML='<svg viewBox="0 0 '+W+' '+H+'">'+g+'</svg><div class="tip" id="dtip"></div>';box.style.position="relative";
  var hit=$("dhit"),tip=$("dtip");
  hit.addEventListener("mousemove",function(e){var r=hit.getBoundingClientRect(),p=x0+(e.clientX-r.left)/(W-pl-pr)*(x1-x0),sd=p<mid?rb:ra,best=sd[0];sd.forEach(function(l){if(Math.abs(l[0]-p)<Math.abs(best[0]-p))best=l});tip.style.display="block";tip.innerHTML=num(best[0]*fx,4)+"<small>"+t("b_c")+" "+big(best[3])+"</small>";tip.style.left=Math.min(Math.max(e.clientX-r.left-40,0),W-120)+"px";tip.style.top="8px"});
  hit.addEventListener("mouseleave",function(){tip.style.display="none"});
}
/* --- Statique --- */
function tl(items,withSrc){return items.map(function(r){var x=L(r);return '<li style="--c:'+r.c+'"><div class="d">'+esc(x[0])+'</div><h3>'+esc(x[1])+'</h3><p>'+esc(x[2])+'</p>'+(withSrc&&r.src?'<div class="src faint small">'+r.src.map(function(s){return '<a href="'+esc(safeUrl(s[1]))+'" target="_blank" rel="noopener">'+esc(s[0])+'</a>'}).join(" · ")+'</div>':'')+'</li>'}).join("")}
function renderStatic(){
  $("chainc").innerHTML=R.CHAIN_CARDS.map(function(c){var x=L(c);return '<div class="stat"><span class="pill" style="--c:'+c.c+'">'+esc(x[0])+'</span><h3>'+esc(x[1])+'</h3><p>'+esc(x[2])+'</p></div>'}).join("");
  $("road").innerHTML=R.ROADMAP.map(function(r){var x=L(r);return '<li style="--c:'+r.c+'"><div class="d">'+esc(x[1])+' · '+esc(x[0])+'</div><h3>'+esc(x[2])+'</h3><p>'+esc(x[3])+'</p></li>'}).join("");
  $("members").innerHTML=R.MEMBERS.map(function(m){var x=L(m);return '<div class="stat"><span class="pill" style="--c:'+m.c+'">'+esc(x[1])+'</span><h3>'+esc(x[0])+'</h3><p>'+esc(x[2])+'</p></div>'}).join("");
  $("gov").innerHTML='<tbody>'+R.GOV.map(function(g){var x=L(g);return '<tr><td><b>'+esc(x[0])+'</b></td><td class="muted">'+esc(x[1])+'</td></tr>'}).join("")+'</tbody>';
  $("tline").innerHTML=tl(R.TIMELINE,true);
  $("stack").innerHTML='<thead><tr><th>'+t("a_prod")+'</th><th>'+t("a_what")+'</th><th>'+t("a_signal")+'</th></tr></thead><tbody>'+R.STACK.map(function(p){var x=L(p);return '<tr><td><b>'+esc(x[0])+'</b></td><td class="muted">'+esc(x[1])+'</td><td class="muted">'+esc(x[2])+'</td></tr>'}).join("")+'</tbody>';
  $("risk").innerHTML='<thead><tr><th>'+t("r_sev")+'</th><th>'+t("r_risk")+'</th><th>'+t("r_why")+'</th><th>'+t("r_src")+'</th></tr></thead><tbody>'+R.RISKS.map(function(r){var x=L(r);return '<tr><td style="white-space:nowrap"><span class="sev" style="--c:'+r.c+'"></span>'+esc(x[0])+'</td><td><b>'+esc(x[1])+'</b></td><td class="muted">'+esc(x[2])+'</td><td class="faint">'+esc(x[3])+'</td></tr>'}).join("")+'</tbody>';
  $("links").innerHTML=R.LINKS.map(function(l){return '<a href="'+esc(safeUrl(l[3]))+'" target="_blank" rel="noopener"><span class="tag">'+esc(L(R.LINKGROUP[l[0]]))+'</span><br>'+esc(L(l[1]))+'<small>'+esc(l[2])+'</small></a>'}).join("");
  $("dsrc").innerHTML='<thead><tr><th>'+t("res_d")+'</th><th>'+t("res_s")+'</th><th>'+t("res_f")+'</th></tr></thead><tbody>'+T[LANG].data_rows.map(function(r){return '<tr><td><b>'+esc(r[0])+'</b></td><td class="muted">'+esc(r[1])+'</td><td class="muted">'+esc(r[2].replace("{d}",L(R.AS_OF)))+'</td></tr>'}).join("")+'</tbody>';
  renderGlossary("");renderAsk();
  each(".qr",function(q){makeQR(q,q.dataset.qr)});
}
function renderGlossary(q){var el=$("gl");if(!el)return;q=(q||"").toLowerCase();el.innerHTML=L(R.GLOSSARY).filter(function(g){return !q||(g[0]+" "+g[1]).toLowerCase().indexOf(q)>=0}).map(function(g){return '<div><b>'+esc(g[0])+'</b><span>'+esc(g[1])+'</span></div>'}).join("")||'<div class="empty">'+t("gl_none")+'</div>'}
function renderFresh(){
  var el=$("fresh");if(!el)return;
  function row(n,state,c){return '<div><span>'+esc(n)+'</span><span class="mono" style="color:'+c+'">'+esc(state)+'</span></div>'}
  function f(obj,key){var g=obj&&(key?obj[key]:obj.generated_at);if(!g)return [t("h_none"),"var(--ink3)"];var age=Date.now()-ts(g);return [ago(g),age>8*3600e3?"var(--warn)":"var(--good)"]}
  function newest(){var g=[].slice.call(arguments).map(function(o){return o&&o.generated_at}).filter(Boolean).sort().pop();return g?{generated_at:g}:null}
  var p=st.live?[t("h_live"),"var(--good)"]:f(D.market),h=f(D.history),b=f(D.brief),n=f(newest(D.news,D.headlines)),v=f(newest(D.voices,D.tg,D.official)),w=f(D.whales),bk=st.book?[t("h_live"),"var(--good)"]:f(D.book),fl=D.market&&D.market.netflow&&Date.now()-ts(D.market.netflow.asof)<24*3600e3?f(D.market.netflow,"asof"):f(D.whales);
  var ytc=((D.official&&D.official.sources)||[]).filter(function(x){return /^yt-/.test(x.key)}).map(function(x){return x.checked_at}).filter(Boolean).sort().pop(),yt=f(ytc?{generated_at:ytc}:null),
    nk=(D.network&&D.network.checked)||{},gv=f(nk.gov?{generated_at:nk.gov}:null),dv2=f(nk.dev?{generated_at:nk.dev}:null);
  var tgc=((D.sources&&D.sources.telegram)||[]).concat((D.tg&&D.tg.channels)||[]).map(function(x){return x.checked_at}).filter(Boolean).sort().pop(),tg=f(tgc?{generated_at:tgc}:null),xc=f(D.sources&&D.sources.x_checked_at?{generated_at:D.sources.x_checked_at}:null),dz=f(D.derivs),pe=f(D.peers),al=f(D.alerts);
  el.innerHTML=[row(t("h_price"),p[0],p[1]),row(t("h_hist"),h[0],h[1]),row(t("h_brief"),b[0],b[1]),row(t("h_alerts"),al[0],al[1]),row(t("h_news"),n[0],n[1]),row(t("h_tg"),tg[0],tg[1]),row(t("h_x"),xc[0],xc[1]),row(t("h_voices"),v[0],v[1]),row(t("h_derivs"),dz[0],dz[1]),row(t("h_peers"),pe[0],pe[1]),row(t("h_whales"),w[0],w[1]),row(t("h_flow"),fl[0],fl[1]),row(t("h_yt"),yt[0],yt[1]),row(t("h_gov"),gv[0],gv[1]),row(t("h_dev"),dv2[0],dv2[1]),row(t("h_book"),bk[0],bk[1]),row(t("h_edit"),t("h_asof",{d:L(R.AS_OF)}),"var(--good)")].join("");
}
/* --- Calculatrices --- */
function calc(){
  if(!$("cvQty"))return;
  var q=Math.max(0,+$("cvQty").value||0);$("cvRes").textContent="= "+money(q*S.price,2);
  var sq=Math.max(0,+$("csQty").value||0),apr=Math.max(0,+$("csApr").value||0),mo=Math.max(0,+$("csMo").value||0),rw=sq*apr/100*mo/12;
  $("csRes").textContent=t("calc_stk_res",{f:num(rw,2),v:money(rw*S.price,2)});
  var cq=Math.max(0,+$("ccQty").value||0),r=+$("ccFrom").value;$("ccRes").textContent=t("calc_conv_res",{f:num(cq*r,4)});
}
/* --- QR (bibliothèque chargée seulement si une adresse de soutien existe) --- */
var qrLoading=null;
function makeQR(el,text){
  if(!text)return;
  function draw(){try{var q=window.qrcode(0,"M");q.addData(text);q.make();el.innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){}}
  if(window.qrcode){draw();return}
  if(!qrLoading)qrLoading=new Promise(function(res){var s=document.createElement("script");s.src="js/qrcode.js";s.onload=res;s.onerror=res;document.head.appendChild(s)});
  qrLoading.then(draw);
}
/* --- ASI:One --- */
var CTX_RE=/\b(asi|fet|fetch|singularity\w*|cudos|agentverse|goertzel|humayun|ocean|agix)\b/i;
function asiUrl(q){q=(q||"").trim();if(!q)return R.ASI_ONE;if(!CTX_RE.test(q))q=(LANG==="fr"?"ASI Alliance (jeton FET) : ":"ASI Alliance (FET token): ")+q;return "https://asi1.ai/chat?search="+encodeURIComponent(q)+"&webSearch=true"}
function askLinks(qs){return qs.map(function(q){return '<a class="askq" href="'+esc(asiUrl(q))+'" target="_blank" rel="noopener" data-q="'+esc(q)+'">'+esc(q)+'<span aria-hidden="true">↗</span></a>'}).join("")}
function renderAsk(){each(".asiq",function(el){var k=el.dataset.tab||curTab||"today";var qs=[].concat(L(R.ASK[k]||R.ASK.today));if(k!=="learn")qs=qs.concat(L(R.ASK.learn).slice(0,1));el.innerHTML=askLinks(qs)})}
function copyText(txt,done){try{navigator.clipboard.writeText(txt).then(function(){done(true)},function(){done(false)})}catch(e){done(false)}}
function toast(msg){var el=$("toast");if(!el)return;el.textContent=msg;el.classList.add("on");clearTimeout(toast.tm);toast.tm=setTimeout(function(){el.classList.remove("on")},3200)}
function openSheet(){var sh=$("sheet");if(!sh)return;var qs=L(R.ASK[curTab]||R.ASK.today).concat(L(R.ASK.learn).slice(0,1)).filter(function(q,i,arr){return arr.indexOf(q)===i});$("sheetQ").innerHTML=askLinks(qs);sh.hidden=false;document.body.classList.add("noscroll");setTimeout(function(){var f=sh.querySelector(".askq");if(f)f.focus()},30)}
function closeSheet(){var sh=$("sheet");if(!sh||sh.hidden)return;sh.hidden=true;document.body.classList.remove("noscroll");$("fab").focus()}

/* --- Graphique --- */
function chartEmpty(msg){var box=$("chartbox");if(!box)return;Array.prototype.forEach.call(box.querySelectorAll("svg,.empty"),function(n){n.remove()});var d=document.createElement("div");d.className="empty";d.textContent=msg;box.appendChild(d)}
function seriesFromDaily(days){return dailyRows().slice(-(days+1)).map(function(r){return [r[0]+864e5-1,r[4],r[2],r[3]]})}
function drawChart(){
  var box=$("chartbox");if(!box||!box.clientWidth)return;
  Array.prototype.forEach.call(box.querySelectorAll("svg,.empty"),function(n){n.remove()});
  var sr=series.slice();
  if(sr.length&&!liveSeries){sr[sr.length-1]=[Date.now(),S.price,S.price,S.price]}
  if(sr.length<2){chartEmpty(rangeDays===1&&!st.live?t("chart_live_only"):t("chart_none"));$("chartMeta").textContent="";return}
  var W=box.clientWidth,H=box.clientHeight,pl=8,pr=62,pt=10,pb=24;
  var xs=sr.map(function(p){return p[0]}),ys=sr.map(function(p){return p[1]*fx});
  var x0=xs[0],x1=xs[xs.length-1],lo=Math.min.apply(null,ys),hi=Math.max.apply(null,ys),pad=(hi-lo)*.08||hi*.02;lo-=pad;hi+=pad;
  function X(v){return pl+(v-x0)/(x1-x0)*(W-pl-pr)}function Y(v){return pt+(1-(v-lo)/(hi-lo))*(H-pt-pb)}
  var NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 "+W+" "+H);svg.setAttribute("role","img");svg.setAttribute("aria-label","FET");
  var up=ys[ys.length-1]>=ys[0],col=up?"#3ecf8e":"#ff6b7a";
  var g='<defs><linearGradient id="ga" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="'+col+'" stop-opacity=".26"/><stop offset="1" stop-color="'+col+'" stop-opacity="0"/></linearGradient></defs>';
  for(var i=0;i<=4;i++){var v=lo+(hi-lo)*i/4,y=Y(v);g+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'" stroke="#232c47"/><text x="'+(W-pr+8)+'" y="'+(y+4)+'" fill="#7a85a8" font-size="11" font-family="JetBrains Mono,monospace">'+num(v,4)+'</text>'}
  var d="";sr.forEach(function(p,i){d+=(i?"L":"M")+X(p[0]).toFixed(1)+" "+Y(p[1]*fx).toFixed(1)});
  g+='<path d="'+d+' L'+X(x1)+" "+(H-pb)+" L"+X(x0)+" "+(H-pb)+' Z" fill="url(#ga)"/><path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="2" stroke-linejoin="round"/>';
  var fmt=rangeDays<=1?{hour:"2-digit",minute:"2-digit"}:{day:"numeric",month:"short"};
  for(var k=0;k<5;k++){var tt=x0+(x1-x0)*k/4;g+='<text x="'+X(tt)+'" y="'+(H-6)+'" fill="#7a85a8" font-size="11" text-anchor="'+(k==0?"start":k==4?"end":"middle")+'">'+new Date(tt).toLocaleString(loc(),fmt)+'</text>'}
  g+='<line id="cx" y1="'+pt+'" y2="'+(H-pb)+'" stroke="#7a85a8" stroke-dasharray="3 3" style="display:none"/><circle id="cd2" r="5" fill="'+col+'" stroke="#0a0e1a" stroke-width="2" style="display:none"/><rect id="hit" x="'+pl+'" y="0" width="'+(W-pl-pr)+'" height="'+H+'" fill="transparent"/>';
  svg.innerHTML=g;box.insertBefore(svg,$("tip"));
  var hit=svg.querySelector("#hit"),cx=svg.querySelector("#cx"),cd2=svg.querySelector("#cd2"),tip=$("tip");
  function move(ev){var r=svg.getBoundingClientRect(),px=(ev.touches?ev.touches[0].clientX:ev.clientX)-r.left,tv=x0+(px-pl)/(W-pl-pr)*(x1-x0);var a=0,b=xs.length-1;while(b-a>1){var m=(a+b)>>1;if(xs[m]<tv)a=m;else b=m}var idx=Math.abs(xs[a]-tv)<Math.abs(xs[b]-tv)?a:b,p=sr[idx],x=X(p[0]),y=Y(p[1]*fx);cx.setAttribute("x1",x);cx.setAttribute("x2",x);cx.style.display="";cd2.setAttribute("cx",x);cd2.setAttribute("cy",y);cd2.style.display="";tip.style.display="block";tip.innerHTML=money(p[1],4)+"<small>"+new Date(p[0]).toLocaleString(loc(),liveSeries?{dateStyle:"medium",timeStyle:"short"}:{dateStyle:"medium"})+"</small>";tip.style.left=Math.min(Math.max(x-tip.offsetWidth/2,0),W-tip.offsetWidth)+"px";tip.style.top=Math.max(y-58,0)+"px"}
  hit.addEventListener("mousemove",move);hit.addEventListener("touchmove",move,{passive:true});hit.addEventListener("mouseleave",function(){cx.style.display="none";cd2.style.display="none";tip.style.display="none"});
  $("chartMeta").textContent=t("chart_var",{v:pct((ys[ys.length-1]/ys[0]-1)*100)});
}
var BIN={1:"interval=15m&limit=96",7:"interval=1h&limit=168",30:"interval=4h&limit=180",60:"interval=1d&limit=61"};
function loadSeries(days){
  rangeDays=days;
  each("#rngseg button",function(x){x.setAttribute("aria-pressed",String(+x.dataset.r===days))});
  if(!st.live){liveSeries=false;series=days===1?[]:seriesFromDaily(days);drawChart();return}
  bget("/api/v3/klines?symbol=FETUSDT&"+BIN[days]).then(function(k){liveSeries=true;series=k.map(function(c){return [c[0],parseFloat(c[4]),parseFloat(c[2]),parseFloat(c[3])]});drawChart()})
  .catch(function(){liveSeries=false;series=days===1?[]:seriesFromDaily(days);drawChart()});
}

/* ============================ DONNÉES ============================ */
function applyMarket(m){
  if(!m||!(m.price>0))return;D.market=m;
  if(!st.live){S.price=m.price;S.chg24=m.chg24;S.hi24=m.hi24;S.lo24=m.lo24;S.vol=m.vol_binance_usdt;S.at=m.generated_at}
  if(m.circ)S.circ=m.circ;if(m.total)S.total=m.total;if(m.fng)S.fng=m.fng;
  if(m.fx){if(m.fx.CAD)st.fx.CAD=m.fx.CAD;if(m.fx.EUR)st.fx.EUR=m.fx.EUR}
}
function loadJson(name){var u=function(){return "data/"+name+".json?ts="+Date.now()};
  /* un raté passager du serveur (503 pendant une mise en ligne) : on réessaie 2 fois avant d'abandonner */
  return jget(u(),7000).catch(function(){return new Promise(function(ok){setTimeout(ok,1500)}).then(function(){return jget(u(),7000)})})
    .catch(function(){return new Promise(function(ok){setTimeout(ok,4000)}).then(function(){return jget(u(),9000)})}).catch(function(){return null})}
function refreshData(first){
  return Promise.all(["market","history","news","brief","voices","whales","book","events","derivs","peers","alerts","sources","tg","headlines","official","network","projects"].map(loadJson)).then(function(r){
    if(r[0])applyMarket(r[0]);if(r[1]&&r[1].daily)D.history=r[1];D.news=r[2]||D.news;D.brief=r[3]||D.brief;D.voices=r[4]||D.voices;D.whales=r[5]||D.whales;D.book=r[6]||D.book;D.events=r[7]||D.events;
    D.derivs=r[8]||D.derivs;D.peers=r[9]||D.peers;D.alerts=r[10]||D.alerts;D.sources=r[11]||D.sources;D.tg=r[12]||D.tg;D.headlines=r[13]||D.headlines;D.official=r[14]||D.official;D.network=r[15]||D.network;D.projects=r[16]||D.projects;
    if(D.archive&&!first)D.archive=null;
    renderAllDynamic();if(first||!st.live)loadSeries(rangeDays);
  });
}
function renderAllDynamic(){renderAlerts();renderBrief();renderPrice();renderNews();renderVoices();renderLevier();renderCompare();renderFlow();renderOnchain();renderNetwork();renderBig();renderCal();renderNext();renderFresh();renderEco();calc();if(curTab==="book"&&!st.book)renderBookSnap()}
/* --- Couche « direct » : fonctionne seulement si la page est hébergée sur un site web --- */
function loadLive(){
  return jget("https://api.coingecko.com/api/v3/coins/fetch-ai?localization=false&tickers=false&community_data=false&developer_data=false&sparkline=false",6000).then(function(j){
    var m=j.market_data;S.price=m.current_price.usd;S.volAll=m.total_volume.usd;S.circ=m.circulating_supply||S.circ;S.total=m.total_supply||S.total;S.hi24=m.high_24h.usd;S.lo24=m.low_24h.usd;S.chg24=m.price_change_percentage_24h;
    if(m.current_price.cad)st.fx.CAD=m.current_price.cad/m.current_price.usd;if(m.current_price.eur)st.fx.EUR=m.current_price.eur/m.current_price.usd;
    st.live=true;
  }).catch(function(){return bget("/api/v3/ticker/24hr?symbol=FETUSDT").then(function(x){S.price=+x.lastPrice;S.hi24=+x.highPrice;S.lo24=+x.lowPrice;S.chg24=+x.priceChangePercent;S.vol=+x.quoteVolume;st.live=true})})
  .then(function(){renderPrice();renderFresh();loadSeries(rangeDays);loadMarkets();seedTrades();openWS()});
}
function loadMarkets(){jget("https://api.coingecko.com/api/v3/coins/fetch-ai/tickers?include_exchange_logo=false&order=volume_desc&depth=false").then(function(j){var tk=(j.tickers||[]).filter(function(x){return /^(USDT|USD|USDC)$/.test(x.target)}).slice(0,8);if(!tk.length||!$("markets"))return;$("markets").innerHTML='<table><tbody>'+tk.map(function(x){return '<tr><td>'+esc(x.market.name)+'</td><td class="mono">'+esc(x.base+"/"+x.target)+'</td><td class="r mono">'+num(x.last*fx,4)+'</td><td class="r mono">'+usdBig(x.converted_volume&&x.converted_volume.usd||0)+'</td></tr>'}).join("")+'</tbody></table>'}).catch(function(){})}
function seedTrades(){bget("/api/v3/aggTrades?symbol=FETUSDT&limit=1000").then(function(a){a.forEach(function(x){addTrade(+x.p,+x.q,x.T,!x.m)});recomputeBig();renderBig()}).catch(function(){})}
var wsTry=0;
function openWS(){
  var ws;try{ws=new WebSocket(WSH[wsTry%WSH.length]+"/stream?streams=fetusdt@miniTicker/fetusdt@aggTrade")}catch(e){return}
  ws.onopen=function(){st.ws=true;renderFresh();renderBig()};
  ws.onmessage=function(e){var m;try{m=JSON.parse(e.data)}catch(_){return}var d=m.data||m;
    if(d.e==="24hrMiniTicker"){var p=parseFloat(d.c);if(!p)return;var prev=S.price;S.price=p;var el=$("price");if(el){el.textContent=money(p,4);el.classList.remove("up","down");void el.offsetWidth;if(p!==prev)el.classList.add(p>prev?"up":"down")}if($("tkPrice"))$("tkPrice").textContent=money(p,4);if(p>S.hi24)S.hi24=p;if(p<S.lo24)S.lo24=p;setRange("r24m","r24t",S.lo24,S.hi24,p)}
    else if(d.e==="aggTrade"){addTrade(parseFloat(d.p),parseFloat(d.q),d.T,!d.m);if(curTab==="whales")renderBig()}};
  ws.onclose=function(){st.ws=false;wsTry++;renderFresh();if(wsTry<8)setTimeout(openWS,Math.min(30000,3000*(wsTry+1)))};
  ws.onerror=function(){try{ws.close()}catch(_){}};
}

/* ============================ NAVIGATION ============================ */
var ids=R.TABS.map(function(x){return x[0]}),curTab=null;
function show(id,scroll){
  if(ids.indexOf(id)<0)id="today";
  each(".panel",function(p){p.classList.toggle("on",p.id==="p-"+id)});
  each("#tabs a",function(a){if(a.dataset.t===id)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(curTab==="book"&&id!=="book")stopBook();
  curTab=id;
  if(id==="book"){if(st.live)startBook();else renderBookSnap()}
  if(id==="today")drawChart();
  if(id==="levier")drawOi();
  if(id==="whales")renderBig();
  if(id==="eco"){renderEco();loadArchive()}
  var act=document.querySelector('#tabs a[data-t="'+id+'"]');if(act&&act.scrollIntoView)try{act.scrollIntoView({block:"nearest",inline:"center"})}catch(_){}
  document.title=L(R.TABS.filter(function(x){return x[0]===id})[0][1])+" · "+(LANG==="fr"?"Radar ASI Alliance":"ASI Alliance Radar");
  if(scroll)window.scrollTo(0,0);
}
function route(scroll){show((location.hash||"").slice(1),scroll)}

/* ============================ CONSTRUCTION ============================ */
function build(){
  document.documentElement.lang=LANG==="fr"?"fr-CA":"en";
  $("brandName").textContent=LANG==="fr"?"Radar ASI Alliance":"ASI Alliance Radar";
  $("tabs").setAttribute("aria-label",t("tabs_label"));
  $("tabs").innerHTML=R.TABS.map(function(x){return '<a href="#'+x[0]+'" data-t="'+x[0]+'">'+esc(L(x[1]))+'</a>'}).join("");
  $("main").innerHTML=R.TABS.map(function(x){return '<section class="panel" id="p-'+x[0]+'">'+B[x[0]]()+'</section>'}).join("");
  $("langBtn").textContent=t("lang_btn");$("langBtn").setAttribute("aria-label",t("lang_label"));
  $("fabTxt").textContent=t("asi_btn");$("sheetTitle").textContent=t("asi_title");$("sheetLead").textContent=t("asi_lead");$("sheetOwnLab").textContent=t("asi_own");$("sheetOwn").placeholder=t("asi_own_ph");$("sheetGo").textContent=t("asi_open");$("sheetAthena").textContent=t("asi_athena");if($("sheetAgent"))$("sheetAgent").innerHTML=R.AGENT_HANDLE&&R.AGENT_URL?esc(t("sheet_agent",{h:R.AGENT_HANDLE}))+' <a href="'+esc(safeUrl(R.AGENT_URL))+'" target="_blank" rel="noopener">'+esc(t("sheet_agent_go"))+'</a>':"";$("sheetIndep").textContent=t("asi_indep");$("sheetClose").setAttribute("aria-label",t("close"));
  $("footShare").innerHTML=shareBtn(t("share_foot"))+(R.SUPPORT&&(R.SUPPORT.eth||R.SUPPORT.native)?' <button class="sharebtn" type="button" data-support="1">'+esc(t("foot_support"))+'</button>':'');$("footWarn").innerHTML=t("foot_warn");$("footIndep").textContent=t("foot_indep");$("footMeta").textContent=t(GH?"foot_meta_gh":"foot_meta",{v:R.VERSION,d:L(R.AS_OF)});showVisits();
  each("#rngseg button",function(b){var r=+b.dataset.r;b.textContent=r===1?"24 h":(LANG==="fr"?r+" j":r+"d")});
  renderStatic();renderAllDynamic();bind();
  if(window.ResizeObserver&&$("chartbox")){var ro=new ResizeObserver(function(){drawChart()});ro.observe($("chartbox"))}
}
function bind(){
  $("curseg").addEventListener("click",function(e){var b=e.target.closest("button[data-c]");if(!b||b.disabled)return;cur=b.dataset.c;fx=st.fx[cur]||1;renderPrice();drawChart();renderBig();calc();if(curTab==="book"&&!st.book)renderBookSnap()});
  $("rngseg").addEventListener("click",function(e){var b=e.target.closest("button[data-r]");if(b)loadSeries(+b.dataset.r)});
  $("nfilters").addEventListener("click",function(e){var b=e.target.closest("button[data-t]");if(b){nview.tag=b.dataset.t;nview.lim=30;renderNews()}});
  $("nsrc").addEventListener("click",function(e){var b=e.target.closest("button[data-s]");if(!b)return;nview.src=b.dataset.s;nview.lim=30;renderNews()});
  $("newsBanner").addEventListener("click",function(e){if(e.target.closest("#seeNew")){nview.src="new";nview.tag="all";nview.lim=30;renderNews()}});
  var cpb=$("cpBody");function cpTip(e){var r=e.target.closest(".brow"),tp=$("cpTip"),bx=$("cpBars");if(!tp||!bx)return;if(!r){tp.style.display="none";return}tp.textContent=r.dataset.tip;tp.style.display="block";var br=bx.getBoundingClientRect(),rr=r.getBoundingClientRect();tp.style.left=Math.max(0,Math.min(rr.left-br.left+60,bx.clientWidth-tp.offsetWidth))+"px";var tt=rr.top-br.top-tp.offsetHeight-6;if(tt<0)tt=rr.bottom-br.top+6;tp.style.top=tt+"px"}
  cpb.addEventListener("mouseover",cpTip);cpb.addEventListener("focusin",cpTip);cpb.addEventListener("mouseleave",function(){var tp=$("cpTip");if(tp)tp.style.display="none"});cpb.addEventListener("focusout",function(){var tp=$("cpTip");if(tp)tp.style.display="none"});
  $("nq").addEventListener("input",function(e){nview.q=e.target.value;nview.lim=30;renderNews()});
  $("more").addEventListener("click",function(){nview.lim+=30;renderNews()});
  $("vfilters").addEventListener("click",function(e){var b=e.target.closest("button[data-v]");if(b){vview=b.dataset.v;renderVoices()}});
  $("glq").addEventListener("input",function(e){renderGlossary(e.target.value)});
  $("thr").addEventListener("change",function(e){THRESH=+e.target.value;recomputeBig();renderBig()});
  ["cvQty","csQty","csApr","csMo","ccQty","ccFrom"].forEach(function(id){$(id).addEventListener("input",calc)});
  $("eq").addEventListener("input",function(e){eview.q=e.target.value;eview.lim=30;renderEco()});
  $("eorg").addEventListener("click",function(e){var b=e.target.closest("button[data-o]");if(b){eview.org=b.dataset.o;renderEco()}});
  $("arcMore").addEventListener("click",function(){eview.lim+=30;renderEco()});
  $("p-eco").addEventListener("click",function(e){var b=e.target.closest("[data-proj]");if(b){eview.proj=b.dataset.proj;eview.lim=30;renderEco();var c=$("arcCard");if(c&&c.scrollIntoView)c.scrollIntoView({behavior:"smooth",block:"start"});return}
    if(e.target.closest("#arcClear")){eview.proj=null;eview.lim=30;renderEco()}});
  if($("myForm"))$("myForm").addEventListener("submit",function(e){e.preventDefault();myStake($("myAddr").value)});
}
/* Événements globaux (liés une seule fois) */
document.addEventListener("click",function(e){
  var c=e.target.closest(".copy");if(c){var b=c;copyText(b.dataset.copy,function(ok){b.textContent=ok?t("copied"):t("copy_fail");setTimeout(function(){b.textContent=t("copy")},2500)});return}
  var sb=e.target.closest("[data-share]");if(sb){shareRadar();return}
  var sp=e.target.closest("[data-support]");if(sp){goSupport();return}
});
$("langBtn").addEventListener("click",function(){LANG=LANG==="fr"?"en":"fr";try{localStorage.setItem("radar_lang",LANG)}catch(e){}var keep=curTab;build();curTab=null;show(keep||"today",false)});
$("fab").addEventListener("click",openSheet);
$("sheetClose").addEventListener("click",closeSheet);
$("sheet").addEventListener("click",function(e){if(e.target===$("sheet"))closeSheet()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeSheet()});
function syncGo(){$("sheetGo").href=asiUrl($("sheetOwn").value)}
$("sheetOwn").addEventListener("input",syncGo);
$("sheetGo").addEventListener("click",syncGo);
$("sheetOwn").addEventListener("keydown",function(e){if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();if($("sheetOwn").value.trim()){syncGo();$("sheetGo").click()}}});
window.addEventListener("hashchange",function(){route(true)});
function tickCd(){var el=$("cd");if(!el)return;var ms=R.BITHUMB_END-Date.now();if(ms<=0){el.textContent="—";return}var d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);el.textContent=d+(LANG==="fr"?" j ":"d ")+String(h).padStart(2,"0")+" h "+String(m).padStart(2,"0")+" min "+String(s).padStart(2,"0")+" s"}

/* ============================ DÉMARRAGE ============================ */
build();countVisit();route(false);tickCd();setInterval(tickCd,1000);
setTimeout(markSeen,10000);document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")markSeen()});
var rzT=null;window.addEventListener("resize",function(){clearTimeout(rzT);rzT=setTimeout(function(){if(curTab==="levier")drawOi()},150)});
refreshData(true).then(function(){loadLive().catch(function(){})});
setInterval(function(){refreshData(false)},5*60*1000);
setInterval(function(){renderFresh();renderStatus();renderBrief();renderAlerts()},60000);
})();
