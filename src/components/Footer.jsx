import React from 'react';
import { companyInfo } from '../data/products';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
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
            <p className="footer-description">
              Fabricant algérien de briques et matériaux de construction 
              de haute qualité depuis 1999.
            </p>
            <div className="footer-stats">
              <div className="footer-stat">
                <span className="stat-value">200K</span>
                <span className="stat-label">Tonnes/An</span>
              </div>
              <div className="footer-stat">
                <span className="stat-value">100+</span>
                <span className="stat-label">Employés</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li><button onClick={() => scrollToSection('hero')}>Accueil</button></li>
              <li><button onClick={() => scrollToSection('about')}>À Propos</button></li>
              <li><button onClick={() => scrollToSection('products')}>Produits</button></li>
              <li><button onClick={() => scrollToSection('capacity')}>Capacité</button></li>
              <li><button onClick={() => scrollToSection('contact')}>Contact</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Produits</h4>
            <ul className="footer-links">
              <li><button>Brique 8 trous</button></li>
              <li><button>Brique 12 trous</button></li>
              <li><button>Brique 16 trous</button></li>
              <li><button>Hourdis</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-contact">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{companyInfo.location}</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{companyInfo.phone}</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>{companyInfo.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <p>
              &copy; {currentYear} {companyInfo.name}. Tous droits réservés.
            </p>
            <p className="footer-legal-info">
              {companyInfo.legalForm} - Capital: {companyInfo.capital}
            </p>
          </div>
          <div className="footer-credit">
            <p>Fondée le {companyInfo.founded}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
