import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      className="footer"
      style={{
        backgroundColor: "#1f1f1f",
        color: "white",
        padding: "40px 20px",
        marginTop: "40px"
      }}
    >
      <div
        className="footer-content"
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "20px"
        }}
      >
        {/* Left Section */}
        <div className="footer-left" style={{ maxWidth: "400px" }}>
          <h3>Inscapes Wellness</h3>
          <p>
            Compassionate psychological care for individuals and families.
          </p>
        </div>

        {/* Navigation Links */}
        <div
          className="footer-links"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "8px"
          }}
        >
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
          <Link to="/services" style={{ color: "white", textDecoration: "none" }}>Services</Link>
          <Link to="/achievements" style={{ color: "white", textDecoration: "none" }}>Achievements</Link>
          <Link to="/book" style={{ color: "white", textDecoration: "none" }}>Book</Link>
          <Link to="/contact" style={{ color: "white", textDecoration: "none" }}>Contact</Link>
        </div>
      </div>

      {/* Bottom Section */}
      <div
        className="footer-bottom"
        style={{
          textAlign: "center",
          marginTop: "30px",
          borderTop: "1px solid #444",
          paddingTop: "15px",
          fontSize: "14px"
        }}
      >
        © {new Date().getFullYear()} Inscapes Wellness. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;