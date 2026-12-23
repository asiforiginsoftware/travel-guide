import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar({ isServicePage = false }) {
  const [pagesOpen, setPagesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setPagesOpen(false);
  };

  return (
    <header className={`qibla-navbar${isServicePage ? " qibla-navbar-service" : ""}`}>
      <div className="nav-shell">
        <a className="qibla-logo" href="#home" onClick={closeMenu} aria-label="Qibla home">
          Travel Guide
        </a>

        <nav
          className={`qibla-nav-links ${menuOpen ? "is-open" : ""}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          <a className="qibla-nav-link active" href="#home" onClick={closeMenu}>Home</a>
          <div className="qibla-pages">
            <button
              className="qibla-nav-link qibla-pages-button"
              type="button"
              aria-expanded={pagesOpen}
              onClick={() => setPagesOpen((open) => !open)}
            >
              Pages <ChevronDown size={14} aria-hidden="true" />
            </button>
            {pagesOpen && (
              <div className="qibla-dropdown">
                <a href="#about" onClick={closeMenu}>About</a>
                <a href="#services" onClick={closeMenu}>Single Package</a>
                <a href="#contact" onClick={closeMenu}>Single Service</a>
                <a href="#contact" onClick={closeMenu}>Contact</a>
                <a href="#contact" onClick={closeMenu}>Blog</a>
                <a href="#contact" onClick={closeMenu}>Post</a>
              </div>
            )}
          </div>
          <a className="qibla-nav-link" href="#umrah-packages" onClick={closeMenu}>Umrah Packages</a>
          <a className="qibla-nav-link" href="#services" onClick={closeMenu}>Services</a>
          <a className="qibla-nav-link" href="#about" onClick={closeMenu}>Features</a>
        </nav>

        <a className="qibla-contact-button" href="#contact" onClick={closeMenu}>Contact Us</a>

        <button
          className="qibla-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}
