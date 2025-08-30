import React from 'react';
import ReactDOM from 'react-dom';

function PlanningAteliers() {
  // États
  const [activeFilter, setActiveFilter] = React.useState('all');
  const [modalVisible, setModalVisible] = React.useState(false);
  const [selectedEvent, setSelectedEvent] = React.useState(null);

  // Données des clubs
  const clubFilters = [
    { name: "Tous", filter: "all", color: "#333" },
    { name: "Club Boost", filter: "Club Boost", color: "#2A3F5D" },
    { name: "Club Sport", filter: "Club Sport", color: "#FF6B35" },
    { name: "Club Art", filter: "Club Art", color: "#F3E5AB", textColor: "#333" },
    { name: "Club Tek", filter: "Club Tek", color: "#2E5D9E" },
    { name: "Club Langues", filter: "Club Langues", color: "#E0D3C0", textColor: "#333" },
    { name: "Club Kids", filter: "Club Kids", color: "#00B4D8" }
  ];

  const clubLegend = [
    { name: "Club Boost 🧠", color: "#2A3F5D" },
    { name: "Club Sport 🏀", color: "#FF6B35" },
    { name: "Club Art 🎨", color: "#F3E5AB" },
    { name: "Club Tek 💻", color: "#2E5D9E" },
    { name: "Club Langues 🌐", color: "#E0D3C0" },
    { name: "Club Kids 🌸", color: "#00B4D8" }
  ];

  // Données des événements
  const eventDetails = {
    "Calcul Mental": {
      description: "Atelier de développement des compétences en calcul mental et logique mathématique",
      room: "A101"
    },
    "Football": {
      description: "Entraînement et techniques de football",
      room: "Terrain extérieur"
    },
    "Robotique": {
      description: "Conception et programmation de robots",
      room: "T201"
    },
    "Coding": {
      description: "Apprentissage des bases de la programmation",
      room: "T202"
    },
    "Gymnastique": {
      description: "Exercices de gymnastique et développement de la souplesse",
      room: "Gymnase"
    },
    "Arabe": {
      description: "Cours de langue arabe pour tous niveaux",
      room: "L101"
    },
    "Espagnol": {
      description: "Cours de langue espagnole pour tous niveaux",
      room: "L102"
    },
    "Échecs/Rubik's": {
      description: "Apprentissage et perfectionnement aux échecs et au Rubik's Cube",
      room: "A102"
    },
    "Ballet": {
      description: "Cours de danse classique et ballet",
      room: "Salle de danse"
    },
    "Smart Kids": {
      description: "Activités ludiques et éducatives pour les enfants",
      room: "K101"
    },
    "Anglais": {
      description: "Cours de langue anglaise pour tous niveaux",
      room: "L103"
    },
    "Kajukenbo": {
      description: "Art martial combinant karaté, judo, jujitsu, kenpo et boxe chinoise",
      room: "Dojo"
    },
    "Chinois": {
      description: "Cours de langue chinoise pour tous niveaux",
      room: "L104"
    },
    "Français": {
      description: "Cours de perfectionnement en langue française",
      room: "L105"
    },
    "Théâtre": {
      description: "Atelier d'expression théâtrale et dramatique",
      room: "Auditorium"
    },
    "Conception 3D": {
      description: "Apprentissage de la modélisation et conception 3D",
      room: "T203"
    },
    "Atelier Créatif": {
      description: "Activités artistiques variées pour développer la créativité",
      room: "K102"
    },
    "Musique": {
      description: "Initiation et perfectionnement à divers instruments de musique",
      room: "Salle de musique"
    }
  };
  

  // Emploi du temps
  // Emploi du temps complet
const schedule = [
    // Créneau 09:00 - 10:30
    {
      time: "09:00 - 10:30",
      events: [
        { name: "", club: "", color: "" },
        { name: "Football", club: "Club Sport", color: "#2E8B57" },
        { name: "", club: "", color: "" },
        { name: "", club: "", color: "" },
        { name: "Robotique", club: "Club Tek", color: "#1A3657" }
      ]
    },
    // Créneau 10:30 - 12:00
    {
      time: "10:30 - 12:00",
      events: [
        { name: "Calcul Mental", club: "Club Boost", color: "#2D9EA0" },
        { name: "Coding", club: "Club Tek", color: "#4A90E2" },
        { name: "Gymnastique", club: "Club Sport", color: "#4A90E2" },
        { name: "Arabe", club: "Club Langues", color: "#009A44" },
        { name: "Espagnol", club: "Club Langues", color: "#FFC400" }
      ]
    },
    // Créneau 12:00 - 13:30
    {
      time: "12:00 - 13:30",
      events: [
        { name: "", club: "", color: "" },
        { name: "", club: "", color: "" },
        { name: "Échecs/Rubik's", club: "Club Boost", color: "#CC7357" },
        { name: "", club: "", color: "" },
        { name: "", club: "", color: "" }
      ]
    },
    // Créneau 13:30 - 15:00
    {
      time: "13:30 - 15:00",
      events: [
        { name: "Ballet", club: "Club Art", color: "#F1C6C6", textColor: "#333" },
        { name: "Smart Kids", club: "Club Kids", color: "#FFC107" },
        { name: "Anglais", club: "Club Langues", color: "#C8102E" },
        { name: "Kajukenbo", club: "Club Sport", color: "#C41E3A" },
        { name: "Chinois", club: "Club Langues", color: "#D71A28" }
      ]
    },
    // Créneau 15:00 - 16:30
    {
      time: "15:00 - 16:30",
      events: [
        { name: "Français", club: "Club Langues", color: "#0055A4" },
        { name: "Théâtre", club: "Club Art", color: "#8B0000" },
        { name: "Conception 3D", club: "Club Tek", color: "#6BA4E3" },
        { name: "Atelier Créatif", club: "Club Kids", color: "#9C27B0" },
        { name: "", club: "", color: "" }
      ]
    },
    // Créneau 16:30 - 18:00
    {
      time: "16:30 - 18:00",
      events: [
        { name: "", club: "", color: "" },
        { name: "", club: "", color: "" },
        { name: "", club: "", color: "" },
        { name: "Musique", club: "Club Art", color: "#191970" },
        { name: "", club: "", color: "" }
      ]
    }
  ];

  const weekDays = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"];

  // Gestion des filtres
  const handleFilter = (filter) => setActiveFilter(filter);

  // Gestion de la modal
  const openModal = (event, day, time) => {
    if (!event.name) return;
    setSelectedEvent({
      ...event,
      day,
      time,
      details: eventDetails[event.name] || { description: "Description non disponible", room: "Non spécifié" }
    });
    setModalVisible(true);
  };

  // Styles complets
  const styles = {
    container: {
      fontFamily: "'Segoe UI', Tahoma, sans-serif",
      padding: "2rem",
      maxWidth: "1200px",
      margin: "0 auto",
      backgroundColor: "#f8f9fa"
    },
    heading: {
      fontSize: "2rem",
      fontWeight: "bold",
      textAlign: "center",
      marginBottom: "2rem",
      color: "#2c3e50"
    },
    filterContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.8rem",
      marginBottom: "2rem",
      justifyContent: "center"
    },
    filterButton: (club, isActive) => ({
      padding: "0.6rem 1.2rem",
      borderRadius: "8px",
      backgroundColor: club.color,
      color: club.textColor || "white",
      border: "none",
      cursor: "pointer",
      fontWeight: "600",
      boxShadow: isActive ? "0 0 0 3px rgba(59,130,246,0.5)" : "none",
      transition: "all 0.2s ease",
      '&:hover': {
        transform: "translateY(-2px)"
      }
    }),
    calendar: {
      display: "grid",
      gridTemplateColumns: "repeat(6, 1fr)",
      gap: "1px",
      backgroundColor: "#ddd",
      borderRadius: "8px",
      overflow: "hidden",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    },
    calendarHeader: {
      backgroundColor: "#2c3e50",
      color: "white",
      padding: "1rem",
      textAlign: "center",
      fontWeight: "600"
    },
    timeSlot: {
      backgroundColor: "#34495e",
      color: "white",
      padding: "1rem 0.5rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    },
    eventCell: (event, isEmpty) => ({
      backgroundColor: isEmpty ? "#f8f9fa" : event.color,
      color: event.textColor || "white",
      minHeight: "80px",
      padding: "0.5rem",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      cursor: isEmpty ? "default" : "pointer",
      transition: "all 0.2s ease",
      '&:hover': {
        transform: isEmpty ? "none" : "scale(1.02)",
        boxShadow: isEmpty ? "none" : "0 2px 8px rgba(0,0,0,0.1)"
      }
    }),
    eventName: {
      fontWeight: "600",
      marginBottom: "0.3rem",
      textAlign: "center"
    },
    eventClub: {
      fontSize: "0.8rem",
      opacity: "0.9"
    },
    legend: {
      backgroundColor: "white",
      padding: "1.5rem",
      borderRadius: "8px",
      marginTop: "2rem",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    },
    legendTitle: {
      fontWeight: "600",
      marginBottom: "1rem",
      textAlign: "center"
    },
    legendGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
      gap: "1rem"
    },
    legendItem: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem"
    },
    legendColor: (color) => ({
      width: "16px",
      height: "16px",
      borderRadius: "4px",
      backgroundColor: color
    }),
    modalOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.7)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000
    },
    modalContent: {
      backgroundColor: "white",
      borderRadius: "8px",
      padding: "2rem",
      maxWidth: "500px",
      width: "90%",
      position: "relative"
    },
    closeButton: {
      position: "absolute",
      top: "1rem",
      right: "1rem",
      background: "none",
      border: "none",
      fontSize: "1.5rem",
      cursor: "pointer",
      color: "#7f8c8d"
    },
    modalTitle: {
      fontSize: "1.5rem",
      fontWeight: "bold",
      marginBottom: "1.5rem",
      color: "#2c3e50"
    },
    modalDetail: {
      marginBottom: "0.8rem",
      '& strong': {
        display: "inline-block",
        width: "100px",
        color: "#7f8c8d"
      }
    }
  };

  // Fonction pour appliquer les styles dynamiques
  const getStyle = (baseStyle, dynamicProps = {}) => {
    const style = { ...baseStyle };
    Object.keys(dynamicProps).forEach(key => {
      if (typeof dynamicProps[key] === 'function') {
        style[key] = dynamicProps[key](style[key]);
      } else {
        style[key] = dynamicProps[key];
      }
    });
    return style;
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Planning des Ateliers</h1>

      {/* Filtres */}
      <div style={styles.filterContainer}>
        {clubFilters.map((club) => (
          <button
            key={club.filter}
            style={getStyle(styles.filterButton, {
              backgroundColor: club.color,
              color: club.textColor || 'white',
              boxShadow: activeFilter === club.filter ? '0 0 0 3px rgba(59,130,246,0.5)' : 'none',
              transform: 'none',
              '&:hover': {
                transform: activeFilter === club.filter ? 'none' : 'translateY(-2px)'
              }
            })}
            onClick={() => handleFilter(club.filter)}
          >
            {club.name}
          </button>
        ))}
      </div>

      {/* Calendrier */}
      <div style={styles.calendar}>
        <div style={styles.calendarHeader}>Horaire</div>
        {weekDays.map(day => (
          <div key={day} style={styles.calendarHeader}>{day}</div>
        ))}

        {schedule.map(timeSlot => (
          <React.Fragment key={timeSlot.time}>
            <div style={styles.timeSlot}>{timeSlot.time}</div>
            
            {timeSlot.events.map((event, dayIndex) => {
              const isVisible = activeFilter === "all" || event.club === activeFilter;
              const isEmpty = !event.name;
              
              if (!isVisible && !isEmpty) return null;

              return (
                <div
                  key={`${timeSlot.time}-${dayIndex}`}
                  style={getStyle(styles.eventCell, {
                    backgroundColor: isEmpty ? '#f8f9fa' : event.color,
                    color: isEmpty ? 'inherit' : (event.textColor || 'white'),
                    transform: 'none',
                    '&:hover': {
                      transform: isEmpty ? 'none' : 'scale(1.02)'
                    }
                  })}
                  onClick={() => !isEmpty && openModal(event, weekDays[dayIndex], timeSlot.time)}
                >
                  {!isEmpty && (
                    <>
                      <div style={styles.eventName}>{event.name}</div>
                      <div style={styles.eventClub}>{event.club}</div>
                    </>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>

      {/* Légende */}
      <div style={styles.legend}>
        <h3 style={styles.legendTitle}>Légende des Clubs</h3>
        <div style={styles.legendGrid}>
          {clubLegend.map(club => (
            <div key={club.name} style={styles.legendItem}>
              <div style={styles.legendColor(club.color)} />
              <span>{club.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modalVisible && selectedEvent && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalContent}>
            <button 
              style={styles.closeButton}
              onClick={() => setModalVisible(false)}
            >
              &times;
            </button>
            
            <h2 style={styles.modalTitle}>Détails de l'Atelier</h2>
            
            <div>
              <p style={styles.modalDetail}>
                <strong>Nom:</strong> {selectedEvent.name}
              </p>
              <p style={styles.modalDetail}>
                <strong>Club:</strong> {selectedEvent.club}
              </p>
              <p style={styles.modalDetail}>
                <strong>Jour:</strong> {selectedEvent.day}
              </p>
              <p style={styles.modalDetail}>
                <strong>Horaire:</strong> {selectedEvent.time}
              </p>
              <p style={styles.modalDetail}>
                <strong>Lieu:</strong> Salle {selectedEvent.details.room}
              </p>
              <p style={styles.modalDetail}>
                <strong>Description:</strong> {selectedEvent.details.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Injection des styles globaux
const injectGlobalStyles = () => {
  const style = document.createElement('style');
  style.textContent = `
    body {
      margin: 0;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      line-height: 1.5;
      color: #333;
    }
    
    * {
      box-sizing: border-box;
    }
    
    button {
      transition: all 0.2s ease;
    }
    
    @media (max-width: 768px) {
      .calendar-header {
        font-size: 0.8rem;
        padding: 0.5rem;
      }
      
      .filter-button {
        padding: 0.4rem 0.8rem;
        font-size: 0.8rem;
      }
    }
  `;
  document.head.appendChild(style);
};

// Initialisation
const init = () => {
  injectGlobalStyles();
  
  const rootElement = document.getElementById('planning-ateliers-root') || 
    (() => {
      const el = document.createElement('div');
      el.id = 'planning-ateliers-root';
      document.body.appendChild(el);
      return el;
    })();
  
  ReactDOM.render(<PlanningAteliers />, rootElement);
};

// Lancement
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

export default PlanningAteliers;