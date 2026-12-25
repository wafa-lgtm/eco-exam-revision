/* Gaps found by checking the lessons against the slides, both monitoring handouts and every recording. */
{
const byId=id=>LESSONS.find(l=>l.id===id);
const add=(id,...steps)=>byId(id).steps.push(...steps);
const before=(id,i,...steps)=>byId(id).steps.splice(i,0,...steps);

add("l1",teach(P("One nuance from the slides","Une nuance du cours"),[
 P("Economics does not only explain economic facts (prices, production, consumption, markets). It also shows <b>how social relations</b> shape them.","L'économie ne se limite pas à expliquer les faits économiques (prix, production, consommation, marchés) : elle précise aussi <b>comment les rapports sociaux</b> interviennent.")]));

before("l2",0,teach(P("In plain words","En clair"),[
 P("Ordering on a site, paying a bill with BaridiMob, taking an online class, working remotely: each one is the digital economy.","Commander sur un site, payer une facture avec BaridiMob, suivre un cours en ligne, télétravailler : tout cela est l'économie numérique."),
 P("His examples: e-commerce, <b>digital banks</b>, online banking, platforms, social networks, delivery services, <b>remote work</b>, online training. The university, as a service provider, is part of it.","Ses exemples : e-commerce, <b>banques numériques</b>, opérations en ligne, plateformes, réseaux sociaux, livraison, <b>télétravail</b>, formations en ligne. L'université, prestataire de services, en fait partie.")]));
add("l2",teach(P("New sectors it created","Les nouveaux secteurs qu'elle a créés"),[
  P("<b>E-governance</b>, the <b>intelligent enterprise</b>, <b>economic monitoring</b>, <b>strategic intelligence</b>, the <b>e-marketplace</b>.","<b>Gouvernance électronique</b>, <b>entreprise intelligente</b>, <b>veille économique</b>, <b>intelligence stratégique</b>, <b>marché électronique</b>."),
  P("The Internet removes physical distance: people meet in a <b>virtual space</b>, share ideas, and a new generation of entrepreneurs and markets is born.","Internet dématérialise la distance : les échanges ont lieu dans un <b>espace virtuel</b>, d'où de nouveaux concepts, contenus, entrepreneurs et marchés."),
  P("In 1995 the web was young: the first commercial browser dated from October 1994, and sites only published content.","En 1995 le Web débutait : premier navigateur commercial en octobre 1994, et les sites ne publiaient que du contenu.")]),
 recall(P("Name the 5 new sectors.","Cite les 5 nouveaux secteurs."),[
  [P("E-governance","Gouvernance électronique"),"govern|gouvern"],[P("Intelligent enterprise","Entreprise intelligente"),"enterprise|entreprise"],[P("Economic monitoring","Veille économique"),"monitor|veille|watch"],[P("Strategic intelligence","Intelligence stratégique"),"strateg"],[P("E-marketplace","Marché électronique"),"market|marche"]]));

before("l3",0,teach(P("Why it matters: the sentence to start with","La phrase d'introduction"),[
 P("It affects a firm's <b>competitive position</b>: new channels to reach customers, changed operations, different <b>cost structures</b>, new sources of revenue.","Elle influence la <b>position concurrentielle</b> : nouveaux canaux d'accès aux clients, opérations modifiées, <b>structures de coûts</b>, nouvelles sources de revenus.")]));

add("l6",teach(P("Buying abroad: the trust problem","Acheter à l'étranger : la confiance"),[
 P("You pay online but what arrives may not match the picture. Returns and <b>refunds</b> become the issue; he said this hurt Amazon early on.","On paie en ligne mais le produit peut ne pas correspondre à l'image. Retours et <b>remboursements</b> posent problème ; selon lui cela a nui à Amazon au début."),
 P("A seller sure of the goods has no problem offering returns.","Un commerçant sûr de sa marchandise peut proposer le retour sans crainte.")]));

add("l7",
 teach(P("His example of a distinctive advantage: Amazon","Son exemple d'avantage distinctif : Amazon"),[
  P("What sets it apart: <b>delivery speed</b> (and free delivery offers).","Ce qui le distingue : la <b>rapidité de livraison</b> (et la livraison gratuite)."),
  P("Also: <b>digital marketing</b>. A good product must be easy to find online and be promoted. A community manager is a marketer helped by an IT person.","Aussi : le <b>marketing digital</b>. Un bon produit doit être bien repéré et promu. Le community manager est un marketeur assisté d'un informaticien."),
  P("Loyalty tools: loyalty cards, catalogues sent by e-mail, promotions for big events.","Fidélisation : cartes de fidélité, catalogues envoyés par e-mail, promotions lors des grands événements.")]),
 teach(P("A likely question: the impact of digital transformation","Question probable : l'impact de la transformation numérique"),[
  P("<b>1. Customer loyalty</b>: aggressive promotions (discounts on new items, good prices, attractive loyalty programme).","<b>1. Fidéliser le client</b> : promotion offensive (réductions, prix intéressants, programme de fidélité)."),
  P("<b>2. Online advertising</b>: interactive banners with a clear, attractive message.","<b>2. Publicité en ligne</b> : bandeaux interactifs au message clair et attirant."),
  P("<b>3. Permanent mobility</b>: keep finding quality, originality, choice and appeal.","<b>3. Mobilité permanente</b> : trouver la qualité, l'originalité, le choix et la séduction.")],
  P("L-A-M: Loyalty, Advertising, Mobility.","F-P-M : Fidéliser, Publicité, Mobilité.")),
 recall(P("The 3 impacts of digital transformation?","Les 3 impacts de la transformation numérique ?"),[
  [P("Customer loyalty","Fidélisation"),"loyal|fidel"],[P("Online advertising","Publicité en ligne"),"adver|pub"],[P("Permanent mobility","Mobilité permanente"),"mobil"]]));

add("l8",teach(P("Two advantages students forget","Deux avantages qu'on oublie"),[
 P("For firms: it is <b>friendlier</b> than other remote ordering, and reaches markets too hard to reach by classic selling.","Pour l'entreprise : <b>plus de convivialité</b> que la commande à distance classique, et des marchés difficiles à atteindre autrement."),
 P("For customers: an excellent <b>pre-selection tool</b>, with <b>price comparison sites</b>, a local-style market at world scale.","Pour le client : un excellent outil de <b>présélection</b>, des <b>comparateurs de prix</b>, un marché de proximité à l'échelle mondiale.")]));

add("l10",
 teach(P("Growth and what drives it","La croissance et ses moteurs"),[
  P("Fast but uneven growth, driven by <b>e-commerce</b> and <b>digital financial services</b>.","Croissance rapide mais inégale, portée par le <b>e-commerce</b> et les <b>services financiers digitaux</b>."),
  P("To reach its potential it needs heavy investment in <b>infrastructure and training</b>.","Pour réaliser son potentiel : investir massivement dans les <b>infrastructures et la formation</b>.")]),
 flip(P("Plans and cables. Guess, then tap.","Projets et câbles. Devine, puis touche."),[
  [P("Fibre target for homes?","Objectif fibre ?"),P("Connect 60% of urban homes by 2025; a national fibre backbone","60 % des foyers urbains d'ici 2025 ; backbone « Fibre Nationale »")],
  [P("Two submarine cables?","Deux câbles sous-marins ?"),P("SEA-ME-WE 4 and ALPAL-2","SEA-ME-WE 4 et ALPAL-2")],
  [P("The new cable?","Le nouveau câble ?"),P("Medusa, towards Europe","Medusa, vers l'Europe")],
  [P("Next exchange points?","Prochains points d'échange ?"),P("Planned in Oran and Constantine","Prévus à Oran et Constantine")],
  [P("Price of subscriptions?","Prix des abonnements ?"),P("Among the highest in Africa","Parmi les plus élevés d'Afrique")]]));

add("l11",teach(P("What the two laws cover, as the slides put it","Le contenu des deux lois selon le cours"),[
  P("<b>18-07</b>: legal recognition of <b>electronic contracts</b>, evidential value of digital documents, rules for <b>e-signatures</b>.","<b>18-07</b> : reconnaissance des <b>contrats électroniques</b>, valeur probante des documents numériques, réglementation des <b>signatures électroniques</b>."),
  P("<b>20-05</b>: protection of <b>critical infrastructure</b>, security duties for operators.","<b>20-05</b> : protection des <b>infrastructures critiques</b>, obligations de sécurité des opérateurs.")]),
 teach(P("Numbers that make an answer stronger","Des chiffres qui renforcent la réponse"),[
  P("Only <b>$15 million</b> invested in startups in 2022.","Seulement <b>15 M$</b> investis en 2022."),
  P("<b>30%</b> of ICT graduates leave the country.","<b>30 %</b> des diplômés TIC quittent le pays.")]));

const l16={id:"l16",c:2,t:P("Algeria: who does what","Algérie : qui fait quoi"),steps:[
 teach(P("The state leads","L'État pilote"),[
  P("Digitalisation is a <b>top priority run at presidency level</b>, through the <b>High Commission for Digitalisation</b>. He mentioned 2027 as the target date.","La numérisation est une <b>priorité pilotée au niveau de la présidence</b>, via le <b>Haut-Commissariat à la numérisation</b>. Il a cité 2027 comme échéance."),
  P("<b>ARPT</b>: grants 4G/5G licences, controls operators' prices, protects consumers (complaints down 22% since 2021).","<b>ARPT</b> : attribue les licences 4G/5G, contrôle les tarifs, protège les consommateurs (réclamations −22 % depuis 2021)."),
  P("<b>CNI</b>: modernises government IT.","<b>CNI</b> : modernise l'informatique de l'administration.")]),
 flip(P("Each company and its claim to fame","Chaque entreprise et son atout"),[
  [P("Algérie Télécom","Algérie Télécom"),P("Historic monopoly: 65% of internet traffic, 12 data centres, $120M invested in 2022","Monopole historique : 65 % du trafic, 12 centres de données, 120 M$ en 2022")],
  [P("Algérie Poste","Algérie Poste"),P("A pioneer: BaridiMob (3.5M users), online bill payment, e-signature for firms","Pionnière : BaridiMob (3,5 M), paiement des factures, signature électronique")],
  [P("Djezzy","Djezzy"),P("16.5M subscribers, first 4G+ (2022), smart-city partner, now state-owned","16,5 M d'abonnés, première 4G+ (2022), partenaire smart cities, devenu public")],
  [P("Ooredoo","Ooredoo"),P("First 5G lab in North Africa, $10M startup accelerator","Premier labo 5G d'Afrique du Nord, accélérateur de 10 M$")],
  [P("Cevital","Cevital"),P("Own e-commerce platform, ERP for its subsidiaries","Plateforme e-commerce, ERP pour ses filiales")],
  [P("Sofinance","Sofinance"),P("FinTech: digital payments with banks","FinTech : paiements digitaux avec les banques")],
  [P("Condor","Condor"),P("Local smartphones, interactive kiosks for shops","Smartphones locaux, bornes interactives")],
  [P("Yassir","Yassir"),P("Super-app valued at $300M, 4M users, expanding in sub-Saharan Africa","Super-app valorisée 300 M$, 4 M d'utilisateurs, expansion subsaharienne")],
  [P("TemTem","TemTem"),P("Last-mile logistics: 500,000 deliveries a month, $8M Series A","Dernier kilomètre : 500 000 livraisons/mois, 8 M$ en série A")],
  [P("DzayerShop","DzayerShop"),P("Made-in-Algeria marketplace, +200% in 2022","Marketplace made in Algeria, +200 % en 2022")]]),
 teach(P("Working together","Les projets communs"),[
  P("<b>Sidi Abdellah smart city</b> ($1.2 billion) and a <b>national digital identity</b> platform.","<b>Smart city de Sidi Abdellah</b> (1,2 Md$) et <b>identité digitale nationale</b>."),
  P("Training for digital jobs: <b>50,000 graduates a year</b>.","Formation aux métiers du numérique : <b>50 000 diplômés/an</b>.")]),
 said(P("Where it already works, and where it doesn't","Ce qui marche déjà, et ce qui bloque"),[
  P("<b>CNAS</b> and the retirement fund (<b>CNR</b>): certificates, contributions and pension simulation online.","<b>CNAS</b> et <b>CNR</b> : attestations, cotisations et simulation de retraite en ligne."),
  P("Ministries (trade, pharmaceutical industry) and banks use <b>platforms</b> to approve imports; customs, taxes and the central bank are connected, so every operation can be checked.","Les ministères (commerce, industrie pharmaceutique) et les banques valident les importations sur des <b>plateformes</b> ; douanes, impôts et banque d'Algérie sont connectés : tout est vérifiable."),
  P("<b>Taxes</b> are the « black spot » of digitalisation.","Les <b>impôts</b> sont « le point noir » de la numérisation.")],"15 Oct, early lectures"),
 sort(P("Who is it?","Qui est-ce ?"),[P("Algérie Poste","Algérie Poste"),P("ARPT","ARPT"),P("Yassir","Yassir"),P("Ooredoo","Ooredoo")],[
  [P("BaridiMob","BaridiMob"),0],[P("Grants 5G licences","Attribue les licences 5G"),1],[P("Super-app","Super-app"),2],[P("First 5G lab","Premier labo 5G"),3],[P("Checks operators' prices","Contrôle les tarifs"),1],[P("Online bill payment","Paiement des factures"),0]])
]};

const l17={id:"l17",c:2,t:P("Is there e-commerce in Algeria?","Y a-t-il un e-commerce en Algérie ?"),steps:[
 said(P("His question to the class","Sa question à la classe"),[
  P("In the strict sense, <b>e-commerce needs online payment</b> (la monétique). In Algeria that is still <b>very rare</b>: he said about <b>95%</b> of online purchases are <b>cash on delivery</b>.","Au sens strict, <b>pas de e-commerce sans paiement en ligne</b> (la monétique). En Algérie c'est <b>très rare</b> : environ <b>95 %</b> des achats en ligne sont payés <b>à la livraison</b>."),
  P("Instagram, TikTok and Facebook pages are <b>storefronts</b>: online sales, not true e-commerce.","Les pages Instagram, TikTok, Facebook sont des <b>vitrines</b> : de la vente en ligne, pas du vrai e-commerce."),
  P("Cash on delivery grew after <b>COVID</b>.","Le paiement à la livraison s'est développé après le <b>COVID</b>.")],"23 Nov and later lectures"),
 teach(P("Why people stay with cash","Pourquoi on reste au cash"),[
  P("<b>Fear of taxes</b>: declaring a sale means paying. He gave the profit tax (IBS) at <b>26%</b>.","<b>Peur des impôts</b> : déclarer, c'est payer. Il a cité l'IBS à <b>26 %</b>."),
  P("A large <b>parallel market</b>: no invoices, money outside banks (he gave figures of roughly half the economy or more).","Un grand <b>marché parallèle</b> : pas de factures, argent hors banques (il l'estime à environ la moitié de l'économie, voire plus)."),
  P("<b>Trust</b>: will the product match what was shown?","La <b>confiance</b> : le produit sera-t-il conforme ?")]),
 teach(P("What else holds it back","Les autres freins"),[
  P("<b>Geography</b>: the largest country in Africa. Delivery and storage everywhere are hard, so access is mostly in big cities (Algiers, Oran, Annaba, Constantine).","<b>Géographie</b> : le plus grand pays d'Afrique. Livrer et stocker partout est difficile ; l'accès reste surtout dans les grandes villes (Alger, Oran, Annaba, Constantine)."),
  P("<b>Connection quality</b> and infrastructure.","<b>Qualité de connexion</b> et infrastructures."),
  P("<b>Caution</b> of firms: return on investment is not guaranteed, and shared platforms (central purchasing) barely exist.","<b>Prudence</b> des entreprises : retour sur investissement incertain, et les plateformes (centrales d'achat) sont quasi absentes.")]),
 teach(P("What is moving","Ce qui avance"),[
  P("Payment terminals: a Finance Ministry operation to distribute <b>200,000</b> of them, with CIB and Edahabia cards.","Terminaux de paiement : une opération des Finances pour en distribuer <b>200 000</b>, avec les cartes CIB et Edahabia."),
  P("BaridiMob, delivery startups, the e-commerce law.","BaridiMob, les startups de livraison, la loi sur le commerce électronique."),
  P("Balanced conclusion, in his words: <b>real progress, but a delay remains</b>.","Conclusion nuancée, comme lui : <b>un développement réel, mais un retard</b>.")],
  P("Answer in 4 moves: definition, reality, causes, progress.","Réponse en 4 temps : définition, réalité, causes, progrès.")),
 order(P("Build the exam answer in order.","Construis la réponse dans l'ordre."),[P("Strict definition: online payment","Définition stricte : paiement en ligne"),P("Reality: cash on delivery","Réalité : paiement à la livraison"),P("Causes of the delay","Causes du retard"),P("Progress","Les progrès"),P("Balanced conclusion","Conclusion nuancée")]),
 recall(P("Name 4 reasons online payment is still rare.","Cite 4 raisons de la rareté du paiement en ligne."),[
  [P("Fear of taxes","Peur des impôts"),"tax|impot|declar"],[P("Parallel market / cash habit","Marché parallèle / habitude du cash"),"parallel|informal|informel|black|noir|cash|espece|liquide"],[P("Lack of trust","Manque de confiance"),"trust|confian|fraud"],[P("Logistics and vast territory","Logistique et vaste territoire"),"logist|territo|geograph|deliver|livraison|size|superficie"]])
]};

const l15=byId("l15");
add("l15",
 said(P("Digital transformation takes time","La transformation numérique prend du temps"),[
  P("A firm needs <b>at least 2 to 3 years</b>, with experienced project leaders and easy network access.","Une entreprise a besoin d'<b>au moins 2 à 3 ans</b>, avec des chefs de projet expérimentés et un accès réseau facile."),
  P("Firms grow from local to national to international; a website lets foreigners find and order. « The company doesn't sell, <b>the customer buys</b>. »","L'entreprise passe du local au national puis à l'international ; un site permet à l'étranger de commander. « On ne vend pas, <b>c'est le client qui achète</b>. »")],"early lectures, 15 Oct"),
 said(P("His way of thinking strategically","Sa façon de penser la stratégie"),[
  P("Veille is <b>anticipating</b> what happens on a market or in an area, for example over five years.","La veille, c'est <b>anticiper</b> ce qui se passe sur un marché ou une zone, par exemple à cinq ans."),
  P("Four questions: <b>Where was I? Where do I come from? Where am I? Where am I going?</b>","Quatre questions : <b>J'étais où ? Je viens d'où ? Je suis où ? Je vais où ?</b>"),
  P("He calls himself a consultant: expect <b>practice and real examples</b> more than theory.","Il se dit consultant : attends-toi à de la <b>pratique et des exemples</b> plus que de la théorie.")],"early lectures"),
 said(P("Smart homes and history","Domotique et histoire"),[
  P("<b>Domotics</b> and smart buildings are digital too; a connection cut is their weak point.","La <b>domotique</b> et les smart buildings en font partie ; leur point faible est la coupure de connexion."),
  P("He compared today's shift with the <b>industrial revolution</b> and the steam engine.","Il a comparé le changement actuel à la <b>révolution industrielle</b> et à la machine à vapeur.")],"early lectures"));

/* the veille chapter: what each step actually means, the example, and how the digital economy helps */
before("l13",2,teach(P("The handout's example","L'exemple du support"),[
 P("A company watches its competitors' <b>prices</b>, new <b>technologies</b> and consumers' <b>preferences</b> to improve its business strategy.","Une entreprise surveille les <b>prix</b> des concurrents, les nouvelles <b>technologies</b> et les <b>préférences</b> des consommateurs pour améliorer sa stratégie.")]));
before("l14",1,
 teach(P("What each step means","Ce que fait chaque étape"),[
  P("<b>Define needs</b>: decide what information the company needs.","<b>Définir les besoins</b> : déterminer les informations nécessaires."),
  P("<b>Collect</b>: websites, reports, media, databases.","<b>Collecter</b> : sites Internet, rapports, médias, bases de données."),
  P("<b>Sort and verify</b>: drop what is useless or unreliable.","<b>Trier et vérifier</b> : éliminer l'inutile ou le peu fiable."),
  P("<b>Analyse</b>: spot trends, opportunities and threats.","<b>Analyser</b> : identifier tendances, opportunités et menaces."),
  P("<b>Share</b>: send results to the people in charge.","<b>Diffuser</b> : transmettre aux responsables concernés."),
  P("<b>Act and evaluate</b>: take decisions and measure the results.","<b>Agir et évaluer</b> : décider et mesurer les résultats.")]),
 sort(P("Which step is it?","Quelle étape ?"),[P("Collect","Collecter"),P("Sort","Trier"),P("Analyse","Analyser"),P("Share","Diffuser")],[
  [P("Reading reports and databases","Consulter rapports et bases"),0],[P("Removing a rumour","Écarter une rumeur"),1],[P("Spotting a threat","Repérer une menace"),2],[P("Sending a summary to the director","Envoyer une synthèse au directeur"),3]]));
add("l14",recall(P("How does the digital economy make veille easier? (3 ways)","Comment l'économie numérique facilite la veille ? (3 façons)"),[
  [P("Rapid data collection","Collecte rapide des données"),"collect|rapid|fast|speed"],[P("Analysis tools","Outils d'analyse"),"analy|tool|outil"],[P("Real-time information","Information en temps réel"),"real|time|temps|reel"]]));

/* the case study's three discussion questions */
add("l12",
 teach(P("The 3 questions on the slide","Les 3 questions du cas"),[
  P("<b>Costs: does digital really cut them?</b> Not automatically. Home delivery and digital marketing are new costs, set against the margin recovered and fewer returns.","<b>Coûts : le numérique les réduit-il vraiment ?</b> Pas automatiquement : livraison à domicile et marketing digital s'ajoutent, à comparer à la marge récupérée et aux retours évités."),
  P("<b>Competition: how to face IKEA or Amazon's search ranking?</b> Don't fight on price or volume: take a <b>niche</b>, traceable eco wood and storytelling.","<b>Concurrence : comment lutter contre le SEO d'IKEA ou Amazon ?</b> Pas sur le prix : une <b>niche</b>, bois traçable et storytelling."),
  P("<b>People: what happens to shop sellers?</b> They become <b>digital ambassadors</b> or home-decoration advisors in showrooms.","<b>Humain : que deviennent les vendeurs ?</b> <b>Ambassadeurs digitaux</b> ou conseillers en décoration, dans des showrooms.")]),
 q(P("Does going digital automatically reduce Maison Decors' costs?","Le numérique réduit-il automatiquement les coûts de Maison Decors ?"),[P("Yes, always","Oui, toujours"),P("No: delivery and digital marketing add new costs","Non : livraison et marketing digital ajoutent des coûts"),P("Yes, because shops close","Oui, car les magasins ferment"),P("Costs don't matter","Les coûts ne comptent pas")],1,P("Weigh new costs against margin and fewer returns.","Comparer nouveaux coûts et gains.")));

/* words the course uses without explaining them */
const l18={id:"l18",c:1,t:P("Words you must not stumble on","Les mots à ne pas rater"),steps:[
 flip(P("Guess the meaning, then tap.","Devine le sens, puis touche."),[
  [P("Monétique","Monétique"),P("Electronic money and payment by card or phone","Paiement électronique par carte ou téléphone")],
  [P("TPE","TPE"),P("Payment terminal in a shop","Terminal de paiement électronique")],
  [P("SEO","SEO (référencement)"),P("Making a site appear high in search results","Faire remonter un site dans les recherches")],
  [P("ERP","ERP"),P("Software that manages a whole company","Logiciel de gestion intégrée de l'entreprise")],
  [P("FinTech","FinTech"),P("Technology for financial services","La technologie au service de la finance")],
  [P("Data centre","Centre de données"),P("A building full of servers that store data","Un bâtiment de serveurs qui stockent les données")],
  [P("IXP","IXP"),P("Point where networks swap traffic locally","Point d'échange du trafic entre réseaux")],
  [P("Last mile","Dernier kilomètre"),P("The final leg of a delivery, to the door","La dernière étape de la livraison")],
  [P("SME","PME"),P("Small or medium-sized business","Petite ou moyenne entreprise")],
  [P("Lifetime value","Valeur vie client"),P("What one customer brings over the whole relationship","Ce qu'un client rapporte sur toute la durée")]])
]};
const l19={id:"l19",c:3,t:P("Extra: official syllabus topics","Bonus : points du programme officiel"),steps:[
 teach(P("Read this first","À lire d'abord"),[
  P("The official syllabus lists these, but <b>none of your slides, handouts or recordings teach them</b>.","Le programme officiel les cite, mais <b>ni tes supports ni les enregistrements ne les traitent</b>."),
  P("This is general knowledge. Ask your teacher whether they are in the exam.","Ce sont des connaissances générales. Demande à l'enseignant s'ils sont à l'examen.")]),
 teach(P("Digital law","Droit du numérique"),[
  P("<b>E-contract</b>: a contract concluded at a distance by electronic means. <b>E-signature</b>: identifies the signer and shows the document was not changed.","<b>Contrat électronique</b> : conclu à distance. <b>Signature électronique</b> : identifie le signataire et garantit l'intégrité."),
  P("<b>E-advertising and prospection</b>: e-mails, banners, social ads; consent first, and a way to unsubscribe.","<b>Prospection et publicité électroniques</b> : consentement préalable et désinscription."),
  P("<b>Intellectual and commercial property</b>: copyright, trademarks, patents, domain names.","<b>Propriété intellectuelle et commerciale</b> : droit d'auteur, marques, brevets, noms de domaine.")]),
 teach(P("Veille on social networks","La veille et les réseaux sociaux"),[
  P("<b>E-reputation monitoring</b>: follow what is said about a brand. <b>Curation</b>: select, organise and share the best content.","<b>Veille réputation</b> : suivre ce qu'on dit d'une marque. <b>Curation</b> : sélectionner, organiser, partager."),
  P("Tools named in the syllabus: Twitter, LinkedIn, Mention, TweetDeck. A good LinkedIn profile builds your network.","Outils cités : Twitter, LinkedIn, Mention, TweetDeck."),
  P("<b>Running a veille project</b>: set the goal, share roles in the team, choose sources, set a calendar, review results.","<b>Gérer un projet de veille</b> : objectif, rôles, sources, calendrier, bilan.")])
]};

const at=id=>LESSONS.findIndex(l=>l.id===id);
LESSONS.splice(at("l11")+1,0,l16,l17);
LESSONS.splice(at("l15")+1,0,l18,l19);

/* practice and mock material for the new points */
addQ(2,"Selon l'enseignant, quelle part des achats en ligne en Algérie est payée à la livraison ?","According to the teacher, what share of online purchases in Algeria is paid on delivery?",["Environ 20 %","Environ 50 %","Environ 95 %","Aucun"],["About 20%","About 50%","About 95%","None"],2,"Online payment is still very rare.","Le paiement en ligne reste très rare.");
addQ(2,"Quelle institution attribue les licences 4G/5G ?","Which body grants 4G/5G licences?",["Le CNI","L'ARPT","La CNAS","Sofinance"],["CNI","ARPT","CNAS","Sofinance"],1,"The regulator: licences, prices, consumers.","Le régulateur : licences, tarifs, consommateurs.");
addQ(1,"Lequel n'est PAS un des 3 impacts de la transformation numérique ?","Which is NOT one of the 3 impacts of digital transformation?",["Fidéliser le client","La publicité en ligne","La mobilité permanente","La hausse des impôts"],["Customer loyalty","Online advertising","Permanent mobility","Higher taxes"],3,"Loyalty, advertising, mobility.","Fidélisation, publicité, mobilité.");
addQ(3,"À l'étape « Trier et vérifier », on :","At the “sort and verify” step you:",["Élimine les informations inutiles ou peu fiables","Envoie les résultats au directeur","Choisit le logo","Mesure les résultats"],["Remove useless or unreliable information","Send results to the director","Choose the logo","Measure results"],0,"Sending is Share; measuring is Act and evaluate.","Envoyer = diffuser ; mesurer = agir et évaluer.");
F.push(
 [2,"Why is online payment rare in Algeria?","Fear of taxes, parallel market and cash habit, lack of trust, logistics over a vast territory.","Pourquoi le paiement en ligne est rare ?","Peur des impôts, marché parallèle, manque de confiance, logistique."],
 [1,"3 impacts of digital transformation","Customer loyalty, online advertising, permanent mobility.","3 impacts de la transformation numérique","Fidéliser, publicité en ligne, mobilité permanente."],
 [1,"5 new sectors created","E-governance, intelligent enterprise, economic monitoring, strategic intelligence, e-marketplace.","5 nouveaux secteurs","Gouvernance électronique, entreprise intelligente, veille économique, intelligence stratégique, marché électronique."],
 [3,"His 4 strategic questions","Where was I? Where do I come from? Where am I? Where am I going?","Ses 4 questions stratégiques","J'étais où ? Je viens d'où ? Je suis où ? Je vais où ?"],
 [1,"Maison Decors: what happens to sellers?","They become digital ambassadors or decoration advisors.","Maison Decors : les vendeurs ?","Ambassadeurs digitaux ou conseillers en décoration."],
 [2,"The High Commission for Digitalisation","The state body, under the presidency, that drives digitalisation.","Le Haut-Commissariat à la numérisation","Institution rattachée à la présidence qui pilote la numérisation."]);
}
