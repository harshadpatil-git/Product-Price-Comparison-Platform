import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { FiChevronRight, FiTag, FiGrid } from "react-icons/fi";
import ComparisonTable from "../components/ComparisonTable";
import "./ProductDetailPage.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`${API}/products/${id}`)
      .then((res) => {
        setProduct(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Product not found");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="detail-page container">
        <div className="detail-skeleton">
          <div className="skeleton" style={{ height: "400px", borderRadius: "16px" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div className="skeleton" style={{ height: "32px", width: "60%" }} />
            <div className="skeleton" style={{ height: "20px", width: "30%" }} />
            <div className="skeleton" style={{ height: "80px" }} />
            <div className="skeleton" style={{ height: "250px", borderRadius: "16px" }} />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="detail-page container">
        <div className="error-state">
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <Link to="/" className="back-home-btn">Back to Home</Link>
        </div>
      </div>
    );
  }

  const lowestPrice = Math.min(...product.stores.map((s) => s.price));
  const highestPrice = Math.max(...product.stores.map((s) => s.price));
  const savings = highestPrice - lowestPrice;

  return (
    <div className="detail-page container">
      {/* Breadcrumbs */}
      <nav className="breadcrumbs fade-in">
        <Link to="/">Home</Link>
        <FiChevronRight />
        <Link to={`/search?category=${encodeURIComponent(product.category)}`}>
          {product.category}
        </Link>
        <FiChevronRight />
        <span className="breadcrumb-current">{product.name}</span>
      </nav>

      {/* Product Detail */}
      <div className="detail-layout">
        <div className="detail-image-section fade-in-up">
          <div className="detail-image-card">
            <img src={product.image} alt={product.name} className="detail-image" />
          </div>
        </div>

        <div className="detail-info fade-in-up" style={{ animationDelay: "0.1s" }}>
          <div className="detail-badges">
            <span className="detail-category">
              <FiGrid size={12} /> {product.category}
            </span>
            <span className="detail-brand">
              <FiTag size={12} /> {product.brand}
            </span>
          </div>

          <h1 className="detail-title">{product.name}</h1>

          <p className="detail-description">{product.description}</p>

          <div className="price-summary">
            <div className="price-main">
              <span className="price-from">Starting from</span>
              <span className="price-amount">₹{lowestPrice.toLocaleString("en-IN")}</span>
            </div>
            {savings > 0 && (
              <div className="savings-badge">
                Save up to ₹{savings.toLocaleString("en-IN")}
              </div>
            )}
          </div>

          <div className="stores-info">
            Available at <strong>{product.stores.length}</strong> stores
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="comparison-section fade-in-up" style={{ animationDelay: "0.2s" }}>
        <ComparisonTable stores={product.stores} />
      </div>
    </div>
  );
}
