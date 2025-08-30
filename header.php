<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" href="<?php echo get_template_directory_uri(); ?>/src/styles/header.css">
 

  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
  <!-- Header Content -->
  <header class="site-header" role="banner">
    <nav class="navigation" role="navigation" aria-label="Navigation principale">
      <div class="logo-container">
        <a href="<?php echo home_url('/'); ?>">
          <img src="<?php echo get_template_directory_uri(); ?>/assets/images/smart-academy.png" alt="Smart Academy Logo" class="site-logo">
        </a>
      </div>
      
      <div class="nav-links">
        <a href="<?php echo home_url('/'); ?>" class="nav-link nav-btn menu-item">Home</a>
                
        <!-- Dropdown Nos Services -->
        <div class="dropdown" id="services-dropdown">
          <a href="#" class="nav-link nav-btn menu-item dropdown-toggle" id="services-toggle">
            Nos Services
            <svg class="dropdown-arrow" width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <div class="dropdown-menu" id="services-menu">
            <a href="<?php echo home_url('/kids'); ?>" class="dropdown-item">
              <span>Kids</span>
            </a>
            <a href="<?php echo home_url('/parents'); ?>" class="dropdown-item">
              <span>Parents</span>
            </a>
            <a href="<?php echo home_url('/partners'); ?>" class="dropdown-item">
              <span>Partners</span>
            </a>
          </div>
        </div>
                
        <a href="<?php echo home_url('/contact'); ?>" class="nav-link nav-btn menu-item">Contact Us</a>
        <a href="<?php echo home_url('/about'); ?>" class="nav-link nav-btn menu-item">About Us</a>
        <a href="<?php echo home_url('/online'); ?>" class="nav-link nav-btn menu-item">Online</a>
      </div>
      
      <div class="auth-links">
        <a href="<?php echo wp_logout_url(); ?>" class="sign-out menu-item">Sign Out</a>
        <a href="<?php echo wp_login_url(); ?>" class="sign-in menu-item">Sign In</a>
      </div>
    </nav>
  </header>
  
  <!-- Main Content -->
  <main id="main-content" role="main">
    <?php /* Le contenu WordPress sera injecté ici */ ?>
  </main>
  
  <!-- Footer Container -->
  <div id="smart-academy-footer-container"></div>
  
  <script>
    // Gestion du dropdown améliorée
    document.addEventListener('DOMContentLoaded', function() {
      const dropdown = document.getElementById('services-dropdown');
      const dropdownToggle = document.getElementById('services-toggle');
      const dropdownMenu = document.getElementById('services-menu');
      
      if (!dropdown || !dropdownToggle || !dropdownMenu) {
        console.error('Éléments dropdown non trouvés');
        return;
      }
      
      // Toggle dropdown au clic
      dropdownToggle.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Dropdown cliqué');
        dropdown.classList.toggle('active');
      });
      
      // Fermer le dropdown en cliquant ailleurs
      document.addEventListener('click', function(e) {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove('active');
        }
      });
      
      // Gestion hover pour desktop seulement
      if (window.innerWidth > 768) {
        dropdown.addEventListener('mouseenter', function() {
          dropdown.classList.add('active');
        });
        
        dropdown.addEventListener('mouseleave', function() {
          dropdown.classList.remove('active');
        });
      }
      
      // Gestion du redimensionnement
      window.addEventListener('resize', function() {
        if (window.innerWidth <= 768) {
          // Supprimer les événements hover sur mobile
          dropdown.removeEventListener('mouseenter', function() {
            dropdown.classList.add('active');
          });
          dropdown.removeEventListener('mouseleave', function() {
            dropdown.classList.remove('active');
          });
        }
      });
      
      // Debug : vérifier si les classes sont bien appliquées
      console.log('Dropdown initialisé');
      console.log('Classes actuelles:', dropdown.className);
    });
  </script>
  
  <?php wp_footer(); ?>
</body>
</html>