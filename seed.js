const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./Models/product");
const Category = require("./Models/category");

const categoriesData = [
  { name: "Smartphones", description: "Flagship and budget friendly mobile devices from leading global brands." },
  { name: "Laptops", description: "High-performance laptops for gaming, creative work, business, and study." },
  { name: "Smart Watches", description: "Wearables for tracking health, fitness metrics, and smart notifications." },
  { name: "Headphones", description: "Over-ear, on-ear, and noise-cancelling premium wireless audio solutions." },
  { name: "Tablets", description: "Portable touchscreen tablets for entertainment, productivity, and digital art." },
  { name: "Accessories", description: "Essential tech accessories including power banks, chargers, adapters, and SSDs." }
];

const categoryImages = {
  "Smartphones": [
    "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80"
  ],
  "Laptops": [
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80"
  ],
  "Smart Watches": [
    "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80"
  ],
  "Headphones": [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80"
  ],
  "Tablets": [
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=600&auto=format&fit=crop&q=80"
  ],
  "Accessories": [
    "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1625805510657-3f309a4ad433?w=600&auto=format&fit=crop&q=80"
  ]
};

const productsByCategory = {
  "Smartphones": [
    { name: "iPhone 16 Pro Max", brand: "Apple", price: 144900, discount: 5, stock: 25, rating: 4.9, count: 480, isFeatured: true, description: "Flagship iPhone with A18 Pro chip, titanium design, and 48MP camera system." },
    { name: "Galaxy S25 Ultra", brand: "Samsung", price: 129999, discount: 10, stock: 30, rating: 4.8, count: 520, isFeatured: true, description: "Ultimate Galaxy experience with Snapdragon 8 Gen 4, S Pen, and 200MP camera." },
    { name: "Pixel 9 Pro", brand: "Google", price: 109999, discount: 8, stock: 20, rating: 4.7, count: 310, isFeatured: true, description: "Google Tensor G4 processor with advanced Gemini AI integration and pro cameras." },
    { name: "OnePlus 13", brand: "OnePlus", price: 69999, discount: 12, stock: 45, rating: 4.6, count: 290, isFeatured: false, description: "Flagship killer with 100W SUPERVOOC charging, Snapdragon 8 Gen 4, and Hasselblad camera." },
    { name: "Nothing Phone (2a) Plus", brand: "Nothing", price: 27999, discount: 15, stock: 50, rating: 4.5, count: 180, isFeatured: false, description: "Transparent Glyph interface design with Dimensity 7350 Pro chipset and 50MP dual cameras." },
    { name: "Xiaomi 15 Pro", brand: "Xiaomi", price: 64999, discount: 10, stock: 35, rating: 4.6, count: 210, isFeatured: false, description: "Leica optic lens setup with 2K AMOLED quad-curved display and Snapdragon 8 Gen 4." },
    { name: "Edge 50 Ultra", brand: "Motorola", price: 54999, discount: 14, stock: 40, rating: 4.5, count: 150, isFeatured: false, description: "Real wooden back finish with Pantone validated display and 125W TurboPower charging." },
    { name: "ROG Phone 9", brand: "Asus", price: 79999, discount: 8, stock: 18, rating: 4.7, count: 195, isFeatured: false, description: "Esports gaming monster featuring 185Hz AMOLED screen and AirTrigger ultrasonic buttons." },
    { name: "Xperia 1 VI", brand: "Sony", price: 114999, discount: 5, stock: 15, rating: 4.6, count: 110, isFeatured: false, description: "Professional creator smartphone with true optical telephoto zoom and Exmor T sensor." },
    { name: "Vivo X100 Pro", brand: "Vivo", price: 89999, discount: 10, stock: 22, rating: 4.7, count: 260, isFeatured: false, description: "ZEISS APO Floating Telephoto camera setup powered by Dimensity 9300 flagship chip." },
    { name: "Realme GT 6", brand: "Realme", price: 40999, discount: 18, stock: 60, rating: 4.4, count: 340, isFeatured: false, description: "6000 nits ultra bright AMOLED display with Snapdragon 8s Gen 3 and 120W charging." },
    { name: "iQOO 13", brand: "iQOO", price: 52999, discount: 12, stock: 38, rating: 4.6, count: 225, isFeatured: false, description: "Dedicated Q2 gaming chip with 2K 144Hz display and 6000mAh monster battery." }
  ],
  "Laptops": [
    { name: "MacBook Air M3", brand: "Apple", price: 114900, discount: 7, stock: 28, rating: 4.9, count: 610, isFeatured: true, description: "Supercharged by M3 chip, strikingly thin design, and up to 18 hours of battery life." },
    { name: "XPS 13 OLED", brand: "Dell", price: 139999, discount: 9, stock: 20, rating: 4.7, count: 280, isFeatured: true, description: "InfinityEdge 3K OLED touch display with Intel Core Ultra 7 processor and CNC aluminum body." },
    { name: "Legion 7i Pro", brand: "Lenovo", price: 189999, discount: 11, stock: 15, rating: 4.8, count: 390, isFeatured: true, description: "Pure gaming dominance with Intel Core i9, RTX 4080 graphics, and Coldfront 5.0 cooling." },
    { name: "Vivobook S 15 OLED", brand: "ASUS", price: 79999, discount: 15, stock: 42, rating: 4.5, count: 210, isFeatured: false, description: "First Copilot+ PC powered by Snapdragon X Elite processor with 3K 120Hz OLED screen." },
    { name: "Spectre x360 14", brand: "HP", price: 129999, discount: 10, stock: 25, rating: 4.6, count: 175, isFeatured: false, description: "2-in-1 convertible laptop with 2.8K OLED touch screen and 9MP AI enhanced webcam." },
    { name: "Blade 16", brand: "Razer", price: 289999, discount: 5, stock: 10, rating: 4.8, count: 140, isFeatured: false, description: "World's first dual-mode Mini-LED display with Intel Core i9 and RTX 4090 GPU." },
    { name: "Surface Laptop 7", brand: "Microsoft", price: 99999, discount: 8, stock: 32, rating: 4.5, count: 195, isFeatured: false, description: "Sleek touchscreen laptop featuring Snapdragon X Plus and all-day battery performance." },
    { name: "Gram 16 Pro", brand: "LG", price: 114999, discount: 12, stock: 18, rating: 4.6, count: 130, isFeatured: false, description: "Ultra-lightweight 1.19kg chassis with 16-inch WQXGA IPS screen and Intel Core Ultra 5." },
    { name: "Predator Helios 16", brand: "Acer", price: 149999, discount: 14, stock: 22, rating: 4.6, count: 245, isFeatured: false, description: "High-FPS gaming laptop with WQXGA 240Hz display and 5th Gen AeroBlade 3D fan cooling." },
    { name: "ROG Zephyrus G16", brand: "ASUS", price: 219999, discount: 7, stock: 12, rating: 4.9, count: 320, isFeatured: false, description: "Ultra-slim OLED gaming laptop with Intel Core Ultra 9 processor and CNC unibody." },
    { name: "MacBook Pro 14 M3 Pro", brand: "Apple", price: 199900, discount: 5, stock: 16, rating: 4.9, count: 450, isFeatured: false, description: "Liquid Retina XDR display with M3 Pro chip for demanding developer and pro workflows." },
    { name: "Zenbook 14 OLED", brand: "ASUS", price: 92999, discount: 10, stock: 35, rating: 4.6, count: 180, isFeatured: false, description: "Ultra-portable 1.2kg laptop featuring 3K 120Hz OLED screen and AMD Ryzen 7 8840HS." }
  ],
  "Smart Watches": [
    { name: "Apple Watch Series 10", brand: "Apple", price: 46900, discount: 6, stock: 45, rating: 4.9, count: 720, isFeatured: true, description: "Thinnest Apple Watch ever with largest display, sleep apnea detection, and fast charging." },
    { name: "Galaxy Watch 7", brand: "Samsung", price: 32999, discount: 12, stock: 50, rating: 4.7, count: 480, isFeatured: true, description: "Powered by 3nm processor with BioActive sensor, dual-frequency GPS, and Energy Score." },
    { name: "Noise ColorFit Pro 5", brand: "Noise", price: 3999, discount: 25, stock: 90, rating: 4.3, count: 1200, isFeatured: false, description: "1.96-inch AMOLED display with SOS calling, Rapid Charge, and 100+ sports modes." },
    { name: "Garmin Fenix 8", brand: "Garmin", price: 84999, discount: 5, stock: 14, rating: 4.9, count: 210, isFeatured: true, description: "Multisport GPS watch with leakproof buttons, AMOLED display, and LED flashlight." },
    { name: "Pixel Watch 3", brand: "Google", price: 39999, discount: 8, stock: 28, rating: 4.6, count: 190, isFeatured: false, description: "Actua AMOLED 2000-nit display with advanced Fitbit cardio load and readiness tracking." },
    { name: "Fitbit Charge 6", brand: "Fitbit", price: 14999, specs: {}, discount: 10, stock: 35, rating: 4.4, count: 340, isFeatured: false, description: "Advanced fitness tracker with YouTube Music controls, Google Maps, and ECG sensor." },
    { name: "Amazfit GTR 4", brand: "Amazfit", price: 16999, discount: 15, stock: 40, rating: 4.5, count: 410, isFeatured: false, description: "Dual-band circular polarized GPS antenna with 14-day battery life and HD AMOLED display." },
    { name: "Apple Watch Ultra 2", brand: "Apple", price: 89900, discount: 4, stock: 15, rating: 4.9, count: 530, isFeatured: false, description: "Rugged titanium casing, 3000 nits display, precision dual-frequency GPS, and 36h battery." },
    { name: "OnePlus Watch 2", brand: "OnePlus", price: 24999, discount: 10, stock: 30, rating: 4.6, count: 270, isFeatured: false, description: "Dual-Engine Architecture with Wear OS 4 and up to 100 hours of battery life in Smart Mode." },
    { name: "CMF Watch Pro 2", brand: "CMF", price: 4999, discount: 15, stock: 75, rating: 4.4, count: 560, isFeatured: false, description: "Interchangeable bezel design with 1.32-inch auto-brightness AMOLED and Bluetooth calls." },
    { name: "boAt Lunar Oasis", brand: "boAt", price: 3299, discount: 30, stock: 85, rating: 4.2, count: 890, isFeatured: false, description: "1.43-inch AMOLED display with Crest OS+, turn-by-turn navigation, and DIY watch face studio." },
    { name: "Fossil Gen 6", brand: "Fossil", price: 22999, discount: 20, stock: 25, rating: 4.3, count: 160, isFeatured: false, description: "Classic stainless steel smartwatch with Qualcomm Snapdragon Wear 4100+ and SpO2 sensor." }
  ],
  "Headphones": [
    { name: "Sony WH-1000XM5", brand: "Sony", price: 29990, discount: 10, stock: 40, rating: 4.9, count: 950, isFeatured: true, description: "Industry-leading noise cancellation with 8 microphones, Auto NC Optimizer, and 30h battery." },
    { name: "Bose QuietComfort Ultra", brand: "Bose", price: 35900, discount: 8, stock: 25, rating: 4.8, count: 480, isFeatured: true, description: "World-class active noise cancelling headphone with Bose Immersive Audio spatial sound." },
    { name: "boAt Rockerz 450", brand: "boAt", price: 1499, discount: 35, stock: 120, rating: 4.2, count: 2400, isFeatured: false, description: "Lightweight wireless on-ear headphones with 40mm dynamic drivers and 15 hours playtime." },
    { name: "Sennheiser Momentum 4", brand: "Sennheiser", price: 29990, discount: 12, stock: 30, rating: 4.7, count: 340, isFeatured: true, description: "Audiophile sound signature with unmatched 60-hour battery life and adaptive ANC." },
    { name: "JBL Tune 770NC", brand: "JBL", price: 5999, discount: 20, stock: 65, rating: 4.5, count: 720, isFeatured: false, description: "Adaptive Noise Cancelling over-ear headphones with JBL Pure Bass sound and 70h battery." },
    { name: "Audio-Technica ATH-M50xBT2", brand: "Audio-Technica", price: 19999, discount: 10, stock: 22, rating: 4.7, count: 310, isFeatured: false, description: "Critically acclaimed studio sonic performance with Bluetooth 5.0 wireless convenience." },
    { name: "Marshall Monitor II A.N.C.", brand: "Marshall", price: 24999, discount: 15, stock: 18, rating: 4.6, count: 180, isFeatured: false, description: "Iconic Marshall design with active noise cancellation and up to 30 hours wireless playtime." },
    { name: "Beats Studio Pro", brand: "Beats", price: 29900, discount: 10, stock: 28, rating: 4.6, count: 410, isFeatured: false, description: "Custom acoustic platform with Lossless audio via USB-C and Personalized Spatial Audio." },
    { name: "Bowers & Wilkins Px7 S2e", brand: "Bowers & Wilkins", price: 37999, discount: 5, stock: 14, rating: 4.8, count: 160, isFeatured: false, description: "High-resolution 24-bit DSP audio processing with custom 40mm drive units and memory foam." },
    { name: "Skullcandy Crusher Evo", brand: "Skullcandy", price: 14999, discount: 18, stock: 45, rating: 4.5, count: 620, isFeatured: false, description: "Adjustable Sensory Bass technology with Personal Sound audio customization via app." },
    { name: "AKG Y600NC", brand: "AKG", price: 18999, discount: 22, stock: 20, rating: 4.4, count: 130, isFeatured: false, description: "AKG reference sound tuning with active noise cancellation and auto-pause technology." },
    { name: "Soundcore Space Q45", brand: "Soundcore", price: 9999, discount: 15, stock: 55, rating: 4.6, count: 540, isFeatured: false, description: "Adaptive noise cancelling system reduces noise by up to 98% with 50-hour playback." }
  ],
  "Tablets": [
    { name: "iPad Air 11-inch (M2)", brand: "Apple", price: 59900, discount: 5, stock: 35, rating: 4.9, count: 580, isFeatured: true, description: "Powered by M2 chip with Liquid Retina display, landscape front camera, and Apple Pencil Pro." },
    { name: "Galaxy Tab S9 Ultra", brand: "Samsung", price: 104999, discount: 10, stock: 20, rating: 4.8, count: 320, isFeatured: true, description: "Massive 14.6-inch Dynamic AMOLED 2X screen with included S Pen and IP68 water resistance." },
    { name: "OnePlus Pad 2", brand: "OnePlus", price: 39999, discount: 12, stock: 40, rating: 4.6, count: 210, isFeatured: false, description: "12.1-inch 3K 144Hz display driven by Snapdragon 8 Gen 3 processor with 67W SUPERVOOC." },
    { name: "iPad Pro 13-inch (M4)", brand: "Apple", price: 129900, discount: 4, stock: 15, rating: 4.9, count: 420, isFeatured: true, description: "Breakthrough Ultra Retina XDR Ultra-thin display powered by next-gen Apple M4 chip." },
    { name: "Xiaomi Pad 6 Pro", brand: "Xiaomi", price: 29999, discount: 15, stock: 50, rating: 4.5, count: 360, isFeatured: false, description: "144Hz 2.8K display with Snapdragon 8+ Gen 1 chip, quad speakers, and 67W fast charging." },
    { name: "Lenovo Tab P12 Pro", brand: "Lenovo", price: 49999, discount: 14, stock: 25, rating: 4.4, count: 150, isFeatured: false, description: "12.6-inch 120Hz AMOLED panel with JBL quad speaker system and Precision Pen 3." },
    { name: "iPad mini (2024)", brand: "Apple", price: 49900, discount: 6, stock: 30, rating: 4.7, count: 280, isFeatured: false, description: "Ultra-portable 8.3-inch Liquid Retina display powered by A17 Pro chip with Apple Intelligence." },
    { name: "Pixel Tablet", brand: "Google", price: 44999, discount: 10, stock: 28, rating: 4.5, count: 190, isFeatured: false, description: "Includes Charging Speaker Dock to turn tablet into a smart home hub with Google Assistant." },
    { name: "Surface Go 4", brand: "Microsoft", price: 57999, discount: 8, stock: 22, rating: 4.3, count: 110, isFeatured: false, description: "2-in-1 Windows business tablet with 10.5-inch PixelSense touch display and Intel N200." },
    { name: "Redmi Pad Pro", brand: "Redmi", price: 22999, discount: 18, stock: 65, rating: 4.5, count: 490, isFeatured: false, description: "12.1-inch 2.5K 120Hz Eye-care display with Snapdragon 7s Gen 2 and 10000mAh battery." },
    { name: "Honor Pad 9", brand: "Honor", price: 21999, discount: 20, stock: 45, rating: 4.4, count: 230, isFeatured: false, description: "12.1-inch 2.5K display with 8-speaker surround sound system and matte metallic body." },
    { name: "Galaxy Tab S9 FE", brand: "Samsung", price: 34999, discount: 12, stock: 38, rating: 4.5, count: 310, isFeatured: false, description: "10.9-inch 90Hz display with S Pen in box, Exynos 1380 chip, and IP68 dust/water resistance." }
  ],
  "Accessories": [
    { name: "PowerCore 24K Power Bank", brand: "Anker", price: 9999, discount: 15, stock: 60, rating: 4.8, count: 820, isFeatured: true, description: "24000mAh power bank with 140W ultra-fast two-way PD charging and smart digital display." },
    { name: "MagSafe Charger", brand: "Apple", price: 4500, discount: 5, stock: 75, rating: 4.7, count: 910, isFeatured: true, description: "Official Apple wireless charger with perfectly aligned magnets for fast 15W charging." },
    { name: "Belkin 3-in-1 Charger", brand: "Belkin", price: 13999, discount: 10, stock: 30, rating: 4.6, count: 340, isFeatured: false, description: "Simultaneously charges iPhone, Apple Watch, and AirPods with Official 15W MagSafe tech." },
    { name: "T7 Shield 2TB Portable SSD", brand: "Samsung", price: 14999, discount: 12, stock: 45, rating: 4.9, count: 670, isFeatured: true, description: "Rugged portable SSD with up to 1,050 MB/s transfer speed and IP65 water/dust resistance." },
    { name: "MX Master 3S Mouse", brand: "Logitech", price: 10995, discount: 8, stock: 50, rating: 4.9, count: 1450, isFeatured: false, description: "Ergonomic wireless mouse with 8K DPI Darkfield tracking and MagSpeed electromagnetic scroll." },
    { name: "USB4 Multi-Port Adapter", brand: "Satechi", price: 12999, discount: 10, stock: 25, rating: 4.5, count: 180, isFeatured: false, description: "Next-gen USB4 hub with 8K HDMI 2.1, 2.5G Ethernet, USB-C 10Gbps data, and 100W PD." },
    { name: "Extreme PRO 128GB SD Card", brand: "SanDisk", price: 2499, discount: 20, stock: 100, rating: 4.8, count: 1200, isFeatured: false, description: "UHS-I SDXC memory card with shot speeds up to 140MB/s and transfer speeds up to 200MB/s." },
    { name: "AirTag (4 Pack)", brand: "Apple", price: 11900, discount: 5, stock: 80, rating: 4.8, count: 1100, isFeatured: false, description: "Keep track of keys, bags, and items in the Find My app with Precision Finding technology." },
    { name: "Nexode 100W GaN Charger", brand: "UGREEN", price: 4999, discount: 18, stock: 65, rating: 4.7, count: 520, isFeatured: false, description: "4-port GaN fast desktop wall charger for MacBook, iPhone, Galaxy, and USB-C devices." },
    { name: "MM350 PRO Desk Pad", brand: "CORSAIR", price: 1999, discount: 25, stock: 90, rating: 4.6, count: 430, isFeatured: false, description: "XL Extended 930mm x 400mm spill-proof and stain-resistant cloth gaming mouse pad." },
    { name: "MX Keys S Keyboard", brand: "Logitech", price: 12995, discount: 10, stock: 40, rating: 4.8, count: 780, isFeatured: false, description: "Low-profile wireless illuminated keyboard with smart backlighting and Smart Actions macros." },
    { name: "Elgato Stream Deck MK.2", brand: "Elgato", price: 13999, discount: 12, stock: 28, rating: 4.8, count: 390, isFeatured: false, description: "15 customizable LCD keys to control apps, tools, and platforms for live video streaming." }
  ]
};

