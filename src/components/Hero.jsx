import React from 'react';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="hero-grid"></div>
        <div className="hero-gradient"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-badge">
          <span>Depuis 1999</span>
        </div>
        
        <h1 className="hero-title">
          <span className="title-line">SPA Briqueterie</span>
          <span className="title-line highlight">Babahoum</span>
        </h1>
        
        <p className="hero-subtitle">
          Qualité, solidité et performance depuis 1999
        </p>
        
        <div className="hero-stats">
          <div className="stat">
            <div className="stat-number">200K</div>
            <div className="stat-label">Tonnes/An</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <div className="stat-number">100+</div>
            <div className="stat-label">Employés</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <div className="stat-number">8Ha</div>
            <div className="stat-label">Surface</div>
          </div>
        </div>
        
        <div className="hero-cta">
          <button className="cta-primary" onClick={() => scrollToSection('products')}>
            Nos Produits
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <button className="cta-secondary" onClick={() => scrollToSection('contact')}>
            Contactez-nous
          </button>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-line"></div>
        <span>Défiler</span>
      </div>
    </section>
  );
};

export default Hero;
