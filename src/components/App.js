import React from 'react';
import NotreApproche from './NotreApproche'; // Chemin relatif au même répertoire
import '../styles/app.css'; // Chemin relatif à `src`

function App() {
  return (
    <div className="app">
      <NotreApproche /> {/* Ajout de la section "Notre Approche" */}
    </div>
  );
}

export default App;
