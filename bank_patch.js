/* English options and French explanations for the 36 original questions (same order) */
const QE=[
["Managing the house","The science of markets","Exchange of goods","The wealth of the State"],
["Bill Gates","Don Tapscott","Jeff Bezos","Tim Berners-Lee"],
["A book on Amazon","A plane ticket","A Sting album for $12.48","A pizza"],
["The green economy","The new economy","The circular economy","The collaborative economy"],
["A Facebook page","Online payment","A warehouse","A mobile app"],
["An online mall","An online storefront","A B2B platform","An online shop"],
["Online sales only","Online sales combined with physical shops","Sales between firms","A paper catalogue"],
["An online shopping centre with several non-competing firms","A virtual museum","The site of one brand","A social network"],
["Multinationals","Small firms paying an entry fee and a commission","Public administrations","Consumers"],
["Small volumes","Automated processes and bigger volumes than B2C","Sales to individuals","No contracts"],
["ICT producers","Firms born from ICT","Firms that use ICT","Households"],
["Firms that exist because ICT appeared","ICT producers","Households","Administration"],
["Comparing prices","Tracking by cookies","No salesperson pressure","A world market"],
["An advantage for customers","A disadvantage for businesses","A success factor","A principle of e-commerce"],
["An ergonomic site","Hidden prices","A small catalogue","Cash only"],
["Furniture","Music","Cement","A car"],
["80 million","800 million","2 billion","5 billion"],
["3.58 Mb/s","13.63 Mb/s","35.6 Mb/s","100 Mb/s"],
["Too many operators","The double monopoly of Algérie Télécom","No demand","Too many submarine cables"],
["25% of public services","50% of public services","75% of public services","100% of companies"],
["Only one, in Algiers","Three","Twelve","None"],
["Djezzy","Algérie Poste","Yassir","Condor"],
["Making smartphones","Last-mile delivery","5G","Bank payments"],
["Algeria, 1995","Tunisia (IRSIT), 1989","Egypt, 1987","Morocco, 1992"],
["More cash","Traceability of transactions and fighting the parallel market","Removing taxes","The end of banks"],
["Make citizens' lives easier and cut costs","Hire more and spend more","Remove ministries","Raise taxes"],
["An organised process to search, collect, analyse and use information to anticipate","Accounting software","An advertising campaign","A tax audit"],
["Competitive","Technological","Legal","Commercial"],
["Legal and regulatory","Technological","Commercial","Competitive"],
["Collect","Define needs","Analyse","Share"],
["Share","Sort and verify","Act","Define"],
["Collect","Share the results","Define needs","Sort"],
["Veille gives the tools, the digital economy decides","The digital economy gives the tools, veille uses information to decide","No link","Veille replaces the digital economy"],
["Channel conflict with resellers","A lower margin","Losing the website","Too many customers"],
["More shops","Fewer product returns","Higher prices","Fewer customers"],
["Close all shops","Turn shops into showrooms with ordering kiosks","Sell only on Amazon","Delete the website"]
];
const QF=["oikos = maison, nomos = gérer.","Don Tapscott, stratège canadien, en 1995.","Phil Brandenberger, à Philadelphie : un album de Sting à 12,48 $.","Nouvelle économie → économie de l'information et du savoir → économie numérique.","Il l'a répété dans trois cours : le paiement en ligne est la condition.","Un catalogue en ligne (vitrine) avec paiement à la livraison.","Internet + magasins physiques.","Un « centre commercial en ligne » d'entreprises non concurrentes.","Les petites entreprises paient un droit d'entrée et une commission.","Processus automatisés entre partenaires, gros volumes.","Acteur 3 : les entreprises utilisatrices.","Acteur 2 : nées grâce aux TIC.","Les autres sont des avantages.","Ils craignent des pertes d'emplois et de chiffre d'affaires.","Catalogue, confiance, paiement sécurisé, ergonomie, fidélisation, publicité, qualité.","Édition, information, musique, voyages.","800 millions, surtout à cause des confinements (OCDE, 2021).","13,63 Mb/s, soit +35,6 % par rapport à 2021.","M-N-I-T : monopole, normes, infrastructures, territoire.","75 % selon le cours.","Un seul, à Alger : 35 % de trafic local.","Algérie Poste, 3,5 M d'utilisateurs.","500 000 livraisons par mois.","La Tunisie, via TUNIPAC → EARN en 1989.","La traçabilité : le montant exact est connu.","Faciliter la vie du citoyen et réduire les coûts.","Mots clés : organisée, environnement, anticiper, décider.","Veille technologique : innovations, logiciels, brevets.","","D-C-T-A-D-A.","Étape 3.","Analyser → Diffuser → Agir.","Les outils → les décisions.","Les revendeurs se sentent trahis.","Les retours coûtent cher dans le meuble.","Physique + digital."];
Q.forEach((x,i)=>{x.oe=QE[i];x.xf=QF[i]});
Q[14].x="The revision guide lists 7: catalogue, reassure, secure payment, ergonomic, loyalty, advertising, quality.";

