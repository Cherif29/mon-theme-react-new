import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';

// Composant principal des statistiques
const StatisticsDisplay = () => {
  // Animation de comptage pour chaque statistique
  const [clubCount, setClubCount] = useState(0);
  const [workshopCount, setWorkshopCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);
  const [satisfactionCount, setSatisfactionCount] = useState(0);

  useEffect(() => {
    // Animation pour +7 Clubs
    const clubInterval = setInterval(() => {
      setClubCount(prev => prev < 7 ? prev + 1 : prev);
    }, 300);
    
    // Animation pour +24 Ateliers
    const workshopInterval = setInterval(() => {
      setWorkshopCount(prev => prev < 24 ? prev + 1 : prev);
    }, 100);
    
    // Animation pour +45000 Élèves
    const studentInterval = setInterval(() => {
      setStudentCount(prev => prev < 45000 ? prev + Math.floor(45000/50) : 45000);
    }, 40);
    
    // Animation pour 100% Satisfaction
    const satisfactionInterval = setInterval(() => {
      setSatisfactionCount(prev => prev < 100 ? prev + 2 : 100);
    }, 20);
    
    return () => {
      clearInterval(clubInterval);
      clearInterval(workshopInterval);
      clearInterval(studentInterval);
      clearInterval(satisfactionInterval);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center w-full h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white relative overflow-hidden">
      {/* Éléments d'arrière-plan animés */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-blue-500 opacity-20"
            style={{
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 10 + 10}s infinite linear`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
        
        {/* Cercles concentriques */}
        {[300, 400, 500].map((size, i) => (
          <div 
            key={i}
            className="absolute rounded-full border border-blue-500 opacity-10 left-1/2 top-1/2"
            style={{
              width: size,
              height: size,
              marginLeft: -size/2,
              marginTop: -size/2,
              animation: `pulse ${6 + i*2}s infinite ease-in-out`
            }}
          />
        ))}
      </div>
      
      {/* Titre - TAILLE RÉDUITE ET REPOSITIONNÉ */}
      <div className="relative z-10 mb-6 mt-8 text-center">
        <h1 className="text-2xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 animate-pulse">
          CHIFFRES CLÉS
        </h1>
        <p className="text-gray-300 text-sm">PERFORMANCE ÉDUCATIVE</p>
      </div>
      
      {/* Grille des statistiques */}
      <div className="grid grid-cols-2 gap-8 w-full max-w-4xl px-4 z-10">
        {/* +7 Clubs */}
        <div className="relative flex flex-col items-center">
          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-900/50 relative overflow-hidden group animate-bounce-slow">
            {/* Effet de brillance 3D */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white to-transparent opacity-20 rounded-full" />
            
            {/* Compteur animé */}
            <div className="text-center">
              <div className="text-5xl font-bold mb-1">+{clubCount}</div>
              <div className="text-sm tracking-wider">CLUBS</div>
            </div>
            
            {/* Icône */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 opacity-70">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15 8L21 9L16.5 14L18 20L12 17L6 20L7.5 14L3 9L9 8L12 2Z" fill="white" />
              </svg>
            </div>
          </div>
          
          {/* Ligne de connexion */}
          <div className="absolute right-0 top-1/2 w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-30 hidden md:block" />
        </div>
        
        {/* +24 Ateliers */}
        <div className="relative flex flex-col items-center">
          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-purple-500 to-purple-800 flex items-center justify-center shadow-lg shadow-purple-900/50 relative overflow-hidden group animate-bounce-slow" style={{ animationDelay: '0.5s' }}>
            {/* Effet de brillance 3D */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white to-transparent opacity-20 rounded-full" />
            
            {/* Compteur animé */}
            <div className="text-center">
              <div className="text-5xl font-bold mb-1">+{workshopCount}</div>
              <div className="text-sm tracking-wider">ATELIERS</div>
            </div>
            
            {/* Icône */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 opacity-70">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM9 17H7V10H9V17ZM13 17H11V7H13V17ZM17 17H15V13H17V17Z" fill="white" />
              </svg>
            </div>
          </div>
          
          {/* Ligne de connexion */}
          <div className="absolute left-0 bottom-0 h-16 w-1 bg-gradient-to-b from-purple-500 to-green-500 opacity-30 hidden md:block" style={{ transform: 'rotate(45deg) translate(30px, 20px)' }} />
        </div>
        
        {/* +45000 Élèves Formés */}
        <div className="relative flex flex-col items-center mt-8">
          <div className="w-56 h-56 rounded-full bg-gradient-to-br from-green-500 to-green-800 flex items-center justify-center shadow-lg shadow-green-900/50 relative overflow-hidden group animate-bounce-slow" style={{ animationDelay: '1s' }}>
            {/* Effet de brillance 3D */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white to-transparent opacity-20 rounded-full" />
            
            {/* Compteur animé */}
            <div className="text-center">
              <div className="text-4xl font-bold mb-1">+{studentCount.toLocaleString()}</div>
              <div className="text-sm tracking-wider">ÉLÈVES FORMÉS</div>
            </div>
            
            {/* Icône */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 opacity-70">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 3L1 9L5 11.18V17.18L12 21L19 17.18V11.18L21 10.09V17H23V9L12 3ZM18.82 9L12 12.72L5.18 9L12 5.28L18.82 9ZM17 15.99L12 18.72L7 15.99V12.27L12 15L17 12.27V15.99Z" fill="white" />
              </svg>
            </div>
          </div>
          
          {/* Ligne de connexion */}
          <div className="absolute right-0 top-1/2 w-16 h-1 bg-gradient-to-r from-green-500 to-orange-500 opacity-30 hidden md:block" />
        </div>
        
        {/* 100% Parents Satisfaits */}
        <div className="relative flex flex-col items-center mt-8">
          <div className="w-48 h-48 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-lg shadow-orange-900/50 relative overflow-hidden group animate-bounce-slow" style={{ animationDelay: '1.5s' }}>
            {/* Effet de brillance 3D */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white to-transparent opacity-20 rounded-full" />
            
            {/* Compteur animé */}
            <div className="text-center">
              <div className="text-5xl font-bold mb-1">{satisfactionCount}%</div>
              <div className="text-sm tracking-wider mb-1">PARENTS</div>
              <div className="text-sm tracking-wider">SATISFAITS</div>
            </div>
            
            {/* Icône */}
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 opacity-70">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="white" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Barre de progression */}
      <div className="w-full max-w-4xl mt-16 px-4 relative z-10">
        <div className="w-full h-2 bg-gray-700 rounded-full">
          <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 rounded-full animate-progress" />
        </div>
        
        {/* Indicateurs sur la barre */}
        <div className="flex justify-between mt-2">
          <div className="text-xs text-gray-400">CLUBS</div>
          <div className="text-xs text-gray-400">ATELIERS</div>
          <div className="text-xs text-gray-400">ÉLÈVES</div>
          <div className="text-xs text-gray-400">SATISFACTION</div>
        </div>
      </div>
      
      {/* Bas de page */}
      <div className="mt-8 text-gray-400 text-sm z-10">RÉSULTATS ÉDUCATIFS • 2025</div>
    </div>
  );
};

// Fonction pour injecter les styles globaux
const injectGlobalStyles = () => {
  const styleElement = document.createElement('style');
  styleElement.innerHTML = `
    @keyframes float {
      0%, 100% { transform: translateY(0) translateX(0); }
      25% { transform: translateY(-20px) translateX(10px); }
      50% { transform: translateY(0) translateX(20px); }
      75% { transform: translateY(20px) translateX(10px); }
    }
    
    @keyframes pulse {
      0%, 100% { transform: scale(1); opacity: 0.1; }
      50% { transform: scale(1.05); opacity: 0.2; }
    }
    
    @keyframes animate-progress {
      from { width: 0%; }
      to { width: 100%; }
    }
    
    .animate-progress {
      animation: animate-progress 3s forwards;
    }
    
    .animate-bounce-slow {
      animation: bounce-slow 4s infinite ease-in-out;
    }
    
    @keyframes bounce-slow {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
    
    /* Ajout de styles Tailwind nécessaires */
    .flex { display: flex; }
    .flex-col { flex-direction: column; }
    .items-center { align-items: center; }
    .justify-center { justify-content: center; }
    .w-full { width: 100%; }
    .h-screen { height: 100vh; }
    .bg-gradient-to-br { background-image: linear-gradient(to bottom right, var(--tw-gradient-stops)); }
    .from-gray-900 { --tw-gradient-from: #111827; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(17, 24, 39, 0)); }
    .to-gray-800 { --tw-gradient-to: #1f2937; }
    .text-white { color: white; }
    .relative { position: relative; }
    .overflow-hidden { overflow: hidden; }
    .absolute { position: absolute; }
    .inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
    .rounded-full { border-radius: 9999px; }
    .bg-blue-500 { background-color: #3b82f6; }
    .opacity-20 { opacity: 0.2; }
    .opacity-10 { opacity: 0.1; }
    .opacity-30 { opacity: 0.3; }
    .border { border-width: 1px; }
    .border-blue-500 { border-color: #3b82f6; }
    .left-1/2 { left: 50%; }
    .top-1/2 { top: 50%; }
    .z-10 { z-index: 10; }
    .mb-6 { margin-bottom: 1.5rem; }
    .text-center { text-align: center; }
    .text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
    .text-2xl { font-size: 1.5rem; line-height: 2rem; }
    .font-bold { font-weight: 700; }
    .mb-2 { margin-bottom: 0.5rem; }
    .bg-clip-text { -webkit-background-clip: text; background-clip: text; }
    .text-transparent { color: transparent; }
    .bg-gradient-to-r { background-image: linear-gradient(to right, var(--tw-gradient-stops)); }
    .from-blue-400 { --tw-gradient-from: #60a5fa; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(96, 165, 250, 0)); }
    .to-purple-500 { --tw-gradient-to: #8b5cf6; }
    .animate-pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
    .text-gray-300 { color: #d1d5db; }
    .text-lg { font-size: 1.125rem; line-height: 1.75rem; }
    .text-sm { font-size: 0.875rem; line-height: 1.25rem; }
    .grid { display: grid; }
    .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .gap-8 { gap: 2rem; }
    .max-w-4xl { max-width: 56rem; }
    .px-4 { padding-left: 1rem; padding-right: 1rem; }
    .w-48 { width: 12rem; }
    .h-48 { height: 12rem; }
    .bg-gradient-to-br { background-image: linear-gradient(to bottom right, var(--tw-gradient-stops)); }
    .from-blue-500 { --tw-gradient-from: #3b82f6; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(59, 130, 246, 0)); }
    .to-blue-700 { --tw-gradient-to: #1d4ed8; }
    .from-purple-500 { --tw-gradient-from: #8b5cf6; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(139, 92, 246, 0)); }
    .to-purple-800 { --tw-gradient-to: #5b21b6; }
    .from-green-500 { --tw-gradient-from: #10b981; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(16, 185, 129, 0)); }
    .to-green-800 { --tw-gradient-to: #065f46; }
    .from-orange-500 { --tw-gradient-from: #f59e0b; --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to, rgba(245, 158, 11, 0)); }
    .to-orange-700 { --tw-gradient-to: #c2410c; }
    .shadow-lg { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); }
    .w-56 { width: 14rem; }
    .h-56 { height: 14rem; }
    .text-5xl { font-size: 3rem; line-height: 1; }
    .mb-1 { margin-bottom: 0.25rem; }
    .text-sm { font-size: 0.875rem; line-height: 1.25rem; }
    .tracking-wider { letter-spacing: 0.05em; }
    .-top-1 { top: -0.25rem; }
    .-translate-x-1/2 { transform: translateX(-50%); }
    .right-0 { right: 0; }
    .hidden { display: none; }
    .md\\:block { display: block; }
    .mt-8 { margin-top: 2rem; }
    .text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
    .mt-16 { margin-top: 4rem; }
    .h-2 { height: 0.5rem; }
    .bg-gray-700 { background-color: #374151; }
    .h-full { height: 100%; }
    .via-purple-500 { --tw-gradient-stops: var(--tw-gradient-from), #8b5cf6, var(--tw-gradient-to, rgba(139, 92, 246, 0)); }
    .flex-justify-between { justify-content: space-between; }
    .text-xs { font-size: 0.75rem; line-height: 1rem; }
    .text-gray-400 { color: #9ca3af; }
    .justify-between { justify-content: space-between; }
    
    /* Reset pour assurer que le composant est autonome */
    #statistics-display-root {
      margin: 0;
      padding: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
    }
  `;
  document.head.appendChild(styleElement);
};

// Fonction d'initialisation
const init = () => {
  injectGlobalStyles();
  
  const rootElement = document.getElementById('statistics-display-root') || 
    (() => {
      const el = document.createElement('div');
      el.id = 'statistics-display-root';
      document.body.appendChild(el);
      return el;
    })();
  
  ReactDOM.render(<StatisticsDisplay />, rootElement);
};

// Lancement
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

export default StatisticsDisplay;