import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  return <h1>Bonjour depuis React !</h1>;
}

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
} else {
  console.error("L'élément 'root' n'a pas été trouvé dans le DOM");
}