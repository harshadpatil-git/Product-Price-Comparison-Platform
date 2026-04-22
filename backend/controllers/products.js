const Product = require("../models/Product");

// @desc    Get all products with optional filters and sorting
// @route   GET /api/products
// @query   category, brand, minPrice, maxPrice, sort (price_asc, price_desc, rating_desc)
const getProducts = async (req, res) => {
  try {
    const { category, brand, minPrice, maxPrice, sort } = req.query;

    let filter = {};

    if (category) {
      filter.category = { $regex: new RegExp(category, "i") };
    }

    if (brand) {
      filter.brand = { $regex: new RegExp(brand, "i") };
    }

    // Price range filter — filters on the minimum store price per product
    if (minPrice || maxPrice) {
      const priceFilter = {};
      if (minPrice) priceFilter.$gte = Number(minPrice);
      if (maxPrice) priceFilter.$lte = Number(maxPrice);
      filter["stores.price"] = priceFilter;
    }

    let query = Product.find(filter);

    // Sorting
    if (sort === "price_asc") {
      // We'll sort client-side since we need min price across stores
      // For DB-level, we can use aggregation but simple find + JS sort works for 100 products
    } else if (sort === "price_desc") {
      // handled below
    } else if (sort === "rating_desc") {
      // handled below
    }

    let products = await query.lean();

    // Add computed fields: lowest price and highest rating per product
    products = products.map((product) => {
      const prices = product.stores.map((s) => s.price);
      const ratings = product.stores.map((s) => s.rating);
      product.lowestPrice = Math.min(...prices);
      product.highestRating = Math.max(...ratings);
      return product;
    });

    // Apply sorting
    if (sort === "price_asc") {
      products.sort((a, b) => a.lowestPrice - b.lowestPrice);
    } else if (sort === "price_desc") {
      products.sort((a, b) => b.lowestPrice - a.lowestPrice);
    } else if (sort === "rating_desc") {
      products.sort((a, b) => b.highestRating - a.highestRating);
    }

    res.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// @desc    Search products by keyword
// @route   GET /api/products/search?q=keyword
const searchProducts = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q) {
      return res
        .status(400)
        .json({ success: false, message: "Search query is required" });
    }

    // Use regex for flexible matching (works without text index issues)
    const regex = new RegExp(q, "i");
    let products = await Product.find({
      $or: [{ name: regex }, { description: regex }, { brand: regex }, { category: regex }],
    }).lean();

    // Add computed fields
    products = products.map((product) => {
      const prices = product.stores.map((s) => s.price);
      const ratings = product.stores.map((s) => s.rating);
      product.lowestPrice = Math.min(...prices);
      product.highestRating = Math.max(...ratings);
      return product;
    });

    res.json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error("Error searching products:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// @desc    Get single product by product_id
// @route   GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({
      product_id: req.params.id,
    }).lean();

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    // Add computed fields
    const prices = product.stores.map((s) => s.price);
    const ratings = product.stores.map((s) => s.rating);
    product.lowestPrice = Math.min(...prices);
    product.highestRating = Math.max(...ratings);

    res.json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// @desc    Get all unique categories and brands (for filter dropdowns)
// @route   GET /api/products/filters
const getFilterOptions = async (req, res) => {
  try {
    const categories = await Product.distinct("category");
    const brands = await Product.distinct("brand");

    res.json({
      success: true,
      data: { categories, brands },
    });
  } catch (error) {
    console.error("Error fetching filter options:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

module.exports = {
  getProducts,
  searchProducts,
  getProductById,
  getFilterOptions,
};
