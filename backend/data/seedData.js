// Programmatic generation of 100 fake products across 5 categories
const categories = {
  Smartphones: [
    {
      brand: "Apple", items: [
        { name: "iPhone 15 128GB", desc: "6.1 inch Super Retina XDR display, A16 Bionic chip, 48MP camera", img: "https://m.media-amazon.com/images/I/71657TiFeHL._SX679_.jpg", base: 72999 },
        { name: "iPhone 15 Pro Max 256GB", desc: "6.7 inch display, A17 Pro chip, Titanium design, 5x optical zoom", img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400", base: 159900 },
        { name: "iPhone 14 128GB", desc: "6.1 inch display, A15 Bionic chip, Dual camera system", img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400", base: 59999 },
        { name: "iPhone SE 2022 64GB", desc: "4.7 inch Retina HD, A15 Bionic, Touch ID", img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400", base: 39999 },
      ]
    },
    {
      brand: "Samsung", items: [
        { name: "Samsung Galaxy S24 Ultra 256GB", desc: "6.8 inch QHD+ AMOLED, Snapdragon 8 Gen 3, 200MP camera, S Pen", img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400", base: 129999 },
        { name: "Samsung Galaxy S24 128GB", desc: "6.2 inch FHD+ AMOLED, Snapdragon 8 Gen 3, 50MP triple camera", img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400", base: 74999 },
        { name: "Samsung Galaxy A55 5G 128GB", desc: "6.6 inch Super AMOLED, Exynos 1480, 50MP OIS camera", img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400", base: 29999 },
        { name: "Samsung Galaxy Z Flip5 256GB", desc: "6.7 inch foldable AMOLED, Snapdragon 8 Gen 2, Flex Mode", img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400", base: 99999 },
      ]
    },
    {
      brand: "OnePlus", items: [
        { name: "OnePlus 12 256GB", desc: "6.82 inch 2K AMOLED, Snapdragon 8 Gen 3, Hasselblad camera", img: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400", base: 64999 },
        { name: "OnePlus Nord CE4 128GB", desc: "6.67 inch AMOLED, Snapdragon 7 Gen 3, 100W charging", img: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400", base: 24999 },
      ]
    },
    {
      brand: "Google", items: [
        { name: "Google Pixel 8 Pro 128GB", desc: "6.7 inch LTPO OLED, Tensor G3, AI photography, 7 years updates", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400", base: 84999 },
        { name: "Google Pixel 8a 128GB", desc: "6.1 inch OLED, Tensor G3, AI features, IP67", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400", base: 47999 },
      ]
    },
    {
      brand: "Xiaomi", items: [
        { name: "Xiaomi 14 Ultra 512GB", desc: "6.73 inch 2K AMOLED, Snapdragon 8 Gen 3, Leica optics", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400", base: 89999 },
        { name: "Redmi Note 13 Pro Plus 256GB", desc: "6.67 inch 1.5K AMOLED, Dimensity 7200, 200MP camera", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400", base: 29999 },
        { name: "Poco F6 Pro 256GB", desc: "6.67 inch 2K AMOLED, Snapdragon 8s Gen 3, 120W HyperCharge", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400", base: 34999 },
        { name: "Xiaomi 14 256GB", desc: "6.36 inch AMOLED, Snapdragon 8 Gen 3, Leica camera", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400", base: 69999 },
      ]
    },
    {
      brand: "Vivo", items: [
        { name: "Vivo X100 Pro 256GB", desc: "6.78 inch 2K AMOLED, Dimensity 9300, ZEISS optics", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400", base: 79999 },
        { name: "Vivo V30 Pro 128GB", desc: "6.78 inch 3D curved AMOLED, Dimensity 8200, ZEISS portrait", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400", base: 39999 },
      ]
    },
  ],
  Laptops: [
    {
      brand: "Apple", items: [
        { name: "MacBook Air M3 13-inch 8GB/256GB", desc: "13.6 inch Liquid Retina, M3 chip, 18hr battery, fanless design", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400", base: 114900 },
        { name: "MacBook Pro M3 Pro 14-inch 18GB/512GB", desc: "14.2 inch Liquid Retina XDR, M3 Pro chip, 17hr battery", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400", base: 199900 },
        { name: "MacBook Air M2 15-inch 8GB/256GB", desc: "15.3 inch Liquid Retina, M2 chip, 18hr battery", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400", base: 134900 },
      ]
    },
    {
      brand: "Dell", items: [
        { name: "Dell XPS 15 i7/16GB/512GB", desc: "15.6 inch 3.5K OLED, Intel Core i7-13700H, NVIDIA RTX 4050", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 149990 },
        { name: "Dell Inspiron 15 i5/8GB/512GB", desc: "15.6 inch FHD, Intel Core i5-1335U, anti-glare display", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 54990 },
        { name: "Dell G15 Gaming i7/16GB/512GB", desc: "15.6 inch FHD 120Hz, Intel i7-13650HX, RTX 4060", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 94990 },
      ]
    },
    {
      brand: "HP", items: [
        { name: "HP Pavilion 15 i5/16GB/512GB", desc: "15.6 inch FHD IPS, Intel Core i5-1340P, B&O audio", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 64999 },
        { name: "HP Spectre x360 14 i7/16GB/1TB", desc: "14 inch 2.8K OLED touch, Intel Core i7, 360 convertible", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 139999 },
        { name: "HP Victus 16 Gaming Ryzen 7/16GB/512GB", desc: "16.1 inch FHD 144Hz, Ryzen 7 7840HS, RTX 4060", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 89999 },
      ]
    },
    {
      brand: "Lenovo", items: [
        { name: "Lenovo IdeaPad Slim 5 i5/16GB/512GB", desc: "14 inch 2.8K OLED, Intel Core i5-13500H, slim metal body", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 67999 },
        { name: "Lenovo ThinkPad X1 Carbon Gen 11 i7/16GB/512GB", desc: "14 inch 2.8K OLED, Intel i7-1365U, MIL-STD tested", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 154999 },
        { name: "Lenovo Legion Pro 5 i9/32GB/1TB", desc: "16 inch WQXGA 240Hz, Intel i9-14900HX, RTX 4070", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 174999 },
      ]
    },
    {
      brand: "ASUS", items: [
        { name: "ASUS ROG Strix G16 i7/16GB/1TB", desc: "16 inch FHD 165Hz, Intel i7-13650HX, RTX 4060", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 109999 },
        { name: "ASUS VivoBook 15 Ryzen 5/8GB/512GB", desc: "15.6 inch FHD, AMD Ryzen 5 7530U, lightweight", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 47999 },
        { name: "ASUS ZenBook 14 OLED i7/16GB/512GB", desc: "14 inch 2.8K OLED, Intel Core i7-1360P, ultra thin", img: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=400", base: 89999 },
      ]
    },
  ],
  Headphones: [
    {
      brand: "Sony", items: [
        { name: "Sony WH-1000XM5 Wireless", desc: "Industry leading ANC, 30hr battery, multipoint, LDAC", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 26990 },
        { name: "Sony WF-1000XM5 Earbuds", desc: "Truly wireless ANC earbuds, LDAC, 24hr total battery", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 19990 },
        { name: "Sony WH-CH720N Wireless", desc: "Lightweight ANC headphones, 35hr battery, multipoint", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 9990 },
      ]
    },
    {
      brand: "Apple", items: [
        { name: "Apple AirPods Pro 2nd Gen USB-C", desc: "Active Noise Cancellation, Adaptive Audio, MagSafe case", img: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400", base: 24900 },
        { name: "Apple AirPods Max Silver", desc: "Over-ear ANC headphones, Spatial Audio, Digital Crown", img: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400", base: 59900 },
        { name: "Apple AirPods 3rd Generation", desc: "Spatial Audio, Adaptive EQ, MagSafe charging case", img: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=400", base: 17900 },
      ]
    },
    {
      brand: "JBL", items: [
        { name: "JBL Tune 770NC Wireless", desc: "Adaptive ANC, 70hr battery, JBL Pure Bass, foldable", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 5999 },
        { name: "JBL Live Pro 2 TWS", desc: "True Adaptive ANC, 40hr battery, 6 mics", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 11999 },
        { name: "JBL Tour One M2 Wireless", desc: "Premium ANC, 50hr battery, Hi-Res Audio, 4 mics", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 19999 },
      ]
    },
    {
      brand: "Bose", items: [
        { name: "Bose QuietComfort Ultra Headphones", desc: "World-class ANC, Immersive Audio, 24hr battery", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 29990 },
        { name: "Bose QuietComfort Ultra Earbuds", desc: "CustomTune ANC, Immersive Audio, 6hr battery", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 24990 },
      ]
    },
    {
      brand: "Sennheiser", items: [
        { name: "Sennheiser Momentum 4 Wireless", desc: "Adaptive ANC, 60hr battery, audiophile sound", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 24990 },
        { name: "Sennheiser HD 660S2 Open-Back", desc: "Audiophile open-back, 300 ohm, reference sound", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 39990 },
      ]
    },
    {
      brand: "boAt", items: [
        { name: "boAt Rockerz 551ANC Wireless", desc: "Hybrid ANC, 100hr playback, 40mm drivers", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 2499 },
        { name: "boAt Airdopes 511 v2 TWS", desc: "IWP technology, 28hr total playback, IPX5", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400", base: 1499 },
      ]
    },
  ],
  "Smart Watches": [
    {
      brand: "Apple", items: [
        { name: "Apple Watch Series 9 GPS 45mm", desc: "Always-On Retina, S9 chip, Double Tap, blood oxygen", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 44900 },
        { name: "Apple Watch Ultra 2 49mm", desc: "Titanium, 36hr battery, precision dual-frequency GPS, 100m water", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 89900 },
        { name: "Apple Watch SE 2nd Gen 44mm", desc: "OLED display, crash detection, workout tracking", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 29900 },
      ]
    },
    {
      brand: "Samsung", items: [
        { name: "Samsung Galaxy Watch 6 Classic 47mm", desc: "Rotating bezel, Sapphire Crystal, BioActive sensor", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 37999 },
        { name: "Samsung Galaxy Watch FE 40mm", desc: "Sleep tracking, heart rate, swim-ready, Wear OS", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 19999 },
        { name: "Samsung Galaxy Watch Ultra 47mm", desc: "Titanium Grade 4, 10ATM, dual-frequency GPS, 60hr battery", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 59999 },
      ]
    },
    {
      brand: "Noise", items: [
        { name: "Noise ColorFit Pro 5 Max", desc: "1.96 inch AMOLED, Bluetooth calling, 100+ sports modes", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 4499 },
        { name: "Noise ColorFit Ultra 3", desc: "1.96 inch AMOLED, Always-On display, GPS, SpO2", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 3999 },
      ]
    },
    {
      brand: "Amazfit", items: [
        { name: "Amazfit GTR 4 Limited Edition", desc: "1.43 inch AMOLED, dual-band GPS, 14 day battery", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 14999 },
        { name: "Amazfit T-Rex Ultra", desc: "Rugged outdoor, dual-band GPS, 100m free diving", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 29999 },
      ]
    },
    {
      brand: "Garmin", items: [
        { name: "Garmin Venu 3 45mm", desc: "AMOLED display, body battery, sleep coach, wheelchair mode", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 49990 },
        { name: "Garmin Forerunner 265 46mm", desc: "AMOLED, training readiness, race predictor, 13 day battery", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 44990 },
      ]
    },
    {
      brand: "Fire-Boltt", items: [
        { name: "Fire-Boltt Phoenix Ultra 1.39 inch", desc: "1.39 inch HD, Bluetooth calling, 120+ sports, IP68", img: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=400", base: 1799 },
      ]
    },
  ],
  Tablets: [
    {
      brand: "Apple", items: [
        { name: "iPad Air M2 11-inch 128GB WiFi", desc: "11 inch Liquid Retina, M2 chip, Touch ID, USB-C", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 69900 },
        { name: "iPad Pro M4 11-inch 256GB WiFi", desc: "Ultra Retina XDR OLED, M4 chip, ProMotion, Thunderbolt", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 99900 },
        { name: "iPad 10th Gen 64GB WiFi", desc: "10.9 inch Liquid Retina, A14 chip, USB-C, 12MP camera", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 34900 },
        { name: "iPad Mini 6th Gen 64GB WiFi", desc: "8.3 inch Liquid Retina, A15 chip, USB-C, Touch ID", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 44900 },
      ]
    },
    {
      brand: "Samsung", items: [
        { name: "Samsung Galaxy Tab S9 FE 128GB WiFi", desc: "10.9 inch TFT, Exynos 1380, S Pen, IP68", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 34999 },
        { name: "Samsung Galaxy Tab S9 Ultra 256GB WiFi", desc: "14.6 inch Dynamic AMOLED 2X, Snapdragon 8 Gen 2, S Pen", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 108999 },
        { name: "Samsung Galaxy Tab A9 Plus 64GB WiFi", desc: "11 inch TFT, Snapdragon 695, quad speakers", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 17999 },
      ]
    },
    {
      brand: "Lenovo", items: [
        { name: "Lenovo Tab P12 128GB WiFi", desc: "12.7 inch 2K IPS, MediaTek Dimensity 7050, quad JBL speakers", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 29999 },
        { name: "Lenovo Tab M11 128GB WiFi", desc: "10.95 inch FHD IPS, MediaTek Helio G88, pen included", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 16999 },
      ]
    },
    {
      brand: "OnePlus", items: [
        { name: "OnePlus Pad 2 256GB WiFi", desc: "12.1 inch 3K IPS, Snapdragon 8 Gen 3, 67W SUPERVOOC", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 39999 },
      ]
    },
    {
      brand: "Xiaomi", items: [
        { name: "Xiaomi Pad 6 128GB WiFi", desc: "11 inch 2.8K IPS 144Hz, Snapdragon 870, quad speakers", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 26999 },
        { name: "Redmi Pad Pro 128GB WiFi", desc: "12.1 inch 2.5K IPS 120Hz, Snapdragon 7s Gen 2", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400", base: 21999 },
      ]
    },
  ],
};

const stores = ["Amazon", "Flipkart", "Snapdeal", "Croma", "Reliance Digital"];

function generateBuyLink(store, productName) {
  const q = encodeURIComponent(productName);
  switch (store) {
    case "Amazon":
      // Amazon India search with relevance sort
      return `https://www.amazon.in/s?k=${q}&s=relevancerank`;
    case "Flipkart":
      // Flipkart search with popularity sort
      return `https://www.flipkart.com/search?q=${q}&sort=popularity`;
    case "Snapdeal":
      return `https://www.snapdeal.com/search?keyword=${q}&sort=rlvncy`;
    case "Croma":
      return `https://www.croma.com/searchB?q=${q}`;
    case "Reliance Digital":
      return `https://www.reliancedigital.in/search?q=${q}&type=text`;
    default:
      return `https://www.google.com/search?q=${q}+buy+online`;
  }
}

function generateStores(baseName, basePrice) {
  const numStores = 3 + Math.floor(Math.random() * 3); // 3 to 5
  const shuffled = [...stores].sort(() => Math.random() - 0.5).slice(0, numStores);

  return shuffled.map((store) => {
    const variance = (Math.random() * 0.1 - 0.05); // ±5%
    const price = Math.round(basePrice * (1 + variance));
    const rating = +(3.5 + Math.random() * 1.5).toFixed(1); // 3.5-5.0
    return {
      store,
      price,
      rating: Math.min(rating, 5.0),
      buy_link: generateBuyLink(store, baseName),
    };
  });
}

function generateProducts() {
  const products = [];
  let counter = 101;

  for (const [category, brands] of Object.entries(categories)) {
    for (const brandGroup of brands) {
      for (const item of brandGroup.items) {
        products.push({
          product_id: `P${counter}`,
          name: item.name,
          category,
          brand: brandGroup.brand,
          description: item.desc,
          image: item.img,
          stores: generateStores(item.name, item.base),
        });
        counter++;
      }
    }
  }

  return products;
}

module.exports = generateProducts;
