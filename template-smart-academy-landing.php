<?php
/**
 * Template Name: Smart Academy Landing Page
 */
get_header();
?>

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
          Smart Academy International propose une approche pédagogique unique combinant les méthodes traditionnelles et innovantes.
        </p>
        <a href="<?php echo esc_url(home_url('/get-started/')); ?>" 
   class="get-started-btn" 
   id="get-started-link">
   Get Started <span class="arrow-icon">→</span>
</a>
      </div>
    </div>
    <div class="secondary-kid-container">
      <img src="<?php echo get_template_directory_uri(); ?>/assets/images/kid-thumbs-up.png" alt="Enfant avec pouce levé" class="secondary-kid">
      <div class="purple-blob"></div>
    </div>
  </div>
</div>
<script>
document.addEventListener('DOMContentLoaded', function() {
    const link = document.getElementById('get-started-link');
    if (link) {
        link.addEventListener('click', function(e) {
            // Debug: affiche l'URL dans la console
            console.log('Attempting to navigate to:', this.href);
            
            // Optionnel: enregistre dans les logs PHP
            <?php error_log('Get Started link clicked: ' . home_url('/get-started/')); ?>
        });
    } else {
        console.error('Get Started link not found!');
        <?php error_log('Get Started link element not found in DOM'); ?>
    }
});
</script>
<?php get_footer(); ?>