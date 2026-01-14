import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 40 40" fill="none">
              <rect x="2" y="2" width="36" height="36" fill="currentColor" opacity="0.1"/>
              <rect x="6" y="6" width="12" height="12" fill="currentColor"/>
              <rect x="22" y="6" width="12" height="12" fill="currentColor"/>
              <rect x="6" y="22" width="12" height="12" fill="currentColor"/>
              <rect x="22" y="22" width="12" height="12" fill="currentColor"/>
            </svg>
          </div>
          <div className="logo-text">
            <span className="logo-main">Babahoum</span>
            <span className="logo-sub">Briqueterie</span>
          </div>
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-menu ${mobileMenuOpen ? 'open' : ''}`}>
          <li><button onClick={() => scrollToSection('hero')}>Accueil</button></li>
          <li><button onClick={() => scrollToSection('about')}>À Propos</button></li>
          <li><button onClick={() => scrollToSection('products')}>Produits</button></li>
          <li><button onClick={() => scrollToSection('capacity')}>Capacité</button></li>
          <li><button onClick={() => scrollToSection('contact')} className="contact-btn">Contact</button></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