/* New questions from the revision guide and the newly transcribed lectures */
const addQ=(c,fr,en,o,oe,a,x,xf)=>Q.push({c,fr,en,o,oe,a,x,xf});
addQ(1,"Lequel n'est PAS une caractéristique du e-commerce citée dans le résumé ?","Which is NOT a characteristic of e-commerce in the revision guide?",["La rapidité","La vente à distance","La gratuité","La facilité d'utilisation"],["Speed","Remote selling","Being free","Ease of use"],2,"Speed, ease, remote selling, digital data.","Rapidité, facilité, vente à distance, données numériques.");
addQ(1,"Le Big Data désigne :","Big Data refers to:",["De très grandes quantités de données produites et échangées en ligne","Un grand serveur","Un logiciel comptable","Une loi"],["Very large quantities of data produced and exchanged online","A big server","Accounting software","A law"],0,"From the Internet, platforms and social networks.","Internet, plateformes, réseaux sociaux.");
addQ(1,"Une entreprise qui vend un logiciel à un ministère fait du :","A firm selling software to a ministry is doing:",["B2C","C2C","B2G","D2C"],["B2C","C2C","B2G","D2C"],2,"Business to Government, named by the teacher.","Entreprise → gouvernement, cité par l'enseignant.");
addQ(1,"Parmi les inconvénients de l'économie numérique cités en cours :","A drawback of the digital economy named in class:",["La cybercriminalité","Les nouveaux métiers","L'accès rapide à l'information","Les nouveaux marchés"],["Cybercrime","New jobs","Quick access to information","New markets"],0,"The other three are on his list of advantages.","Les trois autres sont des avantages.");
addQ(2,"Quelle histoire l'enseignant utilise-t-il pour montrer que la numérisation donne une information fiable ?","Which story does the teacher use to show digitalisation gives reliable information?",["L'importation des moutons via une plateforme","La vente de Sting","La carte de fidélité","Le salon de la logistique"],["Importing sheep through a platform","The Sting sale","A loyalty card","The logistics fair"],0,"Chaos the first time, a platform the second.","La pagaille la première fois, une plateforme la seconde.");
addQ(1,"Les exemples de producteurs de TIC donnés dans le résumé :","ICT producer examples in the revision guide:",["Banques et assurances","Google, Microsoft, Apple","Yassir et TemTem","Les ménages"],["Banks and insurers","Google, Microsoft, Apple","Yassir and TemTem","Households"],1,"","");

