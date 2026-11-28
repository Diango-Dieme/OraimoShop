const ORAIMO_PRODUCTS = [
  // ==========================================
  // 1. POWERBANKS
  // ==========================================
  {
    id: "opb-7103c",
    sku: "OPB-7103C",
    name: "POBA Oraimo OPB-7103C",
    category: "powerbanks",
    categoryLabel: "Powerbanks",
    badge: "Best-Seller",
    price: 10000,
    image: "POBA oraimo OPB-7103C.jpg",
    tags: ["10 000 mAh", "22.5W Max"],
    specs: ["Capacité : 10 000 mAh", "Sortie : 22.5W max."]
  },
  {
    id: "opb-7102w-black",
    sku: "OPB-7102W",
    name: "Powerbank Oraimo OPB-7102W 1W Black",
    category: "powerbanks",
    categoryLabel: "Powerbanks",
    badge: "Sans fil 15W",
    price: 14000,
    image: "Powerbank oraimo OPB-7102W 1W Black.jpg",
    tags: ["10 000 mAh", "Charge Sans Fil"],
    specs: ["Batterie externe sans fil magnétique", "Capacité : 10 000 mAh"]
  },
  {
    id: "opb-7102w-gold",
    sku: "OPB-7102W",
    name: "Powerbank Oraimo OPB-7102W Light Gold",
    category: "powerbanks",
    categoryLabel: "Powerbanks",
    badge: "Light Gold",
    price: 13500,
    image: "Powerbank oraimo OPB-7102W LIGHT GOLD.jpg",
    tags: ["10 000 mAh", "Sans fil 15W"],
    specs: ["Batterie externe sans fil magnétique", "Capacité : 10 000 mAh"]
  },
  {
    id: "opb-750sq",
    sku: "OPB-750SQ",
    name: "Powerbank Oraimo OPB-750SQ 50 000 mAh",
    category: "powerbanks",
    categoryLabel: "Powerbanks",
    badge: "70W Ultra-Rapide",
    price: 29500,
    image: "OPB-750SQ.jpg",
    tags: ["50 000 mAh", "Sortie 70W"],
    specs: ["Capacité : 50 000 mAh", "Sortie : 70W max."]
  },

  // ==========================================
  // 2. CHARGEURS SECTEUR
  // ==========================================
  {
    id: "ocw-5251e",
    sku: "OCW-5251E",
    name: "Chargeur Oraimo OCW-5251E 25W",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "25W PPS",
    price: 3000,
    image: "CAKT oraimo OCW-5251E.jpg",
    tags: ["25W Max", "Port Type-C"],
    specs: ["Modèle : OCW-5251E", "Sortie : 25W max."]
  },
  {
    id: "ocw-5251ecc-black",
    sku: "OCW-5251ECC",
    name: "Kit Chargeur Oraimo OCW-5251ECC Black EU",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "Câble Inclus",
    price: 4000,
    image: "CAKT oraimo OCW-5251ECC BLACK EU.jpg",
    tags: ["25W Max", "Type-C vers C"],
    specs: ["Modèle : OCW-5251E", "Câble Type-C inclus"]
  },
  {
    id: "ocw-5351ecc",
    sku: "OCW-5351ECC",
    name: "Kit Chargeur Oraimo OCW-5351ECC 35W",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "35W Rapide",
    price: 4800,
    image: "CAKT oraimo OCW-5351ECC.jpg",
    tags: ["35W Max", "Type-C vers C"],
    specs: ["Modèle : OCW-5351E", "Câble Type-C inclus"]
  },
  {
    id: "ocw-5451ecc-black",
    sku: "OCW-5451ECC",
    name: "Chargeur GaN Oraimo OCW-5451ECC 45W",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "45W GaN",
    price: 6000,
    image: "AKT oraimo OCW-5451ECC BLACK EU.jpg",
    tags: ["45W GaN", "Ultra-Rapide"],
    specs: ["Chargeur ultra-rapide GaN", "Sortie : 45W max."]
  },
  {
    id: "ocw-7652e-116cc",
    sku: "OCW-7652E+116CC",
    name: "Charger Kit EU Oraimo OCW-7652E + 116CC 65W",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "65W 3 Ports",
    price: 15500,
    image: "Charger kit EU OCW-7652E+116CC.jpg",
    tags: ["65W Max", "Câble 100W"],
    specs: ["3 ports USB", "Sortie totale : 65W max"]
  },
  {
    id: "ocw-1112e-c53",
    sku: "OCW-1112E+C53Black",
    name: "Charger Kit Oraimo OCW-1112E + C53 Black",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "Éco",
    price: 1400,
    image: "Charger kit oraimo EU OCW-1112E+C53 Black.jpg",
    tags: ["10W", "Câble Type-C"],
    specs: ["Modèle : OCW-1112E", "Sortie : 10W"]
  },
  {
    id: "ocw-1112e-l53",
    sku: "OCW-1112E+L53Black",
    name: "Charger Kit Oraimo OCW-1112E + L53 Black",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "Lightning",
    price: 1500,
    image: "Charger kit oraimo EU OCW-1112E+L53 Black.jpg",
    tags: ["10W", "Câble Lightning"],
    specs: ["Modèle : OCW-1112E", "Câble Lightning inclus"]
  },
  {
    id: "ocw-5202ecc-white",
    sku: "OCW-5202ECC",
    name: "Kit Chargeur Oraimo OCW-5202ECC White EU",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "20W Mini",
    price: 3000,
    image: "CAKT oraimo OCW-5202ECC WHITE EU.jpg",
    tags: ["20W Max", "USB-C vers C"],
    specs: ["Modèle : OCW-5202E", "Sortie : 20W max."]
  },
  {
    id: "ocw-5202ecl-white",
    sku: "OCW-5202ECL",
    name: "Kit Chargeur Oraimo OCW-5202ECL White",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "20W iPhone",
    price: 3000,
    image: "CAKT oraimo OCW-5202ECL WHITE.jpg",
    tags: ["20W Max", "USB-C vers Lightning"],
    specs: ["Modèle : OCW-5202E", "Câble Lightning inclus"]
  },
  {
    id: "ocw-5203e-114cc",
    sku: "OCW-5203E-114CC",
    name: "Chargeur Oraimo OCW-5203E White EU 114CC",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "Double Port",
    price: 3200,
    image: "CAKT oraimo OCW-5203E WHITE EU 114CC.jpg",
    tags: ["20W Max", "Type-C + USB-A"],
    specs: ["Modèle : OCW-5203E", "Double port"]
  },
  {
    id: "ocw-5203e-114cl",
    sku: "OCW-5203E-114CL",
    name: "Chargeur Oraimo OCW-5203E White EU 114CL",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "Double Port",
    price: 3500,
    image: "CAKT oraimo OCW-5203E WHITE EU 114CL.jpg",
    tags: ["20W Max", "Câble Lightning"],
    specs: ["Modèle : OCW-5203E", "Câble Lightning inclus"]
  },
  {
    id: "ocw-5201e",
    sku: "OCW-5201E",
    name: "Chargeur Oraimo EU OCW-5201E",
    category: "chargers",
    categoryLabel: "Chargeurs Secteur",
    badge: "20W Bloc",
    price: 4800,
    image: "Charger oraimoEUOCW-5201E.jpg",
    tags: ["20W Max", "Sans câble"],
    specs: ["Modèle : OCW-5201E", "Sortie : 20W max."]
  },

  // ==========================================
  // 3. SMART WATCHES
  // ==========================================
  {
    id: "osw-809-black",
    sku: "OSW-809",
    name: "Smart Watch Oraimo OSW-809 Black",
    category: "watches",
    categoryLabel: "Smart Watches",
    badge: "Best-Seller",
    price: 9000,
    image: "SMWA oraimo OSW-809 BLACK.jpg",
    tags: ["Écran 2.01\"", "Appels BT"],
    specs: ["Écran tactile TFT 2.01\"", "Appels Bluetooth"]
  },
  {
    id: "osw-804-rosegold",
    sku: "OSW-804",
    name: "Smart Watch Oraimo OSW-804 Rose Gold",
    category: "watches",
    categoryLabel: "Smart Watches",
    badge: "Rose Gold",
    price: 10000,
    image: "Smart watch oraimo OSW-804 Rose Gold.jpg",
    tags: ["Écran 2.01\"", "Appels BT"],
    specs: ["Écran tactile TFT 2.01\"", "Appels Bluetooth"]
  },
  {
    id: "osw-823-chrome",
    sku: "OSW-823",
    name: "Smart Watch Oraimo OSW-823 Chrome",
    category: "watches",
    categoryLabel: "Smart Watches",
    badge: "Cadran Rond",
    price: 11000,
    image: "SMWA oraimo OSW-823 CHROME.jpg",
    tags: ["Écran 1.39\"", "Appels BT"],
    specs: ["Écran tactile TFT 1.39\"", "Appels Bluetooth"]
  },
  {
    id: "osw-824",
    sku: "OSW-824",
    name: "Smart Watch Oraimo OSW-824 AMOLED",
    category: "watches",
    categoryLabel: "Smart Watches",
    badge: "AMOLED IP68",
    price: 16000,
    image: "SMWA oraimo OSW-824.jpg",
    tags: ["AMOLED 1.43\"", "10j Autonomie"],
    specs: ["Écran AMOLED 1.43\"", "Autonomie : 10 jours"]
  },
  {
    id: "osw-851h-black",
    sku: "OSW-851H",
    name: "Smart Watch Oraimo OSW-851H Black",
    category: "watches",
    categoryLabel: "Smart Watches",
    badge: "Premium Alu",
    price: 60000,
    image: "Smart watch oraimo OSW-851H black.jpg",
    tags: ["AMOLED 1.43\"", "Alliage Alu"],
    specs: ["Écran AMOLED 1.43\"", "Alliage d'aluminium"]
  },

  // ==========================================
  // 4. CÂBLES & SUPPORTS AUTO
  // ==========================================
  {
    id: "ocd-121c",
    sku: "OCD-121C",
    name: "Câble Oraimo OCD-121C USB-A vers USB-C",
    category: "cables",
    categoryLabel: "Câbles & Auto",
    badge: "1m",
    price: 1000,
    image: "DACB oraimo OCD-121C OP 2.4A 1M.jpg",
    tags: ["2.4A / 48W Max", "1 mètre"],
    specs: ["USB-A vers USB-C", "Longueur : 1m"]
  },
  {
    id: "ocd-121l",
    sku: "OCD-121L",
    name: "Câble Oraimo OCD-121L USB-A vers Lightning",
    category: "cables",
    categoryLabel: "Câbles & Auto",
    badge: "Lightning",
    price: 1100,
    image: "DACB oraimo OCD-121L OP 2.4A 1M.jpg",
    tags: ["2.4A / 12W Max", "1 mètre"],
    specs: ["USB-A vers Lightning", "Longueur : 1m"]
  },
  {
    id: "ocd-1145cc",
    sku: "OCD-1145CC",
    name: "Câble Oraimo OCD-1145CC Type-C vers Type-C 100W",
    category: "cables",
    categoryLabel: "Câbles & Auto",
    badge: "5A 100W",
    price: 1300,
    image: "DACB oraimo OCD-1145CC BLACK 5A 1M.jpg",
    tags: ["100W Max", "Type-C vers C"],
    specs: ["Type-C vers Type-C", "Longueur : 1m"]
  },
  {
    id: "ocd-1525cc",
    sku: "OCD-1525CC",
    name: "Câble Oraimo OCD-1525CC USB-C vers USB-C 100W",
    category: "cables",
    categoryLabel: "Câbles & Auto",
    badge: "5A 100W",
    price: 1800,
    image: "DACB oraimo OCD-1525CC BLACK OP 5A 1M.jpg",
    tags: ["100W Max", "1 mètre"],
    specs: ["USB-C vers USB-C", "Longueur : 1m"]
  },
  {
    id: "ocd-118mcl",
    sku: "OCD-118MCL",
    name: "Câble 3-en-1 Oraimo OCD-118MCL Black",
    category: "cables",
    categoryLabel: "Câbles & Auto",
    badge: "3-en-1",
    price: 1800,
    image: "DACB oraimo OCD-118MCL BLACK.jpg",
    tags: ["Type-C + L + Micro", "1.2m"],
    specs: ["USB-A vers Type-C, Lightning et Micro-USB"]
  },
  {
    id: "ocd-175cc",
    sku: "OCD-175CC",
    name: "Câble Oraimo OCD-175CC 100W Affichage Puissance",
    category: "cables",
    categoryLabel: "Câbles & Auto",
    badge: "Écran Watt",
    price: 2400,
    image: "DACB oraimo OCD-175CC BLACK 5A 1.2M.jpg",
    tags: ["100W + Affichage", "1.2m"],
    specs: ["Affichage numérique", "Longueur : 1.2m"]
  },
  {
    id: "ocm-14-black",
    sku: "OCM-14",
    name: "Support Auto Oraimo OCM-14 Black",
    category: "cables",
    categoryLabel: "Câbles & Auto",
    badge: "Auto",
    price: 2500,
    image: "CAMO oraimo OCM-14 BLACK.jpg",
    tags: ["Support Auto", "Pince"],
    specs: ["Fixation sur grille d'aération"]
  },
  {
    id: "ocm-30-black",
    sku: "OCM-30",
    name: "Support Auto Magnétique Oraimo OCM-30 Black",
    category: "cables",
    categoryLabel: "Câbles & Auto",
    badge: "Aimant",
    price: 3500,
    image: "CAMO oraimo OCM-30 BLACK.jpg",
    tags: ["PC + Aimant", "Grille"],
    specs: ["Fixation grille"]
  },
  {
    id: "ocm-31-black",
    sku: "OCM-31",
    name: "Support Magnétique Pliable Sous Vide Oraimo OCM-31",
    category: "cables",
    categoryLabel: "Câbles & Auto",
    badge: "Rotation 720°",
    price: 5000,
    image: "CAMO oraimo OCM-31 BLACK.jpg",
    tags: ["Ventouse Vide", "Rotation 720°"],
    specs: ["Aimant double boucle ultra-puissant", "Rotation 720°"]
  },

  // ==========================================
  // 5. ENCEINTES & MICROS
  // ==========================================
  {
    id: "obs-382",
    sku: "OBS-382",
    name: "Enceinte Sans Fil Portable Oraimo OBS-382",
    category: "audio",
    categoryLabel: "Enceintes & Micros",
    badge: "Bluetooth 5.4",
    price: 12000,
    image: "Portable Wireless Speaker oraimo OBS-382.jpg",
    tags: ["8W / 16h Autonomie", "BT 5.4 + FM"],
    specs: ["Bluetooth 5.4", "Autonomie : 16h"]
  },
  {
    id: "obs-680-black",
    sku: "OBS-680",
    name: "Enceinte Sans Fil Oraimo OBS-680 Graphite Black",
    category: "audio",
    categoryLabel: "Enceintes & Micros",
    badge: "25W Puissant",
    price: 22000,
    image: "TWSS oraimo OBS-680 GRAPHITE BLACK.jpg",
    tags: ["25W / 14h Autonomie", "Bluetooth 6.0"],
    specs: ["Bluetooth 6.0", "Puissance : 25W"]
  },
  {
    id: "obs-682",
    sku: "OBS-682",
    name: "Enceinte Sans Fil Oraimo OBS-682 80W",
    category: "audio",
    categoryLabel: "Enceintes & Micros",
    badge: "80W LED",
    price: 48000,
    image: "TWSS oraimo OBS-682.jpg",
    tags: ["80W / 20h Autonomie", "Lumières LED"],
    specs: ["Puissance : 80W", "Lumières LED"]
  },
  {
    id: "omh-692-black",
    sku: "OMH-692",
    name: "Micro Sans Fil Oraimo OMH-692 Speed Black",
    category: "audio",
    categoryLabel: "Enceintes & Micros",
    badge: "Portée 30m",
    price: 30000,
    image: "TWSM oraimo OMH-692 SPEED BLACK.jpg",
    tags: ["2.4 GHz / 30m", "30h Autonomie"],
    specs: ["Portée : 30m", "Autonomie : 30h"]
  },

  // ==========================================
  // 6. ÉCOUTEURS TWS
  // ==========================================
  {
    id: "otw-325s",
    sku: "OTW-325S",
    name: "Écouteurs TWS Oraimo OTW-325S",
    category: "earbuds",
    categoryLabel: "Écouteurs TWS",
    badge: "Best-Seller",
    price: 9000,
    image: "TWS oraimo OTW-325S.jpg",
    tags: ["50h Autonomie", "HavyBass + ENC"],
    specs: ["50h d'autonomie", "Technologie ENC"]
  },
  {
    id: "otw-340-black",
    sku: "OTW-340",
    name: "Écouteurs TWS Oraimo OTW-340 Phantom Black",
    category: "earbuds",
    categoryLabel: "Écouteurs TWS",
    badge: "Écran LED",
    price: 11000,
    image: "TWS Earphone oraimo OTW-340 Phantom Black.jpg",
    tags: ["38h Autonomie", "Charge AniFast"],
    specs: ["Affichage numérique", "38h d'autonomie"]
  },
  {
    id: "opn-374n",
    sku: "OPN-374N",
    name: "Écouteurs TWS Open-Ear Oraimo OPN-374N",
    category: "earbuds",
    categoryLabel: "Écouteurs TWS",
    badge: "Open-Ear IP54",
    price: 14000,
    image: "TWS oraimo OPN-374N.jpg",
    tags: ["Crochets Rotatifs", "Traduction IA"],
    specs: ["Crochets rotatifs", "IP54"]
  },
  {
    id: "opn-371-black",
    sku: "OPN-371",
    name: "Écouteurs TWS Oraimo OPN-371 Graphite Black",
    category: "earbuds",
    categoryLabel: "Écouteurs TWS",
    badge: "Traduction IA",
    price: 15000,
    image: "TWS oraimo OPN-371 GRAPHITE BLACK.jpg",
    tags: ["35h Autonomie", "Volume Adaptatif"],
    specs: ["Volume adaptatif", "35h d'autonomie"]
  },
  {
    id: "otw-631-grey",
    sku: "OTW-631",
    name: "Écouteurs TWS Oraimo OTW-631 Space Grey P1",
    category: "earbuds",
    categoryLabel: "Écouteurs TWS",
    badge: "ANC 52 dB",
    price: 22000,
    image: "TWS oraimo OTW-631 SPACE GREY P1.jpg",
    tags: ["Réduction Bruit 52dB", "45h Autonomie"],
    specs: ["Réduction de bruit 52dB", "45h d'autonomie"]
  },
  
  // ==========================================
  // 7. AUTRES (Filaires)
  // ==========================================
  {
    id: "wired-earphones-usbc",
    sku: "OEP-E33",
    name: "Écouteurs Filaires Oraimo USB-C",
    category: "earbuds",
    categoryLabel: "Écouteurs Filaires",
    badge: "Filaire",
    price: 3500,
    image: "EARP oraimo OEP-320C.jpg",
    tags: ["Jack USB-C", "Micro intégré"],
    specs: ["Connexion USB-C", "Micro intégré"]
  },
  {
    id: "wired-earphones-jack",
    sku: "OEP-E21",
    name: "Écouteurs Filaires Oraimo Jack 3.5mm",
    category: "earbuds",
    categoryLabel: "Écouteurs Filaires",
    badge: "Jack 3.5",
    price: 2500,
    image: "Earphone oraimo OEP-E21.jpg",
    tags: ["Jack 3.5mm", "Basses profondes"],
    specs: ["Connexion Jack 3.5mm"]
  },
  {
    id: "neckband-opn-672",
    sku: "OPN-672",
    name: "Écouteurs Neckband Oraimo OPN-672",
    category: "earbuds",
    categoryLabel: "Écouteurs TWS",
    badge: "Sport",
    price: 15000,
    image: "Neck Earphone oraimo OPN-672.jpg",
    tags: ["Col de cygne", "Sport"],
    specs: ["Design tour de cou"]
  }
];