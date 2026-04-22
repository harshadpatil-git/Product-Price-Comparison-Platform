const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const generateProducts = require("./data/seedData");

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    await Product.deleteMany({});
    console.log("🗑️  Cleared existing products");

    // Generate and insert products
    const products = generateProducts();
    await Product.insertMany(products);
    console.log(`✅ Seeded ${products.length} products successfully!`);

    // Print category breakdown
    const categories = {};
    products.forEach((p) => {
      categories[p.category] = (categories[p.category] || 0) + 1;
    });
    console.log("\n📊 Category breakdown:");
    Object.entries(categories).forEach(([cat, count]) => {
      console.log(`   ${cat}: ${count} products`);
    });

    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error.message);
    process.exit(1);
  }
};

seedDatabase();
