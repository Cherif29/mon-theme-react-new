import { useState, useEffect } from "react";
import { Search, Calendar, Eye, Clock, Layout, Image, Video, List, Grid } from "lucide-react";
import { createRoot } from "react-dom/client";

// Composant principal de la galerie multimédia
function GalerieMultimediaApp() {
  const [activeTab, setActiveTab] = useState("all");
  const [activeFilter, setActiveFilter] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("recent");

  // Simulation des données de la galerie
  const initialItems = [
    {
      id: 1,
      type: "photo",
      title: "Atelier peinture",
      description: "Session créative de juin 2024",
      category: "atelier",
      date: "2024-06-15",
      views: 124,
      image: "/api/placeholder/400/320",
      fullImage: "/api/placeholder/800/600",
      caption: "Atelier peinture - Juin 2024"
    },
    {
      id: 2,
      type: "photo",
      title: "Exposition annuelle",
      description: "Vernissage de mai 2024",
      category: "evenement",
      date: "2024-05-20",
      views: 217,
      image: "/api/placeholder/400/320",
      fullImage: "/api/placeholder/800/600",
      caption: "Exposition annuelle - Mai 2024"
    },
    {
      id: 3,
      type: "photo",
      title: "Projet collaboratif",
      description: "Réalisation collective",
      category: "projet",
      date: "2024-03-08",
      views: 85,
      image: "/api/placeholder/400/320",
      fullImage: "/api/placeholder/800/600",
      caption: "Projet collaboratif - Mars 2024"
    },
    {
      id: 4,
      type: "photo",
      title: "Journée portes ouvertes",
      description: "Accueil du public",
      category: "evenement",
      date: "2024-04-12",
      views: 156,
      image: "/api/placeholder/400/320",
      fullImage: "/api/placeholder/800/600",
      caption: "Journée portes ouvertes - Avril 2024"
    },
    {
      id: 5,
      type: "video",
      title: "Tutoriel de sculpture",
      description: "Apprentissage des bases",
      category: "tutoriel",
      date: "2024-05-05",
      duration: "10 min",
      image: "/api/placeholder/400/320",
      videoId: "tutorial1"
    },
    {
      id: 6,
      type: "video",
      title: "Interview d'artiste",
      description: "Rencontre avec Marie Dupont",
      category: "interview",
      date: "2024-06-01",
      duration: "15 min",
      image: "/api/placeholder/400/320",
      videoId: "interview1"
    },
    {
      id: 7,
      type: "photo",
      title: "Atelier sculpture",
      description: "Apprentissage des techniques",
      category: "atelier",
      date: "2024-02-18",
      views: 92,
      image: "/api/placeholder/400/320",
      fullImage: "/api/placeholder/800/600",
      caption: "Atelier sculpture - Février 2024"
    }
  ];

  const [filteredItems, setFilteredItems] = useState(initialItems);
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Fonction pour filtrer et trier les éléments
  useEffect(() => {
    let filtered = [...initialItems];
    
    // Filtrer par catégorie
    if (activeFilter !== "all") {
      filtered = filtered.filter(item => item.category === activeFilter);
    }
    
    // Filtrer par type pour les onglets
    if (activeTab === "photos") {
      filtered = filtered.filter(item => item.type === "photo");
    } else if (activeTab === "videos") {
      filtered = filtered.filter(item => item.type === "video");
    }
    
    // Recherche
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query) || 
        item.category.toLowerCase().includes(query)
      );
    }
    
    // Tri
    filtered.sort((a, b) => {
      if (sortOption === "recent") {
        return new Date(b.date) - new Date(a.date);
      } else if (sortOption === "ancien") {
        return new Date(a.date) - new Date(b.date);
      } else if (sortOption === "alpha") {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });
    
    setFilteredItems(filtered);
  }, [activeTab, activeFilter, searchQuery, sortOption]);

  // Gestion de la vidéo sélectionnée
  const handleVideoClick = (videoId) => {
    const video = initialItems.find(item => item.videoId === videoId);
    setSelectedVideo(video);
  };

  // Conversion de la date au format français
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('fr-FR', options);
  };

  return (
    <div style={{
      backgroundColor: '#f8fafc',
      minHeight: '100vh',
      color: '#0f172a'
    }}>
      {/* Header avec marges garanties */}
<header style={{
  background: 'linear-gradient(to right, #1e40af, #1e3a8a)',
  color: 'white',
  padding: '1rem 0',
  textAlign: 'center',
  position: 'relative',
  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
  margin: '1rem 0',
  boxSizing: 'border-box', // Ajout crucial
  width: '100%',
  display: 'block',
  overflow: 'hidden'
}}>
  <div style={{
    maxWidth: '72rem',
    margin: '0 auto',
    padding: '0 1.25rem',
    boxSizing: 'border-box' // Pour une cohérence totale
  }}>
    <h1 style={{
      fontSize: '1.75rem',
      fontWeight: '600',
      margin: '0 0 0.25rem 0',
      lineHeight: '1.2',
      padding: 0 // Reset au cas où
    }}>Galerie Multimédia</h1>
    <p style={{
      fontSize: '0.875rem',
      opacity: 0.9,
      margin: 0,
      lineHeight: '1.4',
      padding: 0 // Reset au cas où
    }}>Découvrez notre collection de photos et vidéos</p>
  </div>
  <div style={{
    position: 'absolute',
    bottom: '0',
    left: '0',
    width: '100%',
    height: '2px',
    background: 'linear-gradient(to right, #ec4899, #f59e0b, #3b82f6)'
  }}></div>
</header>


      <div style={{
        maxWidth: '72rem',
        margin: '0 auto',
        padding: '0 1.25rem'
      }}>
        {/* Tabs */}
        <div style={{
          display: 'flex',
          marginBottom: '1.5rem',
          marginTop: '2rem',
          borderBottom: '2px solid #e2e8f0',
          position: 'sticky',
          top: '0',
          backgroundColor: '#f8fafc',
          zIndex: '10',
          paddingTop: '1rem',
          overflowX: 'auto'
        }}>
          <button 
            style={{
              padding: '0.75rem 1.5rem',
              fontWeight: '600',
              borderRadius: '0.25rem 0.25rem 0 0',
              position: 'relative',
              marginRight: '0.5rem',
              transition: 'all 0.2s ease',
              color: activeTab === "all" ? '#3b82f6' : '#64748b',
              display: 'flex',
              alignItems: 'center'
            }}
            onClick={() => setActiveTab("all")}
          >
            <Layout size={16} style={{ marginRight: '0.5rem' }} />
            <span>Tous</span>
            {activeTab === "all" && (
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '0',
                width: '100%',
                height: '0.125rem',
                backgroundColor: '#3b82f6'
              }}></div>
            )}
          </button>
          <button 
            style={{
              padding: '0.75rem 1.5rem',
              fontWeight: '600',
              borderRadius: '0.25rem 0.25rem 0 0',
              position: 'relative',
              marginRight: '0.5rem',
              transition: 'all 0.2s ease',
              color: activeTab === "photos" ? '#3b82f6' : '#64748b',
              display: 'flex',
              alignItems: 'center'
            }}
            onClick={() => setActiveTab("photos")}
          >
            <Image size={16} style={{ marginRight: '0.5rem' }} />
            <span>Photothèque</span>
            {activeTab === "photos" && (
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '0',
                width: '100%',
                height: '0.125rem',
                backgroundColor: '#3b82f6'
              }}></div>
            )}
          </button>
          <button 
            style={{
              padding: '0.75rem 1.5rem',
              fontWeight: '600',
              borderRadius: '0.25rem 0.25rem 0 0',
              position: 'relative',
              transition: 'all 0.2s ease',
              color: activeTab === "videos" ? '#3b82f6' : '#64748b',
              display: 'flex',
              alignItems: 'center'
            }}
            onClick={() => setActiveTab("videos")}
          >
            <Video size={16} style={{ marginRight: '0.5rem' }} />
            <span>Vidéothèque</span>
            {activeTab === "videos" && (
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '0',
                width: '100%',
                height: '0.125rem',
                backgroundColor: '#3b82f6'
              }}></div>
            )}
          </button>
        </div>
        
        {/* Search bar */}
        <div style={{
          position: 'relative',
          marginBottom: '1.5rem'
        }}>
          <input 
            type="text" 
            placeholder="Rechercher dans la galerie..." 
            style={{
              width: '100%',
              padding: '0.875rem 3rem 0.875rem 3rem',
              border: '2px solid #e2e8f0',
              borderRadius: '9999px',
              fontSize: '1rem',
              transition: 'all 0.2s ease',
              outline: 'none',
              backgroundColor: 'white'
            }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search 
            style={{
              position: 'absolute',
              left: '1.25rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#94a3b8'
            }} 
            size={20} 
          />
        </div>
        
        {/* Controls */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          marginBottom: '1.5rem'
        }}>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}>
            <button 
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                transition: 'all 0.2s ease',
                backgroundColor: activeFilter === "all" ? '#3b82f6' : '#f1f5f9',
                color: activeFilter === "all" ? 'white' : '#0f172a',
                boxShadow: activeFilter === "all" ? '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' : 'none'
              }}
              onClick={() => setActiveFilter("all")}
            >
              Tous
            </button>
            <button 
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                transition: 'all 0.2s ease',
                backgroundColor: activeFilter === "atelier" ? '#3b82f6' : '#f1f5f9',
                color: activeFilter === "atelier" ? 'white' : '#0f172a',
                boxShadow: activeFilter === "atelier" ? '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' : 'none'
              }}
              onClick={() => setActiveFilter("atelier")}
            >
              Ateliers
            </button>
            <button 
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                transition: 'all 0.2s ease',
                backgroundColor: activeFilter === "evenement" ? '#3b82f6' : '#f1f5f9',
                color: activeFilter === "evenement" ? 'white' : '#0f172a',
                boxShadow: activeFilter === "evenement" ? '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' : 'none'
              }}
              onClick={() => setActiveFilter("evenement")}
            >
              Événements
            </button>
            <button 
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                transition: 'all 0.2s ease',
                backgroundColor: activeFilter === "projet" ? '#3b82f6' : '#f1f5f9',
                color: activeFilter === "projet" ? 'white' : '#0f172a',
                boxShadow: activeFilter === "projet" ? '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' : 'none'
              }}
              onClick={() => setActiveFilter("projet")}
            >
              Projets
            </button>
            <button 
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                transition: 'all 0.2s ease',
                backgroundColor: activeFilter === "tutoriel" ? '#3b82f6' : '#f1f5f9',
                color: activeFilter === "tutoriel" ? 'white' : '#0f172a',
                boxShadow: activeFilter === "tutoriel" ? '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' : 'none'
              }}
              onClick={() => setActiveFilter("tutoriel")}
            >
              Tutoriels
            </button>
            <button 
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                transition: 'all 0.2s ease',
                backgroundColor: activeFilter === "interview" ? '#3b82f6' : '#f1f5f9',
                color: activeFilter === "interview" ? 'white' : '#0f172a',
                boxShadow: activeFilter === "interview" ? '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' : 'none'
              }}
              onClick={() => setActiveFilter("interview")}
            >
              Interviews
            </button>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center'
            }}>
              <select 
                style={{
                  padding: '0.5rem 1rem',
                  border: '2px solid #e2e8f0',
                  borderRadius: '0.375rem',
                  backgroundColor: 'white',
                  appearance: 'none',
                  paddingRight: '2.5rem',
                  fontSize: '0.875rem',
                  transition: 'all 0.2s ease'
                }}
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value="recent">Plus récent</option>
                <option value="ancien">Plus ancien</option>
                <option value="alpha">Alphabétique</option>
              </select>
              
              <div style={{
                marginLeft: '0.75rem',
                backgroundColor: '#e2e8f0',
                borderRadius: '0.375rem',
                padding: '0.25rem',
                display: 'flex'
              }}>
                <button 
                  style={{
                    padding: '0.5rem',
                    borderRadius: '0.25rem',
                    transition: 'all 0.2s ease',
                    backgroundColor: viewMode === "grid" ? 'white' : 'transparent',
                    boxShadow: viewMode === "grid" ? '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)' : 'none',
                    color: viewMode === "grid" ? '#3b82f6' : '#0f172a'
                  }}
                  onClick={() => setViewMode("grid")}
                  aria-label="Affichage en grille"
                >
                  <Grid size={18} />
                </button>
                <button 
                  style={{
                    padding: '0.5rem',
                    borderRadius: '0.25rem',
                    transition: 'all 0.2s ease',
                    backgroundColor: viewMode === "list" ? 'white' : 'transparent',
                    boxShadow: viewMode === "list" ? '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)' : 'none',
                    color: viewMode === "list" ? '#3b82f6' : '#0f172a'
                  }}
                  onClick={() => setViewMode("list")}
                  aria-label="Affichage en liste"
                >
                  <List size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Video Preview if selected */}
        {selectedVideo && (
          <div style={{
            marginBottom: '2rem',
            animation: 'fadeIn 0.3s ease-in-out'
          }}>
            <div style={{
              position: 'relative',
              width: '100%',
              paddingTop: '56.25%',
              borderRadius: '0.75rem',
              overflow: 'hidden',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              backgroundColor: '#e2e8f0'
            }}>
              <div style={{
                position: 'absolute',
                top: '0',
                left: '0',
                right: '0',
                bottom: '0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{
                  textAlign: 'center',
                  color: '#475569'
                }}>
                  <video style={{ width: '100%' }} controls>
                    <source src="/api/placeholder/video" type="video/mp4" />
                    Votre navigateur ne prend pas en charge la lecture vidéo.
                  </video>
                </div>
              </div>
            </div>
            
            <div style={{
              marginTop: '1.5rem',
              padding: '1.5rem',
              backgroundColor: 'white',
              borderRadius: '0.75rem',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)'
            }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '600',
                color: '#0f172a',
                marginBottom: '0.75rem'
              }}>{selectedVideo.title}</h3>
              <p style={{ color: '#475569' }}>{selectedVideo.description}</p>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: '0.875rem',
                color: '#64748b',
                marginTop: '1rem'
              }}>
                <Calendar size={16} style={{ marginRight: '0.25rem' }} />
                <span style={{ marginRight: '1rem' }}>{formatDate(selectedVideo.date)}</span>
                <Clock size={16} style={{ marginRight: '0.25rem' }} />
                <span>{selectedVideo.duration}</span>
              </div>
              
              <div style={{
                display: 'flex',
                gap: '1rem',
                marginTop: '1.5rem'
              }}>
                <button 
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#f1f5f9',
                    color: '#475569',
                    borderRadius: '0.375rem',
                    fontWeight: '500',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={() => setSelectedVideo(null)}
                >
                  Retour à la galerie
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Gallery */}{/* Gallery */}
<div style={{
  display: 'grid',
  gridTemplateColumns: viewMode === "grid" ? 'repeat(auto-fill, minmax(280px, 1fr))' : '1fr',
  gap: '1.5rem',
  marginTop: '2rem'
}}>
  {filteredItems.length === 0 ? (
    <div style={{
      gridColumn: '1 / -1',
      textAlign: 'center',
      padding: '3rem 0'
    }}>
      <div style={{
        fontSize: '3rem',
        color: '#cbd5e1',
        marginBottom: '1rem'
      }}>🔍</div>
      <h3 style={{
        fontSize: '1.25rem',
        fontWeight: '600',
        color: '#334155'
      }}>Aucun résultat trouvé</h3>
      <p style={{
        color: '#64748b',
        marginTop: '0.5rem'
      }}>Essayez d'autres critères de recherche</p>
    </div>
  ) : (
    filteredItems.map((item, index) => (
      <div 
        key={item.id} 
        style={{
          borderRadius: '0.75rem',
          overflow: 'hidden',
          backgroundColor: 'white',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          transition: 'all 0.2s ease',
          animationDelay: `${index * 0.1}s`,
          display: 'flex',
          flexDirection: 'column',
          height: '100%'
        }}
      >
        {/* Media container - taille fixe pour photos et vidéos */}
        <div style={{
          position: 'relative',
          overflow: 'hidden',
          width: '100%',
          height: viewMode === "grid" ? '200px' : '250px',
          flexShrink: 0
        }}>
          {/* Badge de catégorie */}
          <span style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            color: 'white',
            padding: '0.25rem 0.75rem',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            fontWeight: '500',
            backdropFilter: 'blur(4px)',
            zIndex: 1
          }}>
            {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
          </span>

          {item.type === "photo" ? (
            <img 
              src={item.image} 
              alt={item.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.3s ease'
              }}
            />
          ) : (
            <div 
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                width: '100%',
                height: '100%',
                cursor: 'pointer',
                position: 'relative'
              }}
              onClick={() => handleVideoClick(item.videoId)}
            >
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '3.5rem',
                height: '3.5rem',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                borderRadius: '9999px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}>
                <div style={{
                  marginLeft: '0.25rem',
                  width: '0',
                  height: '0',
                  borderTop: '0.5rem solid transparent',
                  borderBottom: '0.5rem solid transparent',
                  borderLeft: '0.75rem solid white'
                }}></div>
              </div>
            </div>
          )}
        </div>
        
        {/* Contenu texte */}
        <div style={{
          padding: '1rem',
          flex: 1,
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{ flex: 1 }}>
            <h3 style={{
              fontWeight: '600',
              color: '#0f172a',
              marginBottom: '0.25rem',
              fontSize: '1rem'
            }}>{item.title}</h3>
            <p style={{
              fontSize: '0.875rem',
              color: '#475569',
              marginBottom: '0.5rem'
            }}>{item.description}</p>
          </div>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: '0.75rem',
            color: '#94a3b8',
            marginTop: 'auto'
          }}>
            <Calendar size={14} style={{ marginRight: '0.25rem' }} />
            <span style={{ marginRight: '0.75rem' }}>{formatDate(item.date)}</span>
            
            {item.type === "photo" ? (
              <>
                <Eye size={14} style={{ marginRight: '0.25rem' }} />
                <span>{item.views} vues</span>
              </>
            ) : (
              <>
                <Clock size={14} style={{ marginRight: '0.25rem' }} />
                <span>{item.duration}</span>
              </>
            )}
          </div>
        </div>
      </div>
    ))
  )}
