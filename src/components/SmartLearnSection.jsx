// Ajoutons un composant pour le contenu des clubs
const ClubsContent = () => {
  const { currentClubs } = useSmartLearn();
  
  return (
    <div className="sl-clubs-container">
      {currentClubs.length > 0 ? (
        currentClubs.map(club => (
          <ClubSection key={`club-${club.id}`} club={club} />
        ))
      ) : (
        <NoResults />
      )}
    </div>
  );
};import React, { useState, useEffect, useContext, createContext, useCallback } from 'react';
import { createRoot } from 'react-dom/client';
import PropTypes from 'prop-types';

// Création du contexte pour la gestion d'état global
const SmartLearnContext = createContext();

// Composant principal SmartLearnApp
const SmartLearnApp = () => {
  // Chargement du CSS de manière programmatique
  useEffect(() => {
    // Style inline de base pour l'application
    const addInlineStyles = () => {
      const styleElement = document.createElement('style');
      styleElement.id = 'smartlearn-inline-css';
      styleElement.textContent = `
        /* Styles de base pour SmartLearn */
        .smartlearn-app {
          font-family: 'Roboto', Arial, sans-serif;
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          color: #333;
        }
        
        .sl-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          padding-bottom: 15px;
          border-bottom: 2px solid #f5f5f5;
        }
        
        .sl-main-title {
          font-size: 28px;
          font-weight: 700;
          color: #2a3f54;
          margin: 0;
        }
        
        .sl-search-container {
          position: relative;
          width: 300px;
        }
        
        .sl-search-bar {
          width: 100%;
          padding: 10px 15px;
          border: 1px solid #e0e0e0;
          border-radius: 25px;
          font-size: 14px;
          outline: none;
          transition: border-color 0.3s;
        }
        
        .sl-search-bar:focus {
          border-color: #5e72e4;
          box-shadow: 0 0 0 3px rgba(94, 114, 228, 0.1);
        }
        
        .sl-clear-search {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: #999;
          cursor: pointer;
          font-size: 14px;
          padding: 5px;
        }
        
        .sl-clear-search:hover {
          color: #333;
        }
        
        .sl-page-intro {
          text-align: center;
          margin-bottom: 40px;
        }
        
        .sl-section-title {
          font-size: 32px;
          font-weight: 700;
          color: #2a3f54;
          margin-bottom: 15px;
        }
        
        .sl-section-subtitle {
          font-size: 16px;
          color: #6c757d;
          max-width: 800px;
          margin: 0 auto;
        }
        
        .sl-filter-buttons {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 40px;
        }
        
        .sl-filter-btn {
          padding: 8px 18px;
          background-color: #f8f9fa;
          border: 1px solid #e9ecef;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 500;
          color: #495057;
          cursor: pointer;
          transition: all 0.2s;
        }
        
        .sl-filter-btn:hover {
          background-color: #e9ecef;
        }
        
        .sl-filter-btn.sl-active {
          background-color: #5e72e4;
          color: white;
          border-color: #5e72e4;
        }
        
        .sl-workshops-title {
          text-align: center;
          font-size: 24px;
          margin-bottom: 30px;
          color: #2a3f54;
        }
        
        .sl-clubs-container {
          display: flex;
          flex-direction: column;
          gap: 50px;
          margin-bottom: 40px;
        }
        
        .sl-club-section {
          background-color: #fff;
          border-radius: 10px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
          overflow: hidden;
          padding: 25px;
        }
        
        .sl-club-header {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 20px;
        }
        
        .sl-club-number {
          font-weight: 600;
          color: #6c757d;
        }
        
        .sl-club-title {
          font-size: 22px;
          margin: 0;
          color: #2a3f54;
        }
        
        .sl-workshops-count {
          color: #6c757d;
          font-size: 14px;
        }
        
        .sl-age-badge {
          background-color: #f8f9fa;
          padding: 4px 10px;
          border-radius: 15px;
          font-size: 12px;
          color: #495057;
          margin-left: auto;
        }
        
        .sl-club-description {
          background-color: #f8f9fa;
          padding: 15px;
          border-radius: 5px;
          border-left: 4px solid #5e72e4;
          margin-bottom: 25px;
          font-size: 14px;
          line-height: 1.6;
          color: #495057;
        }
        
        .sl-workshops-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }
          /* Styles pour le modal amélioré */
.sl-modal-overlay-enhanced {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: flex-start; /* Change de center à flex-start */
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  backdrop-filter: blur(5px);
  overflow-y: auto; /* Permet le défilement de la page entière */
  height: 100vh;
}

.sl-modal-content-enhanced {
  background-color: white;
  border-radius: 16px;
  width: 100%;
  max-width: 1100px;
  
  position: relative;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
  animation: modalSlideUp 0.3s ease-out;
  margin: 20px auto; /* Ajoute une marge pour éviter que la modal touche les bords */
}

@keyframes modalSlideUp {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.sl-modal-close-enhanced {
  position: absolute;
  top: 20px;
  right: 20px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  color: #333;
  transition: all 0.2s;
}

.sl-modal-close-enhanced:hover {
  background: white;
  transform: scale(1.1);
}

.sl-modal-header-enhanced {
  position: relative;
  height: 300px;
  overflow: hidden;
}

.sl-modal-hero-image {
  width: 100%;
  height: 100%;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
  padding: 40px;
}

.sl-modal-hero-content {
  color: white;
  width: 100%;
}

.sl-modal-breadcrumb {
  font-size: 14px;
  margin-bottom: 12px;
  opacity: 0.9;
}

.sl-breadcrumb-item {
  color: white;
}

.sl-breadcrumb-separator {
  margin: 0 8px;
  opacity: 0.7;
}

.sl-modal-main-title {
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 20px 0;
  line-height: 1.2;
}

.sl-modal-hero-badges {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.sl-hero-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  color: white;
}

.sl-age-badge-hero,
.sl-category-badge-hero {
  background-color: rgba(255, 255, 255, 0.2) !important;
  backdrop-filter: blur(10px);
}

.sl-modal-body-enhanced {
  display: grid;
  grid-template-columns: 350px 1fr;
  overflow: visible; /* Permet l'affichage de tout le contenu */
}

.sl-modal-sidebar {
  background-color: #f8f9fa;
  padding: 30px;
  border-right: 1px solid #e9ecef;
  position: sticky;
  top: 0; /* Garde la sidebar fixe pendant le défilement */
  height: fit-content; /* Ajout pour que la sidebar reste fixe */
}

.sl-sidebar-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.sl-sidebar-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 20px 0;
  color: #2a3f54;
}

.sl-info-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sl-info-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sl-info-icon {
  font-size: 20px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f1f3f4;
  border-radius: 8px;
}

.sl-info-label {
  font-size: 13px;
  color: #6c757d;
  margin-bottom: 2px;
}

.sl-info-value {
  font-size: 14px;
  font-weight: 600;
  color: #2a3f54;
}

.sl-price-section {
  text-align: center;
  margin-bottom: 24px;
}

.sl-price {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 4px;
  margin-bottom: 8px;
}

.sl-price-currency {
  font-size: 16px;
  color: #6c757d;
  font-weight: 500;
}

.sl-price-amount {
  font-size: 32px;
  font-weight: 700;
  color: #2a3f54;
}

.sl-price-period {
  font-size: 16px;
  color: #6c757d;
}

.sl-price-note {
  font-size: 13px;
  color: #6c757d;
}

.sl-cta-button {
  width: 100%;
  padding: 14px 20px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 16px;
  color: white;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 12px;
}

.sl-cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.sl-secondary-button {
  width: 100%;
  padding: 12px 20px;
  border: 2px solid #e9ecef;
  border-radius: 8px;
  background: white;
  font-weight: 600;
  font-size: 14px;
  color: #6c757d;
  cursor: pointer;
  transition: all 0.2s;
}

.sl-secondary-button:hover {
  border-color: #5e72e4;
  color: #5e72e4;
}

.sl-modal-main-content {
  padding: 30px;
}

.sl-content-section {
  margin-bottom: 40px;
}

.sl-section-heading {
  font-size: 24px;
  font-weight: 600;
  color: #2a3f54;
  margin: 0 0 20px 0;
}

.sl-description-enhanced {
  font-size: 16px;
  line-height: 1.7;
  color: #495057;
  margin: 0;
}

.sl-learning-objectives {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sl-objective-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border-left: 4px solid #28a745;
}

.sl-objective-icon {
  color: #28a745;
  font-weight: 600;
  font-size: 16px;
  margin-top: 2px;
}

.sl-curriculum {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.sl-curriculum-item {
  display: flex;
  gap: 20px;
  padding: 20px;
  background-color: #fff;
  border: 1px solid #e9ecef;
  border-radius: 8px;
}

.sl-curriculum-week {
  min-width: 100px;
  font-weight: 600;
  color: #5e72e4;
  font-size: 14px;
}

.sl-curriculum-content h4 {
  font-size: 16px;
  font-weight: 600;
  color: #2a3f54;
  margin: 0 0 8px 0;
}

.sl-curriculum-content p {
  font-size: 14px;
  color: #6c757d;
  margin: 0;
  line-height: 1.5;
}

.sl-prerequisites {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sl-prerequisite-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background-color: #fff3cd;
  border-radius: 8px;
  border-left: 4px solid #ffc107;
}

.sl-prerequisite-icon {
  font-size: 20px;
}

/* Responsive */
@media (max-width: 768px) {
  .sl-modal-body-enhanced {
    grid-template-columns: 1fr;
  }

  .sl-modal-sidebar {
    position: relative;
  }

  .sl-modal-main-content {
    order: 1;
  }

  .sl-modal-sidebar {
    order: 2;
  }
}
        
        .sl-workshop-card {
          background-color: #fff;
          border-radius: 8px;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        
        .sl-workshop-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
        }
        
        .sl-card-image-container {
          position: relative;
          height: 180px;
          background-color: #f1f1f1;
        }
        
        .sl-workshop-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transition: opacity 0.5s;
        }
        
        .sl-workshop-image.sl-loaded {
          opacity: 1;
        }
        
        .sl-image-error {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 14px;
        }
        
        .sl-club-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 14px;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
        }
        
        .sl-category-tag {
          position: absolute;
          top: 10px;
          right: 10px;
          background-color: rgba(0, 0, 0, 0.7);
          color: white;
          padding: 4px 10px;
          border-radius: 15px;
          font-size: 12px;
        }
        
        .sl-card-content {
          padding: 20px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }
        
        .sl-workshop-title {
          font-size: 18px;
          margin: 0 0 10px;
          color: #2a3f54;
        }
        
        .sl-workshop-meta {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
          font-size: 13px;
        }
        
        .sl-club-name {
          color: #5e72e4;
          font-weight: 500;
        }
        
        .sl-age-range {
          color: #6c757d;
        }
        
        .sl-workshop-description {
          color: #6c757d;
          font-size: 14px;
          line-height: 1.5;
          margin-bottom: 15px;
          flex-grow: 1;
        }
        
        .sl-discover-btn {
          background-color: transparent;
          border: 1px solid #5e72e4;
          color: #5e72e4;
          font-weight: 600;
          padding: 8px 15px;
          border-radius: 5px;
          cursor: pointer;
          transition: all 0.2s;
          align-self: flex-start;
          font-size: 13px;
        }
        
        .sl-discover-btn:hover {
          background-color: #5e72e4;
          color: white;
        }
        
        .sl-pagination {
          display: flex;
          justify-content: center;
          gap: 5px;
          margin-top: 40px;
        }
        
        .sl-page-btn, .sl-page-number {
          min-width: 35px;
          height: 35px;
          border: 1px solid #dee2e6;
          background-color: #fff;
          border-radius: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 14px;
          color: #495057;
        }
        
        .sl-page-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .sl-page-number:hover, .sl-page-btn:hover:not(:disabled) {
          background-color: #f8f9fa;
        }
        
        .sl-page-number.sl-active {
          background-color: #5e72e4;
          color: white;
          border-color: #5e72e4;
        }
        
        .sl-no-results {
          text-align: center;
          padding: 60px 20px;
          background-color: #f8f9fa;
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        
        .sl-no-results h3 {
          margin: 20px 0 10px;
          color: #495057;
        }
        
        .sl-no-results p {
          color: #6c757d;
          margin: 0;
        }
        
        .sl-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }
        
        .sl-modal-content {
          background-color: white;
          border-radius: 10px;
          width: 100%;
          max-width: 900px;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }
        
        .sl-modal-close {
          position: absolute;
          top: 15px;
          right: 20px;
          background: none;
          border: none;
          font-size: 28px;
          line-height: 1;
          cursor: pointer;
          color: #6c757d;
          z-index: 10;
        }
        
        .sl-modal-close:hover {
          color: #343a40;
        }
        
        .sl-modal-header {
          padding: 25px 30px 20px;
          border-bottom: 1px solid #e9ecef;
        }
        
        .sl-modal-club-info {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 15px;
        }
        
        .sl-modal-club-badge {
          width: 25px;
          height: 25px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
          font-size: 12px;
        }
        
        .sl-modal-club-title {
          font-size: 16px;
          margin: 0;
          color: #6c757d;
          font-weight: 500;
        }
        
        .sl-modal-workshop-title {
          font-size: 24px;
          margin: 0;
          color: #2a3f54;
        }
        
        .sl-modal-body {
          padding: 30px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        
        .sl-modal-image {
          width: 100%;
          border-radius: 8px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }
        
        .sl-modal-description {
          font-size: 15px;
          line-height: 1.6;
          color: #495057;
          margin-bottom: 20px;
        }
        
        .sl-modal-info {
          border-top: 1px solid #e9ecef;
          padding-top: 20px;
          margin-bottom: 20px;
        }
        
        .sl-modal-info p {
          margin: 10px 0;
          font-size: 14px;
          color: #495057;
        }
        
        .sl-register-btn {
          background-color: #5e72e4;
          color: white;
          border: none;
          padding: 12px 25px;
          border-radius: 5px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.2s;
          font-size: 14px;
          letter-spacing: 0.5px;
        }
        
        .sl-register-btn:hover {
          background-color: #4757c6;
        }
        
        /* Media Queries */
        @media (max-width: 768px) {
          .sl-modal-body {
            grid-template-columns: 1fr;
          }
          
          .sl-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }
          
          .sl-search-container {
            width: 100%;
          }
          
          .sl-workshops-grid {
            grid-template-columns: 1fr;
          }
        }
      `;
      document.head.appendChild(styleElement);
      
      return () => {
        const existingStyle = document.getElementById('smartlearn-inline-css');
        if (existingStyle) {
          document.head.removeChild(existingStyle);
        }
      };
    };
    
    // Essayer de charger le CSS externe, sinon utiliser le CSS inline
    try {
      const linkId = 'smartlearn-css';
      if (!document.getElementById(linkId)) {
        const link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = `${window.location.origin}/wp-content/themes/mon-theme-react-new/assets/css/SmartLearn.css`;
        
        // En cas d'erreur de chargement du CSS externe, utiliser le CSS inline
        link.onerror = () => {
          console.warn('Impossible de charger le CSS externe, utilisation du CSS inline.');
          addInlineStyles();
        };
        
        document.head.appendChild(link);
        
        return () => {
          const existingLink = document.getElementById(linkId);
          if (existingLink) {
            document.head.removeChild(existingLink);
          }
        };
      }
    } catch (error) {
      console.warn('Erreur lors du chargement du CSS, utilisation du CSS inline', error);
      return addInlineStyles();
    }
  }, []);

  return (
    <SmartLearnProvider>
      <div className="smartlearn-app">
        <Header />
        <main className="sl-main-content">
          <PageIntro
            title="Découvrez nos programmes"
            subtitle="Commencez l'aventure d'apprentissage avec un programme qui correspond à votre enfant"
          />
          <FilterButtons />
          <h2 className="sl-workshops-title">Nos Ateliers par Club</h2>
          <ClubsContent />
          <Pagination />
          <WorkshopDetailsModal />
        </main>
      </div>
    </SmartLearnProvider>
  );
};

