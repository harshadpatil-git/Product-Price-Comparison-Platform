import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { FiSearch } from "react-icons/fi";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";
import "./SearchResultsPage.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const categoryParam = searchParams.get("category") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: categoryParam,
    brand: "",
    minPrice: "",
    maxPrice: "",
    sort: searchParams.get("sort") || "",
  });

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      category: categoryParam,
      sort: searchParams.get("sort") || prev.sort,
    }));
  }, [categoryParam, searchParams]);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();

    if (filters.category) params.append("category", filters.category);
    if (filters.brand) params.append("brand", filters.brand);
    if (filters.minPrice) params.append("minPrice", filters.minPrice);
    if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
    if (filters.sort) params.append("sort", filters.sort);

    let url;
    if (query) {
      url = `${API}/products/search?q=${encodeURIComponent(query)}&${params.toString()}`;
    } else {
      url = `${API}/products?${params.toString()}`;
    }

    axios
      .get(url)
      .then((res) => {
        let data = res.data.data;

        // Apply client-side filters for search results that don't support server-side filtering
        if (query) {
          if (filters.category) {
            data = data.filter((p) => p.category.toLowerCase() === filters.category.toLowerCase());
          }
          if (filters.brand) {
            data = data.filter((p) => p.brand.toLowerCase() === filters.brand.toLowerCase());
          }
          if (filters.minPrice) {
            data = data.filter((p) => p.lowestPrice >= Number(filters.minPrice));
          }
          if (filters.maxPrice) {
            data = data.filter((p) => p.lowestPrice <= Number(filters.maxPrice));
          }
          if (filters.sort === "price_asc") {
            data.sort((a, b) => a.lowestPrice - b.lowestPrice);
          } else if (filters.sort === "price_desc") {
            data.sort((a, b) => b.lowestPrice - a.lowestPrice);
          } else if (filters.sort === "rating_desc") {
            data.sort((a, b) => b.highestRating - a.highestRating);
          }
        }

        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [query, filters]);

  return (
    <div className="search-page">
      <div className="container">
      <div className="search-page-header">
        <h1 className="search-page-title">
          {query ? (
            <>
              Results for <span className="highlight-text">&ldquo;{query}&rdquo;</span>
            </>
          ) : filters.category ? (
            <span className="highlight-text">{filters.category}</span>
          ) : (
            "All Products"
          )}
        </h1>
        <p className="result-count">
          {loading ? "Searching..." : `${products.length} products found`}
        </p>
      </div>

      <div className="search-layout">
        <Filters onFilterChange={setFilters} currentFilters={filters} />

        <main className="search-results">
          {loading ? (
            <div className="products-grid">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="skeleton-card">
                  <div className="skeleton" style={{ height: "180px" }} />
                  <div style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <div className="skeleton" style={{ height: "16px", width: "80%" }} />
                    <div className="skeleton" style={{ height: "14px", width: "50%" }} />
                    <div className="skeleton" style={{ height: "24px", width: "40%", marginTop: "0.5rem" }} />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="no-results">
              <FiSearch className="no-results-icon" />
              <h2>No products found</h2>
              <p>Try a different search term or adjust your filters.</p>
            </div>
          ) : (
            <div className="products-grid">
              {products.map((product, i) => (
                <ProductCard key={product.product_id} product={product} index={i} />
              ))}
            </div>
          )}
        </main>
      </div>
      </div>
    </div>
  );
}
