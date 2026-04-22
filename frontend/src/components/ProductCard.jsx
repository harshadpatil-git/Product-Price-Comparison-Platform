import { Link } from "react-router-dom";
import { FiExternalLink } from "react-icons/fi";
import { HiOutlineStar } from "react-icons/hi";
import "./ProductCard.css";

export default function ProductCard({ product, index = 0 }) {
  const lowestPrice = Math.min(...product.stores.map((s) => s.price));
  const highestRating = Math.max(...product.stores.map((s) => s.rating));
  const bestStore = product.stores.find((s) => s.price === lowestPrice);

  return (
    <div
      className="product-card fade-in-up"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <Link to={`/product/${product.product_id}`} className="card-image-wrap">
        <img src={product.image} alt={product.name} className="card-image" loading="lazy" />
        <span className="card-category">{product.category}</span>
      </Link>

      <div className="card-body">
        <Link to={`/product/${product.product_id}`}>
          <h3 className="card-title">{product.name}</h3>
        </Link>
        <p className="card-brand">{product.brand}</p>

        <div className="card-meta">
          <div className="card-price">
            <span className="price-label">Best Price</span>
            <span className="price-value">₹{lowestPrice.toLocaleString("en-IN")}</span>
          </div>
          <div className="card-rating">
            <HiOutlineStar className="star-icon" />
            <span>{highestRating}</span>
          </div>
        </div>

        <div className="card-stores">
          <span className="store-count">{product.stores.length} stores</span>
          <span className="best-store-badge">
            Best on {bestStore.store}
          </span>
        </div>

        <div className="card-actions">
          <Link to={`/product/${product.product_id}`} className="btn-compare">
            Compare Prices
          </Link>
          <a
            href={bestStore.buy_link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-buy"
          >
            Buy <FiExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