// Provider pour le contexte
const SmartLearnProvider = ({ children }) => {
  // Données complètes des clubs
  const clubsData = [
    {
      id: 1,
      title: "Jeux de Logique",
      color: "#8E24AA",
      ageRange: "7-12 ans",
      category: "Populaire",
      description: "Le Club Jeux de Logique est conçu pour développer les capacités cognitives des enfants de 7 à 12 ans. À travers une variété de jeux stratégiques et mathématiques, les participants renforcent leur logique, leur raisonnement analytique et leurs compétences en résolution de problèmes. Ce programme stimulant encourage la réflexion structurée, la concentration et la persévérance face aux défis intellectuels, tout en cultivant le plaisir d'apprendre par le jeu.",
      workshops: [
        {
          title: "Calcul Mental",
          description: "Techniques et jeux pour améliorer la rapidité et la précision du calcul mental, développant ainsi les capacités mathématiques.",
          image: "/wp-content/uploads/calcul-mental.jpg",
          category: "Débutant"
        },
        {
          title: "Échecs",
          description: "Apprentissage du jeu d'échecs pour développer la pensée stratégique, la concentration et la planification à long terme.",
          image: "/wp-content/uploads/echecs.jpg",
          category: "Populaire"
        },
        {
          title: "Rubik's Cube",
          description: "Méthodes et techniques pour résoudre le célèbre casse-tête, développant la mémoire, la visualisation spatiale et la persévérance.",
          image: "/wp-content/uploads/rubiks-cube.jpg",
          category: "Débutant"
        }
      ]
    },
    {
      id: 2,
      title: "Sports",
      color: "#1E88E5",
      ageRange: "6-14 ans",
      category: "Populaire",
      description: "Le Club Sports offre un programme d'activités physiques diversifiées pour les enfants de 6 à 14 ans. Nous mettons l'accent sur le développement de la coordination motrice, la discipline personnelle et l'esprit d'équipe. À travers différentes disciplines sportives, les enfants apprennent les valeurs de persévérance, de fair-play et de dépassement de soi, tout en développant leurs capacités physiques dans un environnement sécurisé et encourageant.",
      workshops: [
        {
          title: "Gymnastique",
          description: "Développement de la souplesse, de l'équilibre et de la coordination à travers différents exercices gymniques adaptés à tous les niveaux.",
          image: "/wp-content/uploads/gymnastique.jpg",
          category: "Populaire"
        },
        {
          title: "Kajukenbo",
          description: "Art martial mixte enseignant l'autodéfense, la discipline et le respect, tout en développant la confiance en soi et la maîtrise corporelle.",
          image: "/wp-content/uploads/kajukenbo.jpg",
          category: "Débutant"
        },
        {
          title: "Football",
          description: "Apprentissage technique du football, développant l'esprit d'équipe, la coordination et l'endurance dans une ambiance ludique et conviviale.",
          image: "/wp-content/uploads/football.jpg",
          category: "Populaire"
        }
      ]
    },
    {
      id: 3,
      title: "Arts",
      color: "#43A047",
      ageRange: "5-15 ans",
      category: "Nouveau",
      description: "Le Club Arts propose une formation complète aux différentes formes d'expression artistique pour les enfants de 5 à 15 ans. Notre approche pédagogique encourageant la créativité et l'expression personnelle permet aux jeunes talents de s'épanouir dans divers domaines artistiques. Les participants développent leur sensibilité esthétique, leur confiance en leur potentiel créatif et leur capacité à communiquer des émotions à travers différents médiums.",
      workshops: [
        {
          title: "Ballet",
          description: "Initiation à la danse classique, développant la grâce, la posture et l'expression corporelle à travers des mouvements chorégraphiés.",
          image: "/wp-content/uploads/ballet.jpg",
          category: "Nouveau"
        },
        {
          title: "Théâtre",
          description: "Expression dramatique et jeu de rôle pour développer la confiance en soi, l'élocution et la créativité à travers des improvisations et saynètes.",
          image: "/wp-content/uploads/theatre.jpg",
          category: "Populaire"
        },
        {
          title: "Musique",
          description: "Découverte d'instruments et notions de solfège pour développer l'oreille musicale et la sensibilité artistique des enfants.",
          image: "/wp-content/uploads/musique.jpg",
          category: "Nouveau"
        }
      ]
    },
    {
      id: 4,
      title: "Tech",
      color: "#FB8C00",
      ageRange: "8-16 ans",
      category: "Outils",
      description: "Le Club Tech propose une formation technologique complète pour les enfants de 8 à 16 ans, les préparant aux défis du monde numérique de demain. Dans un environnement stimulant et innovant, les participants acquièrent des compétences numériques essentielles tout en développant leur créativité. Les ateliers encouragent la résolution de problèmes, la pensée critique et la collaboration, compétences indispensables dans notre société numérique en constante évolution.",
      workshops: [
        {
          title: "Coding",
          description: "Initiation à la programmation informatique avec des outils adaptés aux enfants pour développer la logique algorithmique et la créativité numérique.",
          image: "/wp-content/uploads/coding.jpg",
          category: "Outils"
        },
        {
          title: "Robotique",
          description: "Construction et programmation de robots pour comprendre les principes mécaniques et électroniques tout en s'amusant avec la technologie.",
          image: "/wp-content/uploads/robotique.jpg",
          category: "Nouveau"
        },
        {
          title: "Conception 3D",
          description: "Apprentissage de la modélisation en trois dimensions pour créer des objets virtuels et préparer les enfants aux technologies de fabrication modernes.",
          image: "/wp-content/uploads/conception-3d.jpg",
          category: "Outils"
        }
      ]
    },
    {
      id: 5,
      title: "Langues",
      color: "#E53935",
      ageRange: "4-16 ans",
      category: "Populaire",
      description: "Le Club Langues propose un apprentissage ludique des langues étrangères pour les enfants de 4 à 16 ans. Notre approche immersive et interactive permet aux jeunes d'acquérir naturellement de nouvelles compétences linguistiques tout en découvrant différentes cultures. Ce programme ouvre des horizons internationaux et prépare les enfants à évoluer avec confiance dans un monde globalisé, en développant leurs capacités de communication et leur sensibilité interculturelle.",
      workshops: [
        {
          title: "Arabe",
          description: "Apprentissage ludique de la langue arabe pour développer le vocabulaire, la compréhension et l'expression orale et écrite.",
          image: "/wp-content/uploads/arabe.jpg",
          category: "Débutant"
        },
        {
          title: "Français",
          description: "Perfectionnement de la langue française à travers des activités interactives, renforçant la grammaire, l'orthographe et l'expression.",
          image: "/wp-content/uploads/francais.jpg",
          category: "Débutant"
        },
        {
          title: "Anglais",
          description: "Immersion dans la langue anglaise par des jeux, chansons et conversations pour développer des compétences linguistiques naturellement.",
          image: "/wp-content/uploads/anglais.jpg",
          category: "Populaire"
        },
        {
          title: "Espagnol",
          description: "Initiation à l'espagnol à travers une pédagogie interactive, favorisant la compréhension et l'expression dans une ambiance hispanique.",
          image: "/wp-content/uploads/espagnol.jpg",
          category: "Nouveau"
        },
        {
          title: "Chinois",
          description: "Découverte du mandarin et de la culture chinoise avec une approche adaptée aux enfants, incluant calligraphie et traditions.",
          image: "/wp-content/uploads/chinois.jpg",
          category: "Nouveau"
        }
      ]
    },
    {
      id: 6,
      title: "Créativité",
      color: "#00ACC1",
      ageRange: "3-7 ans",
      category: "Débutant",
      description: "Le Club Créativité est spécialement conçu pour les enfants de 3 à 7 ans, offrant un programme d'éveil stimulant leur imagination et développant leur curiosité naturelle. À travers diverses activités ludiques et adaptées, les tout-petits explorent différentes formes d'expression et développent leurs capacités cognitives de manière holistique. Ce cadre bienveillant encourage l'autonomie et la confiance en soi dès le plus jeune âge.",
      workshops: [
        {
          title: "Smart Kids",
          description: "Programme d'éveil multidisciplinaire pour les plus jeunes, stimulant leur curiosité naturelle à travers des activités variées et ludiques.",
          image: "/wp-content/uploads/smart-kids.jpg",
          category: "Débutant"
        },
        {
          title: "Atelier Créatif",
          description: "Exploration artistique libre pour les enfants, combinant différentes techniques et matériaux pour stimuler l'imagination sans limites.",
          image: "/wp-content/uploads/atelier-creatif.jpg",
          category: "Nouveau"
        }
      ]
    }
  
    
    // ... [Le reste des données clubsData]
  ];

  // États et logique du Provider
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [filteredClubs, setFilteredClubs] = useState(clubsData);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);
  const clubsPerPage = 3;

  // Fonction de filtrage
  const filterClubs = useCallback(() => {
    let result = [...clubsData];
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.map(club => {
        const matchingWorkshops = club.workshops.filter(workshop => 
          workshop.title.toLowerCase().includes(query) || 
          workshop.description.toLowerCase().includes(query)
        );
        
        return matchingWorkshops.length > 0 ? {
          ...club,
          workshops: matchingWorkshops
        } : null;
      }).filter(Boolean);
    }
    
    if (activeFilter !== 'Tous') {
      result = result.map(club => {
        if (club.category === activeFilter) return club;
        
        const matchingWorkshops = club.workshops.filter(workshop => 
          workshop.category === activeFilter
        );
        
        return matchingWorkshops.length > 0 ? {
          ...club,
          workshops: matchingWorkshops
        } : null;
      }).filter(Boolean);
    }
    
    setFilteredClubs(result);
    setCurrentPage(1);
  }, [searchQuery, activeFilter, clubsData]);

  useEffect(() => {
    filterClubs();
  }, [searchQuery, activeFilter, filterClubs]);

  // Ajoutez cette fonction dans le SmartLearnProvider, après les autres useEffect

