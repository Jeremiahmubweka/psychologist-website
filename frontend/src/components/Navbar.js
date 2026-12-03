import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const links = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Articles", path: "/articles" },
    { name: "Resources", path: "/#resources" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="inscapes-navbar">
      <div className="navbar-inner">
        <Link to="/" className="inscapes-brand">
          <span className="brand-name">Inscapes</span>
          <span className="brand-subtitle">WELLNESS</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`nav-link ${
                location.pathname === link.path ? "active" : ""
              }`}
            >
              {link.name}
              <span className="nav-underline"></span>
            </Link>
          ))}
        </nav>

        <button
          className={`mobile-menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? "show" : ""}`}
        aria-label="Mobile navigation"
      >
        {links.map((link, index) => (
          <Link
            key={link.name}
            to={link.path}
            className="mobile-nav-link"
            style={{ "--link-index": index }}
          >
            {link.name}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
