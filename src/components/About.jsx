import React from 'react';
import { companyInfo } from '../data/products';
import './About.css';

const About = () => {
  const keyFigures = [
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" />
          <path d="M3 9h18M9 3v18" />
        </svg>
      ),
      value: companyInfo.productionCapacity,
      label: "Capacité de production"
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      value: companyInfo.employees,
      label: "Employés qualifiés"
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      value: companyInfo.surface,
      label: "Surface industrielle"
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      value: "25+ ans",
      label: "D'expérience"
    }
  ];

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-header">
          <span className="section-tag">Notre Histoire</span>
          <h2 className="section-title">
            <span>Une entreprise</span>
            <span className="highlight">algérienne de référence</span>
          </h2>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p className="about-intro">
              Fondée le <strong>{companyInfo.founded}</strong>, SPA Briqueterie Babahoum est une 
              entreprise algérienne spécialisée dans la fabrication de briques et matériaux de construction de haute qualité.
            </p>
            
            <div className="about-details">
              <div className="detail-item">
                <div className="detail-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                </div>
                <div className="detail-content">
                  <h4>Localisation</h4>
                  <p>{companyInfo.location}</p>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="1" x2="12" y2="23" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </div>
                <div className="detail-content">
                  <h4>Capital Social</h4>
                  <p>{companyInfo.capital}</p>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                </div>
                <div className="detail-content">
                  <h4>Forme Juridique</h4>
                  <p>{companyInfo.legalForm}</p>
                </div>
              </div>
            </div>

            <p className="about-description">
              Avec une infrastructure moderne et une équipe dévouée de plus de 100 employés, 
              nous produisons des matériaux de construction qui répondent aux normes internationales 
              les plus strictes. Notre engagement envers la qualité, l'innovation et la satisfaction 
              client fait de nous un partenaire de confiance pour les projets de construction à travers l'Algérie.
            </p>
          </div>

          <div className="about-figures">
            {keyFigures.map((figure, index) => (
              <div key={index} className="figure-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="figure-icon">{figure.icon}</div>
                <div className="figure-value">{figure.value}</div>
                <div className="figure-label">{figure.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
