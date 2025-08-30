<?php
get_header();
?>

<main id="main" class="site-main">
  <!-- Contenu principal de la landing page -->
  <div class="wonderkids-landing-page">
    <!-- Bulles animées en fond -->
    <div class="bubble-container">
      <span class="bubble"></span>
      <span class="bubble"></span>
      <span class="bubble"></span>
      <span class="bubble"></span>
      <span class="bubble"></span>
    </div>

    <!-- Section principale -->
    <div class="main-section">
      <div class="main-content">
        <div class="kid-photo-container">
          <img src="<?php echo get_template_directory_uri(); ?>/assets/images/kid-controller.png" alt="Enfant avec une manette" class="kid-photo">
          <div class="decorative-arrow"></div>
          <div class="decorative-circle"></div>
        </div>
        <div class="main-text">
          <h1>
            <span class="welcome-text">Bienvenue</span>
            <span class="dans-text">Dans</span><br>
            <span class="smart-text">Smart</span>
            <span class="academy-text">Academy</span>
          </h1>
          <p class="main-description">
            Smart Academy International propose une approche pédagogique unique combinant les méthodes traditionnelles et innovantes. Nous utilisons la technologie, l'art et les pédagogies alternatives pour développer le plein potentiel de chaque enfant.
          </p>
          <a href="<?php echo esc_url(home_url('/get-started/')); ?>" class="get-started-btn">
    Get Started <span class="arrow-icon">→</span>
</a>
        </div>
      </div>
      <div class="secondary-kid-container">
        <img src="<?php echo get_template_directory_uri(); ?>/assets/images/kid-thumbs-up.png" alt="Enfant avec pouce levé" class="secondary-kid">
        <div class="purple-blob"></div>
      </div>
      <div class="purple-dot"></div>
    </div>
  </div>

  <!-- Section "Notre Approche" -->
  <div id="notre-approche-root"></div>
</main>
<script>
document.addEventListener('DOMContentLoaded', function() {
    // Vérification que le lien existe
    const getStartedBtn = document.querySelector('.get-started-btn');
    if (getStartedBtn) {
        // Debug
        console.log('Get Started link found, href:', getStartedBtn.href);
        
        // Optionnel: confirmation visuelle au clic
        getStartedBtn.addEventListener('click', function(e) {
            console.log('Navigating to:', this.href);
        });
    } else {
        console.error('Get Started button not found!');
    }
});
</script>
<?php
get_footer();
?>

<script type="text/javascript">
  // Composant "Notre Approche" avec React
  const NotreApproche = () => {
    return (
      <section className="notre-approche-section">
        <div className="approche-header">
          <div className="title-wrapper">
            <p className="subtitle">Notre Approche</p>
            <h2 className="section-title">
              Une Approche <span className="text-accent">Humaine</span> &{' '}
              <span className="text-accent">Engagée</span>
            </h2>
          </div>
          <div className="mood-tags">
            <span className="mood-tag tag-funny">#funny</span>
            <span className="mood-tag tag-enjoy">#enjoy</span>
            <span className="mood-tag tag-happy">#happy</span>
          </div>
        </div>

        <div className="approche-grid">
          {[
            { emoji: '🌱', title: 'Inspiration', desc: 'Cultiver la créativité...' },
            { emoji: '🤝', title: 'Collaboration', desc: 'Une co-création active...' },
            { emoji: '🚀', title: 'Action', desc: 'Passer de l\'idée à la réalité...' }
          ].map((item, index) => (
            <div className="approche-card" key={index}>
              <div className="card-inner">
                <div className="card-gradient"></div>
                <div className="card-overlay"></div>
                <div className="card-front">
                  <div className="card-badge">{item.emoji}</div>
                  <h3 className="card-title">{item.title}</h3>
                  <div className="card-separator"></div>
                  <p className="card-description">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  // Rendu du composant dans le div spécifique
  const container = document.getElementById("notre-approche-root");
  if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<NotreApproche />);
  }
</script>
