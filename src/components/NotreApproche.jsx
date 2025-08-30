import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';

const NotreApproche = () => {
  // Chargement du CSS de manière programmatique
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${window.location.origin}/wp-content/themes/mon-theme-react-new/assets/css/notre-approche.css`;
    document.head.appendChild(link);
    
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Animations GSAP et interactions
  useEffect(() => {
    // Animations d'entrée
    gsap.from('.title-wrapper', {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power3.out',
    });

    gsap.from('.mood-tag', {
      opacity: 0,
      y: 20,
      stagger: 0.2,
      duration: 0.8,
      delay: 0.4,
      ease: 'power3.out',
    });

    gsap.from('.approche-card', {
      opacity: 0,
      y: 50,
      stagger: 0.3,
      duration: 1,
      delay: 0.6,
      ease: 'power3.out',
    });

    // Gestion des interactions sur les cartes
    const cards = document.querySelectorAll('.approche-card');
    const eventHandlers = [];

    cards.forEach((card, index) => {
      const handlers = {
        mouseMove: (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          const rotateY = (x / (rect.width / 2)) * 5;
          const rotateX = -(y / (rect.height / 2)) * 5;

          const inner = card.querySelector('.card-inner');
          const overlay = card.querySelector('.card-overlay');
          if (inner && overlay) {
            inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            overlay.style.background = `linear-gradient(${y}deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))`;
          }
        },
        mouseLeave: () => {
          const inner = card.querySelector('.card-inner');
          const overlay = card.querySelector('.card-overlay');
          if (inner && overlay) {
            inner.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            overlay.style.background = 'rgba(255, 255, 255, 0.1)';
          }
        },
      };

      card.addEventListener('mousemove', handlers.mouseMove);
      card.addEventListener('mouseleave', handlers.mouseLeave);

      eventHandlers[index] = handlers;
    });

    // Nettoyage
    return () => {
      cards.forEach((card, index) => {
        const handlers = eventHandlers[index];
        if (handlers) {
          card.removeEventListener('mousemove', handlers.mouseMove);
          card.removeEventListener('mouseleave', handlers.mouseLeave);
        }
      });
    };
  }, []);

  return (
    <section className="notre-approche-section">
      <div className="approche-header">
        <div className="title-wrapper">
          <p className="subtitle">Notre Approche</p>
          <h2 className="section-title">
            Notre <span className="text-accent">Approche</span>
          </h2>
        </div>
        <div className="mood-tags">
          <span className="mood-tag tag-funny">#funny</span>
          <span className="mood-tag tag-enjoy">#enjoy</span>
          <span className="mood-tag tag-happy">#happy</span>
        </div>
      </div>

      <div className="approche-grid">
        <div className="approche-card card-pedagogique">
          <div className="card-inner">
            <div className="card-gradient"></div>
            <div className="card-overlay"></div>
            <div className="card-pattern circles"></div>
            <div className="card-front">
              <div className="card-badge">
                <div className="icon-badge">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 6L15 10L12 6M12 6L9 10L6 6H12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6 12H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M6 18H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
              </div>
              <h3 className="card-title">Méthodes Pédagogiques</h3>
              <div className="card-separator"></div>
              <p className="card-description">
                Des programmes adaptés aux besoins individuels de chaque élève.
              </p>
            </div>
          </div>
        </div>

        <div className="approche-card card-innovation">
          <div className="card-inner">
            <div className="card-gradient"></div>
            <div className="card-overlay"></div>
            <div className="card-pattern waves"></div>
            <div className="card-front">
              <div className="card-badge">
                <div className="icon-badge">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9.66347 17H14.3364" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 7V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 3V4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M19 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M4 12H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M17.6569 6.34315L18.364 5.63604" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M5.63599 18.364L6.34309 17.6569" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M6.34309 6.34315L5.63599 5.63604" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M18.364 18.364L17.6569 17.6569" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <h3 className="card-title">Innovation & Technologie</h3>
              <div className="card-separator"></div>
              <p className="card-description">
                Utilisation des outils numérique et méthodes d'apprentissage moderne
              </p>
            </div>
          </div>
        </div>

        <div className="approche-card card-creatif">
          <div className="card-inner">
            <div className="card-gradient"></div>
            <div className="card-overlay"></div>
            <div className="card-pattern dots"></div>
            <div className="card-front">
              <div className="card-badge">
                <div className="icon-badge">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M12 8V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M9 22H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M12 22V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
              </div>
              <h3 className="card-title">Développement Créatif</h3>
              <div className="card-separator"></div>
              <p className="card-description">
                Encourager l'expression artistique et la pensée critique des enfants
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Fonction pour rendre le composant quand le DOM est prêt
const renderComponent = () => {
  const container = document.getElementById('notre-approche-root');
  if (container) {
    const root = createRoot(container);
    root.render(<NotreApproche />);
  }
};

// S'assurer que le DOM est chargé avant de rendre
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderComponent);
} else {
  renderComponent();
}

export default NotreApproche;