/* French model answers for the open questions and cases (same point order) */
const FRA={
def:{k:["Activités de production, intermédiation et consommation","Biens/services utilisant le numérique (informationnels, numérisés)","Reproductibles ou transmissibles","Dématérialisation + connectivité","Innovation + automatisation + mondialisation"],m:"L'économie numérique est l'ensemble des activités économiques de production, d'intermédiation et de consommation de biens et services utilisant les technologies numériques ; de nature informationnelle, numérisés, donc reproductibles ou transmissibles. Concept introduit par Don Tapscott en 1995. Caractéristiques : dématérialisation, connectivité, innovation, automatisation, mondialisation."},
act:{k:["Producteurs de TIC + exemple","Entreprises liées à l'apparition des TIC + exemple","Entreprises utilisatrices des TIC + exemple","Particuliers et ménages + exemple"],m:"1) Producteurs de TIC (informatique, télécoms, électronique) : Google, Microsoft, Apple. 2) Entreprises liées à l'apparition des TIC : sites e-commerce, jeux vidéo, médias en ligne. 3) Entreprises utilisatrices : banques, assurances, automobile, administration, tourisme. 4) Particuliers et ménages : loisirs, études, santé, achats, banque, réseaux sociaux."},
ecom:{k:["Échange de biens et services entre deux parties","Via les réseaux informatiques / Internet","B2C = entreprise → consommateur final","B2B = entre entreprises, automatisé, gros volumes"],m:"Le commerce électronique est l'échange de biens et de services entre deux parties à travers les réseaux informatiques, principalement Internet. Il diminue la distance entre producteur et consommateur. B2C : une entreprise vend à un consommateur final. B2B : échanges entre entreprises, en processus automatisés et en volumes bien plus importants."},
strat:{k:["Click & mortar : Internet + magasin","Vitrine : catalogue en ligne","Boutique : commande et paiement en ligne","Galerie : entreprises non concurrentes","Plateforme : petites entreprises, droit d'entrée + commission"],m:"Click & mortar : vente sur Internet et en magasin. Vitrine commerciale : catalogue en ligne. Boutique en ligne : commande et paiement en ligne. Galerie en ligne : centre commercial virtuel d'entreprises non concurrentes. Plateforme de télécommerce : petites entreprises payant un droit d'entrée et une commission."},
avinc:{k:["Entreprise + : nouveaux marchés / fidélisation / données de vente","Entreprise − : confiance / résistance des intermédiaires","Client + : comparer / sans pression / marché mondial","Client − : cookies / fraude / isolement / recours"],m:"Entreprises, avantages : nouveaux marchés, fidélisation, données de vente enregistrées automatiquement. Inconvénients : manque de confiance dans le paiement, résistance des intermédiaires. Clients, avantages : comparer les prix, pas de pression, marché mondial. Inconvénients : cookies, fraude, absence de contact humain, recours difficile."},
ksf:{k:["Unicité du produit","Produit dématérialisable + investissement en promotion","Catalogue complet + rassurer le client","Site ergonomique + paiement sécurisé","Fidélisation + publicité en ligne","Produits de qualité, originaux et variés"],m:"Principes : unicité du produit, produit dématérialisable, investissement continu en promotion. Facteurs clés de réussite (7) : catalogue complet, rassurer les clients, paiement sécurisé, site ergonomique, fidélisation, publicité en ligne attractive, produits de qualité, originaux et variés."},
dz:{k:["Définition stricte : paiement en ligne obligatoire","Réalité : paiement à la livraison majoritaire","Pages de réseaux sociaux = vitrines","Causes : informel, impôts, confiance, logistique","Progrès : BaridiMob, cartes, lois, startups → conclusion nuancée"],m:"Au sens strict, le commerce électronique exige le paiement en ligne (monétique). En Algérie, la plupart des achats en ligne sont payés à la livraison et les pages Instagram ou TikTok sont des vitrines. Causes : économie informelle, peur des impôts, manque de confiance, logistique sur un vaste territoire, qualité de connexion. Progrès : BaridiMob, cartes CIB/Edahabia, TPE, cadre juridique, Yassir et TemTem. Conclusion : un développement réel, mais un retard."},
lag:{k:["Double monopole d'Algérie Télécom","Normes de construction","Insuffisance d'infrastructures","Population et étendue du territoire"],m:"Le défi n'est plus l'accès mais le débit. Causes : double monopole d'Algérie Télécom (bande passante et fixe), normes de construction, insuffisance d'infrastructures, taille de la population et étendue du territoire. Progrès : 13,63 Mb/s mobile en 2022, 120 000 km de fibre, 85 % de couverture 4G."},
actdz:{k:["Institutions : Haut-Commissariat, Digitale 2030, CNI, ARPT","Entreprises publiques : Algérie Télécom, Algérie Poste","Privés : Djezzy, Ooredoo, Cevital, Sofinance, Condor","Startups : Yassir, TemTem, DzayerShop"],m:"Publics : institutions gouvernementales (Haut-Commissariat à la numérisation, Algérie Digitale 2030), CNI, ARPT, Algérie Télécom, Algérie Poste (BaridiMob). Privés : Djezzy, Ooredoo, Cevital, Sofinance, Condor. Startups : Yassir, TemTem, DzayerShop, soutenues par 15 incubateurs."},
vdef:{k:["Démarche organisée : rechercher, collecter, analyser, exploiter","Environnement de l'entreprise, anticiper et décider","Anticiper / opportunités / menaces","Surveiller les concurrents / décider / compétitivité"],m:"La veille stratégique est une démarche organisée qui consiste à rechercher, collecter, analyser et exploiter des informations sur l'environnement d'une entreprise afin d'anticiper les changements et de prendre de meilleures décisions. Objectifs : anticiper le marché, identifier les opportunités, détecter les menaces, surveiller les concurrents, faciliter la décision, renforcer la compétitivité."},
vtype:{k:["Concurrentielle","Technologique (brevets)","Commerciale et économique","Juridique et réglementaire"],m:"Concurrentielle : prix, produits et stratégies des concurrents. Technologique : innovations, logiciels, brevets. Commerciale et économique : besoins des clients, prix, demande, tendances. Juridique et réglementaire : lois, règlements, normes."},
vstep:{k:["Définir les besoins","Collecter","Trier et vérifier","Analyser","Diffuser","Agir et évaluer"],m:"1) Définir les besoins. 2) Collecter : sites, rapports, médias, bases de données. 3) Trier et vérifier la fiabilité. 4) Analyser tendances, opportunités, menaces. 5) Diffuser aux responsables. 6) Agir et évaluer les résultats."},
vrel:{k:["Collecte rapide en temps réel","Outils d'analyse","Économie numérique = outils / veille = décisions","Exemple : boutique en ligne"],m:"L'économie numérique facilite la veille : collecte rapide, outils d'analyse, informations en temps réel. Elle fournit les outils ; la veille utilise les informations pour décider. Exemple : une boutique en ligne analyse les recherches et les prix concurrents pour ajuster son offre."},
why:{k:["Élargir le marché","Efficacité (automatisation)","Innovation + revenus","Difficultés : cybersécurité, adaptation, coûts, fracture"],m:"Elle permet d'élargir le marché, d'améliorer l'efficacité par l'automatisation, d'encourager l'innovation et de développer les revenus par de nouveaux canaux. Difficultés : risques de cybersécurité, nécessité de s'adapter, coût des investissements, fracture numérique."},
md:{k:["D2C : marge + maîtrise de la marque","Réalité augmentée → moins de retours","Big Data + e-mails prédictifs → valeur vie","Risque : conflit de canal","Risque : coûts logistiques et marketing / vendeurs","Phygital + niche (traçabilité, storytelling)"],m:"Leviers : D2C (marge et image de marque), réalité augmentée (moins de retours), Big Data et e-mails prédictifs (valeur vie client). Risques : conflit de canal, coûts de livraison et de marketing digital, rôle des vendeurs. Stratégie : modèle phygital avec showrooms et bornes, niche fondée sur la traçabilité et le storytelling."},
insta:{k:["Non : pas de paiement en ligne → vitrine","Stratégie : site marchand ou click & mortar","Facteurs : catalogue, confiance, paiement sécurisé, ergonomie","Principes : produit unique + promotion continue","Obstacles : cartes peu utilisées, informel, confiance","Obstacles : logistique, connexion, cadre juridique"],m:"1) Non, au sens strict : sans paiement en ligne, c'est une vitrine avec paiement à la livraison. 2) Créer un site marchand avec paiement en ligne (CIB, Edahabia), éventuellement click & mortar ; catalogue complet, rassurer, site ergonomique, politique de retour, produit distinctif, promotion continue. 3) Obstacles : faible usage des cartes, informel, confiance, livraison hors grandes villes, connexion, cadre juridique."},
lait:{k:["Concurrentielle","Juridique + technologique","Commerciale","Définir → collecter → trier","Analyser → diffuser → agir","Outils : moteurs, alertes, LinkedIn, rapports, logiciels"],m:"1) Veille concurrentielle (le nouvel entrant), juridique (loi sur l'emballage), technologique (nouveaux emballages, brevets), commerciale (demande). 2) Définir les besoins, collecter (Journal officiel, presse, site du concurrent), trier et vérifier, analyser menaces et opportunités, diffuser à la direction, agir et évaluer. 3) Moteurs de recherche, alertes, LinkedIn, rapports sectoriels, logiciels de surveillance et d'analyse."}
};
Object.assign(O.why,{m:"It lets firms enlarge their market, improve efficiency by automating, encourage innovation and grow revenue through new sales channels. Challenges: cybersecurity risks, the need to adapt, the cost of digital investment and the digital divide.",k:["Wider market","Efficiency (automation)","Innovation + revenue","Challenges: cyber, adapting, cost, divide"]});
Object.assign(O.ksf,{m:"Principles: product uniqueness, a digitisable product, ongoing investment in promotion. 7 key success factors: complete catalogue, reassure customers, secure payment, ergonomic site, loyalty building, attractive online advertising, quality, original and varied products.",k:["Product uniqueness","Digitisable product + investment in promotion","Complete catalogue + reassure","Ergonomic site + secure payment","Loyalty + online advertising","Quality, original, varied products"],p:6});
O.act.m="1) Firms producing ICT (computing, electronics, telecoms): Google, Microsoft, Apple. 2) Firms that exist because of ICT: e-commerce sites, video games, online media. 3) Firms using ICT to be more productive: banks, insurance, cars, administration, tourism. 4) Individuals and households: leisure, studies, health, shopping, banking, social networks.";
O.big={fr:"Qu'est-ce que le Big Data ? Pourquoi les données sont-elles une ressource stratégique ?",en:"What is Big Data? Why are data a strategic resource?",p:4,k:["Very large quantities of data","Produced and exchanged via Internet, platforms, social networks","Collect, store, analyse, understand, decide","Value and competitive advantage"],m:"Big Data is the very large quantity of data produced and exchanged through the Internet, platforms and social networks. Data are a new economic resource: by collecting, storing and analysing them, firms understand customers, take better decisions, create value and gain a competitive advantage."};
FRA.big={k:["Très grandes quantités de données","Produites et échangées via Internet, plateformes, réseaux","Collecter, stocker, analyser, comprendre, décider","Valeur et avantage concurrentiel"],m:"Le Big Data désigne les très grandes quantités de données produites et échangées grâce à Internet, aux plateformes et aux réseaux sociaux. Les données sont une nouvelle ressource économique : en les collectant, stockant et analysant, l'entreprise comprend ses clients, décide mieux, crée de la valeur et obtient un avantage concurrentiel."};
O.pc={fr:"Citez les avantages et les inconvénients de l'économie numérique. Donnez un exemple algérien.",en:"Give the advantages and drawbacks of the digital economy, with an Algerian example.",p:5,k:["Quick access to information, knowledge","New jobs and new markets","Cybercrime, threats to personal data","Digital divide, job loss, technology dependence","Algerian example (sheep platform, phone code scams…)"],m:"Advantages: quick access to information, development of knowledge, new jobs, new markets, traceability. Drawbacks: cybercrime, threats to personal data, digital divide, disappearance of traditional tasks, dependence on technology. Algerian examples: the sheep-import platform (order and pay online) gave reliable figures; phone scams that steal payment codes show the risk."};
FRA.pc={k:["Accès rapide à l'information, connaissances","Nouveaux métiers et marchés","Cybercriminalité, données personnelles","Fracture numérique, disparition de tâches, dépendance","Exemple algérien"],m:"Avantages : accès rapide à l'information, développement des connaissances, nouveaux métiers, nouveaux marchés, traçabilité. Inconvénients : cybercriminalité, menaces sur les données personnelles, fracture numérique, disparition de tâches traditionnelles, dépendance à la technologie. Exemples : la plateforme d'importation des moutons ; les arnaques téléphoniques au code."};
for(const [id,v] of Object.entries(FRA)){const t=O[id]||C[id];t.kf=v.k;t.mf=v.m}
M[1].o.push("pc");M[3].o.push("big");

