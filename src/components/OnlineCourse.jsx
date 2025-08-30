// OnlineCourse.jsx
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// Styles CSS avec corrections pour uniformiser les dimensions des cadres
const styles = `
  /* Réinitialisation de base */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
  }

  body {
    background-color: #f5f7fa;
  }

  /* Container principal - Ajustement de la taille */
  .app-container {
    display: grid;
    grid-template-columns: 220px 1fr;
    grid-template-rows: auto 1fr;
    grid-template-areas:
      "header header"
      "sidebar main";
    height: 100vh;
    max-width: 1400px;
    margin: 0 auto;
    position: relative;
  }

  /* Titre principal - Ajustement taille et espacement */
  .main-title {
    display: flex;
    align-items: center;
    font-size: 2.2rem;
    margin: 0.8rem 1.5rem;
  }

  .main-title span {
    color: #6c5ce7;
    font-style: italic;
    margin-left: 0.5rem;
  }

  .see-all {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .see-all-text {
    color: #6c5ce7;
    font-size: 0.9rem;
  }

  .see-all-btn {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: #6c5ce7;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 1.1rem;
    cursor: pointer;
  }

  /* Header - Réduction de la taille */
  .header {
    grid-area: header;
    background-color: #4286f5;
    padding: 12px 18px;
    border-radius: 12px;
    margin: 8px 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: white;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .logo-circle {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: white;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .play-icon {
    width: 0;
    height: 0;
    border-top: 8px solid transparent;
    border-left: 12px solid #4286f5;
    border-bottom: 8px solid transparent;
    margin-left: 4px;
  }

  .logo h1 {
    font-size: 1.2rem;
    font-weight: 500;
  }

  .main-nav {
    flex: 1;
    display: flex;
    justify-content: center;
  }

  .main-nav ul {
    display: flex;
    list-style-type: none;
    gap: 30px;
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 25px;
    padding: 4px 15px;
  }

  .main-nav li {
    cursor: pointer;
    font-size: 0.9rem;
    padding: 8px 12px;
    border-radius: 18px;
  }

  .main-nav li.active {
    background-color: white;
    color: #4286f5;
    font-weight: 500;
  }

  .header-icons {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .notification-count {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    cursor: pointer;
  }

  .count-badge {
    position: absolute;
    top: -5px;
    right: -5px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background-color: #ff5252;
    color: white;
    font-size: 0.65rem;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #4286f5;
    font-weight: 600;
    font-size: 0.9rem;
    cursor: pointer;
  }

  /* Sidebar - Optimisation de l'espace */
  .sidebar {
    grid-area: sidebar;
    background-color: #fff;
    padding: 16px 12px;
    border-radius: 12px;
    margin: 0 10px 16px 16px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    overflow-y: auto;
  }

  .sidebar-section {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .sidebar-label {
    font-size: 0.7rem;
    color: #999;
    margin-left: 8px;
    margin-bottom: 4px;
  }

  .sidebar-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    cursor: pointer;
    border-radius: 8px;
    transition: background-color 0.2s;
    color: #555;
  }

  .sidebar-item:hover {
    background-color: #f5f7fa;
  }

  .sidebar-item.active {
    background-color: #e8efff;
    color: #4286f5;
    font-weight: 500;
  }

  .sidebar-icon {
    width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0.8;
  }

  /* Main Content - Optimisation de l'espace */
  .main-content {
    grid-area: main;
    padding: 16px 20px;
    overflow-y: auto;
    position: relative;
    margin-right: 16px;
  }

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 18px;
  }

  .page-header h2 {
    font-size: 1.4rem;
    color: #333;
  }

  .subtitle {
    font-size: 0.85rem;
    color: #777;
    margin-top: 4px;
  }

  .search-bar {
    display: flex;
    align-items: center;
    background-color: white;
    border-radius: 25px;
    padding: 6px 16px;
    gap: 8px;
    width: 280px;
    border: 1px solid #eee;
  }

  .search-bar input {
    border: none;
    background: none;
    outline: none;
    font-size: 0.85rem;
    color: #555;
    width: 100%;
  }

  .search-icon {
    color: #aaa;
    font-size: 1rem;
  }

  .filters {
    display: flex;
    gap: 8px;
    margin-bottom: 18px;
  }

  .filter-btn {
    padding: 8px 20px;
    border: 1px solid #ddd;
    border-radius: 25px;
    background: none;
    font-size: 0.85rem;
    color: #555;
    cursor: pointer;
    transition: all 0.2s;
  }

  .filter-btn:hover {
    background-color: #f5f5f5;
  }

  .filter-btn.active {
    background-color: #4286f5;
    color: white;
    border-color: #4286f5;
  }

  /* CORRECTIONS DE LA GRILLE ET DES CARTES */
  /* Grille de cours avec dimensions fixes */
  .courses-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 18px;
    min-height: calc(100vh - 240px);
  }

  .course-card {
    background-color: #fff;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
    display: flex;
    flex-direction: column;
    transition: transform 0.3s, box-shadow 0.3s;
    position: relative;
    z-index: 1;
    /* Hauteur fixe pour toutes les cartes */
    height: 280px;
  }

  .course-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
  }

  .card-banner {
    padding: 16px;
    position: relative;
    color: white;
    /* Hauteur fixe pour tous les banners */
    height: 100px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .banner-content {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .card-banner.purple {
    background-color: #6c5ce7;
  }

  .card-banner.orange {
    background-color: #ff7979;
  }

  .card-banner.green {
    background-color: #1dd1a1;
  }

  .card-banner.blue {
    background-color: #54a0ff;
  }

  .live-tag {
    display: inline-flex;
    align-items: center;
    background-color: rgba(255, 255, 255, 0.2);
    padding: 3px 8px;
    border-radius: 12px;
    font-size: 0.65rem;
    font-weight: 500;
    margin-bottom: 8px;
  }

  .live-dot {
    width: 5px;
    height: 5px;
    background-color: #ff0000;
    border-radius: 50%;
    margin-right: 4px;
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0% {
      transform: scale(1);
      opacity: 1;
    }
    50% {
      transform: scale(1.5);
      opacity: 0.7;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }

  .course-category {
    font-size: 0.65rem;
    font-weight: 600;
    opacity: 0.9;
    margin-bottom: 3px;
  }

  .course-title {
    font-size: 1.1rem;
    font-weight: 600;
    /* Limiter à une ligne avec ellipsis */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 180px;
  }

  .teacher-avatar {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 0.85rem;
    flex-shrink: 0;
  }

  .quiz-tag, .new-tag {
    display: inline-block;
    background-color: rgba(255, 255, 255, 0.3);
    padding: 3px 8px;
    border-radius: 12px;
    font-size: 0.65rem;
    font-weight: 500;
    margin-top: 6px;
  }

  .card-content {
    padding: 16px;
    flex: 1;
    display: flex;
    flex-direction: column;
    /* Assurer que les éléments sont bien espacés */
    justify-content: space-between;
    height: 180px;
  }

  .card-content h4 {
    font-size: 1rem;
    color: #333;
    margin-bottom: 10px;
    /* Limiter à une ligne avec ellipsis */
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .course-stats {
    display: flex;
    gap: 16px;
    margin-bottom: 12px;
  }

  .stat-item {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 0.8rem;
    color: #777;
  }

  .stat-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .stat-dot.purple {
    background-color: #6c5ce7;
  }

  .stat-dot.orange {
    background-color: #ff7979;
  }

  .stat-dot.green {
    background-color: #1dd1a1;
  }

  .stat-dot.blue {
    background-color: #54a0ff;
  }

  .progress-container {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
  }

  .progress-bar {
    flex: 1;
    height: 5px;
    background-color: #f0f0f0;
    border-radius: 8px;
    overflow: hidden;
  }

  .progress {
    height: 100%;
    border-radius: 8px;
  }

  .progress.purple {
    background-color: #6c5ce7;
  }

  .progress.orange {
    background-color: #ff7979;
  }

  .progress.green {
    background-color: #1dd1a1;
  }

  .progress.blue {
    background-color: #54a0ff;
  }

  .progress-text {
    font-size: 0.8rem;
    font-weight: 600;
  }

  .progress-text.purple {
    color: #6c5ce7;
  }

  .progress-text.orange {
    color: #ff7979;
  }

  .progress-text.green {
    color: #1dd1a1;
  }

  .progress-text.blue {
    color: #54a0ff;
  }

  .continue-btn {
    display: inline-block;
    background-color: #6c5ce7;
    color: white;
    border: none;
    border-radius: 20px;
    padding: 7px 20px;
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    text-align: center;
    transition: background-color 0.2s;
    width: 100%;
    margin-top: auto;
  }

  .continue-btn.purple {
    background-color: #6c5ce7;
  }

  .continue-btn.orange {
    background-color: #ff7979;
  }

  .continue-btn.green {
    background-color: #1dd1a1;
  }

  .continue-btn.blue {
    background-color: #54a0ff;
  }

  .continue-btn:hover {
    opacity: 0.9;
  }

  .add-course-btn {
    position: fixed;
    bottom: 25px;
    right: 25px;
    width: 55px;
    height: 55px;
    border-radius: 50%;
    background-color: #4286f5;
    border: none;
    box-shadow: 0 4px 12px rgba(66, 134, 245, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: transform 0.2s, background-color 0.2s;
    z-index: 10;
  }

  .add-course-btn:hover {
    background-color: #3a77e6;
    transform: scale(1.05);
  }

  .plus-icon {
    color: white;
    font-size: 1.8rem;
    line-height: 1;
  }

  /* Responsive design - Optimisé */
  @media (max-width: 992px) {
    .app-container {
      grid-template-columns: 1fr;
      grid-template-areas:
        "header"
        "main";
    }
    
    .sidebar {
      display: none;
    }

    .courses-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }
    
    .course-card {
      height: 280px;
    }
  }

  @media (max-width: 768px) {
    .main-nav {
      display: none;
    }
    
    .header {
      padding: 10px 15px;
    }
    
    .main-title {
      font-size: 1.8rem;
    }

    .course-title {
      max-width: 160px;
    }
  }

  @media (max-width: 480px) {
    .course-title {
      max-width: 120px;
    }
  }
`;

