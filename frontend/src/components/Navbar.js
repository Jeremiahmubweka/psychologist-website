// frontend/src/components/Navbar.js
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#f5f5f5",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
      }}
    >
      {/* Logo */}
      <div>
        <Link
          to="/"
          style={{ fontWeight: "700", fontSize: "20px", textDecoration: "none", color: "#333" }}
        >
          Inscapes Wellness
        </Link>
      </div>

      {/* Navigation Links */}
      <div style={{ display: "flex", gap: "1.5rem" }}>
        <Link to="/" style={{ textDecoration: "none", color: "#333" }}>Home</Link>
        <Link to="/services" style={{ textDecoration: "none", color: "#333" }}>Services</Link>
        <Link to="/achievements" style={{ textDecoration: "none", color: "#333" }}>Achievements</Link>
        <Link to="/book" style={{ textDecoration: "none", color: "#333" }}>Book</Link>
        <Link to="/contact" style={{ textDecoration: "none", color: "#333" }}>Contact</Link>

        {/* ✅ Articles Link */}
        <Link to="/articles" style={{ textDecoration: "none", color: "#333" }}>Articles</Link>
      </div>
    </nav>
  );
}

export default Navbar;