useEffect(() => {
  // Fonction pour gérer les paramètres d'URL et ouvrir automatiquement la modal
  const handleUrlParams = () => {
    const urlParams = new URLSearchParams(window.location.search);
    const clubId = urlParams.get('club');
    const atelierSlug = urlParams.get('atelier');
    
    if (clubId && atelierSlug) {
      // Trouver le club correspondant
      const club = clubsData.find(c => c.id === parseInt(clubId));
      if (club) {
        // Fonction pour convertir un titre en slug (inverse de slugify)
        const titleToSlug = (title) => {
          return title
            .toString()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')
            .replace(/[^\w-]+/g, '')
            .replace(/--+/g, '-');
        };
        
        // Trouver l'atelier correspondant au slug
        const workshop = club.workshops.find(w => titleToSlug(w.title) === atelierSlug);
        
        if (workshop) {
          // Ouvrir automatiquement la modal avec les détails de l'atelier
          setTimeout(() => {
            openWorkshopDetails(workshop, club.id, club.title, club.color, club.ageRange);
          }, 500); // Petit délai pour s'assurer que tout est chargé
        }
      }
    }
  };
  
  // Exécuter au chargement de la page
  handleUrlParams();
  
  // Écouter les changements d'URL (pour les navigations back/forward)
  const handlePopState = () => {
    const urlParams = new URLSearchParams(window.location.search);
    if (!urlParams.get('club') && !urlParams.get('atelier')) {
      // Si plus de paramètres, fermer la modal
      closeWorkshopDetails();
    } else {
      handleUrlParams();
    }
  };
  
  window.addEventListener('popstate', handlePopState);
  
  return () => {
    window.removeEventListener('popstate', handlePopState);
  };
}, [clubsData]); // Dépendance sur clubsData pour s'assurer que les données sont chargées

  // Pagination
  const indexOfLastClub = currentPage * clubsPerPage;
  const indexOfFirstClub = indexOfLastClub - clubsPerPage;
  const currentClubs = filteredClubs.slice(indexOfFirstClub, indexOfLastClub);
  const totalPages = Math.ceil(filteredClubs.length / clubsPerPage);

  // Fonctions utilitaires
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const openWorkshopDetails = (workshop, clubId, clubTitle, clubColor, ageRange) => {
    setSelectedWorkshop({ ...workshop, clubId, clubTitle, clubColor, ageRange });
  };
  const closeWorkshopDetails = () => setSelectedWorkshop(null);

  return (
    <SmartLearnContext.Provider
      value={{
        clubsData,
        filteredClubs,
        currentClubs,
        searchQuery,
        setSearchQuery,
        activeFilter,
        setActiveFilter,
        currentPage,
        totalPages,
        paginate,
        selectedWorkshop,
        openWorkshopDetails,
        closeWorkshopDetails
      }}
    >
      {children}
    </SmartLearnContext.Provider>
  );
};

