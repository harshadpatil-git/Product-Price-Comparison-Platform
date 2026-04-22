const express = require("express");
const router = express.Router();
const {
  getProducts,
  searchProducts,
  getProductById,
  getFilterOptions,
} = require("../controllers/products");

// GET /api/products/search?q=keyword  — must be before :id route
router.get("/search", searchProducts);

// GET /api/products/filters — get unique categories and brands
router.get("/filters", getFilterOptions);

// GET /api/products?category=X&brand=Y&sort=price_asc
router.get("/", getProducts);

// GET /api/products/:id — get single product
router.get("/:id", getProductById);

module.exports = router;
