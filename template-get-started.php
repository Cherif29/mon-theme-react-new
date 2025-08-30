<?php
/**
 * Template Name: Get Started Page
 */
get_header(); ?>

<div class="get-started-page">
  <!-- Section Hero -->
  <section class="hero-section">
    <div class="hero-content">
      <div class="hero-text">
        <h1><?php echo esc_html__('Commencez Votre', 'smart-academy'); ?> <span class="highlight"><?php echo esc_html__('Aventure', 'smart-academy'); ?></span> <?php echo esc_html__('Éducative', 'smart-academy'); ?></h1>
        <p class="hero-description">
          <?php echo esc_html__('Rejoignez Smart Academy International et découvrez une nouvelle façon d\'apprendre. Nos programmes innovants sont conçus pour développer les talents uniques de chaque enfant.', 'smart-academy'); ?>
        </p>
      </div>
      <div class="hero-image">
        <img src="<?php echo esc_url(get_template_directory_uri()); ?>/assets/images/kids-learning.jpg" 
             alt="<?php esc_attr_e('Enfants qui apprennent', 'smart-academy'); ?>" 
             class="hero-img"
             loading="lazy">
        <div class="floating-elements">
          <span class="float-icon" aria-hidden="true">🎨</span>
          <span class="float-icon" aria-hidden="true">🧮</span>
          <span class="float-icon" aria-hidden="true">🎵</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Section Programmes -->
  <section class="programs-section">
    <div class="container">
      <h2 class="section-title"><?php echo esc_html__('Nos', 'smart-academy'); ?> <span class="highlight"><?php echo esc_html__('Programmes', 'smart-academy'); ?></span></h2>
      <p class="section-subtitle"><?php echo esc_html__('Choisissez le programme qui correspond le mieux aux besoins de votre enfant', 'smart-academy'); ?></p>
      
      <div class="programs-grid">
        <!-- Program Card 1 -->
        <div class="program-card">
          <div class="card-icon" aria-hidden="true">🎨</div>
          <h3><?php echo esc_html__('Arts Créatifs', 'smart-academy'); ?></h3>
          <p><?php echo esc_html__('Développez la créativité à travers l\'art, la musique et l\'expression artistique.', 'smart-academy'); ?></p>
          <ul class="program-features">
            <li><?php echo esc_html__('Peinture et dessin', 'smart-academy'); ?></li>
            <li><?php echo esc_html__('Musique et chant', 'smart-academy'); ?></li>
            <li><?php echo esc_html__('Arts plastiques', 'smart-academy'); ?></li>
          </ul>
          <button class="program-btn"><?php echo esc_html__('En savoir plus', 'smart-academy'); ?></button>
        </div>

        <!-- Program Card 2 (Featured) -->
        <div class="program-card featured">
          <div class="featured-badge"><?php echo esc_html__('Populaire', 'smart-academy'); ?></div>
          <div class="card-icon" aria-hidden="true">🧮</div>
          <h3><?php echo esc_html__('Sciences & Technologie', 'smart-academy'); ?></h3>
          <p><?php echo esc_html__('Explorez le monde des sciences avec des expériences pratiques et ludiques.', 'smart-academy'); ?></p>
          <ul class="program-features">
            <li><?php echo esc_html__('Expériences scientifiques', 'smart-academy'); ?></li>
            <li><?php echo esc_html__('Programmation pour enfants', 'smart-academy'); ?></li>
            <li><?php echo esc_html__('Robotique éducative', 'smart-academy'); ?></li>
          </ul>
          <button class="program-btn"><?php echo esc_html__('En savoir plus', 'smart-academy'); ?></button>
        </div>

        <!-- Program Card 3 -->
        <div class="program-card">
          <div class="card-icon" aria-hidden="true">📚</div>
          <h3><?php echo esc_html__('Langues & Communication', 'smart-academy'); ?></h3>
          <p><?php echo esc_html__('Maîtrisez plusieurs langues et développez vos compétences de communication.', 'smart-academy'); ?></p>
          <ul class="program-features">
            <li><?php echo esc_html__('Français avancé', 'smart-academy'); ?></li>
            <li><?php echo esc_html__('Anglais interactif', 'smart-academy'); ?></li>
            <li><?php echo esc_html__('Expression orale', 'smart-academy'); ?></li>
          </ul>
          <button class="program-btn"><?php echo esc_html__('En savoir plus', 'smart-academy'); ?></button>
        </div>
      </div>
    </div>
  </section>

  <!-- Section Inscription -->
  <section class="registration-section">
    <div class="container">
      <div class="registration-content">
        <div class="registration-text">
          <h2><?php echo esc_html__('Prêt à Commencer ?', 'smart-academy'); ?></h2>
          <p><?php echo esc_html__('Inscrivez-vous dès aujourd\'hui et offrez à votre enfant une éducation exceptionnelle.', 'smart-academy'); ?></p>
          <div class="benefits-list">
            <div class="benefit-item">
              <span class="check-icon" aria-hidden="true">✓</span>
              <span><?php echo esc_html__('Approche pédagogique personnalisée', 'smart-academy'); ?></span>
            </div>
            <div class="benefit-item">
              <span class="check-icon" aria-hidden="true">✓</span>
              <span><?php echo esc_html__('Enseignants qualifiés et expérimentés', 'smart-academy'); ?></span>
            </div>
            <div class="benefit-item">
              <span class="check-icon" aria-hidden="true">✓</span>
              <span><?php echo esc_html__('Environnement d\'apprentissage stimulant', 'smart-academy'); ?></span>
            </div>
          </div>
        </div>
        
        <div class="registration-form">
          <form class="contact-form" action="<?php echo esc_url(admin_url('admin-post.php')); ?>" method="post">
            <input type="hidden" name="action" value="process_get_started_form">
            <?php wp_nonce_field('get_started_form_nonce', 'get_started_nonce'); ?>
            
            <h3><?php echo esc_html__('Contactez-nous', 'smart-academy'); ?></h3>
            
            <div class="form-group">
              <label for="parent_name" class="sr-only"><?php echo esc_html__('Nom du parent', 'smart-academy'); ?></label>
              <input type="text" id="parent_name" name="parent_name" placeholder="<?php esc_attr_e('Nom du parent', 'smart-academy'); ?>" required>
            </div>
            
            <div class="form-group">
              <label for="email" class="sr-only"><?php echo esc_html__('Email', 'smart-academy'); ?></label>
              <input type="email" id="email" name="email" placeholder="<?php esc_attr_e('Email', 'smart-academy'); ?>" required>
            </div>
            
            <div class="form-group">
              <label for="phone" class="sr-only"><?php echo esc_html__('Téléphone', 'smart-academy'); ?></label>
              <input type="tel" id="phone" name="phone" placeholder="<?php esc_attr_e('Téléphone', 'smart-academy'); ?>" required>
            </div>
            
            <div class="form-group">
              <label for="child_name" class="sr-only"><?php echo esc_html__('Nom de l\'enfant', 'smart-academy'); ?></label>
              <input type="text" id="child_name" name="child_name" placeholder="<?php esc_attr_e('Nom de l\'enfant', 'smart-academy'); ?>" required>
            </div>
            
            <div class="form-group">
              <label for="child_age"><?php echo esc_html__('Âge de l\'enfant', 'smart-academy'); ?></label>
              <select id="child_age" name="child_age" required>
                <option value=""><?php echo esc_html__('Âge de l\'enfant', 'smart-academy'); ?></option>
                <option value="3-4"><?php echo esc_html__('3-4 ans', 'smart-academy'); ?></option>
                <option value="5-6"><?php echo esc_html__('5-6 ans', 'smart-academy'); ?></option>
                <option value="7-8"><?php echo esc_html__('7-8 ans', 'smart-academy'); ?></option>
                <option value="9-10"><?php echo esc_html__('9-10 ans', 'smart-academy'); ?></option>
                <option value="11-12"><?php echo esc_html__('11-12 ans', 'smart-academy'); ?></option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="program_interest"><?php echo esc_html__('Programme d\'intérêt', 'smart-academy'); ?></label>
              <select id="program_interest" name="program_interest" required>
                <option value=""><?php echo esc_html__('Programme d\'intérêt', 'smart-academy'); ?></option>
                <option value="arts"><?php echo esc_html__('Arts Créatifs', 'smart-academy'); ?></option>
                <option value="sciences"><?php echo esc_html__('Sciences & Technologie', 'smart-academy'); ?></option>
                <option value="langues"><?php echo esc_html__('Langues & Communication', 'smart-academy'); ?></option>
                <option value="tous"><?php echo esc_html__('Tous les programmes', 'smart-academy'); ?></option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="message" class="sr-only"><?php echo esc_html__('Message (optionnel)', 'smart-academy'); ?></label>
              <textarea id="message" name="message" placeholder="<?php esc_attr_e('Message (optionnel)', 'smart-academy'); ?>" rows="4"></textarea>
            </div>
            
            <button type="submit" class="submit-btn">
              <?php echo esc_html__('Envoyer la demande', 'smart-academy'); ?>
              <span class="btn-arrow" aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- Section CTA Final -->
  <section class="final-cta">
    <div class="container">
      <div class="cta-content">
        <h2><?php echo esc_html__('L\'Avenir de Votre Enfant Commence Ici', 'smart-academy'); ?></h2>
        <p><?php echo esc_html__('Rejoignez notre communauté éducative et donnez à votre enfant les outils pour réussir.', 'smart-academy'); ?></p>
        <div class="cta-buttons">
          <a href="tel:+1234567890" class="cta-btn primary">
            <?php echo esc_html__('📞 Appelez-nous', 'smart-academy'); ?>
          </a>
          <a href="mailto:contact@smartacademy.com" class="cta-btn secondary">
            <?php echo esc_html__('✉️ Envoyez un email', 'smart-academy'); ?>
          </a>
        </div>
      </div>
    </div>
  </section>
</div>



<?php get_footer(); ?>