SmartLearnProvider.propTypes = {
  children: PropTypes.node.isRequired
};

// Hook personnalisé pour utiliser le contexte
const useSmartLearn = () => {
  const context = useContext(SmartLearnContext);
  if (!context) {
    throw new Error("useSmartLearn doit être utilisé à l'intérieur d'un SmartLearnProvider");
  }
  return context;
};

// Composants
const Header = () => {
  const { searchQuery, setSearchQuery } = useSmartLearn();
  
  return (
    <header className="sl-header">
      <h1 className="sl-main-title">SmartLearn</h1>
      <div className="sl-search-container">
        <input
          type="search"
          className="sl-search-bar"
          placeholder="Rechercher un programme..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button 
            className="sl-clear-search" 
            onClick={() => setSearchQuery('')}
            aria-label="Effacer la recherche"
          >
            ✕
          </button>
        )}
      </div>
    </header>
  );
};

const PageIntro = ({ title, subtitle }) => (
  <div className="sl-page-intro">
    <h2 className="sl-section-title">{title}</h2>
    <p className="sl-section-subtitle">{subtitle}</p>
  </div>
);

PageIntro.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired
};

const FilterButtons = () => {
  const { activeFilter, setActiveFilter } = useSmartLearn();
  const filters = ['Tous', 'Nouveau', 'Débutant', 'Populaire', 'Outils'];

  return (
    <div className="sl-filter-buttons">
      {filters.map(filter => (
        <button
          key={filter}
          className={`sl-filter-btn ${activeFilter === filter ? 'sl-active' : ''}`}
          onClick={() => setActiveFilter(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

const WorkshopCard = ({ workshop, clubId, clubTitle, clubColor, ageRange }) => {
  const { openWorkshopDetails } = useSmartLearn();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  // Création d'une URL avec paramètres GET qui fonctionne immédiatement
  const createWorkshopUrl = () => {
    // Transforme le titre en slug URL pour les paramètres
    const slugify = (text) => {
      return text
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Supprime les accents
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-') // Remplace les espaces par des tirets
        .replace(/[^\w-]+/g, '') // Supprime les caractères non alphanumériques
        .replace(/--+/g, '-'); // Remplace les tirets multiples par un seul
    };
    
    const clubSlug = slugify(clubTitle);
    const workshopSlug = slugify(workshop.title);
    
    // Utilise la page actuelle avec des paramètres GET
    const currentPage = window.location.pathname;
    return `${currentPage}?club=${clubId}&atelier=${workshopSlug}&club-name=${clubSlug}`;
  };

  const handleDiscoverClick = (e) => {
    // Empêcher le comportement par défaut du lien
    e.preventDefault();
    
    // Créer l'URL avec les paramètres
    const workshopUrl = createWorkshopUrl();
    
    // Ouvrir dans une nouvelle fenêtre/onglet
    window.open(workshopUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <article className="sl-workshop-card">
      <div className="sl-card-image-container">
        {!imageError ? (
          <img
            src={workshop.image}
            alt={`Illustration ${workshop.title}`}
            className={`sl-workshop-image ${imageLoaded ? 'sl-loaded' : ''}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            loading="lazy"
          />
        ) : (
          <div className="sl-image-error" style={{ backgroundColor: clubColor }}>
            <span>Image non disponible</span>
          </div>
        )}
        <div className="sl-club-badge" style={{ backgroundColor: clubColor }}>
          {clubId}
        </div>
        {workshop.category && (
          <div className="sl-category-tag">{workshop.category}</div>
        )}
      </div>
      <div className="sl-card-content">
        <h3 className="sl-workshop-title">{workshop.title}</h3>
        <div className="sl-workshop-meta">
          <span className="sl-club-name">{clubTitle}</span>
          <span className="sl-age-range">{ageRange}</span>
        </div>
        <p className="sl-workshop-description">{workshop.description}</p>
        
        {/* Correction : Bouton qui ouvre vraiment une nouvelle fenêtre */}
        <button 
          className="sl-discover-btn"
          onClick={handleDiscoverClick}
          type="button"
        >
          DÉCOUVRIR
        </button>
      </div>
    </article>
  );
};

WorkshopCard.propTypes = {
  workshop: PropTypes.shape({
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    category: PropTypes.string
  }).isRequired,
  clubId: PropTypes.number.isRequired,
  clubTitle: PropTypes.string.isRequired,
  clubColor: PropTypes.string.isRequired,
  ageRange: PropTypes.string.isRequired
};

// Dans votre code principal, trouvez l'ancien composant WorkshopDetailsModal et remplacez-le par celui-ci :

const WorkshopDetailsModal = () => {
  const { selectedWorkshop, closeWorkshopDetails } = useSmartLearn();
  
  if (!selectedWorkshop) return null;

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div className="sl-modal-overlay-enhanced" onClick={closeWorkshopDetails}>
      <div 
        className="sl-modal-content-enhanced" 
        onClick={e => e.stopPropagation()}
      >
        <button className="sl-modal-close-enhanced" onClick={closeWorkshopDetails}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        {/* Header avec image de fond */}
        <div className="sl-modal-header-enhanced">
          <div 
            className="sl-modal-hero-image"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${selectedWorkshop.image})`,
              backgroundColor: selectedWorkshop.clubColor
            }}
          >
            <div className="sl-modal-hero-content">
              <div className="sl-modal-breadcrumb">
                <span className="sl-breadcrumb-item">{selectedWorkshop.clubTitle}</span>
                <span className="sl-breadcrumb-separator">›</span>
                <span className="sl-breadcrumb-item">{selectedWorkshop.title}</span>
              </div>
              <h1 className="sl-modal-main-title">{selectedWorkshop.title}</h1>
              <div className="sl-modal-hero-badges">
                <span className="sl-hero-badge" style={{ backgroundColor: selectedWorkshop.clubColor }}>
                  Club {selectedWorkshop.clubId}
                </span>
                <span className="sl-hero-badge sl-age-badge-hero">
                  {selectedWorkshop.ageRange}
                </span>
                <span className="sl-hero-badge sl-category-badge-hero">
                  {selectedWorkshop.category}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="sl-modal-body-enhanced">
          {/* Sidebar avec informations clés */}
          <div className="sl-modal-sidebar">
            <div className="sl-sidebar-card">
              <h3 className="sl-sidebar-title">Informations du Programme</h3>
              <div className="sl-info-grid">
                <div className="sl-info-item">
                  <div className="sl-info-icon">🎯</div>
                  <div>
                    <div className="sl-info-label">Âge requis</div>
                    <div className="sl-info-value">{selectedWorkshop.ageRange}</div>
                  </div>
                </div>
                <div className="sl-info-item">
                  <div className="sl-info-icon">⭐</div>
                  <div>
                    <div className="sl-info-label">Niveau</div>
                    <div className="sl-info-value">{selectedWorkshop.category}</div>
                  </div>
                </div>
                <div className="sl-info-item">
                  <div className="sl-info-icon">👥</div>
                  <div>
                    <div className="sl-info-label">Club</div>
                    <div className="sl-info-value">{selectedWorkshop.clubTitle}</div>
                  </div>
                </div>
                <div className="sl-info-item">
                  <div className="sl-info-icon">⏱️</div>
                  <div>
                    <div className="sl-info-label">Durée</div>
                    <div className="sl-info-value">8 semaines</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="sl-sidebar-card">
              <h3 className="sl-sidebar-title">Inscription</h3>
              <div className="sl-price-section">
                <div className="sl-price">
                  <span className="sl-price-currency">MAD</span>
                  <span className="sl-price-amount">1,200</span>
                  <span className="sl-price-period">/mois</span>
                </div>
                <div className="sl-price-note">Matériel inclus</div>
              </div>
              <button className="sl-cta-button" style={{ backgroundColor: selectedWorkshop.clubColor }}>
                <span>S'inscrire maintenant</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="sl-secondary-button">
                Demander plus d'infos
              </button>
            </div>
          </div>

          {/* Contenu principal */}
          <div className="sl-modal-main-content">
            <div className="sl-content-section">
              <h2 className="sl-section-heading">À propos de cet atelier</h2>
              <p className="sl-description-enhanced">{selectedWorkshop.description}</p>
            </div>

            <div className="sl-content-section">
              <h2 className="sl-section-heading">Ce que vous allez apprendre</h2>
              <div className="sl-learning-objectives">
                <div className="sl-objective-item">
                  <div className="sl-objective-icon">✓</div>
                  <div>Développer les compétences fondamentales</div>
                </div>
                <div className="sl-objective-item">
                  <div className="sl-objective-icon">✓</div>
                  <div>Maîtriser les techniques avancées</div>
                </div>
                <div className="sl-objective-item">
                  <div className="sl-objective-icon">✓</div>
                  <div>Pratiquer avec des projets concrets</div>
                </div>
                <div className="sl-objective-item">
                  <div className="sl-objective-icon">✓</div>
                  <div>Gagner en confiance et autonomie</div>
                </div>
              </div>
            </div>

            <div className="sl-content-section">
              <h2 className="sl-section-heading">Programme détaillé</h2>
              <div className="sl-curriculum">
                <div className="sl-curriculum-item">
                  <div className="sl-curriculum-week">Semaine 1-2</div>
                  <div className="sl-curriculum-content">
                    <h4>Introduction et bases</h4>
                    <p>Découverte des concepts fondamentaux et premiers exercices pratiques</p>
                  </div>
                </div>
                <div className="sl-curriculum-item">
                  <div className="sl-curriculum-week">Semaine 3-4</div>
                  <div className="sl-curriculum-content">
                    <h4>Développement des compétences</h4>
                    <p>Approfondissement et mise en pratique des techniques apprises</p>
                  </div>
                </div>
                <div className="sl-curriculum-item">
                  <div className="sl-curriculum-week">Semaine 5-6</div>
                  <div className="sl-curriculum-content">
                    <h4>Projets pratiques</h4>
                    <p>Réalisation de projets concrets pour consolider les acquis</p>
                  </div>
                </div>
                <div className="sl-curriculum-item">
                  <div className="sl-curriculum-week">Semaine 7-8</div>
                  <div className="sl-curriculum-content">
                    <h4>Perfectionnement</h4>
                    <p>Techniques avancées et préparation du projet final</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="sl-content-section">
              <h2 className="sl-section-heading">Prérequis</h2>
              <div className="sl-prerequisites">
                <div className="sl-prerequisite-item">
                  <div className="sl-prerequisite-icon">📚</div>
                  <div>Aucune expérience préalable requise</div>
                </div>
                <div className="sl-prerequisite-item">
                  <div className="sl-prerequisite-icon">🎯</div>
                  <div>Motivation et envie d'apprendre</div>
                </div>
                <div className="sl-prerequisite-item">
                  <div className="sl-prerequisite-icon">⏰</div>
                  <div>Disponibilité pour les sessions</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ClubSection = ({ club }) => {
  return (
    <section 
      className="sl-club-section"
      id={`club-${club.id}`}  // Ajout de l'ID pour l'ancre
      data-club-id={club.id}  // Attribut data pour identification
      style={{
        scrollMarginTop: '20px', // Espace au-dessus lors du scroll
        transition: 'box-shadow 0.3s ease' // Animation pour le highlight
      }}
    >
      <div className="sl-club-header">
        <span className="sl-club-number">Club {club.id}:</span>
        <h3 className="sl-club-title">{club.title}</h3>
        <span className="sl-workshops-count">({club.workshops.length} ateliers)</span>
        <span className="sl-age-badge">{club.ageRange}</span>
      </div>
      <div className="sl-club-description" style={{ borderLeftColor: club.color }}>
        {club.description}
      </div>
      <div className="sl-workshops-grid">
        {club.workshops.map((workshop, index) => (
          <WorkshopCard
            key={`${club.id}-${index}`}
            workshop={workshop}
            clubId={club.id}
            clubTitle={club.title}
            clubColor={club.color}
            ageRange={club.ageRange}
          />
        ))}
      </div>
    </section>
  );
};

ClubSection.propTypes = {
  club: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    color: PropTypes.string.isRequired,
    ageRange: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    workshops: PropTypes.array.isRequired
  }).isRequired
};

const Pagination = () => {
  const { currentPage, totalPages, paginate } = useSmartLearn();
  
  if (totalPages <= 1) return null;

  return (
    <nav className="sl-pagination">
      <button 
        className="sl-page-btn"
        onClick={() => paginate(currentPage - 1)}
        disabled={currentPage === 1}
      >
        &laquo;
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
        <button
          key={number}
          className={`sl-page-number ${currentPage === number ? 'sl-active' : ''}`}
          onClick={() => paginate(number)}
        >
          {number}
        </button>
      ))}
      <button 
        className="sl-page-btn"
        onClick={() => paginate(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        &raquo;
      </button>
    </nav>
  );
};

const NoResults = () => (
  <div className="sl-no-results">
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" fill="#999"/>
    </svg>
    <h3>Aucun résultat trouvé</h3>
    <p>Essayez de modifier vos critères de recherche ou de filtrage.</p>
  </div>
);

// Composant SmartLearnSection correctement défini
const SmartLearnSection = () => {
  return (
    <div id="smartlearn-root">
      <SmartLearnApp />
    </div>
  );
};

// Rendu de l'application
const init = () => {
  const rootElement = document.getElementById('smartlearn-root');
  if (rootElement) {
    const root = createRoot(rootElement);
    root.render(<SmartLearnSection />);
  } else {
    console.error("Élément racine 'smartlearn-root' non trouvé dans le DOM");
  }
};

// Exécution de l'initialisation
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

export default SmartLearnSection;