import React from 'react';
import { createRoot } from 'react-dom/client';
// Importer votre composant App depuis ./components/App
import App from './components/App';

// Cibler l'élément avec l'ID 'root'
const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}
