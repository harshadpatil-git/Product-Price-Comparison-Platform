import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import "./Navbar.css";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
      setMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        {/* Logo */}
        <Link to="/" className="navbar-brand">
          SHOP HATKE
        </Link>

        {/* Nav Links */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><Link to="/search?category=Smartphones" className="nav-link" onClick={() => setMenuOpen(false)}>Mobiles</Link></li>
          <li><Link to="/search?category=Laptops" className="nav-link" onClick={() => setMenuOpen(false)}>Laptops</Link></li>
          <li><Link to="/search?category=Headphones" className="nav-link" onClick={() => setMenuOpen(false)}>Audio</Link></li>
          <li><Link to="/search?q=" className="nav-link" onClick={() => setMenuOpen(false)}>Compare</Link></li>
          <li><Link to="/search?sort=rating_desc" className="nav-link nav-link--active" onClick={() => setMenuOpen(false)}>Trends</Link></li>
        </ul>

        {/* Search */}
        <form className="navbar-search" onSubmit={handleSearch}>
          <FiSearch className="search-icon" size={15} />
          <input
            type="text"
            placeholder="Search devices..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
        </form>

        {/* Auth Buttons */}
        <div className="nav-auth">
          <Link to="/" className="btn-signin">Sign in</Link>
          <Link to="/" className="btn-create">Create Account</Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  );
}
