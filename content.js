/* Lesson content. Every pair is [English, French]. */
const P=(e,f)=>[e,f];
const teach=(h,b,m)=>({k:"teach",h,b,m});
const flip=(h,c)=>({k:"flip",h,c});
const q=(qq,o,a,x)=>({k:"q",q:qq,o,a,x});
const sort=(qq,bins,it)=>({k:"sort",q:qq,bins,it});
const order=(qq,it,x)=>({k:"order",q:qq,it,x});
const recall=(qq,it)=>({k:"recall",q:qq,it});
const said=(h,b,src)=>({k:"said",h,b,src});

const LESSONS=[
{id:"l1",c:1,t:P("What is economics?","Qu'est-ce que l'économie ?"),steps:[
 teach(P("It starts with a house","Tout commence par une maison"),[
  P("From Greek: <b>oikos</b> (house) + <b>nomos</b> (to manage). Economics = managing the house.","Du grec : <b>oikos</b> (maison) + <b>nomos</b> (gérer). L'économie = la gestion de la maison."),
  P("A <b>social science</b> that studies how a society <b>produces, allocates, distributes and consumes</b> wealth.","Une <b>science sociale</b> qui étudie comment une société <b>produit, répartit, distribue et consomme</b> les richesses."),
  P("It also looks at <b>prices and markets</b>.","Elle s'intéresse aussi aux <b>prix et aux marchés</b>.")],
  P("P-A-D-C: <b>P</b>roduce it, <b>A</b>llocate it, <b>D</b>istribute it, <b>C</b>onsume it. Picture one loaf of bread going through your house.","P-R-D-C : on <b>p</b>roduit, on <b>r</b>épartit, on <b>d</b>istribue, on <b>c</b>onsomme. Imagine un pain qui traverse ta maison.")),
 q(P("« Nomos » means:","« Nomos » signifie :"),[P("House","Maison"),P("To manage, administer","Gérer, administrer"),P("Wealth","Richesse"),P("Market","Marché")],1,P("Oikos = house, nomos = manage.","Oikos = maison, nomos = gérer.")),
 recall(P("Type the four things economics studies about wealth.","Écris les quatre choses que l'économie étudie sur les richesses."),[
  [P("Production","Production"),"produ"],[P("Allocation","Répartition"),"alloc|repart"],[P("Distribution","Distribution"),"distrib"],[P("Consumption","Consommation"),"consum|consom"]])
]},
{id:"l2",c:1,t:P("The digital economy","L'économie numérique"),steps:[
 teach(P("Definition to write in the exam","La définition à écrire à l'examen"),[
  P("All economic activities of <b>production, intermediation and consumption</b> of goods and services <b>using digital technologies</b>.","L'ensemble des activités économiques de <b>production, d'intermédiation et de consommation</b> de biens et services <b>utilisant les technologies numériques</b>."),
  P("Slide version, add it for bonus precision: informational goods, digitised, so <b>reproducible or transmissible</b>.","Version du cours, à ajouter pour la précision : biens de nature informationnelle, numérisés donc <b>reproductibles ou transmissibles</b>.")],
  P("<b>P-I-C</b>: Produce, Intermediate, Consume. Take a « PIC » of the definition.","<b>P-I-C</b> : Production, Intermédiation, Consommation.")),
 flip(P("The 5 things it rests on. Tap each card.","Les 5 piliers. Touche chaque carte."),[
  [P(ICON("globe")+" 1",ICON("globe")+" 1"),P("The Internet","Internet")],[P(ICON("antenna")+" 2",ICON("antenna")+" 2"),P("ICT (information and communication technologies)","Les TIC")],[P(ICON("laptop")+" 3",ICON("laptop")+" 3"),P("Computers and smartphones","Ordinateurs et smartphones")],[P(ICON("puzzle")+" 4",ICON("puzzle")+" 4"),P("Digital platforms","Plateformes numériques")],[P(ICON("exchange")+" 5",ICON("exchange")+" 5"),P("Data exchanges","Échanges de données")]]),
 teach(P("Three names, two dates","Trois noms, deux dates"),[
  P("<b>New economy</b> (1990s) → <b>information and knowledge economy</b> → <b>digital economy</b> (today).","<b>Nouvelle économie</b> (années 1990) → <b>économie de l'information et du savoir</b> → <b>économie numérique</b> (aujourd'hui)."),
  P("<b>1995</b>: <b>Don Tapscott</b> introduces the concept.","<b>1995</b> : <b>Don Tapscott</b> introduit le concept."),
  P("<b>11 August 1994</b>: <b>Phil Brandenberger</b> makes the first secure online card purchase, a <b>Sting</b> album ($12.48).","<b>11 août 1994</b> : <b>Phil Brandenberger</b> passe la première commande sécurisée par carte : un album de <b>Sting</b> (12,48 $).")],
  P("Sting sang first (1994), Tapscott named it after (1995).","D'abord on achète Sting (1994), ensuite Tapscott lui donne un nom (1995).")),
 order(P("Tap the names from oldest to newest.","Touche les appellations de la plus ancienne à la plus récente."),[P("New economy","Nouvelle économie"),P("Information and knowledge economy","Économie de l'information et du savoir"),P("Digital economy","Économie numérique")]),
 teach(P("It touches everything","Elle touche tout"),[
  P("<b>Sectors</b>: trade and distribution, banking and insurance, education and health, administration, communication and media, tourism, industry.","<b>Domaines</b> : commerce et distribution, banque et assurance, éducation et santé, administration, communication et médias, tourisme, industrie."),
  P("It drives <b>growth, productivity, competitiveness, innovation</b>.","Elle favorise la <b>croissance, la productivité, la compétitivité, l'innovation</b>."),
  P("Characteristics: <b>dematerialisation, connectivity, innovation, automation, globalisation</b>.","Caractéristiques : <b>dématérialisation, connectivité, innovation, automatisation, mondialisation</b>.")],
  P("« <b>D</b>igital <b>C</b>ats <b>I</b>nvade <b>A</b>ll <b>G</b>ardens »: D-C-I-A-G.","D-C-I-A-M : <b>D</b>es <b>C</b>hats <b>I</b>nvitent <b>A</b>u <b>M</b>arché.")),
 recall(P("Name the 5 characteristics of the digital economy.","Cite les 5 caractéristiques de l'économie numérique."),[
  [P("Dematerialisation","Dématérialisation"),"demat"],[P("Connectivity","Connectivité"),"connect|connex"],[P("Innovation","Innovation"),"innov"],[P("Automation","Automatisation"),"automat"],[P("Globalisation","Mondialisation"),"global|mondial"]])
]},
{id:"l3",c:1,t:P("Why businesses care","Pourquoi les entreprises y tiennent"),steps:[
 teach(P("4 gifts, 4 problems","4 cadeaux, 4 problèmes"),[
  P("<b>Gifts</b>: bigger market (several countries) · efficiency (automation, lower costs) · innovation (new products) · more revenue (new sales channels).","<b>Apports</b> : élargir le marché · efficacité (automatiser, réduire les coûts) · innovation (nouveaux produits) · revenus (nouveaux canaux de vente)."),
  P("<b>Problems</b>: cybersecurity risks · having to adapt · cost of digital investment · <b>digital divide</b> (unequal access).","<b>Difficultés</b> : cybersécurité · s'adapter · coût des investissements · <b>fracture numérique</b> (accès inégal)."),
  P("The slides add <b>customer data</b>, which feeds new business models.","Le cours ajoute les <b>données clients</b>, sources de nouveaux modèles.")],
  P("Gifts = <b>M-E-I-R</b> (Market, Efficiency, Innovation, Revenue). Problems = <b>C-A-C-D</b> (Cyber, Adapt, Cost, Divide).","Apports : <b>M-E-I-R</b> (marché, efficacité, innovation, revenus). Difficultés : cyber, adaptation, coût, fracture.")),
 sort(P("Gift or problem?","Apport ou difficulté ?"),[P("Gift","Apport"),P("Problem","Difficulté")],[
  [P("Reach clients abroad","Clients dans plusieurs pays"),0],[P("Cyber attacks","Cyberattaques"),1],[P("Automated operations","Opérations automatisées"),0],[P("Unequal Internet access","Accès inégal à Internet"),1],[P("New sales channels","Nouveaux canaux de vente"),0],[P("Cost of investment","Coût des investissements"),1]]),
 q(P("« Fracture numérique » means:","La « fracture numérique » désigne :"),[P("A broken server","Un serveur en panne"),P("Unequal access to the Internet and technology","L'accès inégal à Internet et aux technologies"),P("A data leak","Une fuite de données"),P("Splitting a company","La division d'une entreprise")],1,P("Some people and regions have access, others don't.","Certains ont accès, d'autres non."))
]},
{id:"l4",c:1,t:P("The 4 actors","Les 4 acteurs"),steps:[
 teach(P("Makers, natives, users, homes","Fabricants, natifs, utilisateurs, foyers"),[
  P("<b>1. ICT producers</b>: make computing, electronic and telecom tech. <i>Google, Microsoft, Apple</i>.","<b>1. Producteurs de TIC</b> : informatique, électronique, télécoms. <i>Google, Microsoft, Apple</i>."),
  P("<b>2. Born from ICT</b>: exist only thanks to digital. <i>E-commerce sites, video games, online services, digital media</i>.","<b>2. Liées à l'apparition des TIC</b> : n'existent que grâce au numérique. <i>Sites e-commerce, jeux vidéo, services et médias en ligne</i>."),
  P("<b>3. ICT users</b>: traditional firms that use it to be more productive. <i>Banks, insurance, cars, administration, tourism</i>.","<b>3. Utilisatrices des TIC</b> : entreprises traditionnelles plus productives grâce à elles. <i>Banques, assurances, automobile, administration, tourisme</i>."),
  P("<b>4. Individuals and households</b>: leisure, studies, health, shopping, banking, social networks.","<b>4. Particuliers et ménages</b> : loisirs, études, santé, achats, banque, réseaux sociaux.")],
  P("Ask one question: « Would it exist without the Internet? » No → born from ICT. Yes, but better with it → user.","Pose la question : « existerait-elle sans Internet ? » Non → née des TIC. Oui, mais meilleure avec → utilisatrice.")),
 sort(P("Put each one in its family.","Classe chacun dans sa famille."),[P("Producer","Producteur"),P("Born from ICT","Née des TIC"),P("User","Utilisatrice"),P("Household","Ménage")],[
  [P("Apple","Apple"),0],[P("An online video game","Un jeu vidéo en ligne"),1],[P("An insurance company","Une assurance"),2],[P("A student taking an online course","Un étudiant qui suit un cours en ligne"),3],[P("Microsoft","Microsoft"),0],[P("An e-commerce site","Un site e-commerce"),1],[P("A car factory","Une usine automobile"),2]]),
 said(P("The teacher's own list of actors","La liste d'acteurs de l'enseignant"),[
  P("In class he listed: <b>companies, startups, consumers, digital platforms, banks and financial institutions, the State and regulators</b>.","En cours, il a cité : <b>les entreprises, les startups, les consommateurs, les plateformes numériques, les banques et institutions financières, l'État et les organismes de régulation</b>."),
  P("Safe answer: give the 4 categories, then add « also startups, platforms, banks, the State ».","Réponse sûre : les 4 catégories, puis « ainsi que les startups, les plateformes, les banques et l'État ».")],"15 Oct · video …025300 · 4:30")
]},
{id:"l5",c:1,t:P("E-commerce: the basics","E-commerce : les bases"),steps:[
 teach(P("Definition","Définition"),[
  P("The <b>exchange of goods and services between two parties</b> through <b>computer networks</b>, mainly the Internet.","L'<b>échange de biens et services entre deux parties</b> à travers les <b>réseaux informatiques</b>, principalement Internet."),
  P("4 characteristics: <b>speed, ease of use, remote selling, processing and transmission of digital data</b>.","4 caractéristiques : <b>rapidité, facilité d'utilisation, vente à distance, traitement et transmission de données numériques</b>."),
  P("It shortens the distance between producer and consumer.","Il diminue la distance entre producteurs et consommateurs.")]),
 teach(P("Who sells to whom?","Qui vend à qui ?"),[
  P("<b>B2C</b>: business → end consumer. <i>Buying a phone or computer on a site.</i>","<b>B2C</b> : entreprise → consommateur final. <i>Acheter un téléphone ou un ordinateur sur un site.</i>"),
  P("<b>B2B</b>: business → business. <i>Raw materials, bulk goods.</i> Automated, much bigger volumes.","<b>B2B</b> : entreprise → entreprise. <i>Matières premières, achats en gros.</i> Processus automatisés, volumes bien plus grands."),
  P("Teacher also named <b>C2C</b> (consumer → consumer) and <b>B2G</b> (business → government).","L'enseignant a aussi cité le <b>C2C</b> (consommateur → consommateur) et le <b>B2G</b> (entreprise → gouvernement).")],
  P("The letter before « 2 » sells, the letter after buys. B = Business, C = Consumer, G = Government.","La lettre avant « 2 » vend, celle après achète. B = entreprise, C = consommateur, G = gouvernement.")),
 sort(P("Which model is it?","Quel modèle ?"),[P("B2C","B2C"),P("B2B","B2B"),P("C2C","C2C"),P("B2G","B2G")],[
  [P("You buy shoes from a brand's site","Tu achètes des chaussures sur le site d'une marque"),0],[P("A factory orders steel online","Une usine commande de l'acier en ligne"),1],[P("You sell your old phone to a stranger","Tu vends ton ancien téléphone à un particulier"),2],[P("A firm sells software to a ministry","Une société vend un logiciel à un ministère"),3],[P("A pharmacy orders stock from a wholesaler","Une pharmacie commande chez un grossiste"),1]]),
 recall(P("Name the 4 characteristics of e-commerce.","Cite les 4 caractéristiques du e-commerce."),[
  [P("Speed","Rapidité"),"speed|fast|rapid"],[P("Ease of use","Facilité d'utilisation"),"ease|easy|facil|simpl"],[P("Remote selling","Vente à distance"),"remote|distance"],[P("Digital data processing and transmission","Traitement et transmission de données numériques"),"data|donne"]])
]},
{id:"l6",c:1,t:P("The 5 strategies","Les 5 stratégies"),steps:[
 teach(P("Walk down a shopping street","Marche dans une rue commerçante"),[
  P("<b>Click and mortar</b>: online <b>and</b> physical shops.","<b>Click and mortar</b> : Internet <b>et</b> magasins physiques."),
  P("<b>Online storefront</b> (vitrine): presents products, online <b>catalogue</b>.","<b>Vitrine commerciale</b> : présente les produits, <b>catalogue</b> en ligne."),
  P("<b>Online shop</b> (boutique): you <b>order and pay</b> online.","<b>Boutique en ligne</b> : on <b>commande et paie</b> en ligne."),
  P("<b>Online mall</b> (galerie): several non-competing firms, a virtual shopping centre.","<b>Galerie en ligne</b> : plusieurs entreprises non concurrentes, un centre commercial virtuel."),
  P("<b>Telecommerce platform</b>: for <b>small firms</b>, an <b>entry fee + commission</b> on sales.","<b>Plateforme de télécommerce</b> : pour les <b>petites entreprises</b>, <b>droit d'entrée + commission</b>.")],
  P("Window → shop → mall → market stall. And the shop with a door <i>and</i> a website is click and mortar.","Vitrine → boutique → galerie → comptoir. La boutique avec une porte <i>et</i> un site : click and mortar.")),
 sort(P("Match the situation to the strategy.","Associe la situation à la stratégie."),[P("Click & mortar","Click & mortar"),P("Storefront","Vitrine"),P("Shop","Boutique"),P("Mall","Galerie"),P("Platform","Plateforme")],[
  [P("A page that shows dresses, no ordering or payment","Une page qui montre des robes, sans commande ni paiement"),1],[P("A supermarket with stores and online sales","Un supermarché avec magasins et vente en ligne"),0],[P("A small artisan pays a fee to sell there","Un artisan paie un droit d'entrée pour y vendre"),4],[P("One site, many brands that don't compete","Un site, plusieurs marques non concurrentes"),3],[P("Order and pay by card on the site","Commander et payer par carte sur le site"),2]]),
 said(P("His favourite sentence","Sa phrase préférée"),[
  P("« On ne peut pas parler de commerce électronique <b>s'il n'y a pas paiement en ligne</b>. »","« On ne peut pas parler de commerce électronique <b>s'il n'y a pas paiement en ligne</b>. »"),
  P("Online payment = <b>la monétique</b>. An Instagram page with cash on delivery is only a storefront.","Le paiement en ligne = <b>la monétique</b>. Une page Instagram avec paiement à la livraison n'est qu'une vitrine.")],"23 Nov · video …16_50 · 5:25"),
 q(P("Orders by Instagram message, cash paid at the door. In the teacher's strict sense this is:","Commandes par message Instagram, espèces à la livraison. Au sens strict de l'enseignant, c'est :"),[P("Full e-commerce","Du vrai e-commerce"),P("Not e-commerce: a storefront with cash on delivery","Pas du e-commerce : une vitrine avec paiement à la livraison"),P("B2B e-commerce","Du B2B"),P("An online mall","Une galerie en ligne")],1,P("No online payment, no e-commerce.","Pas de paiement en ligne, pas de e-commerce."))
]},
{id:"l7",c:1,t:P("Principles and success factors","Principes et facteurs clés"),steps:[
 teach(P("3 principles before you start","3 principes avant de commencer"),[
  P("<b>Product uniqueness</b>: a distinctive advantage.","<b>Unicité du produit</b> : un avantage distinctif."),
  P("<b>Digitisable product</b>: e-books, music, information, travel.","<b>Produit dématérialisable</b> : livres numériques, musique, informations, voyages."),
  P("<b>Ongoing investment</b> in promotion.","<b>Investissement continu</b> en promotion.")],
  P("<b>U-D-I</b>: Unique, Digital, Invest.","<b>U-D-I</b> : Unicité, Dématérialisable, Investissement.")),
 teach(P("7 success factors: follow one customer","7 facteurs clés : suis un client"),[
  P("1. She sees an <b>attractive online ad</b>.","1. Elle voit une <b>publicité en ligne attractive</b>."),
  P("2. She opens a <b>complete catalogue</b>.","2. Elle ouvre un <b>catalogue complet</b>."),
  P("3. The products are <b>quality, original, varied</b>.","3. Les produits sont <b>de qualité, originaux, variés</b>."),
  P("4. The site is <b>ergonomic, simple, fast</b>.","4. Le site est <b>ergonomique, simple, rapide</b>."),
  P("5. She feels <b>reassured</b>: her personal data is protected.","5. Elle est <b>rassurée</b> : ses données personnelles sont protégées."),
  P("6. She pays through a <b>secure payment</b>.","6. Elle règle avec un <b>paiement sécurisé</b>."),
  P("7. She comes back: <b>loyalty</b> (promotions, programmes).","7. Elle revient : <b>fidélisation</b> (promotions, programmes).")],
  P("The slides show only 3 (catalogue, reassure, ergonomic). The revision guide lists 7: write all 7, they include the 3.","Le cours en montre 3 (catalogue, rassurer, ergonomie). Le résumé de révision en donne 7 : écris les 7, ils contiennent les 3.")),
 order(P("Rebuild the customer's journey.","Reconstruis le parcours de la cliente."),[P("Attractive ad","Publicité attractive"),P("Complete catalogue","Catalogue complet"),P("Quality products","Produits de qualité"),P("Ergonomic site","Site ergonomique"),P("Reassured: data protected","Rassurée : données protégées"),P("Secure payment","Paiement sécurisé"),P("Loyalty","Fidélisation")]),
 recall(P("Now from memory: the 7 key success factors.","De mémoire : les 7 facteurs clés de réussite."),[
  [P("Complete catalogue","Catalogue complet"),"catalog"],[P("Reassure customers","Rassurer les clients"),"reassur|rassur|trust|confian|privacy|information"],[P("Secure payment","Paiement sécurisé"),"pay|paie"],[P("Ergonomic site","Site ergonomique"),"ergo|user.?friendly|simple|website|site"],[P("Loyalty","Fidélisation"),"loyal|fidel"],[P("Online advertising","Publicité en ligne"),"adver|pub|\\bads?\\b"],[P("Quality, original, varied products","Produits de qualité, originaux, variés"),"qualit|varie|origina|product|produit"]])
]},
{id:"l8",c:1,t:P("Advantages and disadvantages","Avantages et inconvénients"),steps:[
 teach(P("For businesses","Pour les entreprises"),[
  P("<b>+</b> new markets · wider customer base · relationship with consumers · loyalty · <b>sales data recorded automatically</b> · easier promotion · better marketing.","<b>+</b> nouveaux marchés · clientèle plus large · relation avec le consommateur · fidélisation · <b>données de vente enregistrées automatiquement</b> · promotion facilitée · meilleure commercialisation."),
  P("<b>−</b> lack of trust in payment security · <b>resistance of intermediaries</b> · job losses at some distributors · lower turnover for some intermediaries.","<b>−</b> manque de confiance dans la sécurité des paiements · <b>résistance des intermédiaires</b> · pertes d'emplois chez des distributeurs · baisse du chiffre d'affaires d'intermédiaires.")]),
 teach(P("For customers","Pour les clients"),[
  P("<b>+</b> no travelling · compare prices · find the best products · no salesperson pressure · global market · discover new products.","<b>+</b> sans se déplacer · comparer les prix · trouver les meilleurs produits · pas de pression des vendeurs · marché mondial · découvrir des nouveautés."),
  P("<b>−</b> <b>cookies</b> track habits · fraud and insecure payment · dishonest seller · no human contact · hard to get redress.","<b>−</b> les <b>cookies</b> suivent les habitudes · fraude et paiement non sécurisé · vendeur malhonnête · pas de contact humain · recours difficile.")],
  P("Client problems, 5 fingers: <b>C</b>ookies, <b>F</b>raud, <b>L</b>iar seller, <b>A</b>lone, <b>R</b>edress.","5 doigts : <b>cookies, fraude, malhonnête, solitude, recours</b>.")),
 sort(P("Four boxes. Be careful who it concerns.","Quatre cases. Attention à qui c'est."),[P("Firm +","Entreprise +"),P("Firm −","Entreprise −"),P("Client +","Client +"),P("Client −","Client −")],[
  [P("Sales data saved automatically","Données de vente enregistrées automatiquement"),0],[P("Compare prices","Comparer les prix"),2],[P("Cookie tracking","Pistage par cookies"),3],[P("Intermediaries resist","Résistance des intermédiaires"),1],[P("No salesperson pressure","Pas de pression des vendeurs"),2],[P("Hard to get redress","Recours difficile"),3],[P("Access to new markets","Accès à de nouveaux marchés"),0],[P("Distributors lose jobs","Pertes d'emplois chez les distributeurs"),1]]),
 said(P("His pros and cons of the digital economy itself","Ses avantages et inconvénients de l'économie numérique"),[
  P("<b>+</b> quick access to information · developing knowledge · <b>new jobs</b> · new markets.","<b>+</b> accès rapide à l'information · développement des connaissances · <b>nouveaux métiers</b> · nouveaux marchés."),
  P("<b>−</b> <b>cybercrime</b> · threats to personal data · <b>digital divide</b> · traditional tasks disappear · dependence on technology.","<b>−</b> <b>cybercriminalité</b> · menaces sur les données personnelles · <b>fracture numérique</b> · disparition de tâches traditionnelles · dépendance à la technologie."),
  P("His cybercrime example: naive people give a code over the phone and lose their money.","Son exemple : des personnes naïves donnent un code au téléphone et perdent leur argent.")],"15 Oct · video …025300 · 2:05–4:10"),
 q(P("The question says « of the digital economy » (not e-commerce). Which belongs?","La question porte sur l'économie numérique. Lequel en fait partie ?"),[P("Dependence on technology","La dépendance à la technologie"),P("Lower import taxes","La baisse des taxes"),P("The end of banks","La fin des banques"),P("Slower information","Une information plus lente")],0,P("It's on his list of drawbacks.","C'est dans sa liste d'inconvénients."))
]},
{id:"l9",c:1,t:P("Data and Big Data","Données et Big Data"),steps:[
 teach(P("Data is the new resource","La donnée, nouvelle ressource"),[
  P("Data creates <b>value</b> and a <b>competitive advantage</b>.","Les données créent de la <b>valeur</b> et un <b>avantage concurrentiel</b>."),
  P("Firms use it to: <b>collect → store → analyse</b> behaviour → <b>understand</b> needs → <b>decide</b> better.","Les entreprises : <b>collecter → stocker → analyser</b> les comportements → <b>comprendre</b> les besoins → mieux <b>décider</b>."),
  P("<b>Big Data</b> = very large quantities of data produced and exchanged through the Internet, platforms and social networks, available in real time.","<b>Big Data</b> = très grandes quantités de données produites et échangées grâce à Internet, aux plateformes et aux réseaux sociaux, en temps réel."),
  P("<b>800 million</b> people went online for the first time in 2019–2021 (COVID: communicate, work, learn).","<b>800 millions</b> de personnes ont accédé à Internet pour la première fois entre 2019 et 2021 (COVID : communiquer, travailler, apprendre)."),
  P("2021: 90% of people online in developed countries, 57% in developing ones. Nearly 5 billion users.","2021 : 90 % connectés dans les pays développés, 57 % dans les pays en développement. Près de 5 milliards d'internautes.")],
  P("Collect, Store, Analyse, Understand, Decide: « <b>C</b>an <b>S</b>mart <b>A</b>pps <b>U</b>nderstand <b>D</b>esires? »","Collecter, stocker, analyser, comprendre, décider.")),
 order(P("Order the data chain.","Remets la chaîne des données dans l'ordre."),[P("Collect","Collecter"),P("Store","Stocker"),P("Analyse","Analyser"),P("Understand needs","Comprendre les besoins"),P("Decide","Décider")]),
 q(P("Big Data means:","Le Big Data désigne :"),[P("A very large hard disk","Un très grand disque dur"),P("Very large quantities of data produced and exchanged online","De très grandes quantités de données produites et échangées en ligne"),P("A big company's database only","La base d'une grande entreprise"),P("A search engine","Un moteur de recherche")],1,P("Volume of data from the Internet, platforms, social networks.","Volume de données issu d'Internet, des plateformes, des réseaux."))
]},
{id:"l10",c:2,t:P("Algeria: figures and networks","Algérie : chiffres et réseaux"),steps:[
 teach(P("The situation","La situation"),[
  P("The digital economy is <b>developing</b>: a chance to <b>modernise</b> the national economy.","L'économie numérique est <b>en développement</b> : une chance de <b>moderniser</b> l'économie nationale."),
  P("Difficulties: <b>infrastructure, connection quality, training, financing, late transformation</b>.","Difficultés : <b>infrastructures, qualité de connexion, formation, financement, retard de transformation</b>."),
  P("About <b>4.2% of GDP</b>, growing <b>9% a year</b> since 2018 (World Bank).","Environ <b>4,2 % du PIB</b>, <b>+9 % par an</b> depuis 2018 (Banque mondiale)."),
  P("Mobile speed, early 2022: <b>13.63 Mb/s</b> (+35.6%). The challenge is speed, not access.","Débit mobile, début 2022 : <b>13,63 Mb/s</b> (+35,6 %). L'enjeu est le débit, pas l'accès."),
  P("History: Tunisia connected first (1987 test, 1989 official), Egypt 1989, Algeria around <b>1995</b>.","Histoire : la Tunisie d'abord (essai 1987, officiel 1989), Égypte 1989, Algérie vers <b>1995</b>.")]),
 flip(P("Infrastructure: guess, then tap.","Infrastructures : devine, puis touche."),[
  [P("3G coverage?","Couverture 3G ?"),P("Almost the whole territory","Presque tout le territoire")],[P("4G coverage?","Couverture 4G ?"),P("85% of the population (45% in 2018)","85 % de la population (45 % en 2018)")],[P("5G?","5G ?"),P("Tests and deployment projects (planned 2025)","Tests et projets de déploiement (prévu 2025)")],[P("Optical fibre?","Fibre optique ?"),P("More than 120,000 km","Plus de 120 000 km")],[P("Data centres?","Centres de données ?"),P("12 (15 PB)","12 (15 Po)")],[P("Submarine cables?","Câbles sous-marins ?"),P("5 (12 Tbps)","5 (12 Tbps)")],[P("Exchange points (IXP)?","Points d'échange (IXP) ?"),P("Only one, in Algiers: 35% local traffic (70% next door)","Un seul, à Alger : 35 % de trafic local (70 % chez les voisins)")]]),
 teach(P("Why the connection lagged","Pourquoi la connexion a pris du retard"),[
  P("<b>Double monopoly of Algérie Télécom</b> (bandwidth and fixed line).","<b>Double monopole d'Algérie Télécom</b> (bande passante et réseau fixe)."),
  P("<b>Building norms</b> and <b>insufficient infrastructure</b>.","<b>Normes de construction</b> et <b>insuffisance d'infrastructures</b>."),
  P("<b>Huge territory</b> and population size.","<b>Étendue du territoire</b> et taille de la population.")],
  P("<b>M-N-I-T</b>: Monopoly, Norms, Infrastructure, Territory.","<b>M-N-I-T</b> : Monopole, Normes, Infrastructures, Territoire.")),
 q(P("Which number goes with the 4G network?","Quel chiffre correspond à la 4G ?"),[P("35%","35 %"),P("45%","45 %"),P("85%","85 %"),P("99%","99 %")],2,P("85% today, 45% was 2018.","85 % ; 45 % c'était 2018.")),
 recall(P("Why did connection quality lag?","Pourquoi ce retard de connexion ?"),[
  [P("Algérie Télécom monopoly","Monopole d'Algérie Télécom"),"monopol"],[P("Building norms","Normes de construction"),"norm"],[P("Insufficient infrastructure","Infrastructures insuffisantes"),"infra"],[P("Territory and population","Territoire et population"),"territo|population|size|etendue|superficie"]])
]},
{id:"l11",c:2,t:P("Algeria: who, which law, what blocks","Algérie : acteurs, lois, obstacles"),steps:[
 teach(P("Public, private, startups","Public, privé, startups"),[
  P("<b>Public</b>: government institutions, the National Computer Centre (CNI), the Post and Telecom Regulator (ARPT), Algérie Télécom, Algérie Poste (BaridiMob, 3.5M users).","<b>Publics</b> : institutions gouvernementales, Centre national d'informatique, ARPT, Algérie Télécom, Algérie Poste (BaridiMob, 3,5 M d'utilisateurs)."),
  P("<b>Private</b>: Djezzy, Ooredoo, Cevital, Sofinance, Condor Electronics.","<b>Privés</b> : Djezzy, Ooredoo, Cevital, Sofinance, Condor Electronics."),
  P("<b>Startups</b>: Yassir (services, transport), TemTem (delivery, logistics), DzayerShop (Algerian products). 15 incubators.","<b>Startups</b> : Yassir (services, transport), TemTem (livraison, logistique), DzayerShop (produits algériens). 15 incubateurs."),
  P("Plan <b>Algérie Digitale 2030</b>: digitalise <b>75%</b> of public services.","Plan <b>Algérie Digitale 2030</b> : numériser <b>75 %</b> des services publics.")]),
 sort(P("Public, private or startup?","Public, privé ou startup ?"),[P("Public","Public"),P("Private","Privé"),P("Startup","Startup")],[
  [P("Algérie Poste","Algérie Poste"),0],[P("Condor","Condor"),1],[P("Yassir","Yassir"),2],[P("ARPT","ARPT"),0],[P("Ooredoo","Ooredoo"),1],[P("TemTem","TemTem"),2],[P("Cevital","Cevital"),1],[P("DzayerShop","DzayerShop"),2]]),
 teach(P("The law, as the course states it","La loi, telle que le cours la donne"),[
  P("<b>Law 18-07 (2018)</b>: electronic transactions, digital contracts, electronic signatures.","<b>Loi 18-07 (2018)</b> : transactions électroniques, contrats numériques, signatures électroniques."),
  P("<b>Law 20-05 (2020)</b>: cybersecurity, protection of critical infrastructure.","<b>Loi 20-05 (2020)</b> : cybersécurité, protection des infrastructures critiques.")],
  P(ICON("warning")+" The official journal disagrees: 18-07 is personal-data protection and 20-05 is about hate speech. E-commerce is 18-05. Ask your teacher; unless he corrects it, answer as the course says.",ICON("warning")+" Le Journal officiel dit autre chose : la 18-07 protège les données personnelles et la 20-05 porte sur le discours de haine. Le e-commerce, c'est la 18-05. Demande à l'enseignant ; sinon réponds comme le cours.")),
 teach(P("7 obstacles","7 obstacles"),[
  P("Poor connection quality · subscription cost · lack of infrastructure.","Connexion insuffisante · coût des abonnements · manque d'infrastructures."),
  P("Startup financing · complex regulation · <b>brain drain</b> · poor coordination.","Financement des startups · réglementation complexe · <b>fuite des compétences</b> · manque de coordination.")],
  P("3 about the <b>network</b> (quality, price, cables), 2 about <b>startups</b> (money, rules), 2 about <b>people</b> (leaving, not coordinating).","3 sur le <b>réseau</b>, 2 sur les <b>startups</b>, 2 sur les <b>personnes</b>.")),
 recall(P("Name the 7 obstacles.","Cite les 7 obstacles."),[
  [P("Connection quality","Qualité de connexion"),"qualit|connex|connect|speed|debit"],[P("Subscription cost","Coût des abonnements"),"cost|cout|price|prix|subscri|abonn"],[P("Infrastructure","Infrastructures"),"infra"],[P("Startup financing","Financement"),"financ|fund|money|argent"],[P("Complex regulation","Réglementation complexe"),"regul|regle|law|loi"],[P("Brain drain","Fuite des compétences"),"brain|fuite|cerveau|skill|competen"],[P("Coordination","Coordination"),"coordin"]])
]},
{id:"l12",c:1,t:P("Case study: save Maison Decors","Étude de cas : sauver Maison Decors"),steps:[
 teach(P("The patient","Le patient"),[
  P("French family SME, high-end wooden furniture for 40 years, 5 shops, a paper catalogue.","PME familiale française, meubles en bois haut de gamme depuis 40 ans, 5 magasins, catalogue papier."),
  P("Sales fall <b>15% a year</b>: too expensive next to web giants, young people don't visit.","Ventes en baisse de <b>15 % par an</b> : trop chers face aux géants du Web, les jeunes ne viennent plus.")]),
 flip(P("Choose a medicine. Tap to see effect and risk.","Choisis un remède. Touche pour voir l'effet."),[
  [P("D2C (direct to consumer)","D2C (vente directe)"),P("+ keeps the margin and controls the brand · − channel conflict with resellers","+ récupère la marge, contrôle l'image · − conflit de canal avec les revendeurs")],[P("Augmented reality","Réalité augmentée"),P("See the furniture in your own room → far fewer returns","Voir le meuble chez soi → beaucoup moins de retours")],[P("Big Data e-mails","E-mails Big Data"),P("Table buyers want chairs 3 months later → higher lifetime value","Après la table, les chaises 3 mois plus tard → valeur vie client en hausse")],[P("Phygital","Phygital"),P("Shops become showrooms, order on a kiosk","Les magasins deviennent des showrooms avec borne")],[P("Niche + storytelling","Niche + storytelling"),P("Traceable eco wood: price algorithms can't value it","Bois traçable et responsable : les algorithmes de prix ne le valorisent pas")]]),
 sort(P("Match the problem to the remedy.","Associe le problème au remède."),[P("D2C","D2C"),P("Augmented reality","Réalité augmentée"),P("Big Data","Big Data"),P("Phygital","Phygital")],[
  [P("Resellers eat our margin","Les revendeurs prennent la marge"),0],[P("Customers return sofas that don't fit","Les clients renvoient des meubles trop grands"),1],[P("Buyers never come back","Les acheteurs ne reviennent pas"),2],[P("We don't want to close the shops","On ne veut pas fermer les magasins"),3]]),
 q(P("What is the main risk of D2C?","Quel est le principal risque du D2C ?"),[P("Channel conflict","Conflit de canal"),P("Fewer returns","Moins de retours"),P("Higher margin","Une marge plus élevée"),P("Too much data","Trop de données")],0,P("Resellers feel betrayed and stop selling the brand.","Les revendeurs se sentent trahis."))
]},
{id:"l13",c:3,t:P("Veille: definition, goals, types","La veille : définition, objectifs, types"),steps:[
 teach(P("Not in the revision guide, but in the course","Absente du résumé, mais au programme"),[
  P("The revision guide covers only the digital economy. <b>Don't skip this</b>: the module's name includes it, and it has its own handout.","Le résumé ne traite que l'économie numérique. <b>Ne la saute pas</b> : elle est dans le nom du module et a son propre support."),
  P("<b>Strategic monitoring</b>: an organised process of <b>searching, collecting, analysing and using</b> information about a company's environment to <b>anticipate</b> changes and <b>decide</b> better.","<b>Veille stratégique</b> : démarche organisée qui consiste à <b>rechercher, collecter, analyser et exploiter</b> des informations sur l'environnement d'une entreprise afin d'<b>anticiper</b> les changements et de mieux <b>décider</b>.")],
  P("A lighthouse keeper: looks far, spots danger early, warns the captain.","Un gardien de phare : il voit loin, repère tôt, prévient le capitaine.")),
 recall(P("Name the 6 objectives of veille.","Cite les 6 objectifs de la veille."),[
  [P("Anticipate market changes","Anticiper les évolutions du marché"),"anticip"],[P("Identify opportunities","Identifier les opportunités"),"opportun"],[P("Detect threats and risks","Détecter menaces et risques"),"threat|menac|risk|risqu"],[P("Monitor competitors","Surveiller les concurrents"),"competitor|concurren|surveil|monitor"],[P("Support decisions","Faciliter la décision"),"decid|decision"],[P("Strengthen competitiveness","Renforcer la compétitivité"),"competitiv|strengthen|renforc"]]),
 teach(P("4 types","4 types"),[
  P("<b>Competitive</b>: rivals' prices, products, strategies.","<b>Concurrentielle</b> : prix, produits, stratégies des concurrents."),
  P("<b>Technological</b>: innovations, software, <b>patents</b>.","<b>Technologique</b> : innovations, logiciels, <b>brevets</b>."),
  P("<b>Commercial and economic</b>: customer needs, prices, demand, trends.","<b>Commerciale et économique</b> : besoins, prix, demande, tendances."),
  P("<b>Legal and regulatory</b>: laws, regulations, standards.","<b>Juridique et réglementaire</b> : lois, règlements, normes.")],
  P("Rivals · Robots · Buyers · Laws.","Rivaux · Robots · Acheteurs · Lois.")),
 sort(P("Which veille spots it?","Quelle veille le repère ?"),[P("Competitive","Concurrentielle"),P("Technological","Technologique"),P("Commercial","Commerciale"),P("Legal","Juridique")],[
  [P("A rival cuts its prices","Un concurrent baisse ses prix"),0],[P("A new patent is filed","Un nouveau brevet est déposé"),1],[P("A new tax law is coming","Une nouvelle loi fiscale arrive"),3],[P("Customers now want vegan products","Les clients veulent du végan"),2],[P("New software automates packaging","Un logiciel automatise l'emballage"),1]])
]},
{id:"l14",c:3,t:P("Veille: steps, tools, link","La veille : étapes, outils, lien"),steps:[
 teach(P("6 steps","6 étapes"),[
  P("<b>Define</b> needs → <b>Collect</b> → <b>Sort and verify</b> → <b>Analyse</b> → <b>Share</b> → <b>Act and evaluate</b>.","<b>Définir</b> les besoins → <b>Collecter</b> → <b>Trier et vérifier</b> → <b>Analyser</b> → <b>Diffuser</b> → <b>Agir et évaluer</b>.")],
  P("D-C-S-A-S-A: « <b>D</b>ogs <b>C</b>hase <b>S</b>quirrels <b>A</b>nd <b>S</b>nakes <b>A</b>round ».","D-C-T-A-D-A : « <b>D</b>es <b>C</b>hats <b>T</b>ristes <b>A</b>dorent <b>D</b>anser <b>A</b>illeurs ».")),
 order(P("Rebuild the 6 steps.","Reconstruis les 6 étapes."),[P("Define needs","Définir les besoins"),P("Collect","Collecter"),P("Sort and verify","Trier et vérifier"),P("Analyse","Analyser"),P("Share results","Diffuser"),P("Act and evaluate","Agir et évaluer")]),
 flip(P("Tools","Les outils"),[
  [P(ICON("search"),ICON("search")),P("Search engines","Moteurs de recherche")],[P(ICON("people"),ICON("people")),P("Professional networks (LinkedIn)","Réseaux professionnels (LinkedIn)")],[P(ICON("bell"),ICON("bell")),P("Newsletters and alerts","Newsletters et alertes")],[P(ICON("reports"),ICON("reports")),P("Economic and sector reports","Rapports économiques et sectoriels")],[P(ICON("antenna"),ICON("antenna")),P("Market monitoring software","Logiciels de surveillance")],[P(ICON("chart"),ICON("chart")),P("Data analysis tools","Outils d'analyse de données")]]),
 teach(P("The sentence that links both chapters","La phrase qui relie les deux chapitres"),[
  P("<b>The digital economy provides the tools; strategic monitoring uses the information to make decisions.</b>","<b>L'économie numérique fournit les outils, la veille stratégique permet d'utiliser les informations pour prendre des décisions.</b>"),
  P("Example: an online shop studies searches and competitors' prices to adjust its offer.","Exemple : une boutique en ligne analyse les recherches et les prix concurrents pour ajuster son offre.")]),
 q(P("Which step comes right after « Analyse »?","Quelle étape suit « Analyser » ?"),[P("Collect","Collecter"),P("Share results","Diffuser"),P("Define needs","Définir les besoins"),P("Sort","Trier")],1,P("Analyse → Share → Act.","Analyser → Diffuser → Agir."))
]},
{id:"l15",c:2,t:P("What the teacher said in class","Ce que l'enseignant a dit en cours"),steps:[
 said(P("The exam","L'examen"),[
  P("You get the paper <b>in French and in English</b>, and may answer <b>in Arabic, French or English</b>.","Tu auras le sujet <b>en français et en anglais</b>, et tu peux répondre <b>en arabe, en français ou en anglais</b>.")],"30 Nov · video 30.11 · 30:50"),
 said(P("Goal number one: traceability","Objectif numéro un : la traçabilité"),[
  P("Money outside banks can't be controlled. So big purchases, like a flat at the notary, must go <b>through the bank</b>.","L'argent hors banque ne se contrôle pas. D'où le passage obligé <b>par la banque</b>, par exemple pour un appartement chez le notaire."),
  P("Digitalisation = traceability and visibility of every transaction, against the parallel market and laundering.","Numériser = tracer et voir chaque transaction, contre le marché parallèle et le blanchiment.")],"15 Oct · video …025300 · 0:00 and 7:05"),
 said(P("The sheep story","L'histoire des moutons"),[
  P("<b>First</b> sheep import, not digitised: chaos, no clear numbers.","<b>Première</b> importation de moutons, non numérisée : la pagaille, aucun chiffre fiable."),
  P("<b>Second</b>, through a platform inspired by the Saudi system: order online, pay online, get a message for delivery. He said about <b>1.26 million</b> sheep were imported.","<b>Deuxième</b>, via une plateforme inspirée du système saoudien : commander et payer en ligne, recevoir un message pour la livraison. Il a parlé d'environ <b>1,26 million</b> de moutons."),
  P("Use it as your Algerian example: digitalisation gives <b>information and statistics</b>.","Ton exemple algérien : la numérisation donne <b>information et statistiques</b>.")],"15 Oct · video …025300 · 7:30–9:10"),
 said(P("Other things he repeats","Ce qu'il répète aussi"),[
  P("« We have no choice »: the world is a village. Aim: make citizens' lives easier and cut costs.","« On n'a pas le choix » : le monde est un village. But : faciliter la vie du citoyen et réduire les coûts."),
  P("His verdict on Algeria: <b>real progress, but still a delay</b>.","Son avis sur l'Algérie : <b>un développement réel, mais un retard</b> qui reste."),
  P("Topics he announced: history, characteristics, actors, limits, advantages, <b>AI, cybersecurity</b>, the B2C / C2C / B2B / B2G models, types and steps of veille.","Thèmes annoncés : histoire, caractéristiques, acteurs, limites, avantages, <b>IA, cybersécurité</b>, modèles B2C / C2C / B2B / B2G, types et étapes de la veille.")],"15 Oct · videos …025300 and …025847"),
 said(P("AI: his examples","L'IA : ses exemples"),[
  P("AI is part of the digital economy, used to <b>produce, sell, buy and exchange</b>.","L'IA fait partie de l'économie numérique, pour <b>produire, vendre, acheter et échanger</b>."),
  P("It <b>threatens some jobs</b> and can replace people: AI-generated <b>TV presenters</b> and <b>sales directors</b> (avatars).","Elle <b>menace certaines activités</b> et peut remplacer l'humain : <b>présentateurs TV</b> et <b>directeurs commerciaux</b> générés par IA (avatars)."),
  P("Hence calls for a <b>charter to limit</b> how AI is applied. Also connected homes (domotics).","D'où l'idée d'une <b>charte pour limiter</b> ses usages. Aussi la domotique (maisons connectées).")],"Recordings of 23 Nov and 15 Oct"),
 flip(P("The guide's definitions not yet drilled","Définitions du résumé à connaître"),[
  [P("ICT?","TIC ?"),P("Information and communication technologies","Technologies de l'information et de la communication")],[P("Augmented reality?","Réalité augmentée ?"),P("Technology that overlays virtual elements onto the real world","Technologie qui superpose des éléments virtuels au monde réel")],[P("Cybersecurity?","Cybersécurité ?"),P("Protection of digital systems and data","Protection des systèmes et des données numériques")],[P("D2C?","D2C ?"),P("Direct sales from the business to the consumer","Vente directe de l'entreprise au consommateur")],[P("Phygital?","Phygital ?"),P("Combination of physical and digital commerce","Association du commerce physique et numérique")]]),
 q(P("Your best Algerian example that digitalisation produces reliable information:","Ton meilleur exemple algérien d'information fiable grâce au numérique :"),[P("The sheep-import platform","La plateforme d'importation de moutons"),P("Cash on delivery","Le paiement à la livraison"),P("A paper catalogue","Un catalogue papier"),P("The black market","Le marché noir")],0,P("He contrasted the chaotic first import with the platform-based second.","Il a opposé la première importation chaotique à la seconde."))
]}
];