</div>
        
        {filteredItems.length > 0 && filteredItems.length < initialItems.length && (
          <button 
            style={{
              display: 'block',
              margin: '2rem auto',
              padding: '0.75rem 2rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              borderRadius: '0.375rem',
              fontWeight: '600',
              transition: 'all 0.2s ease'
            }}
          >
            Charger plus
          </button>
        )}
      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

// Composant wrapper pour l'intégration
const GalerieMultimedia = () => {
  return (
    <div id="galerie-multimedia-root">
      <GalerieMultimediaApp />
    </div>
  );
};

// Fonction d'initialisation pour le rendu dans le DOM
const init = () => {
  let rootElement = document.getElementById('galerie-multimedia-root');
  
  // Si l'élément racine n'existe pas, on le crée
  if (!rootElement) {
    console.log("Élément racine 'galerie-multimedia-root' non trouvé, création automatique");
    rootElement = document.createElement('div');
    rootElement.id = 'galerie-multimedia-root';
    
    // Insertion dans le corps du document
    document.body.appendChild(rootElement);
  }
  
  // Maintenant qu'on est sûr que l'élément existe, on rend le composant
  const root = createRoot(rootElement);
  root.render(<GalerieMultimedia />);
};

// Exécution de l'initialisation selon l'état de chargement du document
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

export default GalerieMultimedia;