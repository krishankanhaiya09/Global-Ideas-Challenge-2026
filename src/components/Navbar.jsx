import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-container">

        {/* STUSIL Logo */}
        <img
          src="/stushil.jpeg"
          alt="STUSIL"
          className="brand-logo stusil-logo"
        />

        {/* Collaboration Symbol */}
        <span className="brand-cross">×</span>

        {/* Srushti Technology Logo */}
        <img
          src="/logo.jpeg"
          alt="Srushti Technology"
          className="brand-logo srushti-logo"
        />

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <a href="#details" onClick={closeMenu}>
            Challenge
          </a>

          <a href="#timeline" onClick={closeMenu}>
            Timeline
          </a>

          <a href="#benefits" onClick={closeMenu}>
            Benefits
          </a>

          <a href="#judging" onClick={closeMenu}>
            Judging
          </a>

          <a href="#faq" onClick={closeMenu}>
            FAQ
          </a>

          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSchkcmS5Rs7ZlBkUMQK_ZEZ59B0CmSINr63cjDJIm7EaOTCwQ/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-register"
            onClick={closeMenu}
          >
            Register Now
          </a>

        </nav>

      </div>
    </header>
  );
}

export default Navbar;