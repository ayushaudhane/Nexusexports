export const companyStats = [
  { label: "Global Buyers Served", value: 31, suffix: "+", icon: "Users" },
  { label: "Export Markets", value: 12, suffix: "+", icon: "Globe" },
  { label: "Containers Shipped", value: 75, suffix: "+", icon: "Ship" },
  { label: "Quality Compliance", value: 100, suffix: "%", icon: "Award" },
];
export const exportCategories = [
  {
    id: "pulses",
    name: "Pulses",
    tagline: "High-protein Indian split & whole pulses",
    description:
      "Machine-cleaned, unpolished, and sortex-graded split chickpeas, pigeon peas, and lentils for commercial container shipments.",
    image: "/images/pulses_cover_v2.jpg",
    itemCount: "Commercial Bulk",
    bullets: ["Toor Dal", "Chana Dal", "Masoor Dal", "Moong Dal", "Chickpeas"],
    hsCode: "0713.40 / 0713.20",
    moq: "1x20ft Container (approx 24 MT)",
    packaging: "25kg / 50kg PP Bags or Custom Buyer Bags",
  },
  {
    id: "rice",
    name: "Rice",
    tagline: "Aromatic Basmati & Non-Basmati varieties",
    description:
      "Premium Indian extra long grain Basmati and versatile Non-Basmati rice varieties directly sourced from certified processing mills for global container export.",
    image: "/images/rice_cover_v2.jpg",
    itemCount: "Commercial Bulk",
    bullets: ["Basmati", "Non-Basmati", "Broken Rice"],
    hsCode: "1006.30.20",
    moq: "1x20ft Container (approx 25 MT)",
    packaging: "10kg / 25kg / 50kg Non-Woven or PP Bags",
  },
  {
    id: "spices",
    name: "Spices",
    tagline: "Pure, aromatic, export-grade spices",
    description:
      "Authentic Indian Salem turmeric, S17 Teja red chilli, and Singapore-grade cumin seeds packed for international importers.",
    image: "/images/spices_cover_v3.jpg",
    itemCount: "Commercial Bulk",
    bullets: [
      "Red Whole Chilli",
      "Chilli Powder",
      "Turmeric Powder",
      "Turmeric Finger",
      "Cumin",
    ],
    hsCode: "0904.22 / 0910.30",
    moq: "1x20ft Container (approx 18-20 MT)",
    packaging: "25kg Jute / PP Bags with inner liner",
  },
];
export const featuredProducts = [
  // Rice
  {
    id: "rice-basmati",
    name: "Basmati Rice",
    category: "Rice",
    grainLength: "7.55mm - 8.35mm",
    purity: "95% - 98%",
    description:
      "World-renowned extra long grain Basmati rice (1121 Steam & Traditional) known for its delicate aroma, non-sticky texture, and elongation after cooking.",
    image: "/images/basmati_rice_premium.png",
    specs: [
        "Moisture: 12.5% Max",
        "Admixture: 5% Max",
        "Broken: 1% Max",
        "MOQ: 1x20ft Container"
      ],
    origin: "Punjab / Haryana, India",
    processing: "Steam / Raw Aged",
    hsCode: "1006.30.20",
    packaging: "25kg / 50kg PP Bags",
    hasSubVarieties: true,
    subCategorySlug: "rice-basmati",
  },
  {
    id: "rice-non-basmati",
    name: "Non-Basmati Rice",
    category: "Rice",
    grainLength: "2.00 mm - 6.00 mm",
    purity: "99%",
    description:
      "Economical and nutrient-rich long grain non-basmati rice (like IR64) widely exported in bulk container loads.",
    image: "/images/sona-masoori.jpg",
    specs: [
        "Moisture: 13% Max",
        "Sortex Cleaned",
        "Broken: 5% Max",
        "MOQ: 1x20ft Container"
      ],
    origin: "Andhra / Telangana, India",
    processing: "Parboiled Sortex",
    hsCode: "1006.30.90",
    packaging: "50kg Woven Bags",
    hasSubVarieties: true,
    subCategorySlug: "rice-non-basmati",
  },
  {
    id: "rice-broken",
    name: "Broken Rice",
    category: "Rice",
    grainLength: "Broken Grains",
    purity: "100%",
    description:
      "High-quality 25% and 100% broken rice grades suitable for human consumption, food processing, and animal feed.",
    image: "/images/100_percent_broken_rice_cover.png",
    specs: [
        "Broken Size: 25% to 100%",
        "Usage: Food Processing, Brewing, Feed",
        "MOQ: 1x20ft Container"
      ],
    origin: "India",
    processing: "Machine Sortex",
    hsCode: "1006.40.00",
    packaging: "50kg PP Bags",
    hasSubVarieties: true,
    subCategorySlug: "rice-broken",
  },
  // Pulses
  {
    id: "pulse-toor",
    name: "Toor Dal (Pigeon Peas)",
    category: "Pulses",
    grainLength: "Split Seeds",
    purity: "≥ 98%",
    description:
      "Export quality unpolished yellow split pigeon peas (Toor Dal) with natural golden color and rich protein content.",
    image: "/images/pulses/toor-dal.jpeg",
    specs: [
        "Moisture: 12% Max",
        "Foreign Matter: 0.5% Max",
        "Damaged/Broken: 2% Max"
      ],
    origin: "Maharashtra & Madhya Pradesh, India",
    processing: "Machine Cleaned & De-hulled",
    hsCode: "0713.40.00",
    packaging: "25kg / 50kg PP / Jute Bags",
    hasSubVarieties: false,
    subCategorySlug: "pulse-toor",
    varietyId: "toor-dal-split",
  },
  {
    id: "pulse-chana",
    name: "Chana Dal (Bengal Gram)",
    category: "Pulses",
    grainLength: "Split Seeds",
    purity: "≥ 98%",
    description:
      "Premium split Bengal gram (Chana Dal) featuring natural bright yellow color, uniform size, and high nutritional value.",
    image: "/images/pulses/chana-dal.webp",
    specs: [
        "Moisture: 12% Max",
        "Foreign Matter: 0.5% Max",
        "Damaged/Broken: 2% Max"
      ],
    origin: "Maharashtra & Madhya Pradesh, India",
    processing: "Sortex Cleaned & Graded",
    hsCode: "0713.20.00",
    packaging: "25kg / 50kg PP / Jute Bags",
    hasSubVarieties: false,
    subCategorySlug: "pulse-chana",
    varietyId: "chana-dal-split",
  },
  {
    id: "pulse-moong",
    name: "Moong Dal (Green Gram)",
    category: "Pulses",
    grainLength: "Split Seeds",
    purity: "≥ 98%",
    description:
      "Export grade split green gram (Moong Dal) processed from premium whole mung beans with natural light-yellow shade.",
    image: "/images/pulses/moong-dal.jpg",
    specs: [
        "Moisture: 12% Max",
        "Foreign Matter: 0.5% Max",
        "Damaged/Broken: 2% Max"
      ],
    origin: "Maharashtra & Madhya Pradesh, India",
    processing: "Sortex Cleaned & De-husked",
    hsCode: "0713.31.00",
    packaging: "25kg / 50kg PP Bags",
    hasSubVarieties: false,
    subCategorySlug: "pulse-moong",
    varietyId: "moong-dal-split",
  },
  {
    id: "pulse-masoor",
    name: "Masoor Dal (Red Lentils)",
    category: "Pulses",
    grainLength: "Split Seeds",
    purity: "≥ 98%",
    description:
      "Selected export quality red lentils (Masoor Dal) with natural vibrant orange-red color and superior cooking quality.",
    image: "/images/pulses/masoor-dal.jpg",
    specs: [
        "Moisture: 12% Max",
        "Foreign Matter: 0.5% Max",
        "Damaged/Broken: 2% Max"
      ],
    origin: "Maharashtra & Madhya Pradesh, India",
    processing: "Sortex Cleaned & Graded",
    hsCode: "0713.40.00",
    packaging: "25kg / 50kg PP Bags",
    hasSubVarieties: false,
    subCategorySlug: "pulse-masoor",
    varietyId: "masoor-dal-split",
  },
  {
    id: "pulse-chickpeas",
    name: "Chickpeas (Kabuli & Desi Chana)",
    category: "Pulses",
    grainLength: "Whole Grain (8mm - 12mm)",
    purity: "≥ 98%",
    description:
      "High-grade bold Kabuli Chickpeas and Desi Chickpeas strictly cleaned and graded for international export standards.",
    image: "/images/pulses/kabuli-chick-peas.jpg",
    specs: [
        "Moisture: 12% Max",
        "Foreign Matter: 0.5% Max",
        "Damaged/Broken: 2% Max"
      ],
    origin: "Maharashtra & Madhya Pradesh, India",
    processing: "Machine Cleaned & Sized",
    hsCode: "0713.20.00",
    packaging: "25kg / 50kg PP / Jute Bags",
    hasSubVarieties: true,
    subCategorySlug: "pulse-chickpeas",
  },
  // Spices
  {
    id: "spice-red-chilli",
    name: "Red Whole Chilli",
    category: "Spices",
    grainLength: "5 - 12 cm (Whole)",
    purity: "99.5%",
    description:
      "High pungency and high colour Indian red chillies sourced directly from top growing regions. Available in Sannam S4, Teja S17, and Byadgi varieties.",
    image: "/images/spice_library/01_Whole_Red_Chilli/Byadgi/Byadgi_02.webp",
    specs: [
        "SHU: 8,000 – 100,000",
        "ASTA Color: 40–150+",
        "Moisture: ≤ 10-12%",
        "MOQ: 1x20ft Container"
      ],
    origin: "Andhra Pradesh / Telangana / Karnataka, India",
    processing: "Sun-Dried Stemless / With Stem",
    hsCode: "0904.22.11",
    packaging: "25kg / 50kg Gunny / PP Bags",
    hasSubVarieties: true,
    subCategorySlug: "spice-red-chilli",
  },
  {
    id: "spice-chilli-powder",
    name: "Chilli Powder",
    category: "Spices",
    grainLength: "60 - 100 Mesh",
    purity: "100% Pure",
    description:
      "Finely ground, 100% pure red chilli powder with customized pungency and color profiles. Pure and unadulterated, ground from Sannam S4, Teja S17, and Byadgi chillies.",
    image: "/images/spice_library/02_Chilli_Powder/Byadgi/Byadgi_02.webp",
    specs: [
        "Moisture: ≤ 10%",
        "Total Ash: ≤ 8%",
        "MOQ: 1x20ft Container"
      ],
    origin: "Andhra Pradesh / Karnataka, India",
    processing: "Machine Ground / Cold Milled",
    hsCode: "0904.22.11",
    packaging: "25kg / 50kg Paper / PP Bags",
    hasSubVarieties: true,
    subCategorySlug: "spice-chilli-powder",
  },
  {
    id: "spice-turmeric-powder",
    name: "Turmeric Powder",
    category: "Spices",
    grainLength: "80 - 100 Mesh",
    purity: "100% Pure",
    description:
      "Vibrant golden-yellow turmeric powder with high natural curcumin content. Sourced from GI-tagged Waigaon, Erode, and Lakadong rhizomes.",
    image: "/images/spice_library/03_Turmeric_Powder/Waigaon/Waigaon_01.webp",
    specs: [
        "Curcumin: 3% – 8%+",
        "Moisture: ≤ 8-10%",
        "Total Ash: ≤ 9%",
        "MOQ: 1x20ft Container"
      ],
    origin: "Maharashtra / Tamil Nadu / Meghalaya, India",
    processing: "Machine Ground / Micro-Pulverized",
    hsCode: "0910.30.20",
    packaging: "25kg / 50kg Paper / PP Bags",
    hasSubVarieties: true,
    subCategorySlug: "spice-turmeric-powder",
  },
  {
    id: "spice-turmeric-finger",
    name: "Turmeric Finger",
    category: "Spices",
    grainLength: "Whole Finger",
    purity: "99% Pure",
    description:
      "Premium unpolished and polished whole cured turmeric fingers with high curcumin and rich aroma. Varieties include Waigaon GI, Alleppey, and Lakadong GI.",
    image: "/images/spice_library/04_Turmeric_Finger/Alleppey/Alleppey_03.jpeg",
    specs: [
        "Curcumin: 4% – 8%+",
        "Moisture: ≤ 10-12%",
        "Defective: ≤ 5%",
        "MOQ: 1x20ft Container"
      ],
    origin: "Maharashtra / Kerala / Meghalaya, India",
    processing: "Cured, Sun-Dried & Cleaned",
    hsCode: "0910.30.20",
    packaging: "25kg / 50kg Jute / PP Bags",
    hasSubVarieties: true,
    subCategorySlug: "spice-turmeric-finger",
  },
  {
    id: "spice-cumin",
    name: "Cumin Seeds",
    category: "Spices",
    grainLength: "Whole Seed",
    purity: "98% - 99.5%",
    description:
      "Sun-dried aromatic cumin (Jeera) seeds processed through state-of-the-art cleaning and sorting lines. Machine Cleaned, Sortex Cleaned, and Singapore Quality.",
    image:
      "/images/spice_library/05_Cumin_Seeds/Sortex_Cleaned/Sortex_Cleaned_01.webp",
    specs: [
        "Volatile Oil: ≥ 2.0%",
        "Moisture: ≤ 8-10%",
        "MOQ: 1x20ft Container"
      ],
    origin: "Gujarat / Rajasthan, India",
    processing: "Double Sortex Cleaned",
    hsCode: "0909.31.29",
    packaging: "25kg / 50kg Bags",
    hasSubVarieties: true,
    subCategorySlug: "spice-cumin",
  },
];
export const riceVarieties = {
  "rice-broken": [
    {
      id: "broken-25-percent",
      name: "25% Broken White Rice",
      category: "Broken Rice",
      grainLength: "Broken",
      purity: "25% Broken",
      description:
        "High-quality white rice with a maximum of 25% broken grains, suitable for premium consumption and commercial food service.",
      image: "/images/25_percent_broken_rice.png",
      specs: [
        "Broken: 25% Max",
        "Moisture: 14% Max",
        "Damage/Dis-Color: 2%",
        "Foreign Matter: 0.5%"
      ],
      keyFeatures: [
        "Ideal for daily consumption",
        "Cost-effective premium alternative",
        "Excellent cooking characteristics",
      ],
      origin: "India",
      processing: "Milled & Sortexed",
      packaging: "50kg PP Bags",
      hasSubVarieties: false,
    },
    {
      id: "broken-100-percent",
      name: "100% Broken White Rice",
      category: "Rice",
      grainLength: "Fully Broken",
      purity: "99%",
      description:
        "100% broken white rice, highly demanded for food processing, breweries, and premium animal feed production.",
      image: "/images/100_percent_broken_rice_cover.png",
      images: [
        "/images/100_percent_broken_rice_cover.png",
      ],
      specs: [
        "Broken: 100%",
        "Moisture: 14% Max",
        "Damaged Kernels: 1.5% Max",
        "Foreign Matter: 0.5% Max"
      ],
      keyFeatures: [
        "High starch content for brewing",
        "Ideal for rice flour production",
        "Used extensively in animal feed formulations",
      ],
      origin: "India",
      processing: "Milled & Sortexed",
      packaging: "50kg PP Bags",
      hasSubVarieties: false,
    },
  ],
  "rice-basmati": [
    {
      id: "basmati-1121",
      name: "1121 Basmati Rice",
      category: "Rice",
      grainLength: "8.30 - 8.40 MM",
      beforeCookingLength: "8.40 MM",
      afterCookingLength: "22.00 MM",
      purity: "95%",
      description:
        "Premium long grain Basmati known for exceptional elongation and aroma. Available in Steam, Sella, and Golden Sella.",
      image: "/images/1121_cover_user.jpg",
      specs: [
        "Processing: Multiple Options",
        "Grade: World Renowned"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Various",
      packaging: "Custom",
      hasSubVarieties: true,
      subCategorySlug: "basmati-1121",
    },
    {
      id: "basmati-1718",
      name: "1718 Basmati Rice",
      category: "Rice",
      grainLength: "8.30 - 8.40 MM",
      beforeCookingLength: "8.40 MM",
      afterCookingLength: "19.00 MM",
      purity: "95%",
      description:
        "Excellent aroma and elongation, highly preferred in Middle Eastern markets. Available in Steam, Sella, and Golden Sella.",
      image: "/images/1718_cover.jpg",
      specs: [
        "Yield: High",
        "Market: Middle East Favorite"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Various",
      packaging: "Custom",
      hasSubVarieties: true,
      subCategorySlug: "basmati-1718",
    },
    {
      id: "basmati-1509",
      name: "1509 Basmati Rice",
      category: "Rice",
      grainLength: "8.30 - 8.45 MM",
      beforeCookingLength: "8.45 MM",
      afterCookingLength: "20.00 MM",
      purity: "95%",
      description:
        "Extra long grain 1509 Basmati, favored for its exceptional post-cooking length. Available in Steam, Sella, and Golden Sella.",
      image: "/images/1509_cover.jpg",
      specs: [
        "Grain Type: Extra Long",
        "Usage: Commercial Processing"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Various",
      packaging: "Custom",
      hasSubVarieties: true,
      subCategorySlug: "basmati-1509",
    },
    {
      id: "basmati-1401",
      name: "1401 Basmati Rice",
      category: "Rice",
      grainLength: "7.80 - 7.82 MM",
      beforeCookingLength: "7.82 MM",
      afterCookingLength: "19.00 MM",
      purity: "95%",
      description:
        "Rich aroma and excellent taste profile, the 1401 variety is highly sought after. Available in Steam and Sella.",
      image: "/images/1401_cover.jpg",
      specs: [
        "Aroma: Rich", "Elongation: Up to 19 MM", "Taste: Excellent"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Various",
      packaging: "Custom",
      hasSubVarieties: true,
      subCategorySlug: "basmati-1401",
    },
    {
      id: "basmati-pb1",
      name: "Pusa Basmati 1 (PB1)",
      category: "Rice",
      grainLength: "7.40 - 7.45 MM",
      beforeCookingLength: "7.45 MM",
      afterCookingLength: "17.00 MM",
      purity: "95%",
      description:
        "Celebrated for its natural aroma and optimal elongation. Available in Steam, Sella, and Raw.",
      image: "/images/pb1_cover.jpg",
      specs: [
        "Aroma: Traditional",
        "Usage: Perfect for Biryani"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Various",
      packaging: "Custom",
      hasSubVarieties: true,
      subCategorySlug: "basmati-pb1",
    },
  ],
  "basmati-1121": [
    {
      id: "basmati-1121-steam",
      name: "1121 Steam Basmati",
      category: "Rice",
      grainLength: "8.40 MM",
      purity: "95%",
      description:
        "High-end long-grain Basmati with exquisite aroma, fluffy texture, and exceptional elongation.",
      keyFeatures: [
        "Non-sticky with soft texture",
        "Retains original taste and aroma",
        "Best suited for biryanis, premium culinary, and fried rice dishes",
      ],
      image: "/images/1121_steam.webp",
      specs: [
        "Elongation: Upto 22 MM",
        "Whiteness: 33-35 (Light) / 28-30 (Dark)",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Steam",
      packaging: "Buyer's Choice",
    },
    {
      id: "basmati-1121-sella",
      name: "1121 Sella Basmati (Parboiled)",
      category: "Rice",
      grainLength: "8.35 MM",
      purity: "95%",
      description:
        "Specially processed parboiled Basmati known for excellent digestion, fluffy texture, and non-sticky grains.",
      keyFeatures: [
        "Resilient non-broken grains, with each separate and firm",
        "The steam applied during the parboiling process increases the nutritional value",
        "Ideal for pilafs, biryanis, and bulk food services",
      ],
      image: "/images/1121_sella.webp",
      specs: [
        "Elongation: Upto 16.5 MM",
        "Whiteness (Light): > 32",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Parboiled",
      packaging: "Buyer's Choice",
    },
    {
      id: "basmati-1121-golden",
      name: "1121 Golden Sella Basmati",
      category: "Rice",
      grainLength: "8.30 MM",
      purity: "95%",
      description:
        "Parboiled Basmati distinguished by its golden tint, high nutrition, and firm, non-sticky grains.",
      keyFeatures: [
        "Rich golden color and distinct visual appeal",
        "High nutritional retention due to the Golden Sella parboiling process",
        "Remains completely separate and non-sticky after cooking",
      ],
      image: "/images/1121_golden_sella.webp",
      specs: [
        "Elongation: Upto 16 MM",
        "Whiteness: Golden / Parboiled standard",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Parboiled",
      packaging: "Buyer's Choice",
    },
  ],
  "basmati-1718": [
    {
      id: "basmati-1718-steam",
      name: "1718 Steam Basmati",
      category: "Rice",
      grainLength: "8.40 MM / 8.35 MM",
      purity: "95%",
      description:
        "Refreshing aroma and remarkable elongation. Steaming increases tenderness while retaining nutrients.",
      keyFeatures: [
        "Fluffy, aromatic, and non-sticky grains",
        "Suitable for fine dining, pulaos, and biryani",
        "Aged for optimal flavor and texture",
      ],
      image: "/images/1718_steam_user.jpg",
      specs: [
        "Elongation: Upto 16.5 MM",
        "Whiteness: > 32 (Light) / 33-35 (Dark)",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Steam",
      packaging: "Buyer's Choice",
    },
    {
      id: "basmati-1718-sella",
      name: "1718 Sella Basmati (Parboiled)",
      category: "Rice",
      grainLength: "8.35 MM",
      purity: "95%",
      description:
        "Improved parboiled Basmati ensuring high strength, cooking durability, and resistance to breakage.",
      keyFeatures: [
        "Superior grain length and aroma",
        "Extra firmness, ideal for commercial catering and biryani",
        "Minimal breakage during handling and cooking",
      ],
      image: "/images/1718_sella.jpg",
      specs: [
        "Elongation: Upto 16.5 MM",
        "Whiteness: > 32",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Parboiled",
      packaging: "Buyer's Choice",
    },
    {
      id: "basmati-1718-golden",
      name: "1718 Sella Golden Basmati",
      category: "Rice",
      grainLength: "8.30 MM",
      purity: "95%",
      description:
        "Combines high yield and premium elongation with an appealing golden visual tone and nutritional benefits.",
      keyFeatures: [
        "Golden grain finish with premium elongation",
        "Highly resistant to overcooking and sogginess",
        "Excellent shelf life and cooking consistency",
      ],
      image: "/images/1718_sella_golden.jpg",
      specs: [
        "Elongation: Upto 16.5 MM",
        "Whiteness: Golden / Parboiled standard",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Parboiled",
      packaging: "Buyer's Choice",
    },
  ],
  "basmati-1509": [
    {
      id: "basmati-1509-steam",
      name: "1509 Steam Basmati",
      category: "Rice",
      grainLength: "8.45 MM",
      purity: "95%",
      description:
        "Early-maturing, extra-long grain variety with a bright white appearance and quick cooking time.",
      keyFeatures: [
        "Extra-long grain with quick cooking duration",
        "Soft, lightweight, and fragrant",
        "Cost-effective alternative to 1121 while offering comparable length",
      ],
      image: "/images/1509_steam.png",
      specs: [
        "Elongation: Upto 20 MM",
        "Whiteness: 33-35 (Light) / 28-30 (Dark)",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Steam",
      packaging: "Buyer's Choice",
    },
    {
      id: "basmati-1509-sella",
      name: "1509 Sella Basmati (Parboiled)",
      category: "Rice",
      grainLength: "8.40 MM",
      purity: "95%",
      description:
        "Parboiled to preserve vital vitamins and minerals while enhancing structural stability.",
      keyFeatures: [
        "Non-sticky texture after cooking",
        "High kernel elongation with solid firm strength",
        "Ideal for everyday meals, pilafs, and food services",
      ],
      image: "/images/1509_sella.png",
      specs: [
        "Elongation: Upto 16.5 MM",
        "Whiteness: > 32",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Parboiled",
      packaging: "Buyer's Choice",
    },
    {
      id: "basmati-1509-golden",
      name: "1509 Golden Sella Basmati",
      category: "Rice",
      grainLength: "8.30 MM",
      purity: "95%",
      description:
        "Rich golden hue and high nutritional content, specially processed for commercial kitchens.",
      keyFeatures: [
        "Attractive golden appearance",
        "Highly durable grains that don't split during cooking",
        "High yield per batch",
      ],
      image: "/images/1509_golden_sella.png",
      specs: [
        "Elongation: Upto 16 MM",
        "Whiteness: Golden / Parboiled standard",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Parboiled",
      packaging: "Buyer's Choice",
    },
  ],
  "basmati-1401": [
    {
      id: "basmati-1401-steam",
      name: "1401 Steam Basmati",
      category: "Rice",
      grainLength: "7.82 MM",
      purity: "95%",
      description:
        "Hybrid aromatic variety providing a rich aroma, tender bite, and substantial length expansion.",
      keyFeatures: [
        "Classic aromatic profile with soft texture",
        "Fluffy expansion and good holding heat capacity",
        "Ideal for daily luxury dining and special occasion meals",
      ],
      image: "/images/1401_steam.png",
      specs: [
        "Elongation: Upto 19 MM",
        "Whiteness: 33-35 (Light) / 28-30 (Dark)",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Steam",
      packaging: "Buyer's Choice",
    },
    {
      id: "basmati-1401-sella",
      name: "1401 Sella Basmati (Parboiled)",
      category: "Rice",
      grainLength: "7.80 MM",
      purity: "95%",
      description:
        "Parboiled to deliver strong, resilient grains with a mild sweet flavor and strong resistance to breakage.",
      keyFeatures: [
        "Firm grain structure with excellent cooking tolerance",
        "Great digestibility and long shelf life",
        "Well-suited for large-scale meal preparation",
      ],
      image: "/images/1401_sella.png",
      specs: [
        "Elongation: Upto 15 MM",
        "Whiteness: > 32",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Parboiled",
      packaging: "Buyer's Choice",
    },
  ],
  "basmati-pb1": [
    {
      id: "basmati-pb1-steam",
      name: "PB1 Steam Basmati",
      category: "Rice",
      grainLength: "7.45 MM",
      purity: "95%",
      description:
        "Early semi-dwarf high-yielding variety renowned for its delicate flavor and authentic aroma.",
      keyFeatures: [
        "Slender grains with classic Basmati aroma",
        "Soft, non-sticky feel upon steaming",
        "Popular choice across international export markets",
      ],
      image: "/images/pb1_steam_basmati.png",
      specs: [
        "Elongation: Upto 17 MM",
        "Whiteness: 33-35 (Light) / 28-30 (Dark)",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Steam",
      packaging: "Buyer's Choice",
    },
    {
      id: "basmati-pb1-sella",
      name: "PB1 Sella Basmati (Parboiled)",
      category: "Rice",
      grainLength: "7.40 MM",
      purity: "95%",
      description:
        "Combines heritage flavor with modern parboiling technology for tough, nutrient-packed long grains.",
      keyFeatures: [
        "Hardened kernel structure prevents grain breakage",
        "High nutritional profile retained in the bran layer",
        "Easy to cook and separate",
      ],
      image: "/images/pb1_sella_basmati.png",
      specs: [
        "Elongation: Upto 13.5 MM",
        "Whiteness: > 32",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Parboiled",
      packaging: "Buyer's Choice",
    },
    {
      id: "basmati-pb1-raw",
      name: "PB1 Raw Basmati",
      category: "Rice",
      grainLength: "7.40 MM",
      purity: "95%",
      description:
        "Traditionally milled without steam or heat, retaining the purest natural aroma and sweet taste.",
      keyFeatures: [
        "100% natural, unheated raw milling",
        "Authentic traditional Basmati fragrance and flavor",
        "Soft and fluffy texture after cooking",
      ],
      image: "/images/pb1_raw_basmati.png",
      specs: [
        "Elongation: Upto 16.5 MM",
        "Whiteness: Natural White / Raw standard",
        "Moisture: 13% Max",
        "Broken Grain: 0.50%",
        "Damage/Dis-Color: 1%",
        "Immature Grain: < 1.5%",
        "Foreign Matter: NIL"
      ],
      origin: "Karnal, Haryana, India",
      processing: "Raw / Traditional",
      packaging: "Buyer's Choice",
    },
  ],
  "rice-non-basmati": [
    {
      id: "non-basmati-ir64",
      name: "IR 64 Rice",
      category: "Rice",
      grainLength: "6.00 MM",
      beforeCookingLength: "6.00 MM",
      afterCookingLength: "12.00 MM",
      purity: "95%",
      description:
        "Highly popular long-grain non-basmati rice with excellent taste, commonly exported worldwide.",
      image: "/images/ir64.jpg",
      specs: [
        "Demand: High", "Type: Economical", "Quality: Bulk Export"
      ],
      origin: "Andhra / Telangana, India",
      processing: "Parboiled / Raw",
      packaging: "Custom",
      hasSubVarieties: false,
    },
    {
      id: "non-basmati-sona-masuri",
      name: "Sona Masuri Rice",
      category: "Rice",
      grainLength: "5.20 MM",
      beforeCookingLength: "5.20 MM",
      afterCookingLength: "10.40 MM",
      purity: "95.00%",
      description:
        "Premium medium-grain rice, lightweight and aromatic, perfect for daily meals.",
      image: "/images/sona-masoori.jpg",
      specs: [
        "Natural Admixture: 5.00%",
        "Moisture: 13% Max.",
        "Broken Grain: 2% Max.",
        "Damage/Discolour Grain: 2% Max.",
        "Immature Grain: 2% Max.",
        "Foreign Matter: Nil"
      ],
      origin: "Andhra / Telangana, India",
      processing: "Raw / Steam",
      packaging: "Jute bag, PP bag, Non-woven bag or as per buyer's choice",
      hasSubVarieties: false,
    },
    {
      id: "non-basmati-sharbati",
      name: "Sharbati Rice",
      category: "Rice",
      grainLength: "7.10 MM",
      beforeCookingLength: "7.10 MM",
      afterCookingLength: "15.50 MM",
      purity: "92% Min.",
      description:
        "Premium Non-Basmati rice with excellent taste and elongation. Available in Steam, Sella, and Raw.",
      image: "/images/sharbati-rice.webp",
      specs: [
        "Natural Field Ad-mixture: 8% Max.",
        "Moisture: Under 12.5%",
        "Broken Grain: Under 1%",
        "Pin Broken: Under 2%",
        "Damage Grain: Under 1%",
        "Discolour Grain: Under 1%",
        "Immature Grain: Under 2%",
        "Foreign Matter: Nil"
      ],
      origin: "Andhra / Telangana, India",
      processing: "Various",
      packaging: "PP Bag, Non-Woven Bag, Jute Bag, BOPP Bag or Plastic Pouch",
      hasSubVarieties: false,
    },
    {
      id: "non-basmati-pr14",
      name: "PR 14 Rice",
      category: "Rice",
      grainLength: "6.90 MM",
      beforeCookingLength: "6.90 MM",
      afterCookingLength: "14.00 MM",
      purity: "92% Min.",
      description:
        "Cost-effective, high-quality Non-Basmati rice suitable for daily consumption and bulk export.",
      image: "/images/pr14.jpg",
      specs: [
        "Natural Field Ad-mixture: 8% Max.",
        "Moisture: Under 13.00%",
        "Broken Grain: Under 1%",
        "Pin Broken: Under 3%",
        "Damage Grain: Under 1%",
        "Discolour Grain: Under 1%",
        "Chalky Kernels: Under 5%",
        "Kett (Light): 37-40",
        "Immature Grain: Under 3%",
        "Foreign Matter: Nil"
      ],
      origin: "Andhra / Telangana, India",
      processing: "Various",
      packaging: "PP Bag, Non-Woven Bag, Jute Bag, BOPP Bag or Plastic Pouch",
      hasSubVarieties: false,
    },
  ],
  // Spices Sub-varieties
  "spice-red-chilli": [
    {
      id: "chilli-sannam-s4",
      name: "Sannam S4 Whole Red Chilli",
      category: "Spices",
      grade: "Sannam S4 / Sannam 334",
      purity: "99.5%",
      description:
        "Sannam S4 (also known as Sannam 334) is one of the most famous and widely exported Indian red chilli varieties. Grown primarily in Andhra Pradesh and Telangana, it is renowned for its balanced high pungency and deep red color, making it the top choice for global food manufacturers and spice blenders.",
      keyFeatures: [
        "High pungency and rich natural red color (30,000–50,000 SHU)",
        "Consistent medium-thick skin with strong aroma",
        "Export Positioning: High-pungency commercial export chilli",
      ],
      image:
        "/images/spice_library/01_Whole_Red_Chilli/Sannam_S4_334/Sannam_S4_334_01.webp",
      images: [
        "/images/spice_library/01_Whole_Red_Chilli/Sannam_S4_334/Sannam_S4_334_01.webp",
        "/images/spice_library/01_Whole_Red_Chilli/Sannam_S4_334/Sannam_S4_334_02.webp",
        "/images/spice_library/01_Whole_Red_Chilli/Sannam_S4_334/Sannam_S4_334_03.webp",
        "/images/spice_library/01_Whole_Red_Chilli/Sannam_S4_334/Sannam_S4_334_04.webp",
      ],
      specs: [
        "Pungency: 30,000–50,000 SHU (High)",
        "ASTA Colour: ~50–70",
        "Moisture: ≤ 10–12%",
        "Foreign Matter: ≤ 1%",
        "Broken Chilli: ≤ 5%",
        "Insect Damaged: ≤ 1%",
        "Mould: Absent",
        "Artificial Colour: None (100% Natural)",
        "Appearance: Whole, dried, bright red chilli",
        "Typical Length: ~5–10 cm",
        "Applications: Chilli powder, spice blends, sauces, seasonings and food processing",
        "Export Positioning: High-pungency commercial export chilli",
        "Packing: 25 / 50 kg"
      ],
      origin: "Guntur, Andhra Pradesh, India",
      processing: "Sun-Dried (Stemless / With Stem)",
      packaging: "25kg / 50kg Gunny / PP Bags",
      hasSubVarieties: false,
    },
    {
      id: "chilli-teja-s17",
      name: "Teja / S17 Whole Red Chilli",
      category: "Spices",
      grade: "Teja / S17",
      purity: "99.5%",
      description:
        "Teja (S17) is celebrated globally for its intense heat and fiery flavor profile. Cultivated extensively in Andhra Pradesh and Telangana, Teja whole chillies feature high capsaicin content, making them indispensable for hot sauces, seasonings, spice blends, and industrial extraction.",
      keyFeatures: [
        "Very high heat profile with intense pungency (50,000–100,000 SHU)",
        "Bright to deep red glossy appearance",
        "Export Positioning: Very-high-pungency export chilli",
      ],
      image:
        "/images/spice_library/01_Whole_Red_Chilli/Teja_S17/Teja_S17_02.jpg",
      images: [
        "/images/spice_library/01_Whole_Red_Chilli/Teja_S17/Teja_S17_02.jpg",
        "/images/spice_library/01_Whole_Red_Chilli/Teja_S17/Teja_S17_01.png",
        "/images/spice_library/01_Whole_Red_Chilli/Teja_S17/Teja_S17_03.jpg",
        "/images/spice_library/01_Whole_Red_Chilli/Teja_S17/Teja_S17_04.jpg",
      ],
      specs: [
        "Pungency: 50,000–100,000 SHU (Very High)",
        "ASTA Colour: ~40–60",
        "Moisture: ≤ 10–12%",
        "Foreign Matter: ≤ 1%",
        "Broken Chilli: ≤ 5%",
        "Insect Damaged: ≤ 1%",
        "Mould: Absent",
        "Artificial Colour: None (100% Natural)",
        "Appearance: Whole, dried, deep-red chilli",
        "Typical Length: ~6–10 cm",
        "Applications: Hot sauces, chilli powder, seasoning, spice blends and industrial food processing",
        "Export Positioning: Very-high-pungency export chilli",
        "Packing: 25 / 50 kg"
      ],
      origin: "Guntur, Andhra Pradesh, India",
      processing: "Sun-Dried (Stemless / With Stem)",
      packaging: "25kg / 50kg Gunny / PP Bags",
      hasSubVarieties: false,
    },
    {
      id: "chilli-byadgi",
      name: "Byadgi Whole Red Chilli",
      category: "Spices",
      grade: "Byadgi / Byadagi",
      purity: "99.5%",
      description:
        "Byadgi Chilli from Karnataka is world-famous for its deep red, paprika-like color value and characteristic crinkled texture, combined with low-to-mild pungency. It is the premier choice for natural food coloring, spice blends, and gourmet sauces.",
      keyFeatures: [
        "Exceptional natural red colour value (100–150+ ASTA)",
        "Mild-to-medium heat (8,000–15,000 SHU)",
        "Export Positioning: High-colour, comparatively mild-pungency export chilli",
      ],
      image: "/images/spice_library/01_Whole_Red_Chilli/Byadgi/Byadgi_02.webp",
      images: [
        "/images/spice_library/01_Whole_Red_Chilli/Byadgi/Byadgi_02.webp",
        "/images/spice_library/01_Whole_Red_Chilli/Byadgi/Byadgi_03.jpeg",
        "/images/spice_library/01_Whole_Red_Chilli/Byadgi/Byadgi_04.webp",
      ],
      specs: [
        "Pungency: 8,000–15,000 SHU (Low–Medium)",
        "ASTA Colour: ~100–150+ ASTA",
        "Moisture: ≤ 10–12%",
        "Foreign Matter: ≤ 1%",
        "Broken Chilli: ≤ 5%",
        "Insect Damaged: ≤ 1%",
        "Mould: Absent",
        "Artificial Colour: None (100% Natural)",
        "Appearance: Wrinkled, deep-red whole dried chilli",
        "Typical Length: ~8–12 cm",
        "Applications: Natural colouring, spice blends, sauces, seasoning and food processing",
        "Export Positioning: High-colour, comparatively mild-pungency export chilli",
        "Packing: 25 / 50 kg"
      ],
      origin: "Guntur, Andhra Pradesh, India",
      processing: "Sun-Dried (Stemless / With Stem)",
      packaging: "25kg / 50kg Gunny / PP Bags",
      hasSubVarieties: false,
    },
  ],
  "spice-chilli-powder": [
    {
      id: "chilli-powder-sannam-s4",
      name: "Sannam S4 Chilli Powder",
      category: "Spices",
      grade: "Sannam S4",
      purity: "100% Pure",
      description:
        "Ground from premium quality Sannam S4 dried red chillies, this powder offers a balanced, fiery kick combined with rich color. Suitable for commercial food preparation and spice manufacturing.",
      keyFeatures: [
        "High pungency and rich color profile (30,000–50,000 SHU)",
        "100% pure with no added artificial colors or preservatives",
        "Applications: Spice blends, sauces, food processing",
      ],
      image:
        "/images/spice_library/02_Chilli_Powder/Sannam_S4_334/Sannam_S4_334_01.webp",
      images: [
        "/images/spice_library/02_Chilli_Powder/Sannam_S4_334/Sannam_S4_334_01.webp",
        "/images/spice_library/02_Chilli_Powder/Sannam_S4_334/Sannam_S4_334_02.webp",
        "/images/spice_library/02_Chilli_Powder/Sannam_S4_334/Sannam_S4_334_03.jpg",
      ],
      specs: [
        "Pungency: 30,000–50,000 SHU (High)",
        "ASTA Colour: ~50–70",
        "Moisture: ≤ 10%",
        "Total Ash: ≤ 8%",
        "Acid Insoluble Ash: ≤ 1.3%",
        "Mesh: 60–100 Mesh",
        "Foreign Matter: Absent",
        "Added Colour: None",
        "Appearance: Fine red powder",
        "Aroma: Characteristic chilli aroma",
        "Packing: 25 / 50 kg"
      ],
      origin: "Andhra Pradesh / Telangana, India",
      processing: "Machine Ground",
      packaging: "25kg / 50kg Paper / PP Bags",
      hasSubVarieties: false,
    },
    {
      id: "chilli-powder-teja",
      name: "Teja Chilli Powder",
      category: "Spices",
      grade: "Teja / S17",
      purity: "100% Pure",
      description:
        "Milled from authentic Teja (S17) red chillies, this powder delivers maximum heat and bold aroma. It is widely demanded by hot sauce brands, industrial processors, and spice blenders.",
      keyFeatures: [
        "Very high heat intensity (50,000–100,000 SHU)",
        "Strong, pungent aroma and rich natural flavor",
        "Applications: Hot sauces, seasoning, industrial spice processing",
      ],
      image: "/images/spice_library/02_Chilli_Powder/Teja_S17/Teja_S17_01.jpg",
      images: [
        "/images/spice_library/02_Chilli_Powder/Teja_S17/Teja_S17_01.jpg",
        "/images/spice_library/02_Chilli_Powder/Teja_S17/Teja_S17_02.webp",
        "/images/spice_library/02_Chilli_Powder/Teja_S17/Teja_S17_03.png",
        "/images/spice_library/02_Chilli_Powder/Teja_S17/Teja_S17_04.jpeg",
      ],
      specs: [
        "Pungency: 50,000–100,000 SHU (Very High)",
        "ASTA Colour: ~40–60",
        "Moisture: ≤ 10%",
        "Total Ash: ≤ 8%",
        "Acid Insoluble Ash: ≤ 1.3%",
        "Mesh: 60–100 Mesh",
        "Foreign Matter: Absent",
        "Added Colour: None",
        "Appearance: Fine red powder",
        "Aroma: Strong, characteristic",
        "Packing: 25 / 50 kg"
      ],
      origin: "Andhra Pradesh / Telangana, India",
      processing: "Machine Ground",
      packaging: "25kg / 50kg Paper / PP Bags",
      hasSubVarieties: false,
    },
    {
      id: "chilli-powder-byadgi",
      name: "Byadgi Chilli Powder",
      category: "Spices",
      grade: "Byadgi",
      purity: "100% Pure",
      description:
        "Ground from premium Byadgi chillies of Karnataka. Famous for its intense, brilliant red colour and mild, pleasant heat. Perfect for colour enhancement in food manufacturing without excessive pungency.",
      keyFeatures: [
        "Very high ASTA colour value (~100–150+)",
        "Low to medium pungency (8,000–15,000 SHU)",
        "Applications: Colour enhancement, sauces, spice blends",
      ],
      image: "/images/spice_library/02_Chilli_Powder/Byadgi/Byadgi_02.webp",
      images: [
        "/images/spice_library/02_Chilli_Powder/Byadgi/Byadgi_02.webp",
        "/images/spice_library/02_Chilli_Powder/Byadgi/Byadgi_01.webp",
        "/images/spice_library/02_Chilli_Powder/Byadgi/Byadgi_03.jpg",
        "/images/spice_library/02_Chilli_Powder/Byadgi/Byadgi_04.webp",
      ],
      specs: [
        "Pungency: 8,000–15,000 SHU (Low–Medium)",
        "ASTA Colour: ~100–150+ ASTA",
        "Moisture: ≤ 10%",
        "Total Ash: ≤ 8%",
        "Acid Insoluble Ash: ≤ 1.3%",
        "Mesh: 60–100 Mesh",
        "Foreign Matter: Absent",
        "Added Colour: None",
        "Appearance: Bright/deep red powder",
        "Aroma: Characteristic",
        "Packing: 25 / 50 kg"
      ],
      origin: "Karnataka, India",
      processing: "Machine Ground",
      packaging: "25kg / 50kg Paper / PP Bags",
      hasSubVarieties: false,
    },
  ],
  "spice-turmeric-powder": [
    {
      id: "turmeric-powder-waigaon",
      name: "Waigaon Turmeric Powder",
      category: "Spices",
      grade: "Waigaon GI",
      purity: "100% Pure",
      description:
        "Authentic GI-registered Waigaon Turmeric Powder from Wardha, Maharashtra. Known for its distinct dark mustard yellow colour, rich aroma, and high natural curcumin level (4-6%+).",
      keyFeatures: [
        "USP: Distinctive Maharashtra origin and GI identity",
        "Curcumin: Typically around 4–6%+; batch dependent",
        "Applications: Food processing, curry, spice blends and premium applications",
      ],
      image: "/images/spice_library/03_Turmeric_Powder/Waigaon/Waigaon_01.webp",
      images: [
        "/images/spice_library/03_Turmeric_Powder/Waigaon/Waigaon_01.webp",
        "/images/spice_library/03_Turmeric_Powder/Waigaon/Waigaon_02.webp",
        "/images/spice_library/03_Turmeric_Powder/Waigaon/Waigaon_03.jpg",
      ],
      specs: [
        "Colour: Dark mustard yellow",
        "Curcumin: Typically ~4–6%+ (batch dependent)",
        "Moisture: ≤ 8–10%",
        "Total Ash: ≤ 8–9%",
        "Acid Insoluble Ash: ≤ 1.5%",
        "Mesh Size: 80–100 Mesh",
        "Foreign Matter: Absent",
        "Added Colour: None",
        "Lead Chromate: Negative",
        "Aroma: Strong and distinctive",
        "Packing: 25 / 50 kg"
      ],
      origin: "Wardha, Maharashtra, India",
      processing: "Machine Ground",
      packaging: "25kg / 50kg Paper / PP Bags",
      hasSubVarieties: false,
    },
    {
      id: "turmeric-powder-erode",
      name: "Erode Turmeric Powder",
      category: "Spices",
      grade: "Erode Standard",
      purity: "100% Pure",
      description:
        "Traditional Indian turmeric powder from Erode, Tamil Nadu — the 'Yellow City'. Characterized by bright yellow colour and standard aroma, ideal for large-scale food processors.",
      keyFeatures: [
        "USP: Well-established Indian turmeric trading origin",
        "Curcumin: 3–5% (batch dependent)",
        "Applications: Food processing, spice blends and commercial use",
      ],
      image: "/images/spice_library/03_Turmeric_Powder/Erode/Erode_01.webp",
      images: [
        "/images/spice_library/03_Turmeric_Powder/Erode/Erode_01.webp",
        "/images/spice_library/03_Turmeric_Powder/Erode/Erode_02.webp",
        "/images/spice_library/03_Turmeric_Powder/Erode/Erode_03.jpg",
        "/images/spice_library/03_Turmeric_Powder/Erode/Erode_04.jpg",
      ],
      specs: [
        "Colour: Bright yellow",
        "Curcumin: Typically ~3–5% (batch dependent)",
        "Moisture: ≤ 8–10%",
        "Total Ash: ≤ 9%",
        "Acid Insoluble Ash: ≤ 1.5%",
        "Mesh Size: 80–100 Mesh",
        "Foreign Matter: Absent",
        "Added Colour: None",
        "Lead Chromate: Negative",
        "Aroma: Characteristic turmeric aroma",
        "Packing: 25 / 50 kg"
      ],
      origin: "Erode, Tamil Nadu, India",
      processing: "Machine Ground",
      packaging: "25kg / 50kg Paper / PP Bags",
      hasSubVarieties: false,
    },
    {
      id: "turmeric-powder-lakadong",
      name: "Lakadong High-Curcumin Turmeric Powder",
      category: "Spices",
      grade: "Lakadong Super-Premium",
      purity: "100% Pure",
      description:
        "Sourced from the pristine Jaintia Hills of Meghalaya, Lakadong Turmeric is world-renowned for having the highest natural curcumin content (6-8%+), conferring exceptional therapeutic and culinary qualities.",
      keyFeatures: [
        "USP: Premium high-curcumin positioning; Lakadong received GI registration in 2024",
        "Curcumin: Typically ~6–8%+ (subject to batch COA)",
        "Applications: Premium food, wellness and ingredient applications",
      ],
      image:
        "/images/spice_library/03_Turmeric_Powder/Lakadong/Lakadong_01.webp",
      images: [
        "/images/spice_library/03_Turmeric_Powder/Lakadong/Lakadong_01.webp",
        "/images/spice_library/03_Turmeric_Powder/Lakadong/Lakadong_02.jpg",
        "/images/spice_library/03_Turmeric_Powder/Lakadong/Lakadong_03.jpg",
        "/images/spice_library/03_Turmeric_Powder/Lakadong/Lakadong_04.jpg",
      ],
      specs: [
        "Colour: Deep yellow / orange-yellow",
        "Curcumin: Typically ~6–8%+ (subject to batch COA)",
        "Moisture: ≤ 8–10%",
        "Total Ash: ≤ 9%",
        "Acid Insoluble Ash: ≤ 1.5%",
        "Mesh Size: 80–100 Mesh",
        "Foreign Matter: Absent",
        "Added Colour: None",
        "Lead Chromate: Negative",
        "Aroma: Strong, earthy",
        "Packing: 25 / 50 kg"
      ],
      origin: "Meghalaya, India",
      processing: "Cold Milled",
      packaging: "25kg / 50kg Paper / PP / Airtight Bags",
      hasSubVarieties: false,
    },
  ],
  "spice-turmeric-finger": [
    {
      id: "turmeric-finger-waigaon",
      name: "Waigaon Turmeric Finger",
      category: "Spices",
      grade: "Waigaon Whole (GI Registered)",
      purity: "99% Pure",
      description:
        "Whole dried turmeric fingers from Wardha, Maharashtra with official GI status. Solid, thick fingers with high curcumin yield, perfect for grinding and oleoresin extraction.",
      keyFeatures: [
        "USP: GI-registered Maharashtra origin",
        "Form: Whole dried turmeric fingers with thick and solid texture",
        "Applications: Grinding, extraction and spice processing",
      ],
      image: "/images/spice_library/04_Turmeric_Finger/Waigaon/Waigaon_01.jpg",
      images: [
        "/images/spice_library/04_Turmeric_Finger/Waigaon/Waigaon_01.jpg",
        "/images/spice_library/04_Turmeric_Finger/Waigaon/Waigaon_02.jpg",
      ],
      specs: [
        "Form: Whole dried fingers",
        "Colour: Dark yellow",
        "Texture: Thick and solid",
        "Curcumin: Typically ~4–6%+ (batch dependent)",
        "Moisture: ≤ 10–12%",
        "Foreign Matter: ≤ 1%",
        "Defective Rhizomes: ≤ 5%",
        "Insect Damaged: ≤ 1%",
        "Mould: Absent",
        "Artificial Colour: None",
        "Processing: Cured, dried, cleaned",
        "Packing: 25 / 50 kg"
      ],
      origin: "Wardha, Maharashtra, India",
      processing: "Cured, dried & cleaned",
      packaging: "25kg / 50kg Jute / PP Bags",
      hasSubVarieties: false,
    },
    {
      id: "turmeric-finger-alleppey",
      name: "Alleppey Turmeric Finger",
      category: "Spices",
      grade: "Alleppey Finger",
      purity: "99% Pure",
      description:
        "Renowned globally for its high volatile oil content and deep yellow/orange color. Highly demanded across North America and Europe for premium spice processing and extraction.",
      keyFeatures: [
        "USP: Well-known export-oriented turmeric type",
        "Curcumin: Typically ~4–6% (batch dependent)",
        "Applications: Spice processing, grinding and extraction",
      ],
      image:
        "/images/spice_library/04_Turmeric_Finger/Alleppey/Alleppey_03.jpeg",
      images: [
        "/images/spice_library/04_Turmeric_Finger/Alleppey/Alleppey_03.jpeg",
        "/images/spice_library/04_Turmeric_Finger/Alleppey/Alleppey_01.webp",
        "/images/spice_library/04_Turmeric_Finger/Alleppey/Alleppey_02.webp",
        "/images/spice_library/04_Turmeric_Finger/Alleppey/Alleppey_04.jpg",
      ],
      specs: [
        "Form: Whole dried fingers",
        "Colour: Deep yellow/orange",
        "Curcumin: Typically ~4–6%",
        "Moisture: ≤ 10–12%",
        "Foreign Matter: ≤ 1%",
        "Defective Rhizomes: ≤ 5%",
        "Insect Damaged: ≤ 1%",
        "Mould: Absent",
        "Artificial Colour: None",
        "Processing: Cured, dried & cleaned",
        "Packing: 25 / 50 kg"
      ],
      origin: "Kerala, India",
      processing: "Cured, dried & cleaned",
      packaging: "25kg / 50kg Jute / PP Bags",
      hasSubVarieties: false,
    },
    {
      id: "turmeric-finger-lakadong",
      name: "Lakadong High-Curcumin Turmeric Finger",
      category: "Spices",
      grade: "Lakadong Finger",
      purity: "99% Pure",
      description:
        "Whole dried finger rhizomes from Meghalaya, India. Famous worldwide for unrivaled curcumin levels of 6–8%+, making it the premier grade for pharmaceutical, wellness, and gourmet spice markets.",
      keyFeatures: [
        "USP: Premium high-curcumin origin with GI status (2024)",
        "Curcumin: Typically ~6–8%+ (subject to batch COA)",
        "Applications: Premium spice, extraction and ingredient applications",
      ],
      image:
        "/images/spice_library/04_Turmeric_Finger/Lakadong/Lakadong_01.webp",
      images: [
        "/images/spice_library/04_Turmeric_Finger/Lakadong/Lakadong_01.webp",
        "/images/spice_library/04_Turmeric_Finger/Lakadong/Lakadong_02.webp",
        "/images/spice_library/04_Turmeric_Finger/Lakadong/Lakadong_03.webp",
        "/images/spice_library/04_Turmeric_Finger/Lakadong/Lakadong_04.jpg",
      ],
      specs: [
        "Form: Whole dried fingers",
        "Colour: Deep yellow/orange",
        "Curcumin: Typically ~6–8%+",
        "Moisture: ≤ 10–12%",
        "Foreign Matter: ≤ 1%",
        "Defective Rhizomes: ≤ 5%",
        "Insect Damaged: ≤ 1%",
        "Mould: Absent",
        "Artificial Colour: None",
        "Aroma: Strong and earthy",
        "Processing: Cured, dried & cleaned",
        "Packing: 25 / 50 kg"
      ],
      origin: "Meghalaya, India",
      processing: "Cured, dried & cleaned",
      packaging: "25kg / 50kg Jute / PP Bags",
      hasSubVarieties: false,
    },
  ],
  "spice-cumin": [
    {
      id: "cumin-machine-cleaned",
      name: "Machine Cleaned Cumin Seeds",
      category: "Spices",
      grade: "Machine Cleaned",
      purity: "~98–99%",
      description:
        "Whole cumin seeds cleaned mechanically to remove impurities and foreign materials. Provides excellent value for commercial food processing and spice milling.",
      keyFeatures: [
        "USP: Cost-effective commercial export grade",
        "Aroma: Strong and characteristic",
        "Applications: Food processing, spice trading, bulk exports",
      ],
      image:
        "/images/spice_library/05_Cumin_Seeds/Machine_Cleaned/Machine_Cleaned_01.jpg",
      images: [
        "/images/spice_library/05_Cumin_Seeds/Machine_Cleaned/Machine_Cleaned_01.jpg",
        "/images/spice_library/05_Cumin_Seeds/Machine_Cleaned/Machine_Cleaned_03.webp",
        "/images/spice_library/05_Cumin_Seeds/Machine_Cleaned/Machine_Cleaned_04.jpg",
      ],
      specs: [
        "Form: Whole seeds",
        "Processing: Machine cleaned",
        "Moisture: ≤ 8–10%",
        "Foreign Matter: ≤ 1–1.5%",
        "Other Seeds: ≤ 0.5%",
        "Damaged/Discoloured Seeds: ≤ 1–1.5%",
        "Insect Damaged: ≤ 1%",
        "Volatile Oil: ≥ 2%",
        "Colour: Natural greenish-brown",
        "Aroma: Strong & characteristic",
        "Packing: 25 / 50 kg"
      ],
      origin: "India",
      processing: "Machine cleaned",
      packaging: "25 / 50 kg Bags",
      hasSubVarieties: false,
    },
    {
      id: "cumin-sortex-cleaned",
      name: "Sortex Cleaned Cumin Seeds",
      category: "Spices",
      grade: "Sortex Cleaned",
      purity: "~99%",
      description:
        "Optical Sortex-cleaned whole cumin seeds offering unmatched visual purity, consistent seed geometry, and high essential oil content.",
      keyFeatures: [
        "USP: Improved uniformity and removal of defective/discoloured seeds",
        "Website Positioning: Premium Export Grade",
        "Applications: Premium food manufacturers and international buyers",
      ],
      image:
        "/images/spice_library/05_Cumin_Seeds/Sortex_Cleaned/Sortex_Cleaned_01.webp",
      images: [
        "/images/spice_library/05_Cumin_Seeds/Sortex_Cleaned/Sortex_Cleaned_01.webp",
        "/images/spice_library/05_Cumin_Seeds/Sortex_Cleaned/Sortex_Cleaned_02.jpg",
        "/images/spice_library/05_Cumin_Seeds/Sortex_Cleaned/Sortex_Cleaned_03.jpg",
        "/images/spice_library/05_Cumin_Seeds/Sortex_Cleaned/Sortex_Cleaned_04.webp",
      ],
      specs: [
        "Form: Whole seeds",
        "Processing: Machine + optical sorting",
        "Moisture: ≤ 8–10%",
        "Foreign Matter: ≤ 0.5–1%",
        "Other Seeds: ≤ 0.5%",
        "Damaged/Discoloured Seeds: ≤ 0.5–1%",
        "Insect Damaged: ≤ 1%",
        "Volatile Oil: ≥ 2%",
        "Colour: Uniform natural greenish-brown",
        "Aroma: Strong & characteristic",
        "Packing: 25 / 50 kg"
      ],
      origin: "India",
      processing: "Machine + optical sorting",
      packaging: "25 / 50 kg Bags",
      hasSubVarieties: false,
    },
    {
      id: "cumin-singapore-quality",
      name: "Singapore Quality Cumin Seeds",
      category: "Spices",
      grade: "Singapore Quality",
      purity: "~99%",
      description:
        "Standardized international trade grade formulated to meet Singapore Quality specifications for global trading hubs, repackers, and foodservice distributors.",
      keyFeatures: [
        "USP: Export-oriented commercial specification",
        "Purity: As per agreed buyer specification",
        "Applications: International spice trade and bulk buyers",
      ],
      image:
        "/images/spice_library/05_Cumin_Seeds/Singapore_Quality/Singapore_Quality_01.jpg",
      images: [
        "/images/spice_library/05_Cumin_Seeds/Singapore_Quality/Singapore_Quality_01.jpg",
        "/images/spice_library/05_Cumin_Seeds/Singapore_Quality/Singapore_Quality_02.webp",
        "/images/spice_library/05_Cumin_Seeds/Singapore_Quality/Singapore_Quality_03.jpg",
        "/images/spice_library/05_Cumin_Seeds/Singapore_Quality/Singapore_Quality_04.webp",
      ],
      specs: [
        "Form: Whole seeds",
        "Grade: Commercial export specification",
        "Moisture: ≤ 8–10%",
        "Foreign Matter: 0.5% Max",
        "Other Seeds: ≤ 0.5%",
        "Damaged/Discoloured Seeds: ≤ 0.5–1%",
        "Insect Damaged: ≤ 1%",
        "Volatile Oil: ≥ 2%",
        "Colour: Uniform greenish-brown",
        "Aroma: Strong and characteristic",
        "Packing: 25 / 50 kg"
      ],
      origin: "India",
      processing: "Cleaned & graded",
      packaging: "25 / 50 kg Bags",
      hasSubVarieties: false,
    },
  ],
  // Pulses Sub-varieties
  "pulse-toor": [
    {
      id: "toor-dal-split",
      name: "Toor Dal (Split Pigeon Peas)",
      category: "Pulses",
      purity: "≥ 98%",
      description:
        "Premium unpolished split pigeon peas (Toor Dal) sourced from prime agricultural hubs in Maharashtra & Madhya Pradesh. Processed and graded under strict quality controls for consistent size, natural colour, and exceptional nutritional value.",
      keyFeatures: [
        "Colour: Natural yellow",
        "Taste & Odour: Natural, free from abnormal odour",
        "Applications: Commercial food service, retail packaging, dal milling and daily culinary consumption",
      ],
      image: "/images/pulses/toor-dal.jpeg",
      images: [
        "/images/pulses/toor-dal.jpeg",
      ],
      specs: [
        "Quality: Export Quality",
        "Moisture: 12% Max",
        "Foreign Matter: 0.5% Max",
        "Other Edible Grains: 0.5% Max",
        "Damaged Grains: 2% Max",
        "Broken Grains: 2% Max",
        "Weevilled Grains: 1% Max",
        "Colour: Natural yellow",
        "Taste & Odour: Natural, free from abnormal odour"
      ],
      origin: "Maharashtra & Madhya Pradesh, India",
      processing: "Machine Clean & Sortex Clean",
      packaging: "As per buyer requirement (25kg / 50kg PP or Jute Bags)",
      hasSubVarieties: false,
    },
  ],
  "pulse-chana": [
    {
      id: "chana-dal-split",
      name: "Chana Dal (Split Bengal Gram)",
      category: "Pulses",
      purity: "≥ 98%",
      description:
        "Cleaned and sortex-graded split Bengal gram (Chana Dal) harvested in Maharashtra & Madhya Pradesh. Known for its uniform golden color, sweet nutty flavor, and high dietary protein content.",
      keyFeatures: [
        "Colour: Natural bright yellow",
        "Taste & Odour: Natural, free from abnormal odour",
        "Applications: Food processing, flour milling (Besan), savory snacks, and culinary dishes",
      ],
      image: "/images/pulses/chana-dal.webp",
      images: [
        "/images/pulses/chana-dal.webp",
      ],
      specs: [
        "Quality: Export Quality",
        "Moisture: 12% Max",
        "Foreign Matter: 0.5% Max",
        "Other Edible Grains: 0.5% Max",
        "Damaged Grains: 2% Max",
        "Broken Grains: 2% Max",
        "Weevilled Grains: 1% Max",
        "Colour: Natural bright yellow",
        "Taste & Odour: Natural, free from abnormal odour"
      ],
      origin: "Maharashtra & Madhya Pradesh, India",
      processing: "Machine Clean & Sortex Clean",
      packaging: "As per buyer requirement (25kg / 50kg PP or Jute Bags)",
      hasSubVarieties: false,
    },
  ],
  "pulse-moong": [
    {
      id: "moong-dal-split",
      name: "Moong Dal (Split Green Gram)",
      category: "Pulses",
      purity: "≥ 98%",
      description:
        "Husked and split yellow moong lentils (Moong Dal) grown in fertile soils of Maharashtra and Madhya Pradesh. Highly prized for high digestibility, rich protein, and delicate texture.",
      keyFeatures: [
        "Colour: Natural yellow to light yellow",
        "Taste & Odour: Natural, free from abnormal odour",
        "Applications: Asian cuisines, soups, infant food formulas, and health foods",
      ],
      image: "/images/pulses/moong-dal.jpg",
      images: [
        "/images/pulses/moong-dal.jpg",
      ],
      specs: [
        "Quality: Export Quality",
        "Moisture: 12% Max",
        "Foreign Matter: 0.5% Max",
        "Other Edible Grains: 0.5% Max",
        "Damaged Grains: 2% Max",
        "Broken Grains: 2% Max",
        "Weevilled Grains: 1% Max",
        "Colour: Natural yellow to light yellow",
        "Taste & Odour: Natural, free from abnormal odour"
      ],
      origin: "Maharashtra & Madhya Pradesh, India",
      processing: "Machine Clean & Sortex Clean",
      packaging: "As per buyer requirement (25kg / 50kg PP Bags)",
      hasSubVarieties: false,
    },
  ],
  "pulse-masoor": [
    {
      id: "masoor-dal-split",
      name: "Masoor Dal (Red Lentils)",
      category: "Pulses",
      purity: "≥ 98%",
      description:
        "Carefully sorted and de-husked red lentils (Masoor Dal) from Maharashtra and Madhya Pradesh. Delivers vivid orange-red color, fast cooking time, and high dietary iron and protein.",
      keyFeatures: [
        "Colour: Natural red to orange-red",
        "Taste & Odour: Natural, free from abnormal odour",
        "Applications: Soups, purees, canned foods, and retail dal packs",
      ],
      image: "/images/pulses/masoor-dal.jpg",
      images: [
        "/images/pulses/masoor-dal.jpg",
      ],
      specs: [
        "Quality: Export Quality",
        "Moisture: 12% Max",
        "Foreign Matter: 0.5% Max",
        "Other Edible Grains: 0.5% Max",
        "Damaged Grains: 2% Max",
        "Broken Grains: 2% Max",
        "Weevilled Grains: 1% Max",
        "Colour: Natural red to orange-red",
        "Taste & Odour: Natural, free from abnormal odour"
      ],
      origin: "Maharashtra & Madhya Pradesh, India",
      processing: "Machine Clean & Sortex Clean",
      packaging: "As per buyer requirement (25kg / 50kg PP Bags)",
      hasSubVarieties: false,
    },
  ],
  "pulse-chickpeas": [
    {
      id: "chickpeas-kabuli",
      name: "Kabuli Chickpeas (Kabuli Chana)",
      category: "Pulses",
      grade: "Export Quality (Kabuli Chana)",
      purity: "≥ 98%",
      description:
        "Large, bold cream-colored Kabuli Chickpeas (Kabuli Chana) grown in Maharashtra & Madhya Pradesh. Highly demanded worldwide for canning, hummus manufacturing, and culinary roasting.",
      keyFeatures: [
        "Colour: Natural beige / cream",
        "Size: Caliber 42-44 / 58-60 (8mm - 12mm) as per buyer spec",
        "Taste & Odour: Natural, free from abnormal odour",
      ],
      image: "/images/pulses/kabuli-chick-peas.jpg",
      images: [
        "/images/pulses/kabuli-chick-peas.jpg",
      ],
      specs: [
        "Quality: Export Quality",
        "Moisture: 12% Max",
        "Foreign Matter: 0.5% Max",
        "Other Edible Grains: 0.5% Max",
        "Damaged Grains: 2% Max",
        "Broken / Split Grains: 2% Max",
        "Weevilled Grains: 1% Max",
        "Colour: Natural cream / beige",
        "Size: Caliber 42-44 / 58-60 (8mm - 12mm)",
        "Taste & Odour: Natural, free from abnormal odour"
      ],
      origin: "Maharashtra & Madhya Pradesh, India",
      processing: "Machine Clean only",
      packaging: "As per buyer requirement (25kg / 50kg PP / Jute Bags)",
      hasSubVarieties: false,
    },
    {
      id: "chickpeas-desi",
      name: "Desi Chickpeas (Desi Chana)",
      category: "Pulses",
      grade: "Export Quality (Desi Chana)",
      purity: "≥ 98%",
      description:
        "Whole brown Desi Chickpeas (Desi Chana / Kala Chana) with high fiber and dense nutrient density from agricultural belts in Maharashtra and Madhya Pradesh. Ideal for direct cooking, sprouting, and food processing.",
      keyFeatures: [
        "Colour: Natural brown / dark brown",
        "Size: Standard export grade as per buyer spec",
        "Taste & Odour: Natural, free from abnormal odour",
      ],
      image: "/images/pulses/desi-chickpeas.jpg",
      images: [
        "/images/pulses/desi-chickpeas.jpg",
      ],
      specs: [
        "Quality: Export Quality",
        "Moisture: 12% Max",
        "Foreign Matter: 0.5% Max",
        "Other Edible Grains: 0.5% Max",
        "Damaged Grains: 2% Max",
        "Broken / Split Grains: 2% Max",
        "Weevilled Grains: 1% Max",
        "Colour: Natural brown / dark brown",
        "Size: As per buyer specification",
        "Taste & Odour: Natural, free from abnormal odour"
      ],
      origin: "Maharashtra & Madhya Pradesh, India",
      processing: "Machine Clean only",
      packaging: "As per buyer requirement (25kg / 50kg PP / Jute Bags)",
      hasSubVarieties: false,
    },
  ],
};
export const commonExportAttributes = [
  {
    label: "Export Quality Assurance",
    desc: "Strict compliance with international export quality & purity benchmarks",
  },
  {
    label: "Customised Packing",
    desc: "Customized packing according to buyer specifications (PP, Jute, Non-Woven, Paper bags, Corrugated boxes)",
  },
  {
    label: "Only FCL (Full Container Load)",
    desc: "We exclusively deal in Full Container Loads (FCL). We do not deal in LCL.",
  },
  {
    label: "Private Labelling Available",
    desc: "Custom buyer branding, logo printing & private label OEM packaging",
  },
  {
    label: "Origin: India",
    desc: "Directly sourced from verified Indian agricultural belts",
  },
];
export const exportDisclaimer =
  "Specifications shown are typical export-quality targets and may vary according to crop, season, origin, processing and buyer requirements. Final specifications are confirmed through our team.";
export const productVarieties = riceVarieties;
export const whyChooseUs = [
  {
    icon: "Ship",
    title: "EXPORT-READY SOURCING",
    description:
      "Products directly sourced from agricultural centers according to international buyer specifications.",
  },
  {
    icon: "FileCheck",
    title: "EXPORT DOCUMENTATION",
    description:
      "Complete trade documentation support including Bill of Lading, Invoice, Packing List, and COO & Phytosanitary if needed.",
  },
  {
    icon: "ShieldCheck",
    title: "QUALITY VERIFICATION",
    description:
      "Multi-stage pre-shipment quality checks aligned to agreed buyer contract specifications.",
  },
  {
    icon: "Coins",
    title: "BULK ORDER CAPABILITY",
    description:
      "Built for commercial volume procurement with optimal FOB and CIF container pricing.",
  },
  {
    icon: "Building2",
    title: "FLEXIBLE PACKAGING",
    description:
      "Custom branding, bulk PP bags, non-woven bags, and corrugated boxes per buyer spec.",
  },
  {
    icon: "Headphones",
    title: "LOGISTICS COORDINATION",
    description:
      "Seamless coordination from inland transportation and customs clearance to vessel sailing.",
  },
];
export const exportProcessSteps = [
  {
    step: "01",
    title: "SEND YOUR REQUIREMENT",
    description:
      "Share your required product, quantity, packaging preference, and destination port.",
    icon: "MessageSquare",
  },
  {
    step: "02",
    title: "RECEIVE YOUR QUOTE",
    description:
      "Get an initial quotation response within 4 hours during business hours.",
    icon: "FileText",
  },
  {
    step: "03",
    title: "PAYMENT TERMS & INCOTERMS",
    description:
      "Agree on FOB/CIF terms, advance + BL scan copy payment or Irrevocable Sight L/C.",
    icon: "LockKeyhole",
  },
  {
    step: "04",
    title: "PROCUREMENT / PREPARATION",
    description:
      "Products sourced, batch-processed, and packed strictly according to contract specs.",
    icon: "PackageCheck",
  },
  {
    step: "05",
    title: "DOCUMENTATION & CLEARANCE",
    description:
      "Commercial invoice, packing list, Bill of Lading, and export certificates (COO/Phyto if needed).",
    icon: "FolderCheck",
  },
  {
    step: "06",
    title: "CONTAINER SHIPMENT",
    description:
      "Container loading, port dispatch, ocean vessel sailing, and destination delivery tracking.",
    icon: "Anchor",
  },
];
export const faqs = [
  {
    q: "What is your Minimum Order Quantity (MOQ)?",
    a: "Our standard MOQ is 1x20ft Full Container Load (FCL) for dry commodities (approx. 18 to 25 Metric Tons depending on product density). MOQ can be discussed based on order requirements.",
  },
  {
    q: "How quickly can I receive a commercial quotation?",
    a: "We target an initial quotation response within 4 hours during business hours (Monday to Saturday, 9:00 AM – 7:00 PM IST), provided complete buyer details, product specifications, quantity, and destination port are supplied.",
  },
  {
    q: "Can I request a product sample before placing a bulk order?",
    a: "Yes. For serious commercial buyers requiring product evaluation before committing to a bulk container shipment, paid evaluation samples can be arranged for selected products and destination countries.",
  },
  {
    q: "What container sizes and logistics options do you handle?",
    a: "We regularly handle 20ft FCL dry containers, 40ft High Cube containers, and 40ft Reefer temperature-controlled containers with leading shipping lines.",
  },
  {
    q: "Which Incoterms do you support for international trade?",
    a: "We support FOB (Free On Board) from major Indian seaports (Mundra, JNPT/Mumbai, Chennai) and CIF (Cost, Insurance, and Freight) to destination ports worldwide.",
  },
  {
    q: "What packaging options are available for bulk orders?",
    a: "We offer 10kg, 20kg, 25kg, and 50kg PP bags, Non-Woven bags, Jute bags with inner liner, and corrugated export boxes with optional buyer private label branding.",
  },
  {
    q: "Do you provide official export documentation?",
    a: "Yes. We support all mandatory export documentation including Commercial Invoice, Packing List, Bill of Lading (BL), Certificate of Origin (COO), APEDA certificates, FSSAI clearance, and Phytosanitary Certificates.",
  },
];
export const certifications = [
  {
    code: "APEDA",
    title: "APEDA Certificate",
    authority:
      "Agricultural & Processed Food Products Export Development Authority",
    color: "emerald",
  },
  {
    code: "FSSAI",
    title: "FSSAI Licence",
    authority: "Food Safety and Standards Authority of India",
    color: "blue",
  },
  {
    code: "IEC",
    title: "IEC Licence",
    authority: "Directorate General of Foreign Trade (DGFT)",
    color: "violet",
  },
  {
    code: "MSME",
    title: "MSME Udyam Certificate",
    authority: "Govt. of India — MSME Ministry",
    color: "orange",
  },
];
export const targetIndustries = [
  {
    name: "Food Processing",
    icon: "Factory",
    desc: "Raw agricultural inputs for large scale food production lines",
  },
  {
    name: "Wholesale Distributors",
    icon: "Store",
    desc: "Bulk container supply for regional commodity distributors",
  },
  {
    name: "Retail Chains",
    icon: "ShoppingBag",
    desc: "Private label packaging for supermarket & hypermarket networks",
  },
  {
    name: "Hospitality & Hotels",
    icon: "Hotel",
    desc: "Consistent premium grain supply for 5-star hotel chains",
  },
  {
    name: "Importers & Brokers",
    icon: "Globe2",
    desc: "Long-term trade contracts for international trade agencies",
  },
  {
    name: "Restaurant Groups",
    icon: "Utensils",
    desc: "High-yield Basmati and spice stocks for chain restaurants",
  },
  {
    name: "Spice Mills & Packers",
    icon: "Cpu",
    desc: "Unground whole spices for regional milling plants",
  },
  {
    name: "Government Procurement",
    icon: "Landmark",
    desc: "Tender supply for national grain reserves and relief agencies",
  },
];
