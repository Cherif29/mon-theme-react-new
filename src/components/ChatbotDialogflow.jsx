import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';

/**
 * Composant ChatbotDialogflow React pour WordPress
 * Version entièrement autonome et auto-initialisée
 */
const ChatbotDialogflow = () => {
  useEffect(() => {
    // Fonction pour charger le script Dialogflow
    const loadDialogflowScript = () => {
      // Vérifier si le script existe déjà
      if (document.querySelector('script[src*="dialogflow-console"]')) {
        return Promise.resolve();
      }
      
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1';
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
      });
    };

    // Fonction pour créer le messenger
    const createMessenger = () => {
      // Vérifier si un messenger existe déjà
      if (document.querySelector('df-messenger')) {
        return;
      }
      
      // Attendre que l'élément personnalisé soit disponible
      const waitForCustomElement = setInterval(() => {
        if (customElements.get('df-messenger')) {
          clearInterval(waitForCustomElement);
          
          // Ajouter les styles
          const styleEl = document.createElement('style');
          styleEl.textContent = `
            df-messenger {
              --df-messenger-bot-message: #e6f0ff;
              --df-messenger-button-titlebar-color: #4a90e2;
              --df-messenger-chat-background-color: #ffffff;
              --df-messenger-font-color: #333;
              --df-messenger-send-icon: #4a90e2;
              --df-messenger-user-message: #dcf8c6;
              position: fixed;
              bottom: 20px;
              right: 20px;
              z-index: 999999;
            }
            
            df-messenger::part(titlebar) {
              font-size: 18px;
              font-weight: bold;
            }
            
            @media (max-width: 768px) {
              df-messenger {
                bottom: 0;
                right: 0;
              }
            }
          `;
          document.head.appendChild(styleEl);
          
          // Créer l'élément df-messenger
          const dfMessenger = document.createElement('df-messenger');
          dfMessenger.setAttribute('intent', 'WELCOME');
          dfMessenger.setAttribute('chat-title', 'SmartBot');
          dfMessenger.setAttribute('agent-id', '57abbcdc-9fbf-4719-b590-bb39c49258da');
          dfMessenger.setAttribute('language-code', 'fr');
          dfMessenger.setAttribute('wait-open', 'true');
          
          // Utiliser une URL relative pour l'icône
          dfMessenger.setAttribute('chat-icon', '/wp-content/themes/mon-theme-react-new/assets/images/icone-bot.png');
          
          // Ajouter au DOM
          document.body.appendChild(dfMessenger);
        }
      }, 300);
      
      // Arrêter la vérification après 10 secondes pour éviter une boucle infinie
      setTimeout(() => clearInterval(waitForCustomElement), 10000);
    };

    // Séquence d'initialisation
    loadDialogflowScript()
      .then(createMessenger)
      .catch(err => console.error('Erreur lors du chargement du chatbot:', err));

    // Nettoyage
    return () => {
      // Ne pas supprimer le script lors du démontage pour éviter les problèmes avec les SPA
      // mais supprimer le messenger si nécessaire
      const messenger = document.querySelector('df-messenger');
      if (messenger) {
        messenger.remove();
      }
    };
  }, []);

  // Le composant ne rend rien, tout est géré via DOM
  return null;
};

/**
 * Fonction d'initialisation du chatbot
 */
export function initChatbotDialogflow() {
  // Éviter les doublons
  if (document.getElementById('react-chatbot-container')) {
    return;
  }
  
  // Créer le conteneur
  const container = document.createElement('div');
  container.id = 'react-chatbot-container';
  document.body.appendChild(container);
  
  // Rendre le composant
  const root = ReactDOM.createRoot(container);
  root.render(<ChatbotDialogflow />);
}

// Auto-initialisation après le chargement complet du DOM
document.addEventListener('DOMContentLoaded', function() {
  // Initialiser après un court délai pour s'assurer que la page est prête
  setTimeout(() => {
    initChatbotDialogflow();
  }, 1000);
});

// Export par défaut pour maintenir la compatibilité avec le reste du code
export default ChatbotDialogflow;