import React from 'react';
import { createRoot } from 'react-dom/client';
import EducationalSection from './EducationalSection';

// Fonction pour rendre le composant quand le DOM est prêt
const renderEducationalSection = () => {
  const container = document.getElementById('educational-section-root');
  if (container) {
    const root = createRoot(container);
    root.render(<EducationalSection />);
  }
};

// S'assurer que le DOM est chargé avant de rendre
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderEducationalSection);
} else {
  renderEducationalSection();
}

// Export pour webpack
export default renderEducationalSection;
