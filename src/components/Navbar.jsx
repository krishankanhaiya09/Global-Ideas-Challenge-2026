import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-container">

        <a href="#home" className="brand" onClick={closeMenu}>

          {/* Srushti Technologies Logo */}
          <img
            src="/src/assets/logo.jpeg"
            alt="Srushti Technologies"
            className="brand-logo"
          />

          <div>
            <strong>STUSIL</strong>
            <span>× Srushti Technology</span>
          </div>

        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#details" onClick={closeMenu}>Challenge</a>
          <a href="#timeline" onClick={closeMenu}>Timeline</a>
          <a href="#benefits" onClick={closeMenu}>Benefits</a>
          <a href="#judging" onClick={closeMenu}>Judging</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>

          <a
            href="#register"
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