/* The 11 definitions of the revision guide */
const DEFS=[
[P("Economics","Économie"),P("Science that studies the production and consumption of wealth","Science qui étudie la production et la consommation des richesses")],
[P("Digital economy","Économie numérique"),P("Economic activities that use digital technologies","Activités économiques utilisant les technologies numériques")],
[P("ICT","TIC"),P("Information and communication technologies","Technologies de l'information et de la communication")],
[P("E-commerce","E-commerce"),P("Buying and selling goods and services on the Internet","Achat et vente de biens et services sur Internet")],
[P("B2C","B2C"),P("Commerce between a business and a consumer","Commerce entre entreprise et consommateur")],
[P("B2B","B2B"),P("Commerce between businesses","Commerce entre entreprises")],
[P("Big Data","Big Data"),P("A collection of very large quantities of data","Ensemble de très grandes quantités de données")],
[P("D2C","D2C"),P("Direct sales from a business to the consumer","Vente directe de l'entreprise au consommateur")],
[P("Phygital","Phygital"),P("Combination of physical and digital commerce","Association du commerce physique et numérique")],
[P("Augmented reality","Réalité augmentée"),P("Virtual elements overlaid onto the real world","Superposer des éléments virtuels au monde réel")],
[P("Cybersecurity","Cybersécurité"),P("Protection of digital systems and data","Protection des systèmes et des données numériques")]
];
