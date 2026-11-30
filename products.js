const ORAIMO_PRODUCTS = [
  // ==========================================
  // 1. NOUVEAUTÉS & PACKS
  // ==========================================
  {
    id: "spacebuds-pro",
    sku: "OTW-960",
    name: "Écouteurs Oraimo SpaceBuds Pro",
    category: "earbuds",
    categoryLabel: "Écouteurs TWS",
    badge: "Red Dot 2025",
    price: 35000,
    image: "spacebuds-pro-1.jpg",
    gallery: ["spacebuds-pro-1.jpg", "spacebuds-pro-2.jpg", "spacebuds-pro-3.jpg"],
    tags: ["ANC 52dB", "Boîtier Interactif"],
    description: "Découvrez le summum de l'audio avec les SpaceBuds Pro. Dotés d'un design primé et d'un boîtier interactif unique, ils offrent une immersion totale grâce à une réduction de bruit active de 52dB.",
    benefits: ["Réduction de bruit hybride de 52dB", "Boîtier de charge interactif unique", "Autonomie de 45 heures", "Connexion simultanée à 2 appareils"],
    specs: ["Type : Écouteurs sans fil (TWS)", "Bluetooth : Version 5.4", "Autonomie : 10h (écouteurs) / 45h (avec boîtier)", "Charge : USB-C / Sans fil", "Poids : 4.5g par écouteur"],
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
    image: "casque-boompop-1.jpg",
    gallery: ["casque-boompop-1.jpg", "casque-boompop-2.jpg"],
    tags: ["82h", "Bluetooth 5.3"],
    description: "Le BoomPop Pro vous offre une liberté totale avec 82 heures d'autonomie. Que ce soit pour de longs trajets ou un usage quotidien, votre musique vous accompagne partout.",
    benefits: ["Autonomie exceptionnelle de 82h", "Design élégant en Gris Graphite ou Or Champagne", "Confort optimal pour les longues écoutes"],
    specs: ["Type : Casque supra-auriculaire", "Autonomie : 82h (Bluetooth) / 53h (ANC)", "Bluetooth : 5.3"],
    reviews: []
  },
  {
    id: "enceinte-spacebox",
    sku: "OBS-682",
    name: "Enceinte Oraimo SpaceBox Pro 80W",
    category: "audio",
    categoryLabel: "Enceintes & Micros",
    badge: "80W Puissance",
    price: 48000,
    image: "spacebox-pro-1.jpg",
    gallery: ["spacebox-pro-1.jpg", "spacebox-pro-2.jpg"],
    tags: ["80W", "Lumières LED"],
    description: "Une puissance sonore suprême de 80W avec des lumières rythmiques infinies. Plongez dans un son surround 21 canaux et profitez du mode karaoké personnalisé.",
    benefits: ["Son surround 21 canaux", "Lumières LED rythmiques", "Charge rapide 35W", "Sangle d'épaule gratuite incluse"],
    specs: ["Puissance : 80W", "Autonomie : 20h", "Étanchéité : IPX7"],
    reviews: []
  },
  {
    id: "pack-ecouteurs-chargeur",
    sku: "PACK-001",
    name: "PACK : OTW-325S + Chargeur 20W",
    category: "packs",
    categoryLabel: "Packs Promos",
    badge: "Offre Spéciale",
    price: 11000,
    image: "TWS oraimo OTW-325S.jpg",
    gallery: ["TWS oraimo OTW-325S.jpg", "CAKT oraimo OCW-5202ECC WHITE EU.jpg"],
    tags: ["Économisez 2000 FCFA"],
    description: "Le pack essentiel : Écouteurs OTW-325S (50h d'autonomie) + Chargeur rapide 20W.",
    benefits: ["50h d'autonomie", "Chargeur 20W inclus", "Prix réduit"],
    specs: ["Contenu : 1x OTW-325S, 1x OCW-5202E"],
    reviews: [{ name: "Ibrahima", rating: 5, text: "Très bon rapport qualité prix." }]
  },

  // ==========================================
  // 2. POWERBANKS
  // ==========================================
  { id: "opb-7103c", sku: "OPB-7103C", name: "POBA Oraimo OPB-7103C", category: "powerbanks", categoryLabel: "Powerbanks", badge: "Best-Seller", price: 10000, image: "POBA oraimo OPB-7103C.jpg", gallery: ["POBA oraimo OPB-7103C.jpg"], tags: ["10 000 mAh", "22.5W"], description: "Une powerbank fiable et rapide pour tous vos déplacements.", benefits: ["Charge rapide", "Design compact"], specs: ["Capacité : 10 000 mAh", "Sortie : 22.5W max."], reviews: [] },
  { id: "opb-7102w-black", sku: "OPB-7102W", name: "Powerbank Oraimo OPB-7102W Black", category: "powerbanks", categoryLabel: "Powerbanks", badge: "Sans fil", price: 14000, image: "Powerbank oraimo OPB-7102W 1W Black.jpg", gallery: ["Powerbank oraimo OPB-7102W 1W Black.jpg"], tags: ["10 000 mAh", "Sans Fil"], description: "Batterie externe magnétique sans fil.", benefits: ["Sans fil 15W", "Magnétique"], specs: ["Capacité : 10 000 mAh"], reviews: [] },
  { id: "opb-7102w-gold", sku: "OPB-7102W-GLD", name: "Powerbank Oraimo OPB-7102W Gold", category: "powerbanks", categoryLabel: "Powerbanks", badge: "Light Gold", price: 13500, image: "Powerbank oraimo OPB-7102W LIGHT GOLD.jpg", gallery: ["Powerbank oraimo OPB-7102W LIGHT GOLD.jpg"], tags: ["10 000 mAh", "Sans Fil"], description: "Batterie externe magnétique en édition Gold.", benefits: ["Sans fil 15W", "Design Gold"], specs: ["Capacité : 10 000 mAh"], reviews: [] },
  { id: "opb-750sq", sku: "OPB-750SQ", name: "Powerbank Oraimo OPB-750SQ 50 000 mAh", category: "powerbanks", categoryLabel: "Powerbanks", badge: "70W", price: 29500, image: "OPB-750SQ.jpg", gallery: ["OPB-750SQ.jpg"], tags: ["50 000 mAh", "70W"], description: "La batterie ultime pour pros et voyageurs.", benefits: ["Charge PC portable", "4 ports"], specs: ["Capacité : 50 000 mAh", "Sortie : 70W max."], reviews: [] },

  // ==========================================
  // 3. CHARGEURS SECTEUR
  // ==========================================
  { id: "ocw-5251e", sku: "OCW-5251E", name: "Chargeur Oraimo OCW-5251E 25W", category: "chargers", categoryLabel: "Chargeurs", badge: "25W", price: 3000, image: "CAKT oraimo OCW-5251E.jpg", gallery: ["CAKT oraimo OCW-5251E.jpg"], tags: ["25W", "Type-C"], description: "Chargeur rapide 25W PPS.", benefits: ["Charge rapide", "Compact"], specs: ["Sortie : 25W max."], reviews: [] },
  { id: "ocw-5251ecc-black", sku: "OCW-5251ECC", name: "Kit Chargeur Oraimo 25W Black", category: "chargers", categoryLabel: "Chargeurs", badge: "Câble Inclus", price: 4000, image: "CAKT oraimo OCW-5251ECC BLACK EU.jpg", gallery: ["CAKT oraimo OCW-5251ECC BLACK EU.jpg"], tags: ["25W", "Type-C"], description: "Chargeur 25W avec câble Type-C.", benefits: ["Câble inclus", "Charge rapide"], specs: ["Sortie : 25W max."], reviews: [] },
  { id: "ocw-5351ecc", sku: "OCW-5351ECC", name: "Kit Chargeur Oraimo 35W", category: "chargers", categoryLabel: "Chargeurs", badge: "35W", price: 4800, image: "CAKT oraimo OCW-5351ECC.jpg", gallery: ["CAKT oraimo OCW-5351ECC.jpg"], tags: ["35W", "Type-C"], description: "Chargeur rapide 35W avec câble.", benefits: ["Charge rapide", "Câble inclus"], specs: ["Sortie : 35W max."], reviews: [] },
  { id: "ocw-5451ecc-black", sku: "OCW-5451ECC", name: "Chargeur GaN Oraimo 45W", category: "chargers", categoryLabel: "Chargeurs", badge: "45W GaN", price: 6000, image: "AKT oraimo OCW-5451ECC BLACK EU.jpg", gallery: ["AKT oraimo OCW-5451ECC BLACK EU.jpg"], tags: ["45W", "GaN"], description: "Chargeur ultra-rapide GaN 45W.", benefits: ["Technologie GaN", "Ultra-rapide"], specs: ["Sortie : 45W max."], reviews: [] },
  { id: "ocw-7652e-116cc", sku: "OCW-7652E+116CC", name: "Charger Kit EU Oraimo 65W", category: "chargers", categoryLabel: "Chargeurs", badge: "65W 3 Ports", price: 15500, image: "Charger kit EU OCW-7652E+116CC.jpg", gallery: ["Charger kit EU OCW-7652E+116CC.jpg"], tags: ["65W", "3 Ports"], description: "Chargeur 3 ports 65W.", benefits: ["3 ports", "Câble 100W inclus"], specs: ["Sortie : 65W max."], reviews: [] },
  { id: "ocw-1112e-c53", sku: "OCW-1112E+C53", name: "Charger Kit Oraimo C53", category: "chargers", categoryLabel: "Chargeurs", badge: "Éco", price: 1400, image: "Charger kit oraimo EU OCW-1112E+C53Black.jpg", gallery: ["Charger kit oraimo EU OCW-1112E+C53Black.jpg"], tags: ["10W"], description: "Chargeur de voyage compact.", benefits: ["Compact", "Économique"], specs: ["Sortie : 10W"], reviews: [] },
  { id: "ocw-1112e-l53", sku: "OCW-1112E+L53", name: "Charger Kit Oraimo L53", category: "chargers", categoryLabel: "Chargeurs", badge: "Lightning", price: 1500, image: "Charger kit oraimo EU OCW-1112E+L53Black.jpg", gallery: ["Charger kit oraimo EU OCW-1112E+L53Black.jpg"], tags: ["10W", "Lightning"], description: "Chargeur compact avec câble Lightning.", benefits: ["Compact", "Câble Lightning"], specs: ["Sortie : 10W"], reviews: [] },
  { id: "ocw-5202ecc-white", sku: "OCW-5202ECC", name: "Kit Chargeur Oraimo 20W White", category: "chargers", categoryLabel: "Chargeurs", badge: "20W", price: 3000, image: "CAKT oraimo OCW-5202ECC WHITE EU.jpg", gallery: ["CAKT oraimo OCW-5202ECC WHITE EU.jpg"], tags: ["20W", "Type-C"], description: "Chargeur 20W avec câble Type-C.", benefits: ["Charge rapide", "Câble inclus"], specs: ["Sortie : 20W max."], reviews: [] },
  { id: "ocw-5202ecl-white", sku: "OCW-5202ECL", name: "Kit Chargeur Oraimo 20W iPhone", category: "chargers", categoryLabel: "Chargeurs", badge: "iPhone", price: 3000, image: "CAKT oraimo OCW-5202ECL WHITE.jpg", gallery: ["CAKT oraimo OCW-5202ECL WHITE.jpg"], tags: ["20W", "Lightning"], description: "Chargeur 20W avec câble Lightning.", benefits: ["Charge rapide", "Câble Lightning"], specs: ["Sortie : 20W max."], reviews: [] },
  { id: "ocw-5203e-114cc", sku: "OCW-5203E-114CC", name: "Chargeur Oraimo 114CC", category: "chargers", categoryLabel: "Chargeurs", badge: "Double Port", price: 3200, image: "CAKT oraimo OCW-5203E WHITE EU 114CC.jpg", gallery: ["CAKT oraimo OCW-5203E WHITE EU 114CC.jpg"], tags: ["20W", "Double"], description: "Chargeur double port.", benefits: ["2 ports", "Compact"], specs: ["Sortie : 20W max."], reviews: [] },
  { id: "ocw-5203e-114cl", sku: "OCW-5203E-114CL", name: "Chargeur Oraimo 114CL", category: "chargers", categoryLabel: "Chargeurs", badge: "Double Port", price: 3500, image: "CAKT oraimo OCW-5203E WHITE EU 114CL.jpg", gallery: ["CAKT oraimo OCW-5203E WHITE EU 114CL.jpg"], tags: ["20W", "Lightning"], description: "Chargeur double port avec câble Lightning.", benefits: ["2 ports", "Câble inclus"], specs: ["Sortie : 20W max."], reviews: [] },
  { id: "ocw-5201e", sku: "OCW-5201E", name: "Chargeur Oraimo OCW-5201E", category: "chargers", categoryLabel: "Chargeurs", badge: "20W", price: 4800, image: "Charger oraimoEUOCW-5201E.jpg", gallery: ["Charger oraimoEUOCW-5201E.jpg"], tags: ["20W"], description: "Chargeur simple 20W.", benefits: ["Compact", "Fiable"], specs: ["Sortie : 20W max."], reviews: [] },

  // ==========================================
  // 4. SMART WATCHES
  // ==========================================
  { id: "osw-809-black", sku: "OSW-809", name: "Smart Watch Oraimo OSW-809", category: "watches", categoryLabel: "Montres", badge: "Best-Seller", price: 9000, image: "SMWA oraimo OSW-809 BLACK.jpg", gallery: ["SMWA oraimo OSW-809 BLACK.jpg"], tags: ["2.01\"", "BT"], description: "Montre connectée avec appels Bluetooth.", benefits: ["Grand écran", "Appels BT"], specs: ["Écran : 2.01\""], reviews: [] },
  { id: "osw-804-rosegold", sku: "OSW-804", name: "Smart Watch Oraimo OSW-804", category: "watches", categoryLabel: "Montres", badge: "Rose Gold", price: 10000, image: "Smart watch oraimo OSW-804 Rose Gold.jpg", gallery: ["Smart watch oraimo OSW-804 Rose Gold.jpg"], tags: ["2.01\"", "BT"], description: "Montre élégante avec appels Bluetooth.", benefits: ["Design Rose Gold", "Appels BT"], specs: ["Écran : 2.01\""], reviews: [] },
  { id: "osw-823-chrome", sku: "OSW-823", name: "Smart Watch Oraimo OSW-823", category: "watches", categoryLabel: "Montres", badge: "Cadran Rond", price: 11000, image: "SMWA oraimo OSW-823 CHROME.jpg", gallery: ["SMWA oraimo OSW-823 CHROME.jpg"], tags: ["1.39\"", "BT"], description: "Montre ronde finition Chrome.", benefits: ["Cadran rond", "Appels BT"], specs: ["Écran : 1.39\""], reviews: [] },
  { id: "osw-824", sku: "OSW-824", name: "Smart Watch Oraimo OSW-824", category: "watches", categoryLabel: "Montres", badge: "AMOLED", price: 16000, image: "SMWA oraimo OSW-824.jpg", gallery: ["SMWA oraimo OSW-824.jpg"], tags: ["AMOLED", "IP68"], description: "Montre avec écran AMOLED et étanchéité IP68.", benefits: ["Écran AMOLED", "10 jours d'autonomie"], specs: ["Écran : AMOLED 1.43\""], reviews: [] },
  { id: "osw-851h-black", sku: "OSW-851H", name: "Smart Watch Oraimo OSW-851H", category: "watches", categoryLabel: "Montres", badge: "Premium", price: 60000, image: "Smart watch oraimo OSW-851H black.jpg", gallery: ["Smart watch oraimo OSW-851H black.jpg"], tags: ["AMOLED", "Alu"], description: "Montre premium en alliage d'aluminium.", benefits: ["Design premium", "AMOLED"], specs: ["Écran : AMOLED 1.43\""], reviews: [] },

  // ==========================================
  // 5. CÂBLES & AUTO
  // ==========================================
  { id: "ocd-121c", sku: "OCD-121C", name: "Câble Oraimo OCD-121C", category: "cables", categoryLabel: "Câbles", badge: "1m", price: 1000, image: "DACB oraimo OCD-121C OP 2.4A 1M.jpg", gallery: ["DACB oraimo OCD-121C OP 2.4A 1M.jpg"], tags: ["USB-C"], description: "Câble USB-A vers USB-C 1m.", benefits: ["Durable", "1 mètre"], specs: ["Puissance : 48W max."], reviews: [] },
  { id: "ocd-121l", sku: "OCD-121L", name: "Câble Oraimo OCD-121L", category: "cables", categoryLabel: "Câbles", badge: "Lightning", price: 1100, image: "DACB oraimo OCD-121L OP 2.4A 1M.jpg", gallery: ["DACB oraimo OCD-121L OP 2.4A 1M.jpg"], tags: ["Lightning"], description: "Câble USB-A vers Lightning 1m.", benefits: ["Durable", "1 mètre"], specs: ["Puissance : 12W max."], reviews: [] },
  { id: "ocd-1145cc", sku: "OCD-1145CC", name: "Câble Oraimo OCD-1145CC", category: "cables", categoryLabel: "Câbles", badge: "100W", price: 1300, image: "DACB oraimo OCD-1145CC BLACK 5A 1M.jpg", gallery: ["DACB oraimo OCD-1145CC BLACK 5A 1M.jpg"], tags: ["Type-C", "100W"], description: "Câble Type-C vers Type-C 100W.", benefits: ["Charge rapide", "Durable"], specs: ["Puissance : 100W max."], reviews: [] },
  { id: "ocd-1525cc", sku: "OCD-1525CC", name: "Câble Oraimo OCD-1525CC", category: "cables", categoryLabel: "Câbles", badge: "100W", price: 1800, image: "DACB oraimo OCD-1525CC BLACK OP 5A 1M.jpg", gallery: ["DACB oraimo OCD-1525CC BLACK OP 5A 1M.jpg"], tags: ["Type-C", "100W"], description: "Câble USB-C vers USB-C 100W.", benefits: ["Charge rapide", "1 mètre"], specs: ["Puissance : 100W max."], reviews: [] },
  { id: "ocd-118mcl", sku: "OCD-118MCL", name: "Câble 3-en-1 Oraimo", category: "cables", categoryLabel: "Câbles", badge: "3-en-1", price: 1800, image: "DACB oraimo OCD-118MCL BLACK.jpg", gallery: ["DACB oraimo OCD-118MCL BLACK.jpg"], tags: ["3-en-1"], description: "Câble 3-en-1 pratique.", benefits: ["Pratique", "Polyvalent"], specs: ["Longueur : 1.2m"], reviews: [] },
  { id: "ocd-175cc", sku: "OCD-175CC", name: "Câble Oraimo OCD-175CC", category: "cables", categoryLabel: "Câbles", badge: "Écran Watt", price: 2400, image: "DACB oraimo OCD-175CC BLACK 5A 1.2M.jpg", gallery: ["DACB oraimo OCD-175CC BLACK 5A 1.2M.jpg"], tags: ["100W", "LED"], description: "Câble avec affichage de la puissance.", benefits: ["Affichage LED", "100W"], specs: ["Longueur : 1.2m"], reviews: [] },
  { id: "ocm-14-black", sku: "OCM-14", name: "Support Auto Oraimo", category: "cables", categoryLabel: "Auto", badge: "Auto", price: 2500, image: "CAMO oraimo OCM-14 BLACK.jpg", gallery: ["CAMO oraimo OCM-14 BLACK.jpg"], tags: ["Support"], description: "Support auto à pince.", benefits: ["Solide", "Pratique"], specs: ["Fixation : Grille"], reviews: [] },
  { id: "ocm-30-black", sku: "OCM-30", name: "Support Auto Magnétique", category: "cables", categoryLabel: "Auto", badge: "Aimant", price: 3500, image: "CAMO oraimo OCM-30 BLACK.jpg", gallery: ["CAMO oraimo OCM-30 BLACK.jpg"], tags: ["Magnétique"], description: "Support auto magnétique.", benefits: ["Aimant puissant", "Rotation"], specs: ["Fixation : Grille"], reviews: [] },
  { id: "ocm-31-black", sku: "OCM-31", name: "Support Magnétique Pliable", category: "cables", categoryLabel: "Auto", badge: "720°", price: 5000, image: "CAMO oraimo OCM-31 BLACK.jpg", gallery: ["CAMO oraimo OCM-31 BLACK.jpg"], tags: ["Rotation"], description: "Support sous vide rotatif.", benefits: ["Rotation 720°", "Ventouse"], specs: ["Fixation : Ventouse"], reviews: [] },

  // ==========================================
  // 6. ENCEINTES & MICROS
  // ==========================================
  { id: "obs-382", sku: "OBS-382", name: "Enceinte Oraimo OBS-382", category: "audio", categoryLabel: "Enceintes", badge: "Bluetooth", price: 12000, image: "Portable Wireless Speaker oraimo OBS-382.jpg", gallery: ["Portable Wireless Speaker oraimo OBS-382.jpg"], tags: ["16h", "BT"], description: "Enceinte portable robuste.", benefits: ["16h d'autonomie", "Compact"], specs: ["Bluetooth : 5.4"], reviews: [] },
  { id: "obs-680-black", sku: "OBS-680", name: "Enceinte Oraimo OBS-680", category: "audio", categoryLabel: "Enceintes", badge: "25W", price: 22000, image: "TWSS oraimo OBS-680 GRAPHITE BLACK.jpg", gallery: ["TWSS oraimo OBS-680 GRAPHITE BLACK.jpg"], tags: ["25W", "14h"], description: "Enceinte puissante 25W.", benefits: ["Son puissant", "Longue autonomie"], specs: ["Puissance : 25W"], reviews: [] },
  { id: "omh-692-black", sku: "OMH-692", name: "Micro Sans Fil Oraimo", category: "audio", categoryLabel: "Micros", badge: "30m", price: 30000, image: "TWSM oraimo OMH-692 SPEED BLACK.jpg", gallery: ["TWSM oraimo OMH-692 SPEED BLACK.jpg"], tags: ["30m", "30h"], description: "Micro sans fil professionnel.", benefits: ["Longue portée", "30h"], specs: ["Portée : 30m"], reviews: [] },

  // ==========================================
  // 7. ÉCOUTEURS TWS & FILAIRES
  // ==========================================
  { id: "otw-325s", sku: "OTW-325S", name: "Écouteurs Oraimo OTW-325S", category: "earbuds", categoryLabel: "Écouteurs", badge: "Best-Seller", price: 9000, image: "TWS oraimo OTW-325S.jpg", gallery: ["TWS oraimo OTW-325S.jpg"], tags: ["50h", "ENC"], description: "Les écouteurs parfaits pour le sport et les appels.", benefits: ["50h d'autonomie", "Réduction de bruit"], specs: ["Étanchéité : IPX4"], reviews: [] },
  { id: "otw-340-black", sku: "OTW-340", name: "Écouteurs Oraimo OTW-340", category: "earbuds", categoryLabel: "Écouteurs", badge: "LED", price: 11000, image: "TWS Earphone oraimo OTW-340 Phantom Black.jpg", gallery: ["TWS Earphone oraimo OTW-340 Phantom Black.jpg"], tags: ["38h", "LED"], description: "Écouteurs avec affichage LED.", benefits: ["38h", "Design"], specs: ["Autonomie : 38h"], reviews: [] },
  { id: "opn-374n", sku: "OPN-374N", name: "Écouteurs Oraimo OPN-374N", category: "earbuds", categoryLabel: "Écouteurs", badge: "Open-Ear", price: 14000, image: "TWS oraimo OPN-374N.jpg", gallery: ["TWS oraimo OPN-374N.jpg"], tags: ["IP54", "Crochets"], description: "Écouteurs à crochets pour le sport.", benefits: ["Confort", "IP54"], specs: ["Autonomie : 24.5h"], reviews: [] },
  { id: "opn-371-black", sku: "OPN-371", name: "Écouteurs Oraimo OPN-371", category: "earbuds", categoryLabel: "Écouteurs", badge: "IA", price: 15000, image: "TWS oraimo OPN-371 GRAPHITE BLACK.jpg", gallery: ["TWS oraimo OPN-371 GRAPHITE BLACK.jpg"], tags: ["35h", "IA"], description: "Écouteurs avec volume adaptatif et traduction IA.", benefits: ["Volume adaptatif", "Traduction"], specs: ["Autonomie : 35h"], reviews: [] },
  { id: "otw-631-grey", sku: "OTW-631", name: "Écouteurs Oraimo OTW-631", category: "earbuds", categoryLabel: "Écouteurs", badge: "ANC 52dB", price: 22000, image: "TWS oraimo OTW-631 SPACE GREY P1.jpg", gallery: ["TWS oraimo OTW-631 SPACE GREY P1.jpg"], tags: ["ANC", "45h"], description: "Écouteurs avec réduction de bruit active.", benefits: ["ANC 52dB", "45h"], specs: ["Réduction de bruit : 52dB"], reviews: [] },
  { id: "wired-earphones-usbc", sku: "OEP-E33", name: "Écouteurs USB-C Oraimo", category: "earbuds", categoryLabel: "Filaires", badge: "USB-C", price: 3500, image: "EARP oraimo OEP-320C.jpg", gallery: ["EARP oraimo OEP-320C.jpg"], tags: ["Filaire", "USB-C"], description: "Écouteurs filaires USB-C.", benefits: ["Micro intégré", "Pratique"], specs: ["Connectique : USB-C"], reviews: [] },
  { id: "wired-earphones-jack", sku: "OEP-E21", name: "Écouteurs Jack 3.5mm Oraimo", category: "earbuds", categoryLabel: "Filaires", badge: "Jack", price: 2500, image: "Earphone oraimo OEP-E21P.jpg", gallery: ["Earphone oraimo OEP-E21P.jpg"], tags: ["Filaire", "Jack"], description: "Écouteurs filaires Jack 3.5mm.", benefits: ["Basses profondes", "Pratique"], specs: ["Connectique : Jack 3.5"], reviews: [] },
  { id: "neckband-opn-672", sku: "OPN-672", name: "Écouteurs Neckband Oraimo", category: "earbuds", categoryLabel: "Neckband", badge: "Sport", price: 15000, image: "Neck Earphone oraimo OPN-672.jpg", gallery: ["Neck Earphone oraimo OPN-672.jpg"], tags: ["Sport", "Col"], description: "Écouteurs tour de cou pour le sport.", benefits: ["Confort", "Sport"], specs: ["Type : Tour de cou"], reviews: [] }
];