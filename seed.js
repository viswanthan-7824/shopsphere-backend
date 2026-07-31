const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./Models/product");
const Category = require("./Models/category");

const categoriesData = [
  { name: "Smartphones", description: "Flagship and budget friendly mobile devices" },
  { name: "Laptops", description: "High performance laptops for gaming, work, and study" },
  { name: "Tablets", description: "Portable touch-screen computers for entertainment and work" },
  { name: "Smart Watches", description: "Wearables for tracking health, fitness, and notifications" },
  { name: "Headphones", description: "Over-ear and on-ear wireless audio solutions" },
  { name: "Earbuds", description: "Compact true wireless stereo earbuds" },
  { name: "Cameras", description: "Mirrorless, action, and digital cameras for creators" },
  { name: "Gaming", description: "Consoles, controllers, mice, and gaming peripherals" },
  { name: "Accessories", description: "Cables, power banks, chargers, and storage drives" },
  { name: "Smart Home", description: "Lights, speakers, cameras, and hubs for home automation" }
];

const brands = {
  "Smartphones": ["Apple", "Samsung", "Google", "OnePlus", "Nothing", "Xiaomi", "Motorola", "Asus", "Sony", "Vivo", "Realme", "iQOO"],
  "Laptops": ["Apple", "Dell", "Lenovo", "ASUS", "HP", "Razer", "Microsoft", "LG", "Acer", "MSI", "Samsung", "Gigabyte"],
  "Tablets": ["Apple", "Samsung", "OnePlus", "Xiaomi", "Lenovo", "Amazon", "Google", "Microsoft", "Redmi", "Huawei", "Honor", "Nokia"],
  "Smart Watches": ["Apple", "Samsung", "Noise", "Garmin", "Google", "Fitbit", "Amazfit", "OnePlus", "CMF", "boAt", "Fossil", "Suunto"],
  "Headphones": ["Sony", "Bose", "boAt", "Sennheiser", "JBL", "Audio-Technica", "Marshall", "Beats", "Bowers & Wilkins", "Shure", "Skullcandy", "AKG", "Jabra", "Soundcore", "Philips"],
  "Earbuds": ["Apple", "Sony", "OnePlus", "Samsung", "Nothing", "Google", "Sennheiser", "Jabra", "Soundcore", "JBL", "boAt", "Realme", "CMF", "Beats", "Bose", "Marshall"],
  "Cameras": ["Sony", "GoPro", "Canon", "Fujifilm", "Nikon", "DJI", "Panasonic", "Olympus"],
  "Gaming": ["Razer", "Logitech", "SteelSeries", "Sony", "ASUS", "Valve", "Xbox", "Nintendo", "Corsair", "HyperX", "Astro", "Thrustmaster", "MSI", "EVGA"],
  "Accessories": ["Anker", "Apple", "Belkin", "Samsung", "Logitech", "Satechi", "SanDisk", "UGREEN", "CORSAIR", "Native Union", "Spigen", "Elgato", "Seagate", "Twelve South", "HyperX"],
  "Smart Home": ["Philips Hue", "Amazon", "Google", "Apple", "Ring", "TP-Link", "Eufy", "Ecobee", "Wyze", "August", "Nanoleaf", "Yeelight", "BroadLink", "SwitchBot"]
};

