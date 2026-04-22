import { FiExternalLink, FiAward } from "react-icons/fi";
import { HiOutlineStar } from "react-icons/hi";
import "./ComparisonTable.css";

export default function ComparisonTable({ stores }) {
  const lowestPrice = Math.min(...stores.map((s) => s.price));

  return (
    <div className="comparison-wrapper">
      <h3 className="comparison-title">
        <FiAward className="comparison-icon" />
        Price Comparison
      </h3>
      <div className="comparison-table-container">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Platform</th>
              <th>Price</th>
              <th>Rating</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {stores
              .sort((a, b) => a.price - b.price)
              .map((store, idx) => {
                const isBest = store.price === lowestPrice;
                return (
                  <tr key={idx} className={isBest ? "best-deal-row" : ""}>
                    <td className="store-cell">
                      <span className="store-name">{store.store}</span>
                      {isBest && (
                        <span className="best-badge">Best Deal</span>
                      )}
                    </td>
                    <td className="price-cell">
                      <span className={isBest ? "price-best" : "price-normal"}>
                        ₹{store.price.toLocaleString("en-IN")}
                      </span>
                    </td>
                    <td className="rating-cell">
                      <HiOutlineStar className="star" />
                      <span>{store.rating}</span>
                    </td>
                    <td>
                      <a
                        href={store.buy_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`buy-btn ${isBest ? "buy-btn-best" : ""}`}
                      >
                        Buy Now <FiExternalLink size={13} />
                      </a>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
