
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav className="navbar">

      <div className="nav-logo">
        WANDERLY<span>.</span>
      </div>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#destinations" onClick={closeMenu}>Destinations</a>
        <a href="#experiences" onClick={closeMenu}>Experiences</a>
        <a href="#about" onClick={closeMenu}>About</a>
      </div>

      <a href="#destinations" className="nav-btn">
        Explore Now <span>↗</span>
      </a>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

    </nav>
  );
}

export default Navbar;
