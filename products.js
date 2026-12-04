// =============================================
//  ORAIMO SN — Catalogue produits
// =============================================

const ORAIMO_PRODUCTS = [
  // ==========================================
  // PACKS PROMOS
  // ==========================================
  {
    id: "pack-etudiant",
    sku: "PACK-ETU",
    name: "Pack Étudiant : Powerbank + Écouteurs",
    category: "packs",
    categoryLabel: "Pack Promo",
    price: 16000,
    components: ["opb-7103c", "otw-325s"],
    image: "POBA oraimo OPB-7103C.jpg",
    gallery: ["POBA oraimo OPB-7103C.jpg", "TWS oraimo OTW-325S.jpg"],
    tags: ["Exclusif", "Rentrée"],
    stock: true,
    variants: null,
    description: "L'ensemble parfait pour ne jamais manquer de batterie ni de musique pendant les cours. Ce pack exclusif réunit une Powerbank Oraimo de 10 000 mAh (charge rapide 22.5W) et une paire d'écouteurs sans fil OTW-325S (50h d'autonomie). Un duo indispensable pour les longues journées à l'université.",
    benefits: ["Powerbank 10 000 mAh incluse", "Écouteurs 50h d'autonomie", "Charge rapide 22.5W", "Idéal pour les déplacements"],
    specs: ["Contenu : 1x Powerbank OPB-7103C, 1x Écouteurs OTW-325S", "Garantie : 12 mois"],
    reviews: []
  },
  {
    id: "pack-weekend",
    sku: "PACK-WKD",
    name: "Pack Weekend : Enceinte + Casque",
    category: "packs",
    categoryLabel: "Pack Promo",
    price: 42000,
    components: ["obs-680-black", "ohp-915n"],
    image: "TWSS oraimo OBS-680 GRAPHITE BLACK.jpg",
    gallery: ["TWSS oraimo OBS-680 GRAPHITE BLACK.jpg", "TWSH oraimo OHP-915N SPEED BLACK.jpg"],
    tags: ["Ambiance", "Musique"],
    stock: true,
    variants: null,
    description: "Ambiance garantie pour vos week-ends entre amis ou en famille. Ce pack comprend l'enceinte puissante Oraimo OBS-680 de 25W (14h d'autonomie) et le casque supra-auriculaire OHP-915N pour vos moments de concentration. Un son immersif à la maison comme en plein air.",
    benefits: ["Enceinte 25W puissante", "Casque confortable", "14h d'autonomie pour l'enceinte", "Design premium"],
    specs: ["Contenu : 1x Enceinte OBS-680, 1x Casque OHP-915N", "Garantie : 12 mois"],
    reviews: []
  },
  {
    id: "pack-sport",
    sku: "PACK-SPT",
    name: "Pack Sport : Montre + Écouteurs",
    category: "packs",
    categoryLabel: "Pack Promo",
    price: 15000,
    components: ["osw-809-black", "otw-325s"],
    image: "SMWA oraimo OSW-809 BLACK.jpg",
    gallery: ["SMWA oraimo OSW-809 BLACK.jpg", "TWS oraimo OTW-325S.jpg"],
    tags: ["Fitness", "Santé"],
    stock: true,
    variants: null,
    description: "Dépassez vos limites avec ce pack sportif. Il réunit la Smart Watch Oraimo OSW-809 (suivi cardiaque, appels Bluetooth) et les écouteurs OTW-325S résistants à la sueur (IPX4). Suivez vos performances et écoutez votre playlist préférée sans fil.",
    benefits: ["Montre connectée avec appels", "Écouteurs résistants à la sueur", "Suivi santé complet", "Confort optimal"],
    specs: ["Contenu : 1x Montre OSW-809, 1x Écouteurs OTW-325S", "Garantie : 12 mois"],
    reviews: []
  },

  // ==========================================
  // NOUVEAUTÉS
  // ==========================================
  {
    id: "enceinte-spacebox-max",
    sku: "OBS-682",
    name: "Enceinte Oraimo SpaceBox Max 80W",
    category: "audio",
    categoryLabel: "Enceintes",
    badge: "80W Puissance",
    price: 48000,
    image: "TWSS oraimo OBS-682.jpg",
    gallery: ["TWSS oraimo OBS-682.jpg"],
    tags: ["80W", "Lumières LED"],
    stock: true,
    variants: null,
    description: "Une puissance sonore suprême de 80W avec des lumières rythmiques infinies. Plongez dans un son surround 21 canaux et profitez du mode karaoké personnalisé. Livrée avec une sangle d'épaule gratuite pour l'emporter partout, même à la plage grâce à sa résistance IPX7.",
    benefits: ["Son surround 21 canaux", "Lumières LED rythmiques", "Charge rapide 35W", "Sangle d'épaule gratuite incluse"],
    specs: ["Puissance : 80W", "Autonomie : 20h", "Étanchéité : IPX7", "Bluetooth 5.3"],
    reviews: []
  },
  {
    id: "otw-631-grey",
    sku: "OTW-631",
    name: "Écouteurs Oraimo OTW-631 (ANC 52dB)",
    category: "earbuds",
    categoryLabel: "Écouteurs TWS",
    badge: "ANC 52dB",
    price: 22000,
    image: "TWS oraimo OTW-631 SPACE GREY P1.jpg",
    gallery: ["TWS oraimo OTW-631 SPACE GREY P1.jpg"],
    tags: ["ANC", "45h"],
    stock: true,
    variants: ["Space Grey", "Noir"],
    description: "Écouteurs avec réduction de bruit active de 52dB. Isolez-vous du bruit de la ville et plongez dans votre musique. Le mode transparence vous permet d'entendre votre environnement quand vous en avez besoin.",
    benefits: ["Réduction de bruit 52dB", "45h d'autonomie", "Mode transparence", "Bluetooth 5.3"],
    specs: ["Autonomie : 45h", "ANC : Oui", "Étanchéité : IPX5"],
    reviews: []
  },
  {
    id: "osw-824",
    sku: "OSW-824",
    name: "Smart Watch Oraimo OSW-824 (AMOLED)",
    category: "watches",
    categoryLabel: "Montres",
    badge: "AMOLED",
    price: 16000,
    image: "SMWA oraimo OSW-824.jpg",
    gallery: ["SMWA oraimo OSW-824.jpg"],
    tags: ["AMOLED", "IP68"],
    stock: true,
    variants: ["Noir", "Bleu"],
    description: "Montre avec écran AMOLED aux couleurs éclatantes. Profitez d'une visibilité parfaite même sous le soleil de Dakar. Suivi du sommeil, fréquence cardiaque et notifications au poignet.",
    benefits: ["Écran AMOLED", "Couleurs vives", "Étanche IP68", "Autonomie 10 jours"],
    specs: ["Écran : AMOLED", "Étanchéité : IP68", "Autonomie : 10 jours"],
    reviews: []
  },

  // ==========================================
  // POWERBANKS
  // ==========================================
  { id: "opb-7103c", sku: "OPB-7103C", name: "POBA Oraimo OPB-7103C", category: "powerbanks", categoryLabel: "Powerbanks", badge: "Best-Seller", price: 10000, image: "POBA oraimo OPB-7103C.jpg", gallery: ["POBA oraimo OPB-7103C.jpg"], tags: ["10 000 mAh", "22.5W"], stock: true, variants: null, description: "Une powerbank fiable et rapide qui tient dans la poche. Sa charge rapide 22.5W recharge votre téléphone à 50% en 30 minutes. Parfaite pour les déplacements quotidiens.", benefits: ["Charge rapide 22.5W", "Compact et léger", "Double port de sortie"], specs: ["10 000 mAh", "Ports : 1x USB-A, 1x USB-C"], reviews: [] },
  { id: "opb-7102w-black", sku: "OPB-7102W", name: "Powerbank Oraimo OPB-7102W Noire (sans fil)", category: "powerbanks", categoryLabel: "Powerbanks", badge: "Sans fil", price: 14000, image: "Powerbank oraimo OPB-7102W 1W Black.jpg", gallery: ["Powerbank oraimo OPB-7102W 1W Black.jpg"], tags: ["10 000 mAh", "Sans Fil"], stock: true, variants: null, description: "Batterie externe magnétique sans fil. Fixez-la à l'arrière de votre téléphone compatible MagSafe et rechargez-le sans câble. Design épuré et prise en main parfaite.", benefits: ["Charge sans fil 15W", "Magnétique (MagSafe)", "Design ultra-fin"], specs: ["10 000 mAh", "Sans fil 15W", "USB-C 20W"], reviews: [] },
  { id: "opb-7102w-gold", sku: "OPB-7102W-GLD", name: "Powerbank Oraimo OPB-7102W Light Gold (sans fil)", category: "powerbanks", categoryLabel: "Powerbanks", badge: "Light Gold", price: 13500, image: "Powerbank oraimo OPB-7102W LIGHT GOLD.jpg", gallery: ["Powerbank oraimo OPB-7102W LIGHT GOLD.jpg"], tags: ["10 000 mAh", "Sans Fil"], stock: true, variants: null, description: "Batterie externe magnétique Gold. La même technologie sans fil de pointe que la version noire, avec une finition Light Gold élégante qui s'accorde avec toutes vos tenues.", benefits: ["Sans fil 15W", "Design Gold premium", "Magnétique"], specs: ["10 000 mAh", "Sans fil 15W"], reviews: [] },
  { id: "opb-750sq", sku: "OPB-750SQ", name: "Powerbank Oraimo OPB-750SQ 50 000 mAh", category: "powerbanks", categoryLabel: "Powerbanks", badge: "70W", price: 29500, image: "OPB-750SQ.jpg", gallery: ["OPB-750SQ.jpg"], tags: ["50 000 mAh", "70W"], stock: true, variants: null, description: "La batterie ultime pour les professionnels et les baroudeurs. Avec 50 000 mAh, elle recharge un ordinateur portable, une tablette et plusieurs téléphones en même temps.", benefits: ["Charge PC portable (70W)", "4 ports de sortie", "Écran LED d'information", "Charge rapide bidirectionnelle"], specs: ["50 000 mAh", "Sortie : 70W max.", "Ports : 2x USB-A, 2x USB-C"], reviews: [] },

  // ==========================================
  // CHARGEURS
  // ==========================================
  { id: "ocw-5251e", sku: "OCW-5251E", name: "Chargeur Oraimo 25W", category: "chargers", categoryLabel: "Chargeurs", badge: "25W", price: 3000, image: "CAKT oraimo OCW-5251E.jpg", gallery: ["CAKT oraimo OCW-5251E.jpg"], tags: ["25W", "Type-C"], stock: true, variants: null, description: "Chargeur rapide 25W PPS, compatible avec les protocoles de charge rapide des smartphones Samsung, Xiaomi et autres appareils USB-C.", benefits: ["Charge rapide 25W", "Design compact", "Protection contre les surtensions"], specs: ["Puissance : 25W", "Port : USB-C"], reviews: [] },
  { id: "ocw-5251ecc-black", sku: "OCW-5251ECC", name: "Kit Chargeur Oraimo 25W Black", category: "chargers", categoryLabel: "Chargeurs", badge: "Câble Inclus", price: 4000, image: "CAKT oraimo OCW-5251ECC BLACK EU.jpg", gallery: ["CAKT oraimo OCW-5251ECC BLACK EU.jpg"], tags: ["25W", "Type-C"], stock: true, variants: null, description: "Chargeur 25W avec câble Type-C inclus. La solution complète pour recharger votre téléphone rapidement à la maison ou au bureau.", benefits: ["Câble Type-C inclus", "Charge rapide 25W", "Prêt à l'emploi"], specs: ["Puissance : 25W", "Câble : 1m Type-C"], reviews: [] },
  { id: "ocw-5351ecc", sku: "OCW-5351ECC", name: "Kit Chargeur Oraimo 35W (OCW-5351ECC)", category: "chargers", categoryLabel: "Chargeurs", badge: "35W", price: 5000, image: "CAKT oraimo OCW-5351ECC.jpg", gallery: ["CAKT oraimo OCW-5351ECC.jpg"], tags: ["35W", "Câble Inclus"], stock: true, variants: null, description: "Chargeur 35W avec câble. Plus puissant que le 25W, il recharge rapidement les smartphones récents compatibles USB-C.", benefits: ["Charge rapide 35W", "Câble inclus", "Compact"], specs: ["Puissance : 35W"], reviews: [] },
  
  // CORRECTION ICI : Nouveau nom simple
  { id: "ocw-5451ecc-black", sku: "OCW-5451ECC", name: "Chargeur GaN Oraimo 45W", category: "chargers", categoryLabel: "Chargeurs", badge: "45W GaN", price: 6000, image: "chargeur-gan-45w.jpg", gallery: ["chargeur-gan-45w.jpg"], tags: ["45W", "GaN"], stock: true, variants: null, description: "Chargeur ultra-rapide GaN (Nitrure de Gallium), plus compact et plus efficace qu'un chargeur classique. Recharge vos appareils compatibles jusqu'à 45W.", benefits: ["Technologie GaN", "Ultra-compact", "Moins de chauffe"], specs: ["Puissance : 45W", "Port : USB-C", "Technologie : GaN"], reviews: [] },
  
  { id: "ocw-7652e-116cc", sku: "OCW-7652E+116CC", name: "Charger Kit EU Oraimo 65W", category: "chargers", categoryLabel: "Chargeurs", badge: "65W 3 Ports", price: 15500, image: "Charger kit EU OCW-7652E+116CC.jpg", gallery: ["Charger kit EU OCW-7652E+116CC.jpg"], tags: ["65W", "3 Ports"], stock: true, variants: null, description: "Chargeur 3 ports 65W. Rechargez simultanément votre ordinateur portable, votre tablette et votre téléphone avec un seul chargeur compact.", benefits: ["3 ports (2 USB-C, 1 USB-A)", "Charge rapide 65W", "Idéal pour voyager"], specs: ["Puissance : 65W", "Ports : 2x USB-C, 1x USB-A"], reviews: [] },
  { id: "ocw-1112e-c53", sku: "OCW-1112E+C53", name: "Charger Kit Oraimo C53", category: "chargers", categoryLabel: "Chargeurs", badge: "Éco", price: 1400, image: "Charger kit oraimo EU OCW-1112E+C53Black.jpg", gallery: ["Charger kit oraimo EU OCW-1112E+C53Black.jpg"], tags: ["10W"], stock: true, variants: null, description: "Chargeur de voyage compact avec câble Micro-USB. Parfait comme chargeur de secours à laisser dans votre sac ou au bureau.", benefits: ["Compact", "Câble inclus", "Prix abordable"], specs: ["Puissance : 10W", "Câble : Micro-USB"], reviews: [] },
  { id: "ocw-1112e-l53", sku: "OCW-1112E+L53", name: "Charger Kit Oraimo L53", category: "chargers", categoryLabel: "Chargeurs", badge: "Lightning", price: 1500, image: "Charger kit oraimo EU OCW-1112E+L53Black.jpg", gallery: ["Charger kit oraimo EU OCW-1112E+L53Black.jpg"], tags: ["10W", "Lightning"], stock: true, variants: null, description: "Chargeur compact avec câble Lightning pour les appareils Apple. Un chargeur de secours fiable et abordable.", benefits: ["Câble Lightning inclus", "Compact", "Compatible iPhone/iPad"], specs: ["Puissance : 10W", "Câble : Lightning"], reviews: [] },
  { id: "ocw-5202ecc-white", sku: "OCW-5202ECC", name: "Kit Chargeur Oraimo 20W White", category: "chargers", categoryLabel: "Chargeurs", badge: "20W", price: 3000, image: "CAKT oraimo OCW-5202ECC WHITE EU.jpg", gallery: ["CAKT oraimo OCW-5202ECC WHITE EU.jpg"], tags: ["20W", "Type-C"], stock: true, variants: null, description: "Chargeur 20W avec câble Type-C. La solution idéale pour recharger rapidement votre smartphone au quotidien.", benefits: ["Câble Type-C inclus", "Charge rapide 20W", "Design blanc élégant"], specs: ["Puissance : 20W", "Câble : 1m Type-C"], reviews: [] },
  { id: "ocw-5202ecl-white", sku: "OCW-5202ECL", name: "Kit Chargeur Oraimo 20W iPhone", category: "chargers", categoryLabel: "Chargeurs", badge: "iPhone", price: 3000, image: "CAKT oraimo OCW-5202ECL WHITE.jpg", gallery: ["CAKT oraimo OCW-5202ECL WHITE.jpg"], tags: ["20W", "Lightning"], stock: true, variants: null, description: "Chargeur 20W avec câble Lightning certifié. Rechargez votre iPhone rapidement et en toute sécurité.", benefits: ["Câble Lightning inclus", "Charge rapide 20W", "Certifié Apple"], specs: ["Puissance : 20W", "Câble : Lightning"], reviews: [] },
  { id: "ocw-5203e-114cc", sku: "OCW-5203E-114CC", name: "Chargeur Oraimo 114CC", category: "chargers", categoryLabel: "Chargeurs", badge: "Double Port", price: 3200, image: "CAKT oraimo OCW-5203E WHITE EU 114CC.jpg", gallery: ["CAKT oraimo OCW-5203E WHITE EU 114CC.jpg"], tags: ["20W", "Double"], stock: true, variants: null, description: "Chargeur double port avec câble Type-C. Rechargez deux appareils en même temps sans encombrer votre prise murale.", benefits: ["2 ports de charge", "Câble inclus", "Charge rapide"], specs: ["Puissance : 20W", "Ports : 1x USB-C, 1x USB-A"], reviews: [] },
  
  // CORRECTION ICI : Nouveau nom simple
  { id: "ocw-5203e-114cl", sku: "OCW-5203E-114CL", name: "Chargeur Oraimo 114CL", category: "chargers", categoryLabel: "Chargeurs", badge: "Double Port", price: 3500, image: "chargeur-114cl.jpg", gallery: ["chargeur-114cl.jpg"], tags: ["20W", "Lightning"], stock: true, variants: null, description: "Chargeur double port avec câble Lightning. Idéal pour recharger votre iPhone et un autre appareil simultanément.", benefits: ["2 ports de charge", "Câble Lightning inclus", "Charge rapide"], specs: ["Puissance : 20W", "Ports : 1x USB-C, 1x USB-A"], reviews: [] },
  
  { id: "ocw-5201e", sku: "OCW-5201E", name: "Chargeur Oraimo OCW-5201E", category: "chargers", categoryLabel: "Chargeurs", badge: "20W", price: 4800, image: "Charger oraimoEUOCW-5201E.jpg", gallery: ["Charger oraimoEUOCW-5201E.jpg"], tags: ["20W"], stock: true, variants: null, description: "Chargeur simple 20W compact et efficace. Un indispensable à avoir dans son sac.", benefits: ["Compact", "Charge rapide 20W", "Fiable"], specs: ["Puissance : 20W", "Port : USB-C"], reviews: [] },

  // ==========================================
  // MONTRES
  // ==========================================
  { id: "osw-809-black", sku: "OSW-809", name: "Smart Watch Oraimo OSW-809", category: "watches", categoryLabel: "Montres", badge: "Best-Seller", price: 9000, image: "SMWA oraimo OSW-809 BLACK.jpg", gallery: ["SMWA oraimo OSW-809 BLACK.jpg"], tags: ["2.01\"", "BT"], stock: true, variants: ["Noir", "Bleu"], description: "Montre connectée avec appels Bluetooth. Son grand écran de 2.01 pouces offre une lisibilité parfaite et ses capteurs suivent votre santé au quotidien.", benefits: ["Grand écran 2.01\"", "Appels Bluetooth", "Suivi santé complet", "Autonomie 7 jours"], specs: ["Écran : 2.01\"", "Appels : Oui", "Étanchéité : IP68"], reviews: [] },
  { id: "osw-804-rosegold", sku: "OSW-804", name: "Smart Watch Oraimo OSW-804", category: "watches", categoryLabel: "Montres", badge: "Rose Gold", price: 10000, image: "Smart watch oraimo OSW-804 Rose Gold.jpg", gallery: ["Smart watch oraimo OSW-804 Rose Gold.jpg"], tags: ["2.01\"", "BT"], stock: true, variants: ["Rose Gold", "Noir"], description: "Montre élégante avec appels Bluetooth. Sa finition Rose Gold en fait un accessoire de mode autant qu'un outil de santé.", benefits: ["Design Rose Gold", "Appels Bluetooth", "Grand écran"], specs: ["Écran : 2.01\"", "Appels : Oui"], reviews: [] },
  { id: "osw-823-chrome", sku: "OSW-823", name: "Smart Watch Oraimo OSW-823", category: "watches", categoryLabel: "Montres", badge: "Cadran Rond", price: 11000, image: "SMWA oraimo OSW-823 CHROME.jpg", gallery: ["SMWA oraimo OSW-823 CHROME.jpg"], tags: ["1.39\"", "BT"], stock: true, variants: null, description: "Montre ronde finition Chrome. Un look classique de montre mécanique avec la technologie d'une smartwatch moderne.", benefits: ["Cadran rond élégant", "Finition Chrome", "Appels Bluetooth"], specs: ["Écran : 1.39\"", "Forme : Ronde"], reviews: [] },
  { id: "osw-851h-black", sku: "OSW-851H", name: "Smart Watch Oraimo OSW-851H (Premium)", category: "watches", categoryLabel: "Montres", badge: "Premium", price: 60000, image: "Smart watch oraimo OSW-851H black.jpg", gallery: ["Smart watch oraimo OSW-851H black.jpg"], tags: ["AMOLED", "Alu"], stock: true, variants: null, description: "Montre premium en alliage d'aluminium. GPS intégré, appels, musique et suivi avancé pour les sportifs exigeants. L'écran AMOLED reste lisible en plein soleil.", benefits: ["Châssis en aluminium", "Écran AMOLED", "GPS intégré", "Appels Bluetooth"], specs: ["Écran : AMOLED", "Matériau : Aluminium", "GPS : Oui"], reviews: [] },

  // ==========================================
  // CÂBLES & AUTO
  // ==========================================
  { id: "ocd-121c", sku: "OCD-121C", name: "Câble Oraimo OCD-121C", category: "cables", categoryLabel: "Câbles", badge: "1m", price: 1000, image: "DACB oraimo OCD-121C OP 2.4A 1M.jpg", gallery: ["DACB oraimo OCD-121C OP 2.4A 1M.jpg"], tags: ["USB-C"], stock: true, variants: null, description: "Câble USB-A vers USB-C 1m. Sa gaine renforcée en nylon tressé le rend extrêmement résistant à l'usure quotidienne.", benefits: ["Nylon tressé", "Résistant aux pliures", "Charge 2.4A"], specs: ["Longueur : 1m", "Type : USB-A vers USB-C"], reviews: [] },
  { id: "ocd-121l", sku: "OCD-121L", name: "Câble Oraimo OCD-121L", category: "cables", categoryLabel: "Câbles", badge: "Lightning", price: 1100, image: "DACB oraimo OCD-121L OP 2.4A 1M.jpg", gallery: ["DACB oraimo OCD-121L OP 2.4A 1M.jpg"], tags: ["Lightning"], stock: true, variants: null, description: "Câble USB-A vers Lightning 1m. Conçu pour durer, il supporte des milliers de branchements sans s'abîmer.", benefits: ["Nylon tressé", "Durable", "Compatible iPhone"], specs: ["Longueur : 1m", "Type : USB-A vers Lightning"], reviews: [] },
  { id: "ocd-1145cc", sku: "OCD-1145CC", name: "Câble Oraimo OCD-1145CC", category: "cables", categoryLabel: "Câbles", badge: "100W", price: 1300, image: "DACB oraimo OCD-1145CC BLACK 5A 1M.jpg", gallery: ["DACB oraimo OCD-1145CC BLACK 5A 1M.jpg"], tags: ["Type-C", "100W"], stock: true, variants: null, description: "Câble Type-C vers Type-C 100W. Idéal pour la charge rapide des ordinateurs portables et des smartphones récents.", benefits: ["Support 100W", "Charge ultra-rapide", "Transfert de données"], specs: ["Longueur : 1m", "Type : USB-C vers USB-C"], reviews: [] },
  { id: "ocd-1525cc", sku: "OCD-1525CC", name: "Câble Oraimo OCD-1525CC", category: "cables", categoryLabel: "Câbles", badge: "100W", price: 1800, image: "DACB oraimo OCD-1525CC BLACK OP 5A 1M.jpg", gallery: ["DACB oraimo OCD-1525CC BLACK OP 5A 1M.jpg"], tags: ["Type-C", "100W"], stock: true, variants: null, description: "Câble USB-C vers USB-C 100W. Un câble robuste pour vos appareils les plus gourmands.", benefits: ["100W", "Robuste", "Transfert rapide"], specs: ["Longueur : 1m", "Type : USB-C vers USB-C"], reviews: [] },
  { id: "ocd-118mcl", sku: "OCD-118MCL", name: "Câble 3-en-1 Oraimo", category: "cables", categoryLabel: "Câbles", badge: "3-en-1", price: 1800, image: "DACB oraimo OCD-118MCL BLACK.jpg", gallery: ["DACB oraimo OCD-118MCL BLACK.jpg"], tags: ["3-en-1"], stock: true, variants: null, description: "Câble 3-en-1 pratique. Un seul câble pour charger vos appareils USB-C, Lightning et Micro-USB. Parfait pour voyager léger.", benefits: ["3 embouts", "Pratique", "Idéal en voyage"], specs: ["Longueur : 1.2m", "Embouts : USB-C, Lightning, Micro-USB"], reviews: [] },
  { id: "ocd-175cc", sku: "OCD-175CC", name: "Câble Oraimo OCD-175CC", category: "cables", categoryLabel: "Câbles", badge: "Écran Watt", price: 2400, image: "DACB oraimo OCD-175CC BLACK 5A 1.2M.jpg", gallery: ["DACB oraimo OCD-175CC BLACK 5A 1.2M.jpg"], tags: ["100W", "LED"], stock: true, variants: null, description: "Câble avec affichage de la puissance. Un petit écran LED vous indique en temps réel la vitesse de charge de votre appareil.", benefits: ["Écran de puissance LED", "100W", "Design transparent"], specs: ["Longueur : 1.2m", "Type : USB-C vers USB-C"], reviews: [] },
  { id: "ocm-14-black", sku: "OCM-14", name: "Support Auto Oraimo", category: "cables", categoryLabel: "Auto", badge: "Auto", price: 2500, image: "CAMO oraimo OCM-14 BLACK.jpg", gallery: ["CAMO oraimo OCM-14 BLACK.jpg"], tags: ["Support"], stock: true, variants: null, description: "Support auto à pince. Fixez-le sur la grille d'aération de votre voiture pour garder votre téléphone à portée de main.", benefits: ["Fixation solide", "Rotation 360°", "Compatible tous téléphones"], specs: ["Type : Grille d'aération"], reviews: [] },
  { id: "ocm-30-black", sku: "OCM-30", name: "Support Auto Magnétique", category: "cables", categoryLabel: "Auto", badge: "Aimant", price: 3500, image: "CAMO oraimo OCM-30 BLACK.jpg", gallery: ["CAMO oraimo OCM-30 BLACK.jpg"], tags: ["Magnétique"], stock: true, variants: null, description: "Support auto magnétique. Placez votre téléphone en un clin d'œil grâce aux aimants puissants qui le maintiennent en place.", benefits: ["Aimants puissants", "Fixation rapide", "Design minimaliste"], specs: ["Type : Magnétique"], reviews: [] },
  { id: "ocm-31-black", sku: "OCM-31", name: "Support Magnétique Pliable", category: "cables", categoryLabel: "Auto", badge: "720°", price: 5000, image: "CAMO oraimo OCM-31 BLACK.jpg", gallery: ["CAMO oraimo OCM-31 BLACK.jpg"], tags: ["Rotation"], stock: true, variants: null, description: "Support sous vide rotatif. Un système de ventouse ultra-puissant qui s'accroche au tableau de bord ou au pare-brise.", benefits: ["Ventouse puissante", "Rotation 720°", "Bras pliable"], specs: ["Type : Ventouse"], reviews: [] },

  // ==========================================
  // ENCEINTES & MICROS
  // ==========================================
  { id: "obs-382", sku: "OBS-382", name: "Enceinte Oraimo OBS-382", category: "audio", categoryLabel: "Enceintes", badge: "Bluetooth", price: 12000, image: "Portable Wireless Speaker oraimo OBS-382.jpg", gallery: ["Portable Wireless Speaker oraimo OBS-382.jpg"], tags: ["16h", "BT"], stock: true, variants: null, description: "Enceinte portable robuste. Emportez votre musique partout grâce à son format compact et sa dragonne intégrée.", benefits: ["16h d'autonomie", "Bluetooth 5.4", "Design compact"], specs: ["Autonomie : 16h", "Bluetooth : 5.4"], reviews: [] },
  { id: "obs-680-black", sku: "OBS-680", name: "Enceinte Oraimo OBS-680", category: "audio", categoryLabel: "Enceintes", badge: "25W", price: 22000, image: "TWSS oraimo OBS-680 GRAPHITE BLACK.jpg", gallery: ["TWSS oraimo OBS-680 GRAPHITE BLACK.jpg"], tags: ["25W", "14h"], stock: true, variants: null, description: "Enceinte puissante 25W. Avec ses deux haut-parleurs et son caisson de basses, elle délivre un son riche et puissant.", benefits: ["25W de puissance", "14h d'autonomie", "Son stéréo"], specs: ["Puissance : 25W", "Autonomie : 14h"], reviews: [] },
  { id: "omh-692-black", sku: "OMH-692", name: "Micro Sans Fil Oraimo", category: "audio", categoryLabel: "Micros", badge: "30m", price: 30000, image: "TWSM oraimo OMH-692 SPEED BLACK.jpg", gallery: ["TWSM oraimo OMH-692 SPEED BLACK.jpg"], tags: ["30m", "30h"], stock: true, variants: null, description: "Micro sans fil professionnel. Idéal pour les créateurs de contenu, les interviews et les vidéos. Portée de 30 mètres et 30h d'autonomie.", benefits: ["Portée de 30m", "30h d'autonomie", "Réduction de bruit"], specs: ["Portée : 30m", "Autonomie : 30h"], reviews: [] },

  // ==========================================
  // ÉCOUTEURS TWS
  // ==========================================
  { id: "oeb-310", sku: "OEB-310", name: "Écouteurs Oraimo FreePods (OEB-310)", category: "earbuds", categoryLabel: "Écouteurs TWS", badge: "Gravity Black", price: 9000, image: "TWSN oraimo OEB-310 GRAVITY BLACK.jpg", gallery: ["TWSN oraimo OEB-310 GRAVITY BLACK.jpg"], tags: ["ENC", "Bluetooth 5.2"], stock: true, variants: null, description: "Écouteurs sans fil Oraimo FreePods. Son clair, appels nets grâce à la réduction de bruit ENC et boîtier compact Gravity Black.", benefits: ["Appels clairs (ENC)", "Bluetooth 5.2", "Boîtier compact", "Design Gravity Black"], specs: ["Type : TWS", "Bluetooth : 5.2"], reviews: [] },
  { id: "otw-325s", sku: "OTW-325S", name: "Écouteurs Oraimo OTW-325S", category: "earbuds", categoryLabel: "Écouteurs", badge: "Best-Seller", price: 9000, image: "TWS oraimo OTW-325S.jpg", gallery: ["TWS oraimo OTW-325S.jpg"], tags: ["50h", "ENC"], stock: true, variants: ["Noir", "Blanc"], description: "Écouteurs parfaits pour le sport. Leur crochet ergonomique assure un maintien parfait même pendant vos séances de course les plus intenses.", benefits: ["50h d'autonomie", "Résistance IPX4", "Appels clairs (ENC)", "Crochets de maintien"], specs: ["Autonomie : 50h", "Étanchéité : IPX4"], reviews: [] },
  { id: "otw-340-black", sku: "OTW-340", name: "Écouteurs Oraimo OTW-340", category: "earbuds", categoryLabel: "Écouteurs", badge: "LED", price: 11000, image: "TWS Earphone oraimo OTW-340 Phantom Black.jpg", gallery: ["TWS Earphone oraimo OTW-340 Phantom Black.jpg"], tags: ["38h", "LED"], stock: true, variants: null, description: "Écouteurs avec affichage LED. Le boîtier de charge affiche le niveau de batterie restant, plus de mauvaise surprise.", benefits: ["38h d'autonomie", "Écran LED", "Design Phantom Black"], specs: ["Autonomie : 38h", "Bluetooth : 5.2"], reviews: [] },
  { id: "opn-374n", sku: "OPN-374N", name: "Écouteurs Oraimo OPN-374N", category: "earbuds", categoryLabel: "Écouteurs", badge: "Open-Ear", price: 14000, image: "TWS oraimo OPN-374N.jpg", gallery: ["TWS oraimo OPN-374N.jpg"], tags: ["IP54", "Crochets"], stock: true, variants: null, description: "Écouteurs à crochets. Conçus pour les sportifs qui veulent entendre leur environnement tout en écoutant de la musique.", benefits: ["Confort Open-Ear", "Étanche IP54", "Maintien parfait"], specs: ["Type : Open-Ear", "Étanchéité : IP54"], reviews: [] },
  { id: "opn-371-black", sku: "OPN-371", name: "Écouteurs Oraimo OPN-371", category: "earbuds", categoryLabel: "Écouteurs", badge: "IA", price: 15000, image: "TWS oraimo OPN-371 GRAPHITE BLACK.jpg", gallery: ["TWS oraimo OPN-371 GRAPHITE BLACK.jpg"], tags: ["35h", "IA"], stock: true, variants: null, description: "Écouteurs avec traduction IA. Voyagez sans barrière linguistique grâce à une fonction de traduction en temps réel.", benefits: ["Traduction IA", "35h d'autonomie", "Design Graphite"], specs: ["Autonomie : 35h", "Fonction IA : Oui"], reviews: [] },
  { id: "otw-930", sku: "OTW-930", name: "Écouteurs Oraimo OTW-930 Space Grey", category: "earbuds", categoryLabel: "Écouteurs", badge: "Space Grey", price: 20000, image: "True Wireless Earbuds oraimo OTW-930 Space Grey.jpg", gallery: ["True Wireless Earbuds oraimo OTW-930 Space Grey.jpg"], tags: ["TWS", "Bluetooth 5.3"], stock: true, variants: null, description: "Écouteurs TWS au design Space Grey. Un son équilibré, des basses profondes et une connexion Bluetooth 5.3 stable pour les mélomanes exigeants.", benefits: ["Design unique Space Grey", "Son équilibré", "Bluetooth 5.3", "Boîtier compact"], specs: ["Type : TWS", "Bluetooth : 5.3"], reviews: [] },
  { id: "opn-675", sku: "OPN-675", name: "Écouteurs Oraimo OPN-675", category: "earbuds", categoryLabel: "Écouteurs", badge: "Open-Ear", price: 16000, image: "TWS oraimo OPN-675.jpg", gallery: ["TWS oraimo OPN-675.jpg"], tags: ["Confort"], stock: true, variants: null, description: "Écouteurs Open-Ear. Ne vous coupez plus du monde extérieur grâce à cette conception qui laisse passer l'air.", benefits: ["Confort longue durée", "Open-Ear", "Léger"], specs: ["Type : Open-Ear"], reviews: [] },
  { id: "opn-672", sku: "OPN-672", name: "Écouteurs Neckband Oraimo OPN-672", category: "earbuds", categoryLabel: "Neckband", badge: "Sport", price: 15000, image: "Neck Earphone oraimo OPN-672.jpg", gallery: ["Neck Earphone oraimo OPN-672.jpg"], tags: ["Sport", "Col"], stock: true, variants: null, description: "Écouteurs tour de cou. Pour ceux qui ont peur de perdre leurs écouteurs, ce modèle se porte autour du cou et reste toujours à portée.", benefits: ["Tour de cou", "Idéal pour le sport", "Autonomie 18h"], specs: ["Type : Neckband", "Autonomie : 18h"], reviews: [] },

  // ==========================================
  // CASQUES
  // ==========================================
  { id: "ohp-915n", sku: "OHP-915N", name: "Casque Oraimo OHP-915N Speed Black", category: "audio", categoryLabel: "Casques", badge: "Speed", price: 28000, image: "TWSH oraimo OHP-915N SPEED BLACK.jpg", gallery: ["TWSH oraimo OHP-915N SPEED BLACK.jpg"], tags: ["Bluetooth"], stock: true, variants: ["Speed Black", "Silver"], description: "Casque supra-auriculaire. Un son HD et un confort optimal pour vos longues sessions d'écoute. Coussinets à mémoire de forme et arceau réglable.", benefits: ["Son HD", "Confort optimal", "Design Speed Black", "Bluetooth 5.2"], specs: ["Type : Supra-auriculaire", "Bluetooth : 5.2"], reviews: [] },
  { id: "ohp-917", sku: "OHP-917", name: "Casque Oraimo OHP-917", category: "audio", categoryLabel: "Casques", badge: "Premium", price: 30000, image: "TWSH oraimo OHP-917.jpg", gallery: ["TWSH oraimo OHP-917.jpg"], tags: ["Bluetooth"], stock: true, variants: null, description: "Casque premium. Le top de la gamme Oraimo pour une immersion sonore totale.", benefits: ["Qualité premium", "Confort", "Design élégant"], specs: ["Type : Supra-auriculaire"], reviews: [] },
  { id: "ohp-316", sku: "OHP-316", name: "Casque Oraimo OHP-316", category: "audio", categoryLabel: "Casques", badge: "Léger", price: 18000, image: "Wireless Headphones oraimo OHP-316.jpg", gallery: ["Wireless Headphones oraimo OHP-316.jpg"], tags: ["Sans fil"], stock: true, variants: null, description: "Casque léger sans fil. Un excellent rapport qualité-prix pour une écoute confortable.", benefits: ["Léger", "Sans fil", "Abordable"], specs: ["Type : Supra-auriculaire"], reviews: [] },
  { id: "ohp-317", sku: "OHP-317", name: "Casque Oraimo OHP-317", category: "audio", categoryLabel: "Casques", badge: "Léger", price: 18000, image: "Wireless Headphones oraimo OHP-317.jpg", gallery: ["Wireless Headphones oraimo OHP-317.jpg"], tags: ["Sans fil"], stock: true, variants: null, description: "Casque léger sans fil. Confort et simplicité au quotidien.", benefits: ["Léger", "Sans fil", "Pratique"], specs: ["Type : Supra-auriculaire"], reviews: [] },

  // ==========================================
  // FILAIRES
  // ==========================================
  { id: "oep-320c", sku: "OEP-320C", name: "Écouteurs USB-C Oraimo (OEP-320C)", category: "earbuds", categoryLabel: "Filaires", badge: "USB-C", price: 3500, image: "EARP oraimo OEP-320C.jpg", gallery: ["EARP oraimo OEP-320C.jpg"], tags: ["Filaire"], stock: true, variants: ["Blanc"], description: "Écouteurs filaires USB-C. Pas besoin de Bluetooth, branchez-les et écoutez.", benefits: ["Prise USB-C", "Pas de latence", "Pratique"], specs: ["Connecteur : USB-C"], reviews: [] },
  
  // CORRECTION ICI : Nouveau nom simple
  { id: "oep-320-blue", sku: "OEP-320-BLUE", name: "Écouteurs USB-C Oraimo Bleu (OEP-320 Blue)", category: "earbuds", categoryLabel: "Filaires", badge: "Bleu", price: 3500, image: "ecouteurs-bleu.jpg", gallery: ["ecouteurs-bleu.jpg"], tags: ["Filaire", "Bleu"], stock: true, variants: ["Bleu"], description: "Version bleue des écouteurs filaires USB-C Oraimo OEP-320. Même qualité audio, avec une touche de couleur.", benefits: ["Prise USB-C", "Coloris bleu", "Pas de latence"], specs: ["Connecteur : USB-C", "Couleur : Bleu"], reviews: [] },
  
  { id: "oep-e21p", sku: "OEP-E21P", name: "Écouteurs Jack Oraimo", category: "earbuds", categoryLabel: "Filaires", badge: "Jack", price: 2500, image: "Earphone oraimo OEP-E21P.jpg", gallery: ["Earphone oraimo OEP-E21P.jpg"], tags: ["Filaire"], stock: true, variants: null, description: "Écouteurs filaires Jack 3.5mm. Des basses puissantes et une télécommande intégrée.", benefits: ["Basses puissantes", "Jack 3.5mm", "Télécommande"], specs: ["Connecteur : Jack 3.5mm"], reviews: [] },
  { id: "oep-650", sku: "OEP-650", name: "Écouteurs Jack Oraimo OEP-650", category: "earbuds", categoryLabel: "Filaires", badge: "Jack", price: 3000, image: "Earphone oraimo OEP-650.jpg", gallery: ["Earphone oraimo OEP-650.jpg"], tags: ["Filaire"], stock: true, variants: null, description: "Écouteurs filaires Jack 3.5mm. Le confort des écouteurs classiques avec une meilleure qualité sonore.", benefits: ["Confort", "Jack 3.5mm", "Qualité sonore"], specs: ["Connecteur : Jack 3.5mm"], reviews: [] }
];