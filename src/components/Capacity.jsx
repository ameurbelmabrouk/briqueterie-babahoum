import React from 'react';
import './Capacity.css';

const Capacity = () => {
  const processSteps = [
    {
      number: "01",
      title: "Préparation des Matières",
      description: "Sélection et préparation minutieuse des matières premières de haute qualité",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      )
    },
    {
      number: "02",
      title: "Moulage & Formage",
      description: "Utilisation de technologies modernes de moulage pour une précision optimale",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" />
          <path d="M3 9h18M9 3v18" />
        </svg>
      )
    },
    {
      number: "03",
      title: "Séchage Contrôlé",
      description: "Processus de séchage rigoureux garantissant la solidité et la durabilité",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" />
          <line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" />
          <line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      )
    },
    {
      number: "04",
      title: "Cuisson & Finition",
      description: "Cuisson à température optimale et contrôle qualité systématique",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      )
    }
  ];

  const capacityStats = [
    {
      value: "200 000",
      unit: "tonnes/an",
      label: "Capacité de production",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="20" x2="12" y2="10" />
          <line x1="18" y1="20" x2="18" y2="4" />
          <line x1="6" y1="20" x2="6" y2="16" />
        </svg>
      )
    },
    {
      value: "8",
      unit: "hectares",
      label: "Surface industrielle",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
        </svg>
      )
    },
    {
      value: "24/7",
      unit: "production",
      label: "Fonctionnement continu",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      )
    }
  ];

  return (
    <section id="capacity" className="capacity">
      <div className="capacity-container">
        <div className="capacity-header">
          <span className="section-tag">Production</span>
          <h2 className="section-title">
            <span>Capacité industrielle</span>
            <span className="highlight">& processus de fabrication</span>
          </h2>
        </div>

        <div className="capacity-stats-grid">
          {capacityStats.map((stat, index) => (
            <div key={index} className="capacity-stat-card" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-content">
                <div className="stat-number">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-unit">{stat.unit}</span>
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="process-section">
          <h3 className="process-title">Processus de Fabrication</h3>
          <div className="process-steps">
            {processSteps.map((step, index) => (
              <div key={index} className="process-step" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="step-number">{step.number}</div>
                <div className="step-icon">{step.icon}</div>
                <h4 className="step-title">{step.title}</h4>
                <p className="step-description">{step.description}</p>
                {index < processSteps.length - 1 && (
                  <div className="step-connector">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="quality-commitment">
          <div className="commitment-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <h3>Engagement Qualité</h3>
          <p>
            Notre processus de production répond aux normes internationales les plus strictes. 
            Chaque produit est soumis à des contrôles qualité rigoureux pour garantir 
            la satisfaction de nos clients et la pérennité de leurs constructions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Capacity;