const OnlineCourse = () => {
  // Injection du CSS dans le document
  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.innerHTML = styles;
    document.head.appendChild(styleElement);
    
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  return (
    <>
      <div className="main-title">
        <h1>Our</h1>
        <span>Online Course</span>
        <div className="see-all">
          <span className="see-all-text">See All</span>
          <div className="see-all-btn">&gt;</div>
        </div>
      </div>
      
      <div className="app-container">
        {/* En-tête de la plateforme */}
        <header className="header">
          <div className="logo">
            <div className="logo-circle">
              <div className="play-icon"></div>
            </div>
            <h1>Smart Academy</h1>
          </div>
          
          <nav className="main-nav">
            <ul>
              <li className="active">Accueil</li>
              <li>Découvrir</li>
              <li>Communauté</li>
              <li>Ressources</li>
            </ul>
          </nav>
          
          <div className="header-icons">
            <div className="notification-count">
              <span className="search-icon">🔍</span>
              <div className="count-badge">3</div>
            </div>
            <div className="notification-count">
              <span className="notification-icon">🔔</span>
              <div className="count-badge">2</div>
            </div>
            <div className="user-avatar">
              <span>SA</span>
            </div>
          </div>
        </header>
        
        {/* Barre latérale */}
        <aside className="sidebar">
          <div className="sidebar-section">
            <p className="sidebar-label">MENU PRINCIPAL</p>
            
            <div className="sidebar-item">
              <div className="sidebar-icon">📊</div>
              <span>Tableau de bord</span>
            </div>
            
            <div className="sidebar-item active">
              <div className="sidebar-icon">📚</div>
              <span>Mes cours</span>
            </div>
            
            <div className="sidebar-item">
              <div className="sidebar-icon">📅</div>
              <span>Calendrier</span>
            </div>
            
            <div className="sidebar-item">
              <div className="sidebar-icon">💬</div>
              <span>Messagerie</span>
            </div>
          </div>
          
          <div className="sidebar-section">
            <p className="sidebar-label">OUTILS</p>
            
            <div className="sidebar-item">
              <div className="sidebar-icon">🎬</div>
              <span>Médiathèque</span>
            </div>
            
            <div className="sidebar-item">
              <div className="sidebar-icon">📈</div>
              <span>Progression</span>
            </div>
            
            <div className="sidebar-item">
              <div className="sidebar-icon">⚙️</div>
              <span>Paramètres</span>
            </div>
            
            <div className="sidebar-item">
              <div className="sidebar-icon">❓</div>
              <span>Aide & Support</span>
            </div>
          </div>
        </aside>
        
        {/* Contenu principal */}
        <main className="main-content">
          <div className="page-header">
            <div>
              <h2>Mes cours</h2>
              <p className="subtitle">Explorez vos cours et suivez votre progression</p>
            </div>
            
            <div className="search-bar">
              <span className="search-icon">🔍</span>
              <input type="text" placeholder="Rechercher un cours..." />
            </div>
          </div>
          
          <div className="filters">
            <button className="filter-btn active">Tous</button>
            <button className="filter-btn">En cours</button>
            <button className="filter-btn">Terminés</button>
            <button className="filter-btn">Favoris</button>
          </div>
          
          <div className="courses-grid">
            {/* Cours 1 - Première ligne, première colonne */}
            <div className="course-card">
              <div className="card-banner purple">
                <div className="live-tag">
                  <span className="live-dot"></span>
                  EN DIRECT MAINTENANT
                </div>
                <div className="banner-content">
                  <div>
                    <p className="course-category">MATHÉMATIQUES</p>
                    <h3 className="course-title">Algèbre niveau 2</h3>
                  </div>
                  <div className="teacher-avatar">
                    <span>JP</span>
                  </div>
                </div>
              </div>
              <div className="card-content">
                <h4>Algèbre niveau 2</h4>
                <div className="course-stats">
                  <div className="stat-item">
                    <span className="stat-dot purple"></span>
                    <span>12 modules</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-dot purple"></span>
                    <span>36 leçons</span>
                  </div>
                </div>
                <div className="progress-container">
                  <div className="progress-bar">
                    <div className="progress purple" style={{width: '70%'}}></div>
                  </div>
                  <span className="progress-text purple">70%</span>
                </div>
                <div className="continue-btn purple">CONTINUER</div>
              </div>
            </div>
            
            {/* Cours 2 - Première ligne, deuxième colonne */}
            <div className="course-card">
              <div className="card-banner orange">
                <div className="banner-content">
                  <div>
                    <p className="course-category">SCIENCES</p>
                    <h3 className="course-title">Biologie cellulaire</h3>
                    <div className="quiz-tag">
                      QUIZ CE SOIR
                    </div>
                  </div>
                  <div className="teacher-avatar">
                    <span>AS</span>
                  </div>
                </div>
              </div>
              <div className="card-content">
                <h4>Biologie cellulaire</h4>
                <div className="course-stats">
                  <div className="stat-item">
                    <span className="stat-dot orange"></span>
                    <span>9 modules</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-dot orange"></span>
                    <span>27 leçons</span>
                  </div>
                </div>
                <div className="progress-container">
                  <div className="progress-bar">
                    <div className="progress orange" style={{width: '45%'}}></div>
                  </div>
                  <span className="progress-text orange">45%</span>
                </div>
                <div className="continue-btn orange">CONTINUER</div>
              </div>
            </div>
            
            {/* Cours 3 - Deuxième ligne, première colonne */}
            <div className="course-card">
              <div className="card-banner green">
                <div className="banner-content">
                  <div>
                    <p className="course-category">LANGUES</p>
                    <h3 className="course-title">Anglais avancé</h3>
                  </div>
                  <div className="teacher-avatar">
                    <span>EW</span>
                  </div>
                </div>
              </div>
              <div className="card-content">
                <h4>Anglais avancé</h4>
                <div className="course-stats">
                  <div className="stat-item">
                    <span className="stat-dot green"></span>
                    <span>15 modules</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-dot green"></span>
                    <span>45 leçons</span>
                  </div>
                </div>
                <div className="progress-container">
                  <div className="progress-bar">
                    <div className="progress green" style={{width: '60%'}}></div>
                  </div>
                  <span className="progress-text green">60%</span>
                </div>
                <div className="continue-btn green">CONTINUER</div>
              </div>
            </div>
            
            {/* Cours 4 - Deuxième ligne, deuxième colonne */}
            <div className="course-card">
              <div className="card-banner blue">
                <div className="banner-content">
                  <div>
                    <p className="course-category">INFORMATIQUE</p>
                    <h3 className="course-title">Introduction au code</h3>
                    <div className="new-tag">
                      NOUVEAU
                    </div>
                  </div>
                  <div className="teacher-avatar">
                    <span>RK</span>
                  </div>
                </div>
              </div>
              <div className="card-content">
                <h4>Introduction au code</h4>
                <div className="course-stats">
                  <div className="stat-item">
                    <span className="stat-dot blue"></span>
                    <span>10 modules</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-dot blue"></span>
                    <span>30 leçons</span>
                  </div>
                </div>
                <div className="progress-container">
                  <div className="progress-bar">
                    <div className="progress blue" style={{width: '20%'}}></div>
                  </div>
                  <span className="progress-text blue">20%</span>
                </div>
                <div className="continue-btn blue">CONTINUER</div>
              </div>
            </div>
          </div>
          
          <button className="add-course-btn">
            <span className="plus-icon">+</span>
          </button>
        </main>
      </div>
    </>
  );
};

// Fonction d'initialisation qui crée l'élément d'ancrage si nécessaire
const initOnlineCourse = () => {
  // Vérifier si l'élément d'ancrage existe déjà
  let container = document.getElementById('online-course');
  
  // Si l'élément n'existe pas, on le crée
  if (!container) {
    container = document.createElement('div');
    container.id = 'online-course';
    document.body.appendChild(container);
    console.log("Élément d'ancrage 'online-course' créé automatiquement");
  }
  
  // Monter le composant React
  const root = createRoot(container);
  root.render(<OnlineCourse />);
};

// Auto-initialisation quand le script est chargé
if (typeof window !== 'undefined') {
  // S'assurer que le DOM est chargé
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOnlineCourse);
  } else {
    initOnlineCourse();
  }
}

export default OnlineCourse;
