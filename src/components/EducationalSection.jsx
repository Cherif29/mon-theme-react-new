import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';

// Composant EducationalSection avec la nouvelle structure d'animation
const EducationalSection = () => {
  const [hovered, setHovered] = useState(false);

  // Chargement dynamique du CSS
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${window.location.origin}/wp-content/themes/mon-theme-react-new/assets/css/educational-section.css`;
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Animations GSAP optimisées
  useEffect(() => {
    const animations = [
      { selector: '.educational-section h2.text-4xl', props: { opacity: 0, y: 30, duration: 1, ease: 'power3.out' } },
      { selector: '.educational-section p.text-gray-600', props: { opacity: 0, y: 20, duration: 0.8, delay: 0.4, ease: 'power3.out' } },
      { selector: '.educational-section button', props: { opacity: 0, y: 20, duration: 0.8, delay: 0.6, ease: 'power3.out' } },
      { selector: '.educational-section .bubble-top', props: { opacity: 0, scale: 0.8, duration: 1, delay: 0.8, ease: 'back.out(1.7)' } },
      { selector: '.educational-section .bubble-middle', props: { opacity: 0, scale: 0.8, duration: 1, delay: 1.0, ease: 'back.out(1.7)' } },
      { selector: '.educational-section .bubble-bottom', props: { opacity: 0, scale: 0.8, duration: 1, delay: 1.2, ease: 'back.out(1.7)' } },
    ];

    animations.forEach(({ selector, props }) => {
      gsap.from(selector, props);
    });
  }, []);
  
  return (
    <div className="w-full bg-white py-16 px-4 md:px-8 overflow-hidden educational-section">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        {/* Section de gauche avec texte */}
        <div className="w-full md:w-1/2 mb-8 md:mb-0 pr-0 md:pr-8">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Les supports 
            <br />
            pédagogiques fournis
            <br />
            sont <span className="relative inline-block">
              <span className="text-purple-600 italic">enjoyable</span>
              <span className="absolute -top-1 left-0 w-full h-full">
                <svg viewBox="0 0 200 50" className="w-full h-full">
                  <path 
                    d="M10,35 Q50,10 190,30" 
                    fill="none" 
                    stroke="#FFC84E" 
                    strokeWidth="6" 
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span> pour
            <br />
            les enfants
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Ne vous inquiétez pas ! Vos enfants s'amuseront tout en apprenant avec nos
            supports qui sont faciles à comprendre.
          </p>
          <button 
            className="flex items-center bg-white text-purple-600 px-6 py-3 rounded-full border border-purple-600 transition duration-300 hover:bg-purple-100"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <span className="mr-2">Learn more</span>
            <div className={`w-6 h-6 rounded-full bg-purple-600 flex items-center justify-center transition-transform duration-300 ${hovered ? 'translate-x-1' : ''}`}>
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </button>
        </div>
        
        {/* Section de droite avec images */}
        <div className="w-full md:w-1/2 relative h-96">
          {/* Bulle du haut */}
          <div className="absolute top-0 right-0 w-64 h-40 rounded-3xl bg-purple-100 overflow-hidden flex items-center bubble-top">
            <div className="absolute top-2 right-2 w-16 h-16 rounded-full bg-yellow-300"></div>
            <div className="pl-4">
              <img 
                src={`${window.wpData?.templateUrl || ''}/assets/images/child-with-teddy.jpg`}
                alt="Enfant avec ours en peluche" 
                className="rounded-full object-cover w-24 h-24"
              />
            </div>
          </div>
          
          {/* Bulle du milieu */}
          <div className="absolute top-1/3 right-4 w-64 h-32 rounded-3xl bg-purple-500 overflow-hidden flex items-center bubble-middle">
            <div className="absolute left-0 w-24 h-full">
              <svg viewBox="0 0 100 100" className="w-full h-full text-purple-400">
                <path d="M0,20 Q10,10 20,20 Q30,30 40,20 Q50,10 60,20 Q70,30 80,20 Q90,10 100,20 V100 H0 Z" fill="currentColor" />
              </svg>
            </div>
            <div className="absolute right-4 flex items-center h-full">
              <img 
                src={`${window.wpData?.templateUrl || ''}/assets/images/teen-presenting.jpg`}
                alt="Adolescente qui présente" 
                className="rounded-full object-cover w-20 h-20"
              />
            </div>
          </div>
          
          {/* Bulle du bas */}
          <div className="absolute bottom-0 right-8 w-64 h-40 rounded-3xl bg-yellow-300 overflow-hidden flex items-center bubble-bottom">
            <div className="absolute bottom-2 right-2">
              <svg viewBox="0 0 100 100" className="w-16 h-16 text-purple-600">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="6" />
                <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="6" />
                <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="6" />
                <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="6" />
              </svg>
            </div>
            <div className="pl-4 flex items-center h-full">
              <img 
                src={`${window.wpData?.templateUrl || ''}/assets/images/girl-with-paper.jpg`}
                alt="Fille avec papier" 
                className="rounded-full object-cover w-20 h-20"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// CSS de secours en cas de problème avec le chargement du fichier CSS externe
const fallbackStyles = `
.educational-section {
  position: relative;
  overflow: hidden;
}
/* Animation des bulles au survol */
.educational-section .bubble-top,
.educational-section .bubble-middle,
.educational-section .bubble-bottom {
  transition: all 0.3s ease;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}
.educational-section .bubble-top:hover {
  transform: translateY(-5px) rotate(2deg);
  box-shadow: 0 15px 25px rgba(0, 0, 0, 0.15);
}
.educational-section .bubble-middle:hover {
  transform: translateX(-5px);
  box-shadow: 0 15px 25px rgba(0, 0, 0, 0.15);
}
.educational-section .bubble-bottom:hover {
  transform: translateY(5px) rotate(-2deg);
  box-shadow: 0 15px 25px rgba(0, 0, 0, 0.15);
}
/* Animation du trait jaune sous "enjoyable" */
.educational-section svg path[stroke="#FFC84E"] {
  stroke-dasharray: 200;
  stroke-dashoffset: 200;
  animation: drawLine 1.5s ease forwards 1s;
}
@keyframes drawLine {
  to {
    stroke-dashoffset: 0;
  }
}
/* Responsive */
@media (max-width: 768px) {
  .educational-section .bubble-top,
  .educational-section .bubble-middle,
  .educational-section .bubble-bottom {
    transform: scale(0.8);
  }
}
`;

// Fonction pour injecter les styles de secours
const injectFallbackStyles = () => {
  const styleElement = document.createElement('style');
  styleElement.textContent = fallbackStyles;
  document.head.appendChild(styleElement);
  
  // Retourne une fonction pour nettoyer les styles si nécessaire
  return () => {
    if (document.head.contains(styleElement)) {
      document.head.removeChild(styleElement);
    }
  };
};

// Fonction pour rendre le composant quand le DOM est prêt
const renderEducationalSection = () => {
  // Injecter les styles de secours en cas de problème avec le CSS externe
  let cleanupStyles;
  
  // Vérifier si le fichier CSS externe existe, sinon utiliser les styles de secours
  const cssUrl = `${window.location.origin}/wp-content/themes/mon-theme-react-new/assets/css/educational-section.css`;
  fetch(cssUrl)
    .then(response => {
      if (!response.ok) {
        console.warn('Le fichier CSS externe est introuvable. Utilisation des styles de secours.');
        cleanupStyles = injectFallbackStyles();
      }
    })
    .catch(() => {
      console.warn('Impossible de vérifier le fichier CSS externe. Utilisation des styles de secours.');
      cleanupStyles = injectFallbackStyles();
    });
  
  // Rendre le composant
  const container = document.getElementById('educational-section-root');
  if (container) {
    const root = createRoot(container);
    root.render(<EducationalSection />);
  } else {
    console.error("Élément avec ID 'educational-section-root' introuvable dans le DOM.");
  }
  
  // Retourner une fonction de nettoyage
  return () => {
    if (cleanupStyles) cleanupStyles();
  };
};

// S'assurer que le DOM est chargé avant de rendre
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderEducationalSection);
} else {
  renderEducationalSection();
}

export default EducationalSection;
// Export de la fonction de rendu pour utilisation dans d'autres modules
export { renderEducationalSection };