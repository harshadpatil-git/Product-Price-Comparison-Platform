import { useState, useEffect } from "react";
import axios from "axios";
import { FiFilter, FiX } from "react-icons/fi";
import "./Filters.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function Filters({ onFilterChange, currentFilters }) {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    axios
      .get(`${API}/products/filters`)
      .then((res) => {
        setCategories(res.data.data.categories);
        setBrands(res.data.data.brands);
      })
      .catch((err) => console.error("Failed to load filters:", err));
  }, []);

  const handleChange = (key, value) => {
    onFilterChange({ ...currentFilters, [key]: value });
  };

  const clearFilters = () => {
    onFilterChange({
      category: "",
      brand: "",
      minPrice: "",
      maxPrice: "",
      sort: "",
    });
  };

  const hasActiveFilters = Object.values(currentFilters).some((v) => v !== "");

  return (
    <>
      <button className="filter-mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
        <FiFilter size={16} />
        Filters
        {hasActiveFilters && <span className="filter-dot" />}
      </button>

      <aside className={`filters-panel ${isOpen ? "open" : ""}`}>
        <div className="filters-header">
          <h3><FiFilter /> Filters</h3>
          <div className="filters-header-actions">
            {hasActiveFilters && (
              <button className="clear-btn" onClick={clearFilters}>Clear All</button>
            )}
            <button className="filter-close" onClick={() => setIsOpen(false)}>
              <FiX size={20} />
            </button>
          </div>
        </div>

        <div className="filter-group">
          <label className="filter-label">Sort By</label>
          <select
            value={currentFilters.sort}
            onChange={(e) => handleChange("sort", e.target.value)}
            className="filter-select"
          >
            <option value="">Relevance</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating_desc">Highest Rating</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Category</label>
          <select
            value={currentFilters.category}
            onChange={(e) => handleChange("category", e.target.value)}
            className="filter-select"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Brand</label>
          <select
            value={currentFilters.brand}
            onChange={(e) => handleChange("brand", e.target.value)}
            className="filter-select"
          >
            <option value="">All Brands</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Price Range (₹)</label>
          <div className="price-range-inputs">
            <input
              type="number"
              placeholder="Min"
              value={currentFilters.minPrice}
              onChange={(e) => handleChange("minPrice", e.target.value)}
              className="filter-input"
            />
            <span className="price-separator">—</span>
            <input
              type="number"
              placeholder="Max"
              value={currentFilters.maxPrice}
              onChange={(e) => handleChange("maxPrice", e.target.value)}
              className="filter-input"
            />
          </div>
        </div>
      </aside>

      {isOpen && <div className="filter-overlay" onClick={() => setIsOpen(false)} />}
    </>
  );
}
