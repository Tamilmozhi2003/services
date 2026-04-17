import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* LEFT LOGO */}
      <div className="nav-brand" style={{ marginLeft: "5px"}}>
        <div className="brand-logo">
          <svg width="32" height="32" viewBox="0 0 24 24">
            <path d="M12 2L2 12H5V20H19V12H22L12 2Z" fill="white"/>
            <path d="M12 6L4 14H7V22H17V14H20L12 6Z" fill="rgba(100, 59, 190, 0.5)"/>
          </svg>
        </div>

        {/* FIXED margin */}
        <span className="brand-name" style={{ marginLeft: "3px" }}>
           BUILDPRO
        </span>
      </div>

      {/* HAMBURGER */}
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* NAV LINKS */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/About">About Us</Link></li>
        <li><Link to="/service">Service</Link></li>
        <li><Link to="/Pages">Pages</Link></li>
        <li><Link to="/Shop">Shop</Link></li>
        <li><Link to="/Blog">Blog</Link></li>
        <li><Link to="/Contact">Contact</Link></li>
        
      </ul>

      
    </nav>
    
  );
};

export default Navbar;