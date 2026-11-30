const ORAIMO_PRODUCTS = [
  // ==========================================
  // 1. NOUVEAUTÉS (Affiches Pub)
  // ==========================================
  {
    id: "spacebuds-pro",
    sku: "OTW-960",
    name: "Écouteurs Oraimo SpaceBuds Pro",
    category: "earbuds",
    categoryLabel: "Écouteurs TWS",
    badge: "Red Dot 2025",
    price: 35000,
    image: "pub affiche (1).jpg",
    gallery: ["pub affiche (1).jpg", "pub affiche (2).jpg", "autres affiche pub (1).jpg"],
    tags: ["ANC 52dB", "Boîtier Interactif"],
    description: "Découvrez le summum de l'audio avec les SpaceBuds Pro. Dotés d'un design primé et d'un boîtier interactif unique, ils offrent une immersion totale grâce à une réduction de bruit active de 52dB.",
    benefits: ["Réduction de bruit hybride de 52dB", "Boîtier de charge interactif unique", "Autonomie de 45 heures", "Connexion simultanée à 2 appareils"],
    specs: ["Bluetooth 5.4", "Autonomie : 10h (écouteurs) / 45h (boîtier)", "Charge : USB-C / Sans fil"],
    reviews: [{ name: "Moussa D.", rating: 5, text: "Le son est incroyable, la réduction de bruit est parfaite. La boîte fait très premium." }]
  },
  {
    id: "casque-boompop",
    sku: "OBT-381D",
    name: "Casque Oraimo BoomPop Pro",
    category: "audio",
    categoryLabel: "Casques & Audio",
    badge: "82h Autonomie",
    price: 25000,
    image: "pub deco (2).jpg",
    gallery: ["pub deco (2).jpg", "pub deco (3).jpg"],
    tags: ["82h", "Bluetooth 5.3"],
    description: "Le BoomPop Pro vous offre une liberté totale avec 82 heures d'autonomie. Disponible en Gris Graphite ou Or Champagne, pour un look à la fois moderne et raffiné.",
    benefits: ["Autonomie exceptionnelle de 82h", "Design élégant et confortable", "Réduction de bruit active"],
    specs: ["Type : Supra-auriculaire", "Autonomie : 82h (Bluetooth) / 53h (ANC)", "Bluetooth 5.3"],
    reviews: []
  },
  {
    id: "enceinte-spacebox-max",
    sku: "OBS-682",
    name: "Enceinte Oraimo SpaceBox Max 80W",
    category: "audio",
    categoryLabel: "Enceintes",
    badge: "80W Puissance",
    price: 48000,
    image: "TWSS oraimo OBS-682.jpg",
    gallery: ["TWSS oraimo OBS-682.jpg", "pub oraimo (5).jpg"],
    tags: ["80W", "Lumières LED"],
    description: "Une puissance sonore suprême de 80W avec des lumières rythmiques infinies. Plongez dans un son surround 21 canaux et profitez du mode karaoké personnalisé.",
    benefits: ["Son surround 21 canaux", "Lumières LED rythmiques", "Charge rapide 35W", "Sangle d'épaule gratuite"],
    specs: ["Puissance : 80W", "Autonomie : 20h", "Étanchéité : IPX7"],
    reviews: []
  },
  {
    id: "powernova-l21",
    sku: "OPB-7210",
    name: "Powerbank Oraimo PowerNova L21",
    category: "powerbanks",
    categoryLabel: "Powerbanks",
    badge: "Voyage",
    price: 20000,
    image: "pub oraimo (1).jpg",
    gallery: ["pub oraimo (1).jpg"],
    tags: ["20 000 mAh", "Câble intégré"],
    description: "Prêt pour les voyages de vacances. Cette powerbank de 20 000 mAh avec câble intégré est parfaite pour recharger tous vos appareils en déplacement.",
    benefits: ["Câble de charge intégré", "Affichage LED du pourcentage", "Charge rapide"],
    specs: ["Capacité : 20 000 mAh", "Sortie : 30W max."],
    reviews: []
  },
  {
    id: "watch-pro-x",
    sku: "OSW-900",
    name: "Montre Connectée Oraimo Watch Pro X",
    category: "watches",
    categoryLabel: "Montres",
    badge: "Sport",
    price: 45000,
    image: "pub oraimo (2).jpg",
    gallery: ["pub oraimo (2).jpg"],
    tags: ["AMOLED", "GPS"],
    description: "Une attention à chaque étape. La Watch Pro X vous accompagne dans vos entraînements avec un suivi précis et un design robuste.",
    benefits: ["Écran AMOLED lumineux", "Suivi santé avancé", "Design sportif et élégant"],
    specs: ["Écran : AMOLED 1.43\"", "Étanchéité : 5 ATM"],
    reviews: []
  },
  {
    id: "necklace-5",
    sku: "OEB-E94D",
    name: "Écouteurs Necklace 5 Oraimo",
    category: "earbuds",
    categoryLabel: "Neckband",
    badge: "Confort",
    price: 18000,
    image: "pub oraimo (3).jpg",
    gallery: ["pub oraimo (3).jpg"],
    tags: ["Tour de cou", "Longue autonomie"],
    description: "Confort et légèreté. Du son toute la journée avec ces écouteurs tour de cou parfaits pour le sport ou le télétravail.",
    benefits: ["Design léger et confortable", "Autonomie longue durée", "Résistant à l'eau"],
    specs: ["Type : Tour de cou", "Bluetooth 5.0"],
    reviews: []
  },
  {
    id: "watch-nova-2r",
    sku: "OSW-805",
    name: "Montre Connectée Oraimo Watch Nova 2R",
    category: "watches",
    categoryLabel: "Montres",
    badge: "Design",
    price: 20000,
    image: "pub oraimo (4).jpg",
    gallery: ["pub oraimo (4).jpg"],
    tags: ["Ronde", "Suivi santé"],
    description: "Design intemporel, bien-être intelligent. Un suivi complet de votre santé avec un style classique.",
    benefits: ["Suivi fréquence cardiaque", "Écran tactile", "Notifications"],
    specs: ["Forme : Ronde", "Autonomie : 10 jours"],
    reviews: []
  },

  // ==========================================
  // 2. POWERBANKS
  // ==========================================
  { id: "opb-7103c", sku: "OPB-7103C", name: "POBA Oraimo OPB-7103C", category: "powerbanks", categoryLabel: "Powerbanks", badge: "Best-Seller", price: 10000, image: "POBA oraimo OPB-7103C.jpg", gallery: ["POBA oraimo OPB-7103C.jpg"], tags: ["10 000 mAh", "22.5W"], description: "Une powerbank fiable et rapide.", benefits: ["Charge rapide", "Compact"], specs: ["10 000 mAh"], reviews: [] },
  { id: "opb-7102w-black", sku: "OPB-7102W", name: "Powerbank Oraimo OPB-7102W Black", category: "powerbanks", categoryLabel: "Powerbanks", badge: "Sans fil", price: 14000, image: "Powerbank oraimo OPB-7102W 1W Black.jpg", gallery: ["Powerbank oraimo OPB-7102W 1W Black.jpg"], tags: ["10 000 mAh", "Sans Fil"], description: "Batterie externe magnétique sans fil.", benefits: ["Sans fil 15W", "Magnétique"], specs: ["10 000 mAh"], reviews: [] },
  { id: "opb-7102w-gold", sku: "OPB-7102W-GLD", name: "Powerbank Oraimo OPB-7102W Gold", category: "powerbanks", categoryLabel: "Powerbanks", badge: "Light Gold", price: 13500, image: "Powerbank oraimo OPB-7102W LIGHT GOLD.jpg", gallery: ["Powerbank oraimo OPB-7102W LIGHT GOLD.jpg"], tags: ["10 000 mAh", "Sans Fil"], description: "Batterie externe magnétique Gold.", benefits: ["Sans fil 15W", "Design Gold"], specs: ["10 000 mAh"], reviews: [] },
  { id: "opb-750sq", sku: "OPB-750SQ", name: "Powerbank Oraimo OPB-750SQ 50 000 mAh", category: "powerbanks", categoryLabel: "Powerbanks", badge: "70W", price: 29500, image: "OPB-750SQ.jpg", gallery: ["OPB-750SQ.jpg"], tags: ["50 000 mAh", "70W"], description: "La batterie ultime pour pros.", benefits: ["Charge PC portable", "4 ports"], specs: ["50 000 mAh"], reviews: [] },

  // ==========================================
  // 3. CHARGEURS SECTEUR
  // ==========================================
  { id: "ocw-5251e", sku: "OCW-5251E", name: "Chargeur Oraimo 25W", category: "chargers", categoryLabel: "Chargeurs", badge: "25W", price: 3000, image: "CAKT oraimo OCW-5251E.jpg", gallery: ["CAKT oraimo OCW-5251E.jpg"], tags: ["25W", "Type-C"], description: "Chargeur rapide 25W PPS.", benefits: ["Charge rapide"], specs: ["25W"], reviews: [] },
  { id: "ocw-5251ecc-black", sku: "OCW-5251ECC", name: "Kit Chargeur Oraimo 25W Black", category: "chargers", categoryLabel: "Chargeurs", badge: "Câble Inclus", price: 4000, image: "CAKT oraimo OCW-5251ECC BLACK EU.jpg", gallery: ["CAKT oraimo OCW-5251ECC BLACK EU.jpg"], tags: ["25W", "Type-C"], description: "Chargeur 25W avec câble.", benefits: ["Câble inclus"], specs: ["25W"], reviews: [] },
  { id: "ocw-5451ecc-black", sku: "OCW-5451ECC", name: "Chargeur GaN Oraimo 45W", category: "chargers", categoryLabel: "Chargeurs", badge: "45W GaN", price: 6000, image: "AKT oraimo OCW-5451ECC BLACK EU.jpg", gallery: ["AKT oraimo OCW-5451ECC BLACK EU.jpg"], tags: ["45W", "GaN"], description: "Chargeur ultra-rapide GaN.", benefits: ["GaN", "Ultra-rapide"], specs: ["45W"], reviews: [] },
  { id: "ocw-7652e-116cc", sku: "OCW-7652E+116CC", name: "Charger Kit EU Oraimo 65W", category: "chargers", categoryLabel: "Chargeurs", badge: "65W 3 Ports", price: 15500, image: "Charger kit EU OCW-7652E+116CC.jpg", gallery: ["Charger kit EU OCW-7652E+116CC.jpg"], tags: ["65W", "3 Ports"], description: "Chargeur 3 ports 65W.", benefits: ["3 ports"], specs: ["65W"], reviews: [] },
  { id: "ocw-1112e-c53", sku: "OCW-1112E+C53", name: "Charger Kit Oraimo C53", category: "chargers", categoryLabel: "Chargeurs", badge: "Éco", price: 1400, image: "Charger kit oraimo EU OCW-1112E+C53 Black.jpg", gallery: ["Charger kit oraimo EU OCW-1112E+C53 Black.jpg"], tags: ["10W"], description: "Chargeur de voyage compact.", benefits: ["Compact"], specs: ["10W"], reviews: [] },
  { id: "ocw-1112e-l53", sku: "OCW-1112E+L53", name: "Charger Kit Oraimo L53", category: "chargers", categoryLabel: "Chargeurs", badge: "Lightning", price: 1500, image: "Charger kit oraimo EU OCW-1112E+L53 Black.jpg", gallery: ["Charger kit oraimo EU OCW-1112E+L53 Black.jpg"], tags: ["10W", "Lightning"], description: "Chargeur compact avec câble Lightning.", benefits: ["Câble Lightning"], specs: ["10W"], reviews: [] },
  { id: "ocw-5202ecc-white", sku: "OCW-5202ECC", name: "Kit Chargeur Oraimo 20W White", category: "chargers", categoryLabel: "Chargeurs", badge: "20W", price: 3000, image: "CAKT oraimo OCW-5202ECC WHITE EU.jpg", gallery: ["CAKT oraimo OCW-5202ECC WHITE EU.jpg"], tags: ["20W", "Type-C"], description: "Chargeur 20W avec câble.", benefits: ["Câble inclus"], specs: ["20W"], reviews: [] },
  { id: "ocw-5202ecl-white", sku: "OCW-5202ECL", name: "Kit Chargeur Oraimo 20W iPhone", category: "chargers", categoryLabel: "Chargeurs", badge: "iPhone", price: 3000, image: "CAKT oraimo OCW-5202ECL WHITE.jpg", gallery: ["CAKT oraimo OCW-5202ECL WHITE.jpg"], tags: ["20W", "Lightning"], description: "Chargeur 20W avec câble Lightning.", benefits: ["Câble Lightning"], specs: ["20W"], reviews: [] },
  { id: "ocw-5203e-114cc", sku: "OCW-5203E-114CC", name: "Chargeur Oraimo 114CC", category: "chargers", categoryLabel: "Chargeurs", badge: "Double Port", price: 3200, image: "CAKT oraimo OCW-5203E WHITE EU 114CC.jpg", gallery: ["CAKT oraimo OCW-5203E WHITE EU 114CC.jpg"], tags: ["20W", "Double"], description: "Chargeur double port.", benefits: ["2 ports"], specs: ["20W"], reviews: [] },
  { id: "ocw-5203e-114cl", sku: "OCW-5203E-114CL", name: "Chargeur Oraimo 114CL", category: "chargers", categoryLabel: "Chargeurs", badge: "Double Port", price: 3500, image: "CAKT oraimo OCW-5203E WHITE EU 114CL.jpg", gallery: ["CAKT oraimo OCW-5203E WHITE EU 114CL.jpg"], tags: ["20W", "Lightning"], description: "Chargeur double port avec câble Lightning.", benefits: ["2 ports"], specs: ["20W"], reviews: [] },
  { id: "ocw-5201e", sku: "OCW-5201E", name: "Chargeur Oraimo OCW-5201E", category: "chargers", categoryLabel: "Chargeurs", badge: "20W", price: 4800, image: "Charger oraimoEUOCW-5201E.jpg", gallery: ["Charger oraimoEUOCW-5201E.jpg"], tags: ["20W"], description: "Chargeur simple 20W.", benefits: ["Compact"], specs: ["20W"], reviews: [] },

  // ==========================================
  // 4. SMART WATCHES
  // ==========================================
  { id: "osw-809-black", sku: "OSW-809", name: "Smart Watch Oraimo OSW-809", category: "watches", categoryLabel: "Montres", badge: "Best-Seller", price: 9000, image: "SMWA oraimo OSW-809 BLACK.jpg", gallery: ["SMWA oraimo OSW-809 BLACK.jpg"], tags: ["2.01\"", "BT"], description: "Montre connectée avec appels Bluetooth.", benefits: ["Grand écran"], specs: ["2.01\""], reviews: [] },
  { id: "osw-804-rosegold", sku: "OSW-804", name: "Smart Watch Oraimo OSW-804", category: "watches", categoryLabel: "Montres", badge: "Rose Gold", price: 10000, image: "Smart watch oraimo OSW-804 Rose Gold.jpg", gallery: ["Smart watch oraimo OSW-804 Rose Gold.jpg"], tags: ["2.01\"", "BT"], description: "Montre élégante avec appels Bluetooth.", benefits: ["Design Rose Gold"], specs: ["2.01\""], reviews: [] },
  { id: "osw-823-chrome", sku: "OSW-823", name: "Smart Watch Oraimo OSW-823", category: "watches", categoryLabel: "Montres", badge: "Cadran Rond", price: 11000, image: "SMWA oraimo OSW-823 CHROME.jpg", gallery: ["SMWA oraimo OSW-823 CHROME.jpg"], tags: ["1.39\"", "BT"], description: "Montre ronde finition Chrome.", benefits: ["Cadran rond"], specs: ["1.39\""], reviews: [] },
  { id: "osw-824", sku: "OSW-824", name: "Smart Watch Oraimo OSW-824", category: "watches", categoryLabel: "Montres", badge: "AMOLED", price: 16000, image: "SMWA oraimo OSW-824.jpg", gallery: ["SMWA oraimo OSW-824.jpg"], tags: ["AMOLED", "IP68"], description: "Montre avec écran AMOLED.", benefits: ["AMOLED"], specs: ["AMOLED"], reviews: [] },
  { id: "osw-851h-black", sku: "OSW-851H", name: "Smart Watch Oraimo OSW-851H", category: "watches", categoryLabel: "Montres", badge: "Premium", price: 60000, image: "Smart watch oraimo OSW-851H black.jpg", gallery: ["Smart watch oraimo OSW-851H black.jpg"], tags: ["AMOLED", "Alu"], description: "Montre premium en alliage d'aluminium.", benefits: ["Premium"], specs: ["AMOLED"], reviews: [] },

  // ==========================================
  // 5. CÂBLES & AUTO
  // ==========================================
  { id: "ocd-121c", sku: "OCD-121C", name: "Câble Oraimo OCD-121C", category: "cables", categoryLabel: "Câbles", badge: "1m", price: 1000, image: "DACB oraimo OCD-121C OP 2.4A 1M.jpg", gallery: ["DACB oraimo OCD-121C OP 2.4A 1M.jpg"], tags: ["USB-C"], description: "Câble USB-A vers USB-C 1m.", benefits: ["Durable"], specs: ["48W"], reviews: [] },
  { id: "ocd-121l", sku: "OCD-121L", name: "Câble Oraimo OCD-121L", category: "cables", categoryLabel: "Câbles", badge: "Lightning", price: 1100, image: "DACB oraimo OCD-121L OP 2.4A 1M.jpg", gallery: ["DACB oraimo OCD-121L OP 2.4A 1M.jpg"], tags: ["Lightning"], description: "Câble USB-A vers Lightning 1m.", benefits: ["Durable"], specs: ["12W"], reviews: [] },
  { id: "ocd-1145cc", sku: "OCD-1145CC", name: "Câble Oraimo OCD-1145CC", category: "cables", categoryLabel: "Câbles", badge: "100W", price: 1300, image: "DACB oraimo OCD-1145CC BLACK 5A 1M.jpg", gallery: ["DACB oraimo OCD-1145CC BLACK 5A 1M.jpg"], tags: ["Type-C", "100W"], description: "Câble Type-C vers Type-C 100W.", benefits: ["100W"], specs: ["1M"], reviews: [] },
  { id: "ocd-1525cc", sku: "OCD-1525CC", name: "Câble Oraimo OCD-1525CC", category: "cables", categoryLabel: "Câbles", badge: "100W", price: 1800, image: "DACB oraimo OCD-1525CC BLACK OP 5A 1M.jpg", gallery: ["DACB oraimo OCD-1525CC BLACK OP 5A 1M.jpg"], tags: ["Type-C", "100W"], description: "Câble USB-C vers USB-C 100W.", benefits: ["100W"], specs: ["1M"], reviews: [] },
  { id: "ocd-118mcl", sku: "OCD-118MCL", name: "Câble 3-en-1 Oraimo", category: "cables", categoryLabel: "Câbles", badge: "3-en-1", price: 1800, image: "DACB oraimo OCD-118MCL BLACK.jpg", gallery: ["DACB oraimo OCD-118MCL BLACK.jpg"], tags: ["3-en-1"], description: "Câble 3-en-1 pratique.", benefits: ["Pratique"], specs: ["1.2m"], reviews: [] },
  { id: "ocd-175cc", sku: "OCD-175CC", name: "Câble Oraimo OCD-175CC", category: "cables", categoryLabel: "Câbles", badge: "Écran Watt", price: 2400, image: "DACB oraimo OCD-175CC BLACK 5A 1.2M.jpg", gallery: ["DACB oraimo OCD-175CC BLACK 5A 1.2M.jpg"], tags: ["100W", "LED"], description: "Câble avec affichage de la puissance.", benefits: ["LED"], specs: ["1.2m"], reviews: [] },
  { id: "ocm-14-black", sku: "OCM-14", name: "Support Auto Oraimo", category: "cables", categoryLabel: "Auto", badge: "Auto", price: 2500, image: "CAMO oraimo OCM-14 BLACK.jpg", gallery: ["CAMO oraimo OCM-14 BLACK.jpg"], tags: ["Support"], description: "Support auto à pince.", benefits: ["Solide"], specs: ["Grille"], reviews: [] },
  { id: "ocm-30-black", sku: "OCM-30", name: "Support Auto Magnétique", category: "cables", categoryLabel: "Auto", badge: "Aimant", price: 3500, image: "CAMO oraimo OCM-30 BLACK.jpg", gallery: ["CAMO oraimo OCM-30 BLACK.jpg"], tags: ["Magnétique"], description: "Support auto magnétique.", benefits: ["Aimant"], specs: ["Grille"], reviews: [] },
  { id: "ocm-31-black", sku: "OCM-31", name: "Support Magnétique Pliable", category: "cables", categoryLabel: "Auto", badge: "720°", price: 5000, image: "CAMO oraimo OCM-31 BLACK.jpg", gallery: ["CAMO oraimo OCM-31 BLACK.jpg"], tags: ["Rotation"], description: "Support sous vide rotatif.", benefits: ["Ventouse"], specs: ["Ventouse"], reviews: [] },

  // ==========================================
  // 6. ENCEINTES & MICROS
  // ==========================================
  { id: "obs-382", sku: "OBS-382", name: "Enceinte Oraimo OBS-382", category: "audio", categoryLabel: "Enceintes", badge: "Bluetooth", price: 12000, image: "Portable Wireless Speaker oraimo OBS-382.jpg", gallery: ["Portable Wireless Speaker oraimo OBS-382.jpg"], tags: ["16h", "BT"], description: "Enceinte portable robuste.", benefits: ["16h"], specs: ["BT 5.4"], reviews: [] },
  { id: "obs-680-black", sku: "OBS-680", name: "Enceinte Oraimo OBS-680", category: "audio", categoryLabel: "Enceintes", badge: "25W", price: 22000, image: "TWSS oraimo OBS-680 GRAPHITE BLACK.jpg", gallery: ["TWSS oraimo OBS-680 GRAPHITE BLACK.jpg"], tags: ["25W", "14h"], description: "Enceinte puissante 25W.", benefits: ["Puissant"], specs: ["25W"], reviews: [] },
  { id: "omh-692-black", sku: "OMH-692", name: "Micro Sans Fil Oraimo", category: "audio", categoryLabel: "Micros", badge: "30m", price: 30000, image: "TWSM oraimo OMH-692 SPEED BLACK.jpg", gallery: ["TWSM oraimo OMH-692 SPEED BLACK.jpg"], tags: ["30m", "30h"], description: "Micro sans fil professionnel.", benefits: ["Longue portée"], specs: ["30m"], reviews: [] },

  // ==========================================
  // 7. ÉCOUTEURS TWS & CASQUES
  // ==========================================
  { id: "otw-325s", sku: "OTW-325S", name: "Écouteurs Oraimo OTW-325S", category: "earbuds", categoryLabel: "Écouteurs", badge: "Best-Seller", price: 9000, image: "TWS oraimo OTW-325S.jpg", gallery: ["TWS oraimo OTW-325S.jpg"], tags: ["50h", "ENC"], description: "Écouteurs parfaits pour le sport.", benefits: ["50h"], specs: ["IPX4"], reviews: [] },
  { id: "otw-340-black", sku: "OTW-340", name: "Écouteurs Oraimo OTW-340", category: "earbuds", categoryLabel: "Écouteurs", badge: "LED", price: 11000, image: "TWS Earphone oraimo OTW-340 Phantom Black.jpg", gallery: ["TWS Earphone oraimo OTW-340 Phantom Black.jpg"], tags: ["38h", "LED"], description: "Écouteurs avec affichage LED.", benefits: ["38h"], specs: ["38h"], reviews: [] },
  { id: "opn-374n", sku: "OPN-374N", name: "Écouteurs Oraimo OPN-374N", category: "earbuds", categoryLabel: "Écouteurs", badge: "Open-Ear", price: 14000, image: "TWS oraimo OPN-374N.jpg", gallery: ["TWS oraimo OPN-374N.jpg"], tags: ["IP54", "Crochets"], description: "Écouteurs à crochets.", benefits: ["Confort"], specs: ["24.5h"], reviews: [] },
  { id: "opn-371-black", sku: "OPN-371", name: "Écouteurs Oraimo OPN-371", category: "earbuds", categoryLabel: "Écouteurs", badge: "IA", price: 15000, image: "TWS oraimo OPN-371 GRAPHITE BLACK.jpg", gallery: ["TWS oraimo OPN-371 GRAPHITE BLACK.jpg"], tags: ["35h", "IA"], description: "Écouteurs avec traduction IA.", benefits: ["IA"], specs: ["35h"], reviews: [] },
  { id: "otw-631-grey", sku: "OTW-631", name: "Écouteurs Oraimo OTW-631", category: "earbuds", categoryLabel: "Écouteurs", badge: "ANC 52dB", price: 22000, image: "TWS oraimo OTW-631 SPACE GREY P1.jpg", gallery: ["TWS oraimo OTW-631 SPACE GREY P1.jpg"], tags: ["ANC", "45h"], description: "Écouteurs avec ANC.", benefits: ["ANC"], specs: ["45h"], reviews: [] },
  { id: "otw-930", sku: "OTW-930", name: "Écouteurs Oraimo OTW-930", category: "earbuds", categoryLabel: "Écouteurs", badge: "Space Grey", price: 20000, image: "True Wireless Earbuds oraimo OTW-930 Space Grey.jpg", gallery: ["True Wireless Earbuds oraimo OTW-930 Space Grey.jpg"], tags: ["TWS"], description: "Écouteurs TWS design.", benefits: ["Design"], specs: ["TWS"], reviews: [] },
  { id: "opn-675", sku: "OPN-675", name: "Écouteurs Oraimo OPN-675", category: "earbuds", categoryLabel: "Écouteurs", badge: "Open-Ear", price: 16000, image: "TWS oraimo OPN-675.jpg", gallery: ["TWS oraimo OPN-675.jpg"], tags: ["Confort"], description: "Écouteurs Open-Ear.", benefits: ["Confort"], specs: ["Open-Ear"], reviews: [] },
  { id: "opn-672", sku: "OPN-672", name: "Écouteurs Neckband Oraimo", category: "earbuds", categoryLabel: "Neckband", badge: "Sport", price: 15000, image: "Neck Earphone oraimo OPN-672.jpg", gallery: ["Neck Earphone oraimo OPN-672.jpg"], tags: ["Sport", "Col"], description: "Écouteurs tour de cou.", benefits: ["Confort"], specs: ["Sport"], reviews: [] },
  { id: "ohp-915n", sku: "OHP-915N", name: "Casque Oraimo OHP-915N", category: "audio", categoryLabel: "Casques", badge: "Speed", price: 28000, image: "TWSH oraimo OHP-915N SPEED BLACK.jpg", gallery: ["TWSH oraimo OHP-915N SPEED BLACK.jpg"], tags: ["Bluetooth"], description: "Casque supra-auriculaire.", benefits: ["Son HD"], specs: ["Bluetooth"], reviews: [] },
  { id: "ohp-917", sku: "OHP-917", name: "Casque Oraimo OHP-917", category: "audio", categoryLabel: "Casques", badge: "Premium", price: 30000, image: "TWSH oraimo OHP-917.jpg", gallery: ["TWSH oraimo OHP-917.jpg"], tags: ["Bluetooth"], description: "Casque premium.", benefits: ["Confort"], specs: ["Bluetooth"], reviews: [] },
  { id: "ohp-316", sku: "OHP-316", name: "Casque Oraimo OHP-316", category: "audio", categoryLabel: "Casques", badge: "Léger", price: 18000, image: "Wireless Headphones oraimo OHP-316.jpg", gallery: ["Wireless Headphones oraimo OHP-316.jpg"], tags: ["Sans fil"], description: "Casque léger sans fil.", benefits: ["Léger"], specs: ["Sans fil"], reviews: [] },
  { id: "ohp-317", sku: "OHP-317", name: "Casque Oraimo OHP-317", category: "audio", categoryLabel: "Casques", badge: "Léger", price: 18000, image: "Wireless Headphones oraimo OHP-317.jpg", gallery: ["Wireless Headphones oraimo OHP-317.jpg"], tags: ["Sans fil"], description: "Casque léger sans fil.", benefits: ["Léger"], specs: ["Sans fil"], reviews: [] },

  // ==========================================
  // 8. FILAIRES
  // ==========================================
  { id: "oep-320c", sku: "OEP-320C", name: "Écouteurs USB-C Oraimo", category: "earbuds", categoryLabel: "Filaires", badge: "USB-C", price: 3500, image: "EARP oraimo OEP-320C.jpg", gallery: ["EARP oraimo OEP-320C.jpg"], tags: ["Filaire"], description: "Écouteurs filaires USB-C.", benefits: ["Pratique"], specs: ["USB-C"], reviews: [] },
  { id: "oep-e21p", sku: "OEP-E21P", name: "Écouteurs Jack Oraimo", category: "earbuds", categoryLabel: "Filaires", badge: "Jack", price: 2500, image: "Earphone oraimo OEP-E21P.jpg", gallery: ["Earphone oraimo OEP-E21P.jpg"], tags: ["Filaire"], description: "Écouteurs filaires Jack 3.5mm.", benefits: ["Basses"], specs: ["Jack"], reviews: [] },
  { id: "oep-650", sku: "OEP-650", name: "Écouteurs Jack Oraimo OEP-650", category: "earbuds", categoryLabel: "Filaires", badge: "Jack", price: 3000, image: "Earphone oraimo OEP-650.jpg", gallery: ["Earphone oraimo OEP-650.jpg"], tags: ["Filaire"], description: "Écouteurs filaires Jack 3.5mm.", benefits: ["Confort"], specs: ["Jack"], reviews: [] }
];