async function seedDB() {
  console.log("Connecting to MongoDB database...");
  const mongoUri = process.env.MONGO_URL || process.env.MONGO_URI;

  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 8000 });
      console.log("Connected to Primary MongoDB successfully");
    } catch (err) {
      console.log("Primary Database connection failed:", err.message);
    }
  }

  if (mongoose.connection.readyState !== 1) {
    try {
      console.log("Connecting to local MongoDB fallback...");
      await mongoose.connect("mongodb://127.0.0.1:27017/gadget_ecommerce", { serverSelectionTimeoutMS: 5000 });
      console.log("Connected to local MongoDB successfully");
    } catch (localErr) {
      console.error("Local database connection failed too:", localErr.message);
      process.exit(1);
    }
  }

  try {
    // Clear existing collections to prevent duplicates
    console.log("Clearing existing Categories...");
    await Category.deleteMany({});
    console.log("Clearing existing Products...");
    await Product.deleteMany({});

    // Seed Categories
    console.log("Seeding Categories...");
    const createdCategories = await Category.insertMany(categoriesData);
    console.log(`Successfully seeded ${createdCategories.length} categories.`);

    // Build Products Array
    const allProductsToSeed = [];

    for (const catData of categoriesData) {
      const catName = catData.name;
      const items = productsByCategory[catName] || [];
      const imagesList = categoryImages[catName] || [];

      console.log(`Seeding ${items.length} products for category: ${catName}...`);

      items.forEach((item, index) => {
        const prodImages = [
          imagesList[index % imagesList.length],
          imagesList[(index + 1) % imagesList.length]
        ].filter(Boolean);

        allProductsToSeed.push({
          name: item.name,
          brand: item.brand,
          description: item.description,
          category: catName,
          price: item.price,
          discount: item.discount || 0,
          stock: item.stock || 20,
          specifications: {
            "Brand": item.brand,
            "Category": catName,
            "Warranty": "1 Year Manufacturer Warranty"
          },
          ratings: {
            average: item.rating || 4.5,
            count: item.count || 100
          },
          images: prodImages,
          isFeatured: !!item.isFeatured,
          isTrending: index < 3,
          isNewArrival: index < 2,
          status: "Active"
        });
      });
    }

    console.log(`Inserting total ${allProductsToSeed.length} products into MongoDB...`);
    const seededProducts = await Product.insertMany(allProductsToSeed);
    console.log(`Successfully seeded ${seededProducts.length} products! (12 per category across 6 categories) 🌱`);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding the database:", error);
    process.exit(1);
  }
}

seedDB();
