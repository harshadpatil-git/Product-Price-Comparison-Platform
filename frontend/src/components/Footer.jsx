import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-brand">SHOP HATKE</span>
          <p className="footer-copy">© 2026 Shop Hatke Catalog. Data-driven editorial comparison.</p>
        </div>

        <div className="footer-links">
          <Link to="/" className="footer-link">Partnerships</Link>
          <Link to="/" className="footer-link">Privacy Policy</Link>
          <Link to="/" className="footer-link">Technical Specs</Link>
          <Link to="/" className="footer-link">Support</Link>
          <Link to="/" className="footer-link">API</Link>
        </div>
      </div>
    </footer>
  );
}
