import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FiSearch, FiArrowRight, FiArrowUpRight, FiRefreshCw, FiBarChart2, FiSliders } from "react-icons/fi";
import "./HomePage.css";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const CATEGORIES = [
  {
    name: "Smartphones",
    slug: "Smartphones",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80",
  },
  {
    name: "Laptops",
    slug: "Laptops",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&q=80",
  },
  {
    name: "Headphones",
    slug: "Headphones",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&q=80",
  },
  {
    name: "Tablets",
    slug: "Tablets",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&q=80",
  },
  {
    name: "Smartwatches",
    slug: "Smart Watches",
    image: "https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=300&q=80",
  },
];

const WHY_FEATURES = [
  {
    icon: <FiRefreshCw size={22} />,
    title: "Real-Time Sync",
    desc: "Our crawlers update prices every 15 minutes, ensuring you never miss a flash sale or price drop.",
  },
  {
    icon: <FiSliders size={22} />,
    title: "Unbiased Aggregation",
    desc: "We don't play favorites. You see the lowest price available across all verified retailers, period.",
  },
  {
    icon: <FiBarChart2 size={22} />,
    title: "Price History Charts",
    desc: "Access 12-month historical data to know if you're actually getting a good deal or just marketing fluff.",
  },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${API}/products?sort=rating_desc`)
      .then((res) => {
        setFeatured(res.data.data.slice(0, 3));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="home-page">

      {/* ── Hero ─────────────────────────────────────── */}
      <section className="hero">
        <div className="container hero-inner">
          <h1 className="hero-heading fade-in-up">
            Find the Best Tech Deals in{" "}
            <span className="hero-highlight">Seconds</span>
          </h1>
          <p className="hero-subtext fade-in-up" style={{ animationDelay: "0.1s" }}>
            We aggregate prices from thousands of retailers to ensure you never overpay for your next device. Real-time data, unbiased results.
          </p>

          {/* Search Bar */}
          <form
            className="hero-search fade-in-up"
            onSubmit={handleSearch}
            style={{ animationDelay: "0.18s" }}
          >
            <div className="hero-search-wrap">
              <FiSearch className="hero-search-icon" size={16} />
              <input
                type="text"
                className="hero-search-input"
                placeholder="Paste a product URL or search for 'iPhone 15 Pro'..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <button type="submit" className="hero-search-btn">
              Compare
            </button>
          </form>
        </div>
      </section>

      {/* ── Categories ───────────────────────────────── */}
      <section className="section">
        <div className="container">
          <h2 className="section-heading">Explore Categories</h2>

          <div className="categories-row">
            {CATEGORIES.map((cat, i) => (
              <Link
                key={cat.slug}
                to={`/search?category=${encodeURIComponent(cat.slug)}`}
                className="category-card fade-in-up"
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                <div className="category-img-wrap">
                  <img src={cat.image} alt={cat.name} className="category-img" loading="lazy" />
                </div>
                <span className="category-label">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Live Price Drops ─────────────────────────── */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-heading-left">Live Price Drops</h2>
              <p className="section-sub">The most significant tech discounts tracked in the last hour.</p>
            </div>
            <Link to="/search?q=" className="view-all-link">
              View All <FiArrowRight size={14} />
            </Link>
          </div>

          <div className="price-drops-grid">
            {loading
              ? [...Array(3)].map((_, i) => (
                  <div key={i} className="price-drop-card">
                    <div className="skeleton" style={{ height: "180px", borderRadius: "10px 10px 0 0" }} />
                    <div style={{ padding: "1.1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <div className="skeleton" style={{ height: "14px", width: "80%" }} />
                      <div className="skeleton" style={{ height: "12px", width: "50%" }} />
                      <div className="skeleton" style={{ height: "28px", width: "55%", marginTop: "0.4rem" }} />
                    </div>
                  </div>
                ))
              : featured.map((product, i) => (
                  <PriceDropCard key={product.product_id} product={product} index={i} />
                ))}
          </div>
        </div>
      </section>

      {/* ── Why Shop Hatke ───────────────────────────── */}
      <section className="section">
        <div className="container">
          <h2 className="section-heading">Why Choose Shop Hatke?</h2>

          <div className="why-grid">
            {WHY_FEATURES.map((feat, i) => (
              <div key={i} className="why-card fade-in-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="why-icon">{feat.icon}</div>
                <h3 className="why-title">{feat.title}</h3>
                <p className="why-desc">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}

/* Price Drop Card sub-component */
function PriceDropCard({ product, index }) {
  const sorted = [...product.stores].sort((a, b) => a.price - b.price);
  const lowest = sorted[0];
  const highestPrice = Math.max(...product.stores.map((s) => s.price));
  const discountPct = Math.round(((highestPrice - lowest.price) / highestPrice) * 100);
  const isLowest = discountPct >= 3;

  // show top 3 stores (sorted by price)
  const displayStores = sorted.slice(0, 3);

  return (
    <Link
      to={`/product/${product.product_id}`}
      className="price-drop-card fade-in-up"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Badge */}
      {isLowest && (
        <span className="drop-badge">LOWEST IN 30 DAYS</span>
      )}

      {/* Image */}
      <div className="drop-img-wrap">
        <img src={product.image} alt={product.name} className="drop-img" loading="lazy" />
      </div>

      {/* Info */}
      <div className="drop-body">
        <p className="drop-name">{product.name}</p>
        <p className="drop-meta">{product.description?.slice(0, 40).toUpperCase()}</p>

        <div className="drop-price-row">
          <span className="drop-price">
            ₹{lowest.price.toLocaleString("en-IN")}
          </span>
          <span className="drop-original">
            ₹{highestPrice.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="drop-stores">
          {displayStores.map((s, idx) => (
            <div key={s.store} className="drop-store-row">
              <span className="drop-store-name">{s.store}</span>
              <span className={`drop-store-price ${idx === 0 ? "drop-store-price--best" : ""}`}>
                ₹{s.price.toLocaleString("en-IN")}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}