const images = {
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
  "Tablets": [
    "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1589739900243-4b52cd9b104e?w=600&auto=format&fit=crop&q=80"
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
  "Earbuds": [
    "https://images.unsplash.com/photo-1588449668338-d1517824e482?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80"
  ],
  "Cameras": [
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80"
  ],
  "Gaming": [
    "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80"
  ],
  "Accessories": [
    "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1625805510657-3f309a4ad433?w=600&auto=format&fit=crop&q=80"
  ],
  "Smart Home": [
    "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?w=600&auto=format&fit=crop&q=80"
  ]
};

const productsData = {
  "Smartphones": [
    { name: "iPhone 16 Pro Max", brand: "Apple", price: 144900, specs: { display: "6.9-inch OLED", processor: "A18 Pro", storage: "256GB" } },
    { name: "Galaxy S25 Ultra", brand: "Samsung", price: 129999, specs: { display: "6.8-inch Dynamic AMOLED", processor: "Snapdragon 8 Gen 4", storage: "256GB" } },
    { name: "Pixel 9 Pro", brand: "Google", price: 109999, specs: { display: "6.3-inch LTPO OLED", processor: "Tensor G4", storage: "256GB" } },
    { name: "OnePlus 13", brand: "OnePlus", price: 69999, specs: { display: "6.82-inch AMOLED", processor: "Snapdragon 8 Gen 4", storage: "512GB" } },
    { name: "Nothing Phone (3)", brand: "Nothing", price: 42999, specs: { display: "6.7-inch LTPO OLED", processor: "Snapdragon 8s Gen 3", storage: "256GB" } },
    { name: "Xiaomi 15 Pro", brand: "Xiaomi", price: 64999, specs: { display: "6.73-inch AMOLED", processor: "Snapdragon 8 Gen 4", storage: "256GB" } },
    { name: "Edge 50 Ultra", brand: "Motorola", price: 54999, specs: { display: "6.7-inch pOLED", processor: "Snapdragon 8s Gen 3", storage: "512GB" } },
    { name: "ROG Phone 9", brand: "Asus", price: 79999, specs: { display: "6.78-inch AMOLED 165Hz", processor: "Snapdragon 8 Gen 4", storage: "512GB" } },
    { name: "Xperia 1 VI", brand: "Sony", price: 114999, specs: { display: "6.5-inch OLED", processor: "Snapdragon 8 Gen 3", storage: "256GB" } },
    { name: "iPhone 16", brand: "Apple", price: 79900, specs: { display: "6.1-inch OLED", processor: "A18", storage: "128GB" } },
    { name: "Galaxy S25", brand: "Samsung", price: 74999, specs: { display: "6.2-inch AMOLED", processor: "Exynos 2500", storage: "128GB" } },
    { name: "Pixel 9", brand: "Google", price: 79999, specs: { display: "6.3-inch OLED", processor: "Tensor G4", storage: "128GB" } },
    { name: "OnePlus 13R", brand: "OnePlus", price: 39999, specs: { display: "6.78-inch AMOLED", processor: "Snapdragon 8 Gen 3", storage: "128GB" } },
    { name: "Phone (2a) Plus", brand: "Nothing", price: 27999, specs: { display: "6.7-inch AMOLED", processor: "Dimensity 7350 Pro", storage: "256GB" } },
    { name: "Vivo X100 Pro", brand: "Vivo", price: 89999, specs: { display: "6.78-inch AMOLED", processor: "Dimensity 9300", storage: "512GB" } },
    { name: "Realme GT 6", brand: "Realme", price: 40999, specs: { display: "6.78-inch AMOLED", processor: "Snapdragon 8s Gen 3", storage: "256GB" } },
    { name: "iQOO 13", brand: "iQOO", price: 52999, specs: { display: "6.82-inch AMOLED", processor: "Snapdragon 8 Gen 4", storage: "256GB" } },
    { name: "Galaxy Z Fold 6", brand: "Samsung", price: 164999, specs: { display: "7.6-inch Foldable Dynamic AMOLED", processor: "Snapdragon 8 Gen 3", storage: "512GB" } },
    { name: "iPhone 15 Pro", brand: "Apple", price: 119900, specs: { display: "6.1-inch OLED", processor: "A17 Pro", storage: "128GB" } },
    { name: "Pixel 8a", brand: "Google", price: 52999, specs: { display: "6.1-inch OLED", processor: "Tensor G3", storage: "128GB" } }
  ],
  "Laptops": [
    { name: "MacBook Air M3", brand: "Apple", price: 114900, specs: { display: "13.6-inch Liquid Retina", processor: "Apple M3", ram: "8GB", storage: "256GB SSD" } },
    { name: "XPS 13 OLED", brand: "Dell", price: 139999, specs: { display: "13.4-inch 3K+ Touch OLED", processor: "Intel Core Ultra 7", ram: "16GB", storage: "512GB SSD" } },
    { name: "Legion 7i Pro", brand: "Lenovo", price: 189999, specs: { display: "16-inch WQXGA 240Hz", processor: "Intel Core i9", ram: "32GB", storage: "1TB SSD" } },
    { name: "Vivobook S 15 OLED", brand: "ASUS", price: 79999, specs: { display: "15.6-inch 3K 120Hz OLED", processor: "Snapdragon X Elite", ram: "16GB", storage: "1TB SSD" } },
    { name: "Spectre x360", brand: "HP", price: 129999, specs: { display: "14-inch OLED Touch 2-in-1", processor: "Intel Core Ultra 7", ram: "16GB", storage: "1TB SSD" } },
    { name: "ThinkPad X1 Carbon Gen 12", brand: "Lenovo", price: 169999, specs: { display: "14-inch WUXGA IPS", processor: "Intel Core Ultra 7", ram: "16GB", storage: "512GB SSD" } },
    { name: "Blade 16", brand: "Razer", price: 289999, specs: { display: "16-inch Dual-Mode Mini-LED", processor: "Intel Core i9", ram: "32GB", storage: "1TB SSD" } },
    { name: "Surface Laptop 7", brand: "Microsoft", price: 99999, specs: { display: "13.8-inch PixelSense Touch", processor: "Snapdragon X Plus", ram: "16GB", storage: "256GB SSD" } },
    { name: "Gram 16 Pro", brand: "LG", price: 114999, specs: { display: "16-inch WQXGA IPS", processor: "Intel Core Ultra 5", ram: "16GB", storage: "512GB SSD" } },
    { name: "Predator Helios 16", brand: "Acer", price: 149999, specs: { display: "16-inch WQXGA 240Hz", processor: "Intel Core i7", ram: "16GB", storage: "1TB SSD" } },
    { name: "ROG Zephyrus G16", brand: "ASUS", price: 219999, specs: { display: "16-inch 2.5K 240Hz OLED", processor: "Intel Core Ultra 9", ram: "32GB", storage: "1TB SSD" } },
    { name: "MacBook Pro 14 M3 Pro", brand: "Apple", price: 199900, specs: { display: "14.2-inch Liquid Retina XDR", processor: "Apple M3 Pro", ram: "18GB", storage: "512GB SSD" } },
    { name: "Inspiron 14 Plus", brand: "Dell", price: 84999, specs: { display: "14-inch 2.2K IPS", processor: "Intel Core Ultra 7", ram: "16GB", storage: "1TB SSD" } },
    { name: "HP Envy x360 14", brand: "HP", price: 74999, specs: { display: "14-inch FHD Touch 2-in-1", processor: "AMD Ryzen 7", ram: "16GB", storage: "512GB SSD" } },
    { name: "MSI Raider GE78 HX", brand: "MSI", price: 254999, specs: { display: "17-inch QHD+ 240Hz", processor: "Intel Core i9", ram: "32GB", storage: "2TB SSD" } },
    { name: "Yoga Book 9i Dual Screen", brand: "Lenovo", price: 224999, specs: { display: "Dual 13.3-inch OLED Touch", processor: "Intel Core Ultra 7", ram: "32GB", storage: "1TB SSD" } },
    { name: "Galaxy Book 4 Pro", brand: "Samsung", price: 139999, specs: { display: "14-inch Dynamic AMOLED 3K Touch", processor: "Intel Core Ultra 7", ram: "16GB", storage: "512GB SSD" } },
    { name: "Swift Go 14", brand: "Acer", price: 59999, specs: { display: "14-inch 2.8K OLED", processor: "Intel Core Ultra 5", ram: "16GB", storage: "512GB SSD" } },
    { name: "Zenbook 14 OLED", brand: "ASUS", price: 92999, specs: { display: "14-inch 3K 120Hz OLED", processor: "AMD Ryzen 7", ram: "16GB", storage: "1TB SSD" } },
    { name: "AORUS 16X", brand: "Gigabyte", price: 134999, specs: { display: "16-inch WQXGA 165Hz", processor: "Intel Core i7", ram: "16GB", storage: "1TB SSD" } }
  ],
  "Tablets": [
    { name: "iPad Air 11-inch (M2)", brand: "Apple", price: 59900, specs: { display: "11-inch Liquid Retina", processor: "Apple M2", storage: "128GB" } },
    { name: "Galaxy Tab S9 Ultra", brand: "Samsung", price: 104999, specs: { display: "14.6-inch Dynamic AMOLED", processor: "Snapdragon 8 Gen 2", storage: "256GB" } },
    { name: "OnePlus Pad 2", brand: "OnePlus", price: 39999, specs: { display: "12.1-inch 3K LCD 144Hz", processor: "Snapdragon 8 Gen 3", storage: "128GB" } },
    { name: "iPad Pro 13-inch (M4)", brand: "Apple", price: 129900, specs: { display: "13-inch Tandem OLED", processor: "Apple M4", storage: "256GB" } },
    { name: "Xiaomi Pad 6 Pro", brand: "Xiaomi", price: 29999, specs: { display: "11-inch LCD 144Hz", processor: "Snapdragon 8+ Gen 1", storage: "256GB" } },
    { name: "Tab P12 Pro", brand: "Lenovo", price: 49999, specs: { display: "12.6-inch AMOLED 120Hz", processor: "Snapdragon 870", storage: "128GB" } },
    { name: "Fire HD 10 (2024)", brand: "Amazon", price: 12999, specs: { display: "10.1-inch FHD", processor: "Octa-core 2.0GHz", storage: "64GB" } },
    { name: "iPad mini (2024)", brand: "Apple", price: 49900, specs: { display: "8.3-inch Liquid Retina", processor: "A17 Pro", storage: "128GB" } },
    { name: "Pixel Tablet", brand: "Google", price: 44999, specs: { display: "10.95-inch LCD", processor: "Tensor G2", storage: "128GB" } },
    { name: "Surface Go 4", brand: "Microsoft", price: 57999, specs: { display: "10.5-inch PixelSense Touch", processor: "Intel N200", storage: "64GB UFS" } },
    { name: "Galaxy Tab A9+", brand: "Samsung", price: 19999, specs: { display: "11-inch LCD 90Hz", processor: "Snapdragon 695", storage: "64GB" } },
    { name: "Tab M10 5G", brand: "Lenovo", price: 21999, specs: { display: "10.6-inch LCD 90Hz", processor: "Snapdragon 695", storage: "128GB" } },
    { name: "OnePlus Pad Go", brand: "OnePlus", price: 19999, specs: { display: "11.35-inch 2.4K LCD", processor: "Helio G99", storage: "128GB" } },
    { name: "Redmi Pad Pro", brand: "Redmi", price: 22999, specs: { display: "12.1-inch 2.5K 120Hz LCD", processor: "Snapdragon 7s Gen 2", storage: "128GB" } },
    { name: "MatePad Pro 12.2", brand: "Huawei", price: 74999, specs: { display: "12.2-inch Tandem OLED", processor: "Kirin 9010W", storage: "256GB" } },
    { name: "Honor Pad 9", brand: "Honor", price: 21999, specs: { display: "12.1-inch 2.5K LCD", processor: "Snapdragon 6 Gen 1", storage: "256GB" } },
    { name: "Nokia T21", brand: "Nokia", price: 16999, specs: { display: "10.4-inch 2K LCD", processor: "Unisoc T612", storage: "64GB" } },
    { name: "Fire Max 11", brand: "Amazon", price: 19999, specs: { display: "11-inch LCD", processor: "Octa-core 2.2GHz", storage: "128GB" } },
    { name: "Galaxy Tab S9 FE", brand: "Samsung", price: 34999, specs: { display: "10.9-inch LCD 90Hz", processor: "Exynos 1380", storage: "128GB" } },
    { name: "iPad (10th Gen)", brand: "Apple", price: 39900, specs: { display: "10.9-inch Liquid Retina", processor: "A14 Bionic", storage: "64GB" } }
  ],
  "Smart Watches": [
    { name: "Watch Series 10", brand: "Apple", price: 46900, specs: { size: "46mm", display: "Always-On Wide-angle OLED", os: "watchOS" } },
    { name: "Galaxy Watch 7", brand: "Samsung", price: 32999, specs: { size: "44mm", display: "Super AMOLED", os: "WearOS" } },
    { name: "ColorFit Pro 5", brand: "Noise", price: 3999, specs: { size: "1.96-inch", display: "AMOLED", battery: "Up to 7 days" } },
    { name: "Fenix 8", brand: "Garmin", price: 84999, specs: { size: "47mm", display: "AMOLED", battery: "Up to 16 days" } },
    { name: "Pixel Watch 3", brand: "Google", price: 39999, specs: { size: "45mm", display: "Actua AMOLED 1-60Hz", os: "WearOS" } },
    { name: "Fitbit Charge 6", brand: "Fitbit", price: 14999, specs: { size: "Standard tracker", display: "AMOLED", battery: "Up to 7 days" } },
    { name: "Amazfit GTR 4", brand: "Amazfit", price: 16999, specs: { size: "46mm", display: "AMOLED", battery: "Up to 14 days" } },
    { name: "Watch Ultra 2", brand: "Apple", price: 89900, specs: { size: "49mm Titanium", display: "3000 nits Always-On OLED", battery: "Up to 36 hours" } },
    { name: "OnePlus Watch 2", brand: "OnePlus", price: 24999, specs: { size: "47mm", display: "AMOLED", battery: "Up to 100 hours" } },
    { name: "Watch Pro 2", brand: "CMF", price: 4999, specs: { size: "1.32-inch", display: "AMOLED", battery: "Up to 11 days" } },
    { name: "Noise Halo Plus", brand: "Noise", price: 4499, specs: { size: "1.43-inch", display: "AMOLED", battery: "Up to 7 days" } },
    { name: "boAt Lunar Oasis", brand: "boAt", price: 3299, specs: { size: "1.43-inch", display: "AMOLED", battery: "Up to 7 days" } },
    { name: "Fossil Gen 6", brand: "Fossil", price: 22999, specs: { size: "44mm", display: "AMOLED", os: "WearOS" } },
    { name: "Garmin Venu 3", brand: "Garmin", price: 44999, specs: { size: "45mm", display: "AMOLED", battery: "Up to 14 days" } },
    { name: "Fitbit Versa 4", brand: "Fitbit", price: 20499, specs: { size: "Standard Smartwatch", display: "AMOLED", battery: "Up to 6 days" } },
    { name: "Amazfit Active", brand: "Amazfit", price: 12999, specs: { size: "1.75-inch", display: "AMOLED", battery: "Up to 14 days" } },
    { name: "Galaxy Watch Ultra", brand: "Samsung", price: 59999, specs: { size: "47mm Titanium", display: "3000 nits AMOLED", battery: "Up to 100 hours" } },
    { name: "Watch SE (2nd Gen)", brand: "Apple", price: 29900, specs: { size: "44mm", display: "Retina LTPO OLED", os: "watchOS" } },
    { name: "Garmin Forerunner 265", brand: "Garmin", price: 42999, specs: { size: "46mm", display: "AMOLED", battery: "Up to 13 days" } },
    { name: "Suunto Race S", brand: "Suunto", price: 32999, specs: { size: "45mm", display: "AMOLED", battery: "Up to 9 days" } }
  ],
  "Headphones": [
    { name: "WH-1000XM5", brand: "Sony", price: 29990, specs: { type: "Over-ear", connection: "Bluetooth 5.2", ANC: "Yes", battery: "Up to 30 hours" } },
    { name: "QuietComfort Ultra", brand: "Bose", price: 35900, specs: { type: "Over-ear", connection: "Bluetooth 5.3", ANC: "Yes", battery: "Up to 24 hours" } },
    { name: "Rockerz 450", brand: "boAt", price: 1499, specs: { type: "On-ear", connection: "Bluetooth 5.0", ANC: "No", battery: "Up to 15 hours" } },
    { name: "Momentum 4 Wireless", brand: "Sennheiser", price: 29990, specs: { type: "Over-ear", connection: "Bluetooth 5.2", ANC: "Yes", battery: "Up to 60 hours" } },
    { name: "Tune 770NC", brand: "JBL", price: 5999, specs: { type: "Over-ear", connection: "Bluetooth 5.3", ANC: "Yes", battery: "Up to 70 hours" } },
    { name: "ATH-M50xBT2 Wireless", brand: "Audio-Technica", price: 19999, specs: { type: "Over-ear", connection: "Bluetooth 5.0", ANC: "No", battery: "Up to 50 hours" } },
    { name: "Monitor II A.N.C.", brand: "Marshall", price: 24999, specs: { type: "Over-ear", connection: "Bluetooth 5.0", ANC: "Yes", battery: "Up to 30 hours" } },
    { name: "Beats Studio Pro", brand: "Beats", price: 29900, specs: { type: "Over-ear", connection: "Bluetooth 5.3", ANC: "Yes", battery: "Up to 40 hours" } },
    { name: "Px7 S2e", brand: "Bowers & Wilkins", price: 37999, specs: { type: "Over-ear", connection: "Bluetooth 5.2", ANC: "Yes", battery: "Up to 30 hours" } },
    { name: "AONIC 50 Gen 2", brand: "Shure", price: 32999, specs: { type: "Over-ear", connection: "Bluetooth 5.1", ANC: "Yes", battery: "Up to 45 hours" } },
    { name: "Crusher Evo", brand: "Skullcandy", price: 14999, specs: { type: "Over-ear", connection: "Bluetooth 5.0", ANC: "No (Adjustable Haptic Bass)", battery: "Up to 40 hours" } },
    { name: "Y600NC Wireless", brand: "AKG", price: 18999, specs: { type: "Over-ear", connection: "Bluetooth 5.0", ANC: "Yes", battery: "Up to 25 hours" } },
    { name: "Elite 85h", brand: "Jabra", price: 21999, specs: { type: "Over-ear", connection: "Bluetooth 5.0", ANC: "SmartSound ANC", battery: "Up to 36 hours" } },
    { name: "WH-CH720N", brand: "Sony", price: 9990, specs: { type: "Over-ear", connection: "Bluetooth 5.2", ANC: "Yes", battery: "Up to 35 hours" } },
    { name: "Nirvana 751 ANC", brand: "boAt", price: 3999, specs: { type: "Over-ear", connection: "Bluetooth 5.0", ANC: "Yes", battery: "Up to 65 hours" } },
    { name: "Space Q45", brand: "Soundcore", price: 9999, specs: { type: "Over-ear", connection: "Bluetooth 5.3", ANC: "Yes", battery: "Up to 50 hours" } },
    { name: "H4205 Wireless On-ear", brand: "Philips", price: 2999, specs: { type: "On-ear", connection: "Bluetooth 5.0", ANC: "No", battery: "Up to 29 hours" } },
    { name: "HD 450BT", brand: "Sennheiser", price: 8999, specs: { type: "Over-ear", connection: "Bluetooth 5.0", ANC: "Yes", battery: "Up to 30 hours" } },
    { name: "Live 660NC", brand: "JBL", price: 9999, specs: { type: "Over-ear", connection: "Bluetooth 5.0", ANC: "Yes", battery: "Up to 40 hours" } },
    { name: "Beats Solo 4", brand: "Beats", price: 18900, specs: { type: "On-ear", connection: "Bluetooth 5.3", ANC: "No", battery: "Up to 50 hours" } }
  ],
  "Earbuds": [
    { name: "AirPods Pro (2nd Gen)", brand: "Apple", price: 24900, specs: { type: "In-ear", chip: "H2 Chip", ANC: "Yes", battery: "Up to 6 hours" } },
    { name: "WF-1000XM5 Earbuds", brand: "Sony", price: 19990, specs: { type: "In-ear", chip: "Integrated Processor V2", ANC: "Yes", battery: "Up to 8 hours" } },
    { name: "Buds 3", brand: "OnePlus", price: 5499, specs: { type: "In-ear", driver: "Dual Dynamic Drivers", ANC: "Yes", battery: "Up to 10 hours" } },
    { name: "Galaxy Buds3 Pro", brand: "Samsung", price: 19999, specs: { type: "In-ear", driver: "Dual-way Coaxial Driver", ANC: "Yes", battery: "Up to 6 hours" } },
    { name: "Ear (a)", brand: "Nothing", price: 7999, specs: { type: "In-ear", driver: "11mm Dynamic", ANC: "Yes", battery: "Up to 9.5 hours" } },
    { name: "Pixel Buds Pro 2", brand: "Google", price: 22999, specs: { type: "In-ear", chip: "Tensor A1", ANC: "Yes", battery: "Up to 8 hours" } },
    { name: "Momentum True Wireless 4", brand: "Sennheiser", price: 24990, specs: { type: "In-ear", driver: "7mm Dynamic", ANC: "Yes", battery: "Up to 7.5 hours" } },
    { name: "Elite 10", brand: "Jabra", price: 18999, specs: { type: "In-ear", sound: "Dolby Atmos Spatial Sound", ANC: "Yes", battery: "Up to 6 hours" } },
    { name: "Liberty 4 NC", brand: "Soundcore", price: 7999, specs: { type: "In-ear", reduction: "98.5% Noise Reduction", ANC: "Yes", battery: "Up to 10 hours" } },
    { name: "Tour Pro 2", brand: "JBL", price: 18999, specs: { type: "In-ear", feature: "Smart Charging Case with Display", ANC: "Yes", battery: "Up to 10 hours" } },
    { name: "Airdopes 141", brand: "boAt", price: 1299, specs: { type: "In-ear", latency: "80ms Low Latency", ANC: "No", battery: "Up to 6 hours" } },
    { name: "Buds Air 6 Pro", brand: "Realme", price: 4999, specs: { type: "In-ear", driver: "Dual Coaxial Drivers", ANC: "Yes", battery: "Up to 7.5 hours" } },
    { name: "CMF Buds", brand: "CMF", price: 2499, specs: { type: "In-ear", driver: "12.4mm Bio-fiber", ANC: "Yes", battery: "Up to 8 hours" } },
    { name: "LinkBuds S", brand: "Sony", price: 12990, specs: { type: "In-ear", weight: "4.8g super light", ANC: "Yes", battery: "Up to 6 hours" } },
    { name: "Beats Fit Pro", brand: "Beats", price: 19900, specs: { type: "In-ear with wingtips", chip: "Apple H1 Chip", ANC: "Yes", battery: "Up to 6 hours" } },
    { name: "QuietComfort Ultra Earbuds", brand: "Bose", price: 23900, specs: { type: "In-ear", sound: "Bose Immersive Spatial Audio", ANC: "Yes", battery: "Up to 6 hours" } },
    { name: "Nord Buds 3 Pro", brand: "OnePlus", price: 3299, specs: { type: "In-ear", driver: "12.4mm Titanized Driver", ANC: "Yes", battery: "Up to 12 hours" } },
    { name: "Motif II A.N.C.", brand: "Marshall", price: 19999, specs: { type: "In-ear", design: "Marshall Vintage design", ANC: "Yes", battery: "Up to 6 hours" } },
    { name: "Elite 8 Active Gen 2", brand: "Jabra", price: 19999, specs: { type: "In-ear Military-grade", resistance: "IP68 dust/waterproof", ANC: "Yes", battery: "Up to 8 hours" } },
    { name: "Nirvana Ion", brand: "boAt", price: 2299, specs: { type: "In-ear", features: "Dual EQ modes", ANC: "No", battery: "Up to 24 hours (Single charge)" } }
  ],
  "Cameras": [
    { name: "Alpha 7 IV Mirrorless", brand: "Sony", price: 219990, specs: { resolution: "33 MP", sensor: "Full-frame CMOS", video: "4K 60p 10-bit", lens: "Body Only" } },
    { name: "HERO13 Black", brand: "GoPro", price: 39990, specs: { resolution: "27.6 MP", stabilization: "HyperSmooth 6.0", video: "5.3K 60p", waterproof: "Up to 33ft" } },
    { name: "EOS R50", brand: "Canon", price: 69999, specs: { resolution: "24.2 MP", sensor: "APS-C CMOS", video: "4K 30p uncropped", focus: "Dual Pixel AF II" } },
    { name: "X-T5 Mirrorless", brand: "Fujifilm", price: 169999, specs: { resolution: "40.2 MP", sensor: "APS-C X-Trans HR", video: "6.2K 30p", design: "Vintage Dial Control" } },
    { name: "Z6 III Mirrorless", brand: "Nikon", price: 209999, specs: { resolution: "24.5 MP", sensor: "Partially-Stacked CMOS", video: "6K 60p RAW", viewfinder: "4000 nits EVF" } },
    { name: "Osmo Action 5 Pro", brand: "DJI", price: 34900, specs: { resolution: "40 MP", stabilization: "RockSteady 3.0", display: "Dual OLED screens", battery: "Up to 4 hours" } },
    { name: "Lumix S5 II", brand: "Panasonic", price: 174900, specs: { resolution: "24.2 MP", sensor: "Full-frame Phase Hybrid AF", video: "6K 30p", stabilization: "Dual I.S. 2" } },
    { name: "Insta360 X4 360 Camera", brand: "Insta360", price: 54900, specs: { resolution: "72 MP 360 Photos", stabilization: "FlowState Stabilization", video: "8K 30p 360", waterproof: "Up to 33ft" } },
    { name: "EOS R6 II Mirrorless", brand: "Canon", price: 229999, specs: { resolution: "24.2 MP", sensor: "Full-frame CMOS", video: "4K 60p oversampled", stabilization: "In-Body Image Stabilizer" } },
    { name: "ZV-E10 II Vlog Camera", brand: "Sony", price: 74990, specs: { resolution: "26.0 MP", sensor: "APS-C Exmor R", video: "4K 60p", microphone: "Intelligent 3-Capsule Mic" } },
    { name: "Nikon Z fc", brand: "Nikon", price: 84999, specs: { resolution: "20.9 MP", sensor: "APS-C CMOS", video: "4K 30p", design: "Classic Retro styling" } },
    { name: "Fujifilm X100VI", brand: "Fujifilm", price: 179999, specs: { resolution: "40.2 MP", lens: "Fixed 23mm F2 Lens", stabilization: "6.0-stops IBIS", viewfinder: "Hybrid OVF/EVF" } },
    { name: "Osmo Pocket 3", brand: "DJI", price: 53900, specs: { resolution: "9.4 MP", sensor: "1-inch CMOS", video: "4K 120p", stabilization: "3-Axis Mechanical Gimbal" } },
    { name: "OM-D E-M10 Mark IV", brand: "Olympus", price: 59999, specs: { resolution: "20.3 MP", sensor: "Micro Four Thirds", video: "4K 30p", weight: "383g Compact design" } },
    { name: "GoPro HERO12 Black", brand: "GoPro", price: 34990, specs: { resolution: "27 MP", stabilization: "HyperSmooth 6.0", video: "5.3K 60p", audio: "Bluetooth audio support" } },
    { name: "PowerShot G7 X Mark III", brand: "Canon", price: 62999, specs: { resolution: "20.1 MP", sensor: "1-inch Stacked CMOS", video: "4K 30p", feature: "YouTube Live Streaming ready" } },
    { name: "RX100 VII Premium Compact", brand: "Sony", price: 99990, specs: { resolution: "20.1 MP", lens: "24-200mm Zoom Lens", sensor: "1.0-type stacked CMOS", focus: "0.02s Real-time Eye AF" } },
    { name: "Lumix G100 Vlog", brand: "Panasonic", price: 49999, specs: { resolution: "20.3 MP", sensor: "Micro Four Thirds", video: "4K 30p", audio: "OZO Audio by Nokia" } },
    { name: "Nikon Z5 Mirrorless", brand: "Nikon", price: 99999, specs: { resolution: "24.3 MP", sensor: "Full-frame CMOS", stabilization: "5-axis VR Image Stabilizer", card: "Dual SD card slots" } },
    { name: "EOS R100", brand: "Canon", price: 39999, specs: { resolution: "24.1 MP", sensor: "APS-C CMOS", video: "4K 24p", focus: "Dual Pixel CMOS AF" } }
  ],
  "Gaming": [
    { name: "DeathAdder V3 Pro", brand: "Razer", price: 13999, specs: { type: "Wireless Mouse", weight: "63g Ultra-lightweight", sensor: "Focus Pro 30K Optical" } },
    { name: "G Pro X Superlight 2", brand: "Logitech", price: 15995, specs: { type: "Wireless Mouse", weight: "60g", switches: "LIGHTFORCE Hybrid" } },
    { name: "Apex Pro TKL Keyboard", brand: "SteelSeries", price: 18999, specs: { type: "Wired Keyboard", switches: "OmniPoint 2.0 Adjustable", display: "OLED Smart Display" } },
    { name: "PlayStation DualSense", brand: "Sony", price: 5999, specs: { type: "Wireless Controller", feedback: "Haptic Feedback & Adaptive Triggers", console: "PS5 / PC" } },
    { name: "ROG Ally X Handheld", brand: "ASUS", price: 79990, specs: { type: "Handheld PC Console", screen: "7-inch 120Hz FHD Touch", processor: "AMD Ryzen Z1 Extreme", storage: "1TB SSD" } },
    { name: "Steam Deck OLED 512GB", brand: "Valve", price: 59999, specs: { type: "Handheld Console", screen: "7.4-inch 90Hz OLED Touch", OS: "SteamOS", storage: "512GB NVMe SSD" } },
    { name: "Xbox Elite Series 2", brand: "Xbox", price: 15990, specs: { type: "Wireless Controller", thumbsticks: "Adjustable-tension thumbsticks", battery: "Up to 40 hours rechargeable" } },
    { name: "Switch OLED Console", brand: "Nintendo", price: 29999, specs: { type: "Hybrid Console", screen: "7.0-inch OLED display", controllers: "Detachable Joy-Con", storage: "64GB Internal" } },
    { name: "K70 MAX Keyboard", brand: "Corsair", price: 19999, specs: { type: "Wired Keyboard", switches: "CORSAIR MGX Magnetic Adjustable", material: "Aluminum Frame" } },
    { name: "Huntsman V3 Pro TKL", brand: "Razer", price: 21999, specs: { type: "Wired Keyboard", switches: "Razer Analog Optical Gen-2", features: "Rapid Trigger & Quick adjustments" } },
    { name: "G502 X LIGHTSPEED Mouse", brand: "Logitech", price: 13995, specs: { type: "Wireless Mouse", sensor: "HERO 25K Sensor", buttons: "13 programmable controls" } },
    { name: "Cloud III Wireless", brand: "HyperX", price: 13999, specs: { type: "Gaming Headset", audio: "DTS Headphone:X Spatial Audio", battery: "Up to 120 hours" } },
    { name: "BlackShark V2 Pro (2024)", brand: "Razer", price: 19999, specs: { type: "Wireless Esports Headset", microphone: "Super Wideband Mic", audio: "50mm TriForce Titanium Drivers" } },
    { name: "Arctis Nova 7 Wireless", brand: "SteelSeries", price: 17999, specs: { type: "Gaming Headset", connection: "Simultaneous 2.4GHz & Bluetooth", battery: "38-Hour Battery Life" } },
    { name: "A50 X Wireless Headset", brand: "Astro", price: 39999, specs: { type: "Gaming Headset with Base Station", connection: "PLAYSYNC HDMI 2.1 Audio Switching", audio: "PRO-G GRAPHENE Drivers" } },
    { name: "Scimitar Elite Wireless MMO", brand: "Corsair", price: 12999, specs: { type: "Wireless MMO Mouse", sideButtons: "12 Key Slider control panel", sensor: "MARKSMAN 26K DPI" } },
    { name: "T300 RS GT Edition Wheel", brand: "Thrustmaster", price: 39999, specs: { type: "Racing Wheel and Pedals", forceFeedback: "Dual-belt brushless motor", angle: "Adjustable 1080-degree rotation" } },
    { name: "Force GC30 V2 Controller", brand: "MSI", price: 3299, specs: { type: "Wireless/Wired Controller", triggers: "Improved analog triggers", motors: "Dual vibration motors" } },
    { name: "Z15 Mechanical Keyboard", brand: "EVGA", price: 4999, specs: { type: "Wired Keyboard", switches: "Kailh Speed Bronze (Clicky)", rate: "True 4000Hz polling rate" } },
    { name: "ROG Harpe Ace Aim Lab", brand: "ASUS", price: 11999, specs: { type: "Wireless Gaming Mouse", weight: "54g Ultra-lightweight", software: "Aim Lab Settings Optimizer" } }
  ],
  "Accessories": [
    { name: "PowerCore 24K Power Bank", brand: "Anker", price: 9999, specs: { capacity: "24,000 mAh", output: "140W Ultra-fast charging", ports: "2 USB-C, 1 USB-A" } },
    { name: "MagSafe Charger", brand: "Apple", price: 4500, specs: { connection: "Integrated USB-C", output: "Up to 15W wireless", alignment: "Magnetic attachment" } },
    { name: "Belkin 3-in-1 Charger", brand: "Belkin", price: 13999, specs: { support: "iPhone, Apple Watch, AirPods", standard: "MagSafe 15W fast charge", design: "Premium Tree stand design" } },
    { name: "T7 Shield 2TB Portable SSD", brand: "Samsung", price: 14999, specs: { capacity: "2 TB", readSpeed: "Up to 1050 MB/s", resistance: "IP65 dust & water resistant" } },
    { name: "MX Master 3S Mouse", brand: "Logitech", price: 10995, specs: { type: "Ergonomic Office Mouse", sensor: "8K DPI Darkfield glass sensor", wheel: "MagSpeed Electromagnetic scroll" } },
    { name: "USB4 Multi-Port Adapter", brand: "Satechi", price: 12999, specs: { ports: "HDMI 2.1 (8K), 2.5G Ethernet, USB-C Data", technology: "Next-gen USB4", passThrough: "100W Power Delivery" } },
    { name: "Extreme PRO 128GB SD Card", brand: "SanDisk", price: 2499, specs: { capacity: "128 GB", speed: "Up to 200MB/s (UHS-I)", class: "V30 / U3 / C10 for 4K video" } },
    { name: "AirTag (4 Pack)", brand: "Apple", price: 11900, specs: { type: "Item Trackers", network: "Apple Find My network", battery: "CR2032 user-replaceable" } },
    { name: "Nexode 100W Charger", brand: "UGREEN", price: 4999, specs: { technology: "GaN Fast Charger", ports: "3 USB-C, 1 USB-A", protection: "Thermal Guard safety system" } },
    { name: "MM350 PRO Gaming Pad", brand: "CORSAIR", price: 1999, specs: { dimensions: "930mm x 400mm XL Extended", surface: "Spill-proof and stain-resistant", thickness: "4mm plush rubber" } },
    { name: "MX Keys S Keyboard", brand: "Logitech", price: 12995, specs: { type: "Premium Slim Keyboard", backlighting: "Smart proximity backlighting", layout: "Full size keys" } },
    { name: "Belt Cable XL 10ft", brand: "Native Union", price: 3499, specs: { length: "10 feet (3 meters)", connector: "USB-C to USB-C", durability: "Reinforced nylon braiding" } },
    { name: "ArcField Wireless Charger", brand: "Spigen", price: 1999, specs: { output: "Up to 15W wireless", certification: "Qi certified", alignment: "Anti-slip rubber pad" } },
    { name: "Stream Deck MK.2", brand: "Elgato", price: 13999, specs: { interface: "15 customizable LCD keys", software: "Direct app integrations", stand: "Adjustable desktop stand" } },
    { name: "7-in-1 USB-C Hub", brand: "Anker", price: 3499, specs: { ports: "HDMI 4K, 2 USB-A, SD/microSD, USB-C Power Delivery", output: "85W Pass-through charging" } },
    { name: "Expansion 2TB External HDD", brand: "Seagate", price: 5999, specs: { capacity: "2 TB", interface: "USB 3.0 drag-and-drop", backup: "Seagate Toolkit backup software" } },
    { name: "PRO Ultimate MicroSD 256GB", brand: "Samsung", price: 3199, specs: { capacity: "256 GB", readSpeed: "Up to 200MB/s", class: "A2 / V30 for App execution & 4K" } },
    { name: "Curve Stand for MacBook", brand: "Twelve South", price: 4499, specs: { material: "Matte Black aluminum unibody", design: "Elevates screen 6 inches", compatibility: "All laptops 11-17 inches" } },
    { name: "SoloCast USB Microphone", brand: "HyperX", price: 3999, specs: { pattern: "Cardioid polar pattern", sensor: "Tap-to-Mute sensor with LED", resolution: "24-bit/96kHz high resolution" } },
    { name: "Dual Vertical Stand", brand: "Satechi", price: 3999, specs: { capacity: "Holds two laptops/tablets vertically", material: "Premium solid space aluminum", space: "Saves valuable desktop space" } }
  ],
  "Smart Home": [
    { name: "Hue Color Starter Kit", brand: "Philips Hue", price: 14999, specs: { contents: "3 Bulbs + 1 Hue Bridge", connection: "Zigbee & Bluetooth", color: "16 million colors + warm-to-cool white" } },
    { name: "Echo Dot (5th Gen)", brand: "Amazon", price: 5499, specs: { type: "Smart Speaker", assistant: "Alexa built-in", sensors: "Temperature and motion sensors" } },
    { name: "Nest Hub (2nd Gen)", brand: "Google", price: 7999, specs: { display: "7-inch touchscreen smart display", assistant: "Google Assistant", sleep: "Sleep Sensing technology" } },
    { name: "HomePod mini", brand: "Apple", price: 9900, specs: { type: "Smart Speaker", assistant: "Siri built-in", audio: "360-degree room-filling audio" } },
    { name: "Ring Video Doorbell 4", brand: "Ring", price: 17999, specs: { resolution: "1080p HD video", battery: "Rechargeable quick-release battery pack", security: "Color Pre-Roll video previews" } },
    { name: "Kasa Smart Wi-Fi Plug (4pk)", brand: "TP-Link", price: 2999, specs: { contents: "4 Smart Plugs", connection: "Wi-Fi 2.4GHz", compatibility: "Alexa, Google Assistant, SmartThings" } },
    { name: "RoboVac L35 Hybrid", brand: "Eufy", price: 27999, specs: { type: "Robot Vacuum & Mop", suction: "3200 Pa ultra suction", navigation: "iPath Laser Navigation (LiDAR)" } },
    { name: "Smart Thermostat Premium", brand: "Ecobee", price: 22999, specs: { sensor: "Includes SmartSensor", integration: "Alexa, Google Assistant, Apple HomeKit", material: "Sleek glass face & metal body" } },
    { name: "Wyze Cam v4", brand: "Wyze", price: 3499, specs: { resolution: "2.5K QHD resolution", storage: "MicroSD slot & Cloud storage", vision: "Color Night Vision" } },
    { name: "August Smart Lock (4th Gen)", brand: "August", price: 19999, specs: { type: "Smart Lock", connection: "Built-in Wi-Fi (No bridge needed)", keys: "Uses existing deadbolt and keys" } },
    { name: "Nest Cam (Battery)", brand: "Google", price: 14999, specs: { resolution: "1080p HDR video", power: "Battery powered rechargeable", alerts: "Intelligent alerts (people, animals, vehicles)" } },
    { name: "Shapes Hexagons Starter Kit", brand: "Nanoleaf", price: 15999, specs: { contents: "7 Hexagon Light Panels", integration: "Rhythm Music Visualizer & Screen Mirror", controls: "Touch-sensitive modular panels" } },
    { name: "Smart LED Bulb", brand: "Yeelight", price: 1499, specs: { connection: "Wi-Fi 2.4GHz (No hub required)", color: "16 million colors", power: "8.5W low energy" } },
    { name: "Echo Show 8 (3rd Gen)", brand: "Amazon", price: 12999, specs: { display: "8-inch HD touch screen", camera: "13 MP auto-framing camera", audio: "Spatial Audio speakers" } },
    { name: "Tapo Smart Light Strip", brand: "TP-Link", price: 1999, specs: { length: "5 meters (16.4 feet)", color: "RGBIC multi-color zoning", coating: "PU coating protection" } },
    { name: "Philips Hue Bridge", brand: "Philips Hue", price: 4999, specs: { capacity: "Controls up to 50 Hue lights", technology: "Zigbee smart home network protocol", voice: "Works with all major voice assistants" } },
    { name: "Floodlight Cam Wired Plus", brand: "Ring", price: 16999, specs: { resolution: "1080p HD video", light: "2000 lumens motion-activated LED", siren: "105dB security siren" } },
    { name: "Solo OutdoorCam C22", brand: "eufy", price: 5499, specs: { resolution: "2K resolution", cost: "No monthly fees (local storage)", waterproof: "IP67 weather resistant" } },
    { name: "Curtain Motor U Rail 2", brand: "SwitchBot", price: 7999, specs: { type: "Curtain automation motor", compatibility: "U-Rail type curtain tracks", battery: "Rechargeable battery (solar option)" } },
    { name: "RM4 Mini Smart Remote", brand: "BroadLink", price: 1999, specs: { signal: "360-degree IR infrared control", database: "50,000+ IR codes built-in", sensor: "Optional temp & humidity sensor cable" } }
  ]
};

async function seedDB() {
  try {
    console.log("Connecting to Primary MongoDB Database...");
    await mongoose.connect(process.env.MONGO_URL, { serverSelectionTimeoutMS: 3000 });
    console.log("Connected to Primary MongoDB successfully");
  } catch (err) {
    console.log("Primary Database connection failed. Falling back to local Database...");
    try {
      await mongoose.connect("mongodb://127.0.0.1:27017/gadget_ecommerce");
      console.log("Connected to local MongoDB successfully");
    } catch (localErr) {
      console.error("Local database connection failed too. Exiting seed.", localErr);
      process.exit(1);
    }
  }

  try {
    // Clear existing collections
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

    for (const category of categoriesData) {
      const catName = category.name;
      const productsForCategory = productsData[catName];
      const catImages = images[catName] || [];

      if (!productsForCategory || productsForCategory.length === 0) {
        console.warn(`No products listed to seed for category: ${catName}`);
        continue;
      }

      console.log(`Generating 20 products for category: ${catName}...`);

      for (let i = 0; i < 20; i++) {
        // Retrieve product template or cycle to pad to exactly 20 products
        const template = productsForCategory[i % productsForCategory.length];
        
        // Add variations if cycling templates so they remain unique in name/price
        let productName = template.name;
        let productPrice = template.price;
        if (i >= productsForCategory.length) {
          const cycleNumber = Math.floor(i / productsForCategory.length) + 1;
          productName = `${template.name} (Gen ${cycleNumber + 1})`;
          productPrice = Math.round(template.price * (1 + 0.05 * cycleNumber));
        }

        // Ratings variations
        const ratingAvg = parseFloat((4.0 + Math.random() * 0.9).toFixed(1));
        const ratingCount = Math.floor(50 + Math.random() * 2450);

        // Stock variation
        const stockCount = Math.floor(5 + Math.random() * 95);

        // Images mapping
        const productImages = [
          catImages[i % catImages.length],
          catImages[(i + 1) % catImages.length]
        ].filter(Boolean);

        // Flags variations
        const isFeatured = i === 0 || i === 5;
        const isTrending = i === 1 || i === 8;
        const isNewArrival = i === 2 || i === 12;

        const description = `This premium ${productName} by ${template.brand} represents the peak of modern ${catName.toLowerCase()} technology. Designed with high-quality components and optimized for user convenience, it delivers outstanding value and reliable day-to-day operation.`;

        allProductsToSeed.push({
          name: productName,
          brand: template.brand,
          description: description,
          category: catName,
          price: productPrice,
          discount: Math.floor(Math.random() * 25), // 0 to 24% discount
          stock: stockCount,
          specifications: template.specs,
          ratings: {
            average: ratingAvg,
            count: ratingCount
          },
          images: productImages,
          isFeatured: isFeatured,
          isTrending: isTrending,
          isNewArrival: isNewArrival,
          status: "Active"
        });
      }
    }

    console.log(`Saving ${allProductsToSeed.length} products to database...`);
    const seededProducts = await Product.insertMany(allProductsToSeed);
    console.log(`Successfully seeded ${seededProducts.length} products total (20 per segment).`);

    console.log("Database Seeding Completed Successfully! 🌱");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding the database:", error);
    process.exit(1);
  }
}

seedDB();
