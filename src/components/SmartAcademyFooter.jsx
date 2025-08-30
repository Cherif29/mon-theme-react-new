import React, { useState } from 'react';
import ReactDOM from 'react-dom';

const SmartAcademyFooter = () => {
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [subscribeForm, setSubscribeForm] = useState({
    email: '',
    nom: '',
    tel: ''
  });
  const [quoteForm, setQuoteForm] = useState({
    nom: '',
    email: '',
    tel: '',
    enfant: '',
    niveau: '',
    programmes: [],
    message: ''
  });
  const [subscribeMessage, setSubscribeMessage] = useState({ type: '', show: false });
  const [quoteMessage, setQuoteMessage] = useState({ type: '', show: false });

  const handleSubscribeChange = (e) => {
    setSubscribeForm({
      ...subscribeForm,
      [e.target.name]: e.target.value
    });
  };

  const handleQuoteChange = (e) => {
    if (e.target.type === 'checkbox') {
      const value = e.target.value;
      const isChecked = e.target.checked;
      
      setQuoteForm({
        ...quoteForm,
        programmes: isChecked 
          ? [...quoteForm.programmes, value]
          : quoteForm.programmes.filter(p => p !== value)
      });
    } else {
      setQuoteForm({
        ...quoteForm,
        [e.target.name]: e.target.value
      });
    }
  };

  const handleSubscribeSubmit = (e) => {
    e.preventDefault();
    
    if (!subscribeForm.email || !subscribeForm.nom || !subscribeForm.tel) {
      setSubscribeMessage({ type: 'error', show: true });
      setTimeout(() => setSubscribeMessage({ type: '', show: false }), 5000);
      return;
    }

    setTimeout(() => {
      setSubscribeMessage({ type: 'success', show: true });
      setSubscribeForm({ email: '', nom: '', tel: '' });
      setTimeout(() => setSubscribeMessage({ type: '', show: false }), 5000);
    }, 1000);
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    
    if (!quoteForm.nom || !quoteForm.email || !quoteForm.tel || !quoteForm.enfant || !quoteForm.niveau) {
      setQuoteMessage({ type: 'error', show: true });
      setTimeout(() => setQuoteMessage({ type: '', show: false }), 5000);
      return;
    }

    setTimeout(() => {
      setQuoteMessage({ type: 'success', show: true });
      setQuoteForm({
        nom: '',
        email: '',
        tel: '',
        enfant: '',
        niveau: '',
        programmes: [],
        message: ''
      });
      setTimeout(() => {
        setQuoteMessage({ type: '', show: false });
        setShowQuoteModal(false);
      }, 3000);
    }, 1000);
  };

  const SocialIcon = ({ type, href }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    const icons = {
      facebook: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" width="20" height="20" fill="white">
          <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/>
        </svg>
      ),
      linkedin: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="20" height="20" fill="white">
          <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/>
        </svg>
      ),
      youtube: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" width="20" height="20" fill="white">
          <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z"/>
        </svg>
      ),
      instagram: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" width="20" height="20" fill="white">
          <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/>
        </svg>
      )
    };

    const hoverColors = {
      facebook: '#1877F2',
      linkedin: '#0A66C2',
      youtube: '#FF0000',
      instagram: '#E4405F'
    };

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="social-link"
        style={{
          width: '38px',
          height: '38px',
          marginRight: '15px',
          backgroundColor: isHovered ? hoverColors[type] : '#374151',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease',
          color: 'white',
          textDecoration: 'none',
          cursor: 'pointer'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {icons[type]}
      </a>
    );
  };

  return (
    <div style={{ 
      fontFamily: "'Montserrat', Arial, sans-serif", 
      margin: 0, 
      padding: 0, 
      boxSizing: 'border-box',
      width: '100%'
    }}>
      <footer style={{
        width: '100%',
        backgroundColor: '#1f2937',
        color: '#ffffff'
      }}>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          padding: '40px 5%',
          justifyContent: 'space-between',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {/* Colonne 1 - Logo et contact */}
          <div style={{
            flex: 1,
            minWidth: '240px',
            marginBottom: '30px',
            padding: '0 15px'
          }}>
            <div style={{
              marginBottom: '25px',
              color: 'white',
              letterSpacing: '0.5px'
            }}>
              <img 
                src="http://localhost/monprojet/wp-content/themes/mon-theme-react-new/assets/images/smart-academy.png" 
                alt="Smart Academy Logo"
                style={{ height: '60px', width: 'auto' }}
              />
            </div>
            <div style={{ marginBottom: '30px' }}>
              <p style={{ marginBottom: '12px', fontSize: '14px', color: '#d1d5db' }}>
                Bd El Qods, Hay Chrifa
              </p>
              <p style={{ marginBottom: '12px', fontSize: '14px', color: '#d1d5db' }}>
                05 22 21 6001
              </p>
              <p style={{ marginBottom: '12px', fontSize: '14px', color: '#d1d5db' }}>
                smart@smartacademy.ma
              </p>
              <p style={{ marginBottom: '12px', fontSize: '14px', color: '#d1d5db' }}>
                Du Lundi au Samedi 9:00 - 19:00
              </p>
            </div>
          </div>
          
          {/* Colonne 2 - Nos Clubs */}
          <div style={{
            flex: 1,
            minWidth: '240px',
            marginBottom: '30px',
            padding: '0 15px'
          }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: 600,
              marginBottom: '20px',
              color: '#ffffff'
            }}>
              Nos Clubs
            </h4>
           
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {[
                { name: "Jeux de logique", id: 1 },
                { name: "Sports", id: 2 },
                { name: "Tech", id: 4 }, 
                { name: "Arts", id: 3 },
                { name: "Langues", id: 5 }
              ].map((club, index) => (
                <li key={index} style={{ marginBottom: '12px' }}>
                  <a 
                    href={`#club-${club.id}`}
                    style={{
                      color: '#d1d5db',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                      fontSize: '14px',
                      cursor: 'pointer'
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      
                      // Émettre l'événement avec les détails du club
                      window.dispatchEvent(new CustomEvent('navigate-to-section', {
                        detail: {
                          clubId: club.id,
                          behavior: 'smooth'
                        }
                      }));
                    }}
                  >
                    {club.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Colonne 3 - Découvrir */}
          <div style={{
            flex: 1,
            minWidth: '240px',
            marginBottom: '30px',
            padding: '0 15px'
          }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: 600,
              marginBottom: '20px',
              color: '#ffffff'
            }}>
              Découvrir SMART ACADEMY
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['Hackerspaces', 'Carrières', 'Événements', 'Témoignages', 'Politiques'].map((item, index) => (
                <li key={index} style={{ marginBottom: '12px' }}>
                  <a href="#" style={{
                    color: '#d1d5db',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                    fontSize: '14px',
                    cursor: 'pointer'
                  }}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Colonne 4 - Inscription */}
          <div style={{
            flex: 1,
            minWidth: '240px',
            marginBottom: '30px',
            padding: '0 15px'
          }}>
            <h4 style={{
              fontSize: '16px',
              fontWeight: 600,
              marginBottom: '20px',
              color: '#ffffff'
            }}>
              Inscription
            </h4>
            <form onSubmit={handleSubscribeSubmit} style={{ marginTop: '15px' }}>
              <input
                type="email"
                name="email"
                value={subscribeForm.email}
                onChange={handleSubscribeChange}
                placeholder="Votre email"
                style={{
                  width: '100%',
                  padding: '14px 20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '30px',
                  color: 'white',
                  marginBottom: '15px',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  outline: 'none'
                }}
                required
              />
              <input
                type="text"
                name="nom"
                value={subscribeForm.nom}
                onChange={handleSubscribeChange}
                placeholder="Votre nom"
                style={{
                  width: '100%',
                  padding: '14px 20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '30px',
                  color: 'white',
                  marginBottom: '15px',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  outline: 'none'
                }}
                required
              />
              <input
                type="tel"
                name="tel"
                value={subscribeForm.tel}
                onChange={handleSubscribeChange}
                placeholder="Votre téléphone"
                style={{
                  width: '100%',
                  padding: '14px 20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '30px',
                  color: 'white',
                  marginBottom: '15px',
                  fontSize: '14px',
                  boxSizing: 'border-box',
                  outline: 'none'
                }}
                required
              />
              <button type="submit" style={{
                backgroundColor: '#f59e0b',
                color: '#ffffff',
                border: 'none',
                borderRadius: '30px',
                padding: '12px 24px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                fontWeight: 600,
                fontSize: '14px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                S'inscrire
              </button>
              
              {subscribeMessage.show && (
                <div style={{
                  display: 'block',
                  marginTop: '20px',
                  padding: '15px',
                  borderRadius: '6px',
                  fontSize: '14px',
                  textAlign: 'center',
                  backgroundColor: subscribeMessage.type === 'success' ? '#d4edda' : '#f8d7da',
                  color: subscribeMessage.type === 'success' ? '#155724' : '#721c24',
                  border: subscribeMessage.type === 'success' ? '1px solid #c3e6cb' : '1px solid #f5c6cb'
                }}>
                  {subscribeMessage.type === 'success' 
                    ? "Merci de votre inscription !" 
                    : "Une erreur s'est produite, veuillez réessayer."
                  }
                </div>
              )}
            </form>
            
            <button
              style={{
                display: 'inline-block',
                background: 'linear-gradient(45deg, #f59e0b, #ff4b51)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '30px',
                padding: '12px 24px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '14px',
                transition: 'all 0.3s ease',
                marginTop: '20px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                cursor: 'pointer'
              }}
              onClick={() => setShowQuoteModal(true)}
            >
              Demander un devis
            </button>
            
            <div style={{ marginTop: '40px' }}>
              <span style={{
                fontSize: '14px',
                marginBottom: '15px',
                display: 'inline-block'
              }}>
                Suivez-nous
              </span>
              <div style={{
                display: 'flex',
                marginTop: '10px'
              }}>
                <SocialIcon 
                  type="facebook" 
                  href="https://www.facebook.com/share/19whXyZagU/?mibextid=wwXIfr" 
                />
                <SocialIcon 
                  type="linkedin" 
                  href="#" 
                />
                <SocialIcon 
                  type="youtube" 
                  href="https://www.youtube.com/@internationalsmartacademy8475" 
                />
                <SocialIcon 
                  type="instagram" 
                  href="https://www.instagram.com/smartacademyinternational?igsh=cmoyeTcwc3N3YWFp" 
                />
              </div>
            </div>
          </div>
        </div>
        
        <div style={{
          padding: '20px 5%',
          textAlign: 'center',
          color: '#d1d5db',
          fontSize: '13px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <p>Copyright © 2025 Smart Academy International. Tous droits réservés.</p>
        </div>
      </footer>
      
      {/* Modal pour le formulaire de devis */}
      {showQuoteModal && (
        <div 
          style={{
            position: 'fixed',
            zIndex: 1000,
            left: 0,
            top: 0,
            width: '100%',
            height: '100%',
            overflow: 'auto',
            backgroundColor: 'rgba(0, 0, 0, 0.6)'
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowQuoteModal(false);
            }
          }}
        >
          <div style={{
            backgroundColor: '#fefefe',
            margin: '5% auto',
            padding: '30px',
            borderRadius: '10px',
            width: '80%',
            maxWidth: '600px',
            position: 'relative',
            color: '#333'
          }}>
            <span
              style={{
                color: '#aaa',
                float: 'right',
                fontSize: '28px',
                fontWeight: 'bold',
                cursor: 'pointer',
                position: 'absolute',
                top: '10px',
                right: '20px',
                transition: 'all 0.2s'
              }}
              onClick={() => setShowQuoteModal(false)}
              onMouseEnter={(e) => e.target.style.color = '#f59e0b'}
              onMouseLeave={(e) => e.target.style.color = '#aaa'}
            >
              &times;
            </span>
            <h2 style={{
              marginBottom: '20px',
              color: '#1f2937',
              fontSize: '24px',
              fontWeight: 700,
              textAlign: 'center'
            }}>
              Demandez votre devis personnalisé
            </h2>
            
            <form onSubmit={handleQuoteSubmit}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 600,
                  fontSize: '14px',
                  color: '#333'
                }}>
                  Nom complet *
                </label>
                <input
                  type="text"
                  name="nom"
                  value={quoteForm.nom}
                  onChange={handleQuoteChange}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    outline: 'none'
                  }}
                  required
                />
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 600,
                  fontSize: '14px',
                  color: '#333'
                }}>
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={quoteForm.email}
                  onChange={handleQuoteChange}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    outline: 'none'
                  }}
                  required
                />
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 600,
                  fontSize: '14px',
                  color: '#333'
                }}>
                  Téléphone *
                </label>
                <input
                  type="tel"
                  name="tel"
                  value={quoteForm.tel}
                  onChange={handleQuoteChange}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    outline: 'none'
                  }}
                  required
                />
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 600,
                  fontSize: '14px',
                  color: '#333'
                }}>
                  Nombre d'enfants *
                </label>
                <select
                  name="enfant"
                  value={quoteForm.enfant}
                  onChange={handleQuoteChange}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    outline: 'none'
                  }}
                  required
                >
                  <option value="">Sélectionnez...</option>
                  <option value="1">1 enfant</option>
                  <option value="2">2 enfants</option>
                  <option value="3">3 enfants</option>
                  <option value="4">4 enfants ou plus</option>
                </select>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 600,
                  fontSize: '14px',
                  color: '#333'
                }}>
                  Niveau scolaire *
                </label>
                <select
                  name="niveau"
                  value={quoteForm.niveau}
                  onChange={handleQuoteChange}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    outline: 'none'
                  }}
                  required
                >
                  <option value="">Sélectionnez...</option>
                  <option value="maternelle">Maternelle</option>
                  <option value="primaire">Primaire</option>
                  <option value="college">Collège</option>
                  <option value="lycee">Lycée</option>
                </select>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 600,
                  fontSize: '14px',
                  color: '#333'
                }}>
                  Programmes d'intérêt
                </label>
                <div style={{ marginTop: '5px' }}>
                  {[
                    { value: 'scolaire', label: 'Programme scolaire' },
                    { value: 'langues', label: 'Langues' },
                    { value: 'tech', label: 'Technologie' },
                    { value: 'arts', label: 'Arts' },
                    { value: 'sports', label: 'Sports' }
                  ].map((programme) => (
                    <label key={programme.value} style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '10px',
                      cursor: 'pointer'
                    }}>
                      <input
                        type="checkbox"
                        value={programme.value}
                        checked={quoteForm.programmes.includes(programme.value)}
                        onChange={handleQuoteChange}
                        style={{
                          marginRight: '10px',
                          cursor: 'pointer'
                        }}
                      />
                      {programme.label}
                    </label>
                  ))}
                </div>
              </div>
              
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: 600,
                  fontSize: '14px',
                  color: '#333'
                }}>
                  Message
                </label>
                <textarea
                  name="message"
                  value={quoteForm.message}
                  onChange={handleQuoteChange}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit'
                  }}
                  rows="4"
                  placeholder="Décrivez vos besoins ou posez vos questions..."
                />
              </div>
              
              <button type="submit" style={{
                width: '100%',
                backgroundColor: '#f59e0b',
                color: 'white',
                border: 'none',
                borderRadius: '30px',
                padding: '14px',
                fontWeight: 600,
                cursor: 'pointer',
                marginTop: '10px',
                fontSize: '16px',
                letterSpacing: '1px'
              }}>
                Demander un devis
              </button>
              
              <div style={{
                fontSize: '12px',
                color: '#6b7280',
                marginTop: '5px'
              }}>
                * Champs obligatoires. Vos données restent confidentielles et ne seront utilisées que pour répondre à votre demande.
              </div>
              
              {quoteMessage.show && (
                <div style={{
                  display: 'block',
                  marginTop: '20px',
                  padding: '15px',
                  borderRadius: '6px',
                  fontSize: '14px',
                  textAlign: 'center',
                  backgroundColor: quoteMessage.type === 'success' ? '#d4edda' : '#f8d7da',
                  color: quoteMessage.type === 'success' ? '#155724' : '#721c24',
                  border: quoteMessage.type === 'success' ? '1px solid #c3e6cb' : '1px solid #f5c6cb'
                }}>
                  {quoteMessage.type === 'success' 
                    ? "Votre demande a été envoyée avec succès ! Nous vous contacterons sous peu." 
                    : "Une erreur s'est produite. Veuillez réessayer ou nous contacter par téléphone."
                  }
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Fonction d'initialisation autonome
function initSmartAcademyFooter() {
  // Créer un conteneur div pour le footer
  const footerContainer = document.createElement('div');
  footerContainer.id = 'smart-academy-footer-container';
  
  // Insérer le conteneur à la fin du body
  document.body.appendChild(footerContainer);
  
  // Rendre le composant React dans le conteneur
  ReactDOM.render(
    <SmartAcademyFooter />,
    footerContainer
  );
}

// Auto-initialisation lorsque le script est chargé
if (document.readyState === 'complete') {
  initSmartAcademyFooter();
} else {
  window.addEventListener('load', initSmartAcademyFooter);
}

export default SmartAcademyFooter;