/* Flashcards: French versions of the 47 originals (same order), then new cards */
F[16]=[1,"7 key success factors","Complete catalogue · reassure · secure payment · ergonomic site · loyalty · online advertising · quality, original, varied products."];
F[23]=[1,"Why it matters for businesses (4 + 4)","+ market, efficiency, innovation, revenue. − cybersecurity, adapting, cost, digital divide."];
const FF=[
["Économie : étymologie + définition","oikos (maison) + nomos (gérer). Science sociale de la production, répartition, distribution et consommation des richesses."],
["Économie numérique : définition","Production, intermédiation et consommation de biens et services utilisant le numérique."],
["Les 3 appellations dans l'ordre","Nouvelle économie → économie de l'information et du savoir → économie numérique."],
["Qui a introduit le concept, et quand ?","Don Tapscott, 1995."],
["Première commande en ligne sécurisée","11 août 1994, Phil Brandenberger, album de Sting, 12,48 $."],
["5 caractéristiques","Dématérialisation, connectivité, innovation, automatisation, mondialisation."],
["Les 4 acteurs","Producteurs de TIC · liées aux TIC · utilisatrices · particuliers et ménages."],
["Nouveaux secteurs créés","Gouvernance électronique, entreprise intelligente, veille économique, intelligence stratégique, marché électronique."],
["E-commerce : définition","Échange de biens et services entre deux parties via les réseaux informatiques."],
["B2C et B2B","B2C : entreprise → consommateur. B2B : entre entreprises, automatisé, gros volumes."],
["Click & mortar","Vente en ligne + magasins physiques."],
["Vitrine commerciale","Un catalogue en ligne."],
["Boutique en ligne","On commande et on paie en ligne."],
["Galerie en ligne","Centre commercial virtuel d'entreprises non concurrentes."],
["Plateforme de télécommerce","Petites entreprises : droit d'entrée + commission."],
["3 principes","Unicité · produit dématérialisable · investissement continu en promotion."],
["7 facteurs clés de réussite","Catalogue · rassurer · paiement sécurisé · ergonomie · fidélisation · publicité · qualité et variété."],
["Impact de la transformation numérique (3)","Fidéliser le client · publicité en ligne · mobilité permanente."],
["2 inconvénients pour les entreprises","Manque de confiance dans le paiement · résistance des intermédiaires."],
["4 inconvénients pour les clients","Cookies · paiement non sécurisé / non-livraison · isolement · recours difficile."],
["Avantages pour les clients","Présélection · meilleur prix · pas de pression · marché mondial · nouveaux produits."],
["Condition du vrai e-commerce (enseignant)","Le paiement en ligne : la monétique."],
["Importance pour l'entreprise (4 + 4)","+ marché, efficacité, innovation, revenus. − cybersécurité, adaptation, coûts, fracture."],
["Chiffres Internet / COVID","800 M de nouveaux internautes 2019–21 · 90 % contre 57 % en 2021 · ~5 milliards."],
["Maison Decors : 3 leviers","D2C · réalité augmentée · Big Data et e-mails prédictifs."],
["Maison Decors : solutions","Phygital (showrooms + bornes) · niche (traçabilité, storytelling)."],
["Premières connexions","Tunisie 1987, puis 1989 (1re officielle) · Égypte 1989 · Algérie ~1995."],
["Poids de l'économie numérique en Algérie","≈ 4,2 % du PIB, +9 % par an depuis 2018."],
["Débit mobile, 1er semestre 2022","13,63 Mb/s (+35,6 %)."],
["Causes du retard (M-N-I-T)","Double monopole · normes de construction · infrastructures · territoire et population."],
["Algérie Digitale 2030","Numériser 75 % des services publics."],
["Rôles de l'ARPT","Licences 4G/5G · tarifs · protection des consommateurs."],
["Algérie Télécom en chiffres","65 % du trafic · 12 centres de données · 120 M$ en 2022."],
["Services d'Algérie Poste","BaridiMob (3,5 M) · factures en ligne · signature électronique."],
["Yassir / TemTem / DzayerShop","Super-app / livraison du dernier kilomètre / marketplace made in Algeria."],
["Djezzy / Ooredoo","16,5 M d'abonnés, 1re 4G+ / 1er labo 5G d'Afrique du Nord."],
["Infrastructures en chiffres","4G 85 % · fibre 120 000 km · 5 câbles · un seul IXP (35 %)."],
["Lois citées dans le cours","18-07 (2018) transactions électroniques · 20-05 (2020) cybersécurité (voir l'avertissement)."],
["Obstacles en Algérie","Réglementation · financement · fuite des compétences (30 %)."],
["Pourquoi numériser (enseignant) ?","Vie du citoyen · coûts · traçabilité · pas le choix."],
["Veille : définition","Démarche organisée pour rechercher, collecter, analyser, exploiter l'information afin d'anticiper et décider."],
["6 objectifs de la veille","Anticiper · opportunités · menaces · concurrents · décision · compétitivité."],
["4 types de veille","Concurrentielle · technologique · commerciale et économique · juridique."],
["Veille technologique","Innovations, logiciels, brevets."],
["6 étapes","Définir · collecter · trier · analyser · diffuser · agir."],
["6 outils","Moteurs de recherche · réseaux pro · alertes · rapports · logiciels de surveillance · analyse de données."],
["Lien économie numérique ↔ veille","L'une fournit les outils, l'autre s'en sert pour décider."]
];
F.forEach((c,i)=>{c[3]=FF[i][0];c[4]=FF[i][1]});
F.push(
[1,"ICT: what does it stand for?","Information and communication technologies.","TIC : ça veut dire quoi ?","Technologies de l'information et de la communication."],
[1,"Big Data","Very large quantities of data produced and exchanged via Internet, platforms, social networks.","Big Data","Très grandes quantités de données produites et échangées en ligne."],
[1,"Cybersecurity","Protection of digital systems and data.","Cybersécurité","Protection des systèmes et des données numériques."],
[1,"Augmented reality","Virtual elements overlaid onto the real world.","Réalité augmentée","Des éléments virtuels superposés au monde réel."],
[1,"4 characteristics of e-commerce","Speed · ease of use · remote selling · digital data processing.","4 caractéristiques du e-commerce","Rapidité · facilité · vente à distance · données numériques."],
[1,"C2C and B2G","Consumer → consumer; business → government.","C2C et B2G","Consommateur → consommateur ; entreprise → gouvernement."],
[1,"Drawbacks of the digital economy (class)","Cybercrime · personal data threats · digital divide · jobs disappear · dependence.","Inconvénients de l'économie numérique","Cybercriminalité · données personnelles · fracture · disparition de tâches · dépendance."],
[2,"The sheep story: what does it prove?","A platform (order, pay, get notified) gives traceability and reliable figures.","L'histoire des moutons : que prouve-t-elle ?","Une plateforme donne la traçabilité et des chiffres fiables."]
);
