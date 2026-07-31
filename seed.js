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
    "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600&auto=format&fit=crop&q=80"
  ],
  "Laptops": [
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=80"
  ],
  "Smart Watches": [
    "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80"
  ],
  "Headphones": [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&auto=format&fit=crop&q=80"
  ],
  "Tablets": [
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=80"
  ],
  "Accessories": [
    "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1625805510657-3f309a4ad433?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1616440347437-b1c73416efc2?w=600&auto=format&fit=crop&q=80"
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
    { name: "iQOO 13", brand: "iQOO", price: 52999, discount: 12, stock: 38, rating: 4.6, count: 225, isFeatured: false, description: "Dedicated Q2 gaming chip with 2K 144Hz display and 6000mAh monster battery." },
    { name: "iPhone 16 Plus", brand: "Apple", price: 89900, discount: 6, stock: 30, rating: 4.8, count: 340, isFeatured: false, description: "6.7-inch Super Retina XDR display, A18 chip, and customizable Action Button." },
    { name: "Galaxy Z Fold 6", brand: "Samsung", price: 164999, discount: 8, stock: 15, rating: 4.8, count: 280, isFeatured: true, description: "Ultra-slim foldable smartphone with 7.6-inch Dynamic AMOLED 2X interior display." },
    { name: "Galaxy Z Flip 6", brand: "Samsung", price: 109999, discount: 10, stock: 22, rating: 4.7, count: 390, isFeatured: false, description: "Compact clamshell folding phone with FlexWindow AI features and 50MP camera." },
    { name: "Pixel 9", brand: "Google", price: 79999, discount: 12, stock: 40, rating: 4.6, count: 410, isFeatured: false, description: "Next-gen Tensor G4 chip, 50MP advanced dual rear cameras, and 24-hour battery." },
    { name: "OnePlus 12R", brand: "OnePlus", price: 39999, discount: 15, stock: 55, rating: 4.6, count: 620, isFeatured: false, description: "120Hz ProXDR display with Snapdragon 8 Gen 2 and 5500mAh high capacity battery." },
    { name: "Xiaomi 14 Ultra", brand: "Xiaomi", price: 99999, discount: 7, stock: 18, rating: 4.9, count: 190, isFeatured: false, description: "Quad-camera system engineered with Leica optical lenses and 1-inch main sensor." },
    { name: "POCO F6 Pro", brand: "POCO", price: 34999, discount: 20, stock: 70, rating: 4.5, count: 480, isFeatured: false, description: "WQHD+ 120Hz Flow AMOLED display with Snapdragon 8 Gen 2 and 120W HyperCharge." },
    { name: "Motorola Razr 50 Ultra", brand: "Motorola", price: 89999, discount: 10, stock: 25, rating: 4.7, count: 210, isFeatured: false, description: "Largest 4.0-inch external display flip phone with IPX8 water resistance and telephoto lens." },
    { name: "Honor Magic6 Pro", brand: "Honor", price: 89999, discount: 9, stock: 20, rating: 4.8, count: 175, isFeatured: false, description: "180MP Telephoto Falcon Camera system with silicon-carbon long-lasting battery." },
    { name: "Vivo V40 Pro", brand: "Vivo", price: 49999, discount: 14, stock: 45, rating: 4.5, count: 310, isFeatured: false, description: "ZEISS Multifocal Portrait 50MP camera setup with 5500mAh slim battery design." }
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
    { name: "Zenbook 14 OLED", brand: "ASUS", price: 92999, discount: 10, stock: 35, rating: 4.6, count: 180, isFeatured: false, description: "Ultra-portable 1.2kg laptop featuring 3K 120Hz OLED screen and AMD Ryzen 7 8840HS." },
    { name: "MacBook Air M2", brand: "Apple", price: 99900, discount: 8, stock: 35, rating: 4.8, count: 850, isFeatured: false, description: "13.6-inch Liquid Retina display, thin fanless design, M2 chip with 18-hour battery." },
    { name: "Alienware m18 R2", brand: "Dell", price: 349999, discount: 6, stock: 8, rating: 4.9, count: 110, isFeatured: true, description: "18-inch desktop replacement laptop with Intel Core i9 14900HX and RTX 4090 GPU." },
    { name: "Yoga Slim 7i Aura", brand: "Lenovo", price: 109999, discount: 12, stock: 24, rating: 4.7, count: 165, isFeatured: false, description: "Intel Core Ultra Series 2 AI powered ultrabook with PureSight 120Hz OLED display." },
    { name: "Omen 16", brand: "HP", price: 134999, discount: 15, stock: 30, rating: 4.6, count: 280, isFeatured: false, description: "QHD 240Hz gaming laptop with AMD Ryzen 7 7840HS, RTX 4070, and Tempest Cooling." },
    { name: "TUF Gaming A15", brand: "ASUS", price: 84999, discount: 18, stock: 50, rating: 4.5, count: 520, isFeatured: false, description: "Military-grade durable gaming laptop with FHD 144Hz screen and RTX 4060 graphics." },
    { name: "Swift Go 14 OLED", brand: "Acer", price: 69999, discount: 14, stock: 40, rating: 4.6, count: 310, isFeatured: false, description: "2.8K 90Hz OLED touch panel with Intel Core Ultra 5 and 1440p QHD webcam." },
    { name: "Raider GE78 HX", brand: "MSI", price: 279999, discount: 8, stock: 10, rating: 4.8, count: 140, isFeatured: false, description: "Mystic light bar gaming rig with QHD+ 240Hz screen, Intel Core i9, and RTX 4080." },
    { name: "Galaxy Book4 Pro 360", brand: "Samsung", price: 163999, discount: 10, stock: 18, rating: 4.7, count: 190, isFeatured: false, description: "16-inch 3K Dynamic AMOLED 2X touch 360 convertible with S Pen included." },
    { name: "Razer Blade 14", brand: "Razer", price: 229999, discount: 5, stock: 12, rating: 4.8, count: 175, isFeatured: false, description: "Ultra-compact 14-inch QHD+ 240Hz gaming ultrabook with AMD Ryzen 9 8945HS." },
    { name: "ThinkPad X1 Carbon Gen 12", brand: "Lenovo", price: 179999, discount: 9, stock: 15, rating: 4.9, count: 230, isFeatured: false, description: "Legendary business laptop with carbon fiber chassis, 2.8K OLED screen, and Intel Core Ultra 7." }
  ],
  "Smart Watches": [
    { name: "Apple Watch Series 10", brand: "Apple", price: 46900, discount: 6, stock: 45, rating: 4.9, count: 720, isFeatured: true, description: "Thinnest Apple Watch ever with largest display, sleep apnea detection, and fast charging." },
    { name: "Galaxy Watch 7", brand: "Samsung", price: 32999, discount: 12, stock: 50, rating: 4.7, count: 480, isFeatured: true, description: "Powered by 3nm processor with BioActive sensor, dual-frequency GPS, and Energy Score." },
    { name: "Noise ColorFit Pro 5", brand: "Noise", price: 3999, discount: 25, stock: 90, rating: 4.3, count: 1200, isFeatured: false, description: "1.96-inch AMOLED display with SOS calling, Rapid Charge, and 100+ sports modes." },
    { name: "Garmin Fenix 8", brand: "Garmin", price: 84999, discount: 5, stock: 14, rating: 4.9, count: 210, isFeatured: true, description: "Multisport GPS watch with leakproof buttons, AMOLED display, and LED flashlight." },
    { name: "Pixel Watch 3", brand: "Google", price: 39999, discount: 8, stock: 28, rating: 4.6, count: 190, isFeatured: false, description: "Actua AMOLED 2000-nit display with advanced Fitbit cardio load and readiness tracking." },
    { name: "Fitbit Charge 6", brand: "Fitbit", price: 14999, discount: 10, stock: 35, rating: 4.4, count: 340, isFeatured: false, description: "Advanced fitness tracker with YouTube Music controls, Google Maps, and ECG sensor." },
    { name: "Amazfit GTR 4", brand: "Amazfit", price: 16999, discount: 15, stock: 40, rating: 4.5, count: 410, isFeatured: false, description: "Dual-band circular polarized GPS antenna with 14-day battery life and HD AMOLED display." },
    { name: "Apple Watch Ultra 2", brand: "Apple", price: 89900, discount: 4, stock: 15, rating: 4.9, count: 530, isFeatured: false, description: "Rugged titanium casing, 3000 nits display, precision dual-frequency GPS, and 36h battery." },
    { name: "OnePlus Watch 2", brand: "OnePlus", price: 24999, discount: 10, stock: 30, rating: 4.6, count: 270, isFeatured: false, description: "Dual-Engine Architecture with Wear OS 4 and up to 100 hours of battery life in Smart Mode." },
    { name: "CMF Watch Pro 2", brand: "CMF", price: 4999, discount: 15, stock: 75, rating: 4.4, count: 560, isFeatured: false, description: "Interchangeable bezel design with 1.32-inch auto-brightness AMOLED and Bluetooth calls." },
    { name: "boAt Lunar Oasis", brand: "boAt", price: 3299, discount: 30, stock: 85, rating: 4.2, count: 890, isFeatured: false, description: "1.43-inch AMOLED display with Crest OS+, turn-by-turn navigation, and DIY watch face studio." },
    { name: "Fossil Gen 6", brand: "Fossil", price: 22999, discount: 20, stock: 25, rating: 4.3, count: 160, isFeatured: false, description: "Classic stainless steel smartwatch with Qualcomm Snapdragon Wear 4100+ and SpO2 sensor." },
    { name: "Apple Watch SE (2nd Gen)", brand: "Apple", price: 29900, discount: 7, stock: 60, rating: 4.7, count: 950, isFeatured: false, description: "Essential health and safety features including Crash Detection and Heart Rate alerts." },
    { name: "Galaxy Watch FE", brand: "Samsung", price: 19999, discount: 15, stock: 45, rating: 4.5, count: 320, isFeatured: false, description: "Stylish aluminum body with Sapphire Crystal glass, body composition analysis, and ECG." },
    { name: "Garmin Forerunner 965", brand: "Garmin", price: 67990, discount: 5, stock: 16, rating: 4.9, count: 240, isFeatured: false, description: "Premium triathlon GPS watch with vibrant AMOLED touch display and full-color mapping." },
    { name: "Amazfit Active Edge", brand: "Amazfit", price: 12999, discount: 18, stock: 50, rating: 4.5, count: 290, isFeatured: false, description: "Dual-tone rugged smartwatch with 10 ATM water resistance and AI fitness coaching." },
    { name: "OnePlus Watch 2R", brand: "OnePlus", price: 17999, discount: 12, stock: 35, rating: 4.6, count: 210, isFeatured: false, description: "Lightweight aluminum edition with Snapdragon W5 architecture and 12-day battery life." },
    { name: "Noise Halo Plus", brand: "Noise", price: 4499, discount: 25, stock: 80, rating: 4.3, count: 680, isFeatured: false, description: "Metallic build premium smartwatch with 1.46-inch Super AMOLED screen and BT calling." },
    { name: "boAt Wave Call 2", brand: "boAt", price: 2499, discount: 35, stock: 100, rating: 4.2, count: 1400, isFeatured: false, description: "1.83-inch HD display with Bluetooth calling, live cricket scores, and 700+ active modes." },
    { name: "Fitbit Sense 2", brand: "Fitbit", price: 24999, discount: 10, stock: 25, rating: 4.4, count: 290, isFeatured: false, description: "All-day stress tracking watch with continuous cEDA sensor, ECG, and sleep profile insights." },
    { name: "Suunto Race S", brand: "Suunto", price: 39999, discount: 8, stock: 12, rating: 4.8, count: 130, isFeatured: false, description: "High-definition AMOLED sports watch with free offline maps and HRV recovery measurement." },
    { name: "Fire-Boltt Invincible Plus", brand: "Fire-Boltt", price: 4999, discount: 20, stock: 70, rating: 4.4, count: 810, isFeatured: false, description: "1.43-inch AMOLED display, 4GB internal storage for TWS connection, and 300+ sports modes." }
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
    { name: "Soundcore Space Q45", brand: "Soundcore", price: 9999, discount: 15, stock: 55, rating: 4.6, count: 540, isFeatured: false, description: "Adaptive noise cancelling system reduces noise by up to 98% with 50-hour playback." },
    { name: "AirPods Max", brand: "Apple", price: 59900, discount: 5, stock: 18, rating: 4.9, count: 890, isFeatured: false, description: "Apple-designed dynamic driver, active noise cancellation, transparency mode, and spatial audio." },
    { name: "Sony WF-1000XM5 TWS", brand: "Sony", price: 24990, discount: 12, stock: 40, rating: 4.8, count: 670, isFeatured: false, description: "Best noise-canceling earbuds with Dynamic Driver X and dual proprietary processors." },
    { name: "Bose Ultra Open Earbuds", brand: "Bose", price: 25900, discount: 8, stock: 25, rating: 4.7, count: 310, isFeatured: false, description: "Cuff-like fit design allowing full open-ear awareness with Bose Immersive Audio." },
    { name: "Sennheiser Accentum Plus", brand: "Sennheiser", price: 15990, discount: 15, stock: 35, rating: 4.6, count: 240, isFeatured: false, description: "50-hour battery life with hybrid adaptive ANC and quick charge 10-min for 5h playback." },
    { name: "JBL Live 770NC", brand: "JBL", price: 12999, discount: 18, stock: 50, rating: 4.5, count: 480, isFeatured: false, description: "Over-ear wireless headphones featuring JBL Spatial Sound and Personi-Fi 2.0 sound." },
    { name: "Nothing Ear (a)", brand: "Nothing", price: 7999, discount: 20, stock: 60, rating: 4.6, count: 720, isFeatured: false, description: "Vibrant yellow design with 45dB Smart ANC, 11mm ceramic driver, and ChatGPT integration." },
    { name: "OnePlus Buds Pro 3", brand: "OnePlus", price: 11999, discount: 14, stock: 45, rating: 4.7, count: 510, isFeatured: false, description: "Dual drivers tuned by Dynaudio, real-time adaptive ANC up to 50dB, and spatial audio." },
    { name: "boAt Nirvana Ion", brand: "boAt", price: 2299, discount: 30, stock: 110, rating: 4.3, count: 1800, isFeatured: false, description: "Unmatched 120 hours total playback TWS earbuds with HiFi DSP sound & dual EQ modes." },
    { name: "Soundcore Liberty 4 NC", brand: "Soundcore", price: 7999, discount: 15, stock: 65, rating: 4.6, count: 640, isFeatured: false, description: "Reduces noise by up to 98.5% with Hi-Res wireless audio and LDAC technology." },
    { name: "Marshall Motif II A.N.C.", brand: "Marshall", price: 19999, discount: 10, stock: 22, rating: 4.6, count: 290, isFeatured: false, description: "Compact true wireless earbuds with signature Marshall sound and 30 hours of playtime." }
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
    { name: "Galaxy Tab S9 FE", brand: "Samsung", price: 34999, discount: 12, stock: 38, rating: 4.5, count: 310, isFeatured: false, description: "10.9-inch 90Hz display with S Pen in box, Exynos 1380 chip, and IP68 dust/water resistance." },
    { name: "iPad 10th Gen", brand: "Apple", price: 34900, discount: 8, stock: 50, rating: 4.7, count: 1100, isFeatured: false, description: "10.9-inch Liquid Retina display with A14 Bionic chip, landscape 12MP Ultra Wide camera." },
    { name: "Galaxy Tab S9 FE+", brand: "Samsung", price: 46999, discount: 10, stock: 28, rating: 4.6, count: 260, isFeatured: false, description: "Large 12.4-inch 90Hz screen with S Pen, dual rear cameras, and 10,090mAh battery." },
    { name: "Lenovo Tab M11", brand: "Lenovo", price: 17999, discount: 20, stock: 60, rating: 4.3, count: 390, isFeatured: false, description: "11-inch 90Hz FHD screen with Dolby Atmos quad speakers and Lenovo Tab Pen." },
    { name: "Xiaomi Pad 6", brand: "Xiaomi", price: 24999, discount: 16, stock: 55, rating: 4.6, count: 820, isFeatured: false, description: "11-inch 144Hz 2.8K display driven by Snapdragon 870 with quad speaker audio." },
    { name: "OnePlus Pad Go", brand: "OnePlus", price: 21999, discount: 12, stock: 45, rating: 4.5, count: 430, isFeatured: false, description: "11.35-inch 2.4K 7:5 ReadFit display with Dolby Atmos quad speakers and 8000mAh battery." },
    { name: "realme Pad 2", brand: "realme", price: 19999, discount: 18, stock: 50, rating: 4.4, count: 370, isFeatured: false, description: "11.5-inch 120Hz 2K display with Helio G99 gaming processor and 33W SUPERVOOC charging." },
    { name: "Honor Pad X9", brand: "Honor", price: 14999, discount: 25, stock: 70, rating: 4.4, count: 560, isFeatured: false, description: "11.5-inch 120Hz 2K display with 6 surround speakers and unibody metal body." },
    { name: "Amazon Fire HD 10", brand: "Amazon", price: 12999, discount: 15, stock: 65, rating: 4.2, count: 740, isFeatured: false, description: "10.1-inch 1080p Full HD screen with octa-core processor for streaming, books, and casual apps." },
    { name: "iPad Air 13-inch (M2)", brand: "Apple", price: 79900, discount: 5, stock: 20, rating: 4.9, count: 350, isFeatured: false, description: "Expanded 13-inch Liquid Retina display with M2 chip, 128GB base storage, and Wi-Fi 6E." },
    { name: "Galaxy Tab A9+", brand: "Samsung", price: 20999, discount: 14, stock: 50, rating: 4.5, count: 680, isFeatured: false, description: "11.0-inch 90Hz display with Qualcomm Snapdragon 695 and Samsung DeX support." }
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
    { name: "Elgato Stream Deck MK.2", brand: "Elgato", price: 13999, discount: 12, stock: 28, rating: 4.8, count: 390, isFeatured: false, description: "15 customizable LCD keys to control apps, tools, and platforms for live video streaming." },
    { name: "Keychron K2 Pro Mechanical Keyboard", brand: "Keychron", price: 9999, discount: 10, stock: 35, rating: 4.8, count: 540, isFeatured: false, description: "QMK/VIA wireless custom mechanical keyboard with hot-swappable Keychron K Pro switches." },
    { name: "Anker 737 Power Bank", brand: "Anker", price: 13999, discount: 12, stock: 40, rating: 4.9, count: 760, isFeatured: false, description: "PowerCore 24K with Power Delivery 3.1 ultra-powerful 140W output and smart digital display." },
    { name: "SanDisk Extreme PRO 1TB SSD", brand: "SanDisk", price: 9499, discount: 15, stock: 55, rating: 4.8, count: 830, isFeatured: false, description: "NVMe solid state performance with up to 2000MB/s read/write speeds in a forged aluminum chassis." },
    { name: "MX Keys Mini Keyboard", brand: "Logitech", price: 9995, discount: 8, stock: 45, rating: 4.8, count: 910, isFeatured: false, description: "Minimalist wireless illuminated keyboard with smart dictation key and mic mute." },
    { name: "DeathAdder V3 Pro Mouse", brand: "Razer", price: 13999, discount: 10, stock: 30, rating: 4.9, count: 620, isFeatured: false, description: "Ultra-lightweight 63g ergonomic esports wireless mouse with Focus Pro 30K Optical Sensor." },
    { name: "Belkin BoostCharge Pro Power Bank", brand: "Belkin", price: 7999, discount: 14, stock: 50, rating: 4.6, count: 410, isFeatured: false, description: "10000mAh magnetic wireless power bank for iPhone with pass-through charging." },
    { name: "Apple Pencil Pro", brand: "Apple", price: 11900, discount: 5, stock: 65, rating: 4.9, count: 730, isFeatured: false, description: "Advanced stylus with squeeze gesture, barrel roll rotation, haptic feedback, and Find My." },
    { name: "Nexode 140W GaN Fast Charger", brand: "UGREEN", price: 7999, discount: 15, stock: 40, rating: 4.7, count: 350, isFeatured: false, description: "3-port GaN wall charger with PD 3.1 supporting full 140W charging for MacBook Pro 16." },
    { name: "CalDigit TS4 Thunderbolt 4 Dock", brand: "CalDigit", price: 38999, discount: 5, stock: 15, rating: 4.9, count: 210, isFeatured: false, description: "Ultimate workstation dock with 18 ports of connectivity and 98W laptop power delivery." },
    { name: "Samsung T9 4TB Portable SSD", brand: "Samsung", price: 29999, discount: 10, stock: 20, rating: 4.9, count: 180, isFeatured: false, description: "USB 3.2 Gen 2x2 sequential read/write speeds up to 2000 MB/s with thermal protection." }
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
          isTrending: index < 4,
          isNewArrival: index < 3,
          status: "Active"
        });
      });
    }

    console.log(`Inserting total ${allProductsToSeed.length} products into MongoDB...`);
    const seededProducts = await Product.insertMany(allProductsToSeed);
    console.log(`Successfully seeded ${seededProducts.length} products! (22 per category across 6 categories = 132 products total) 🌱`);

    process.exit(0);
  } catch (error) {
    console.error("Error seeding the database:", error);
    process.exit(1);
  }
}

seedDB();
