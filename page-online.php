<?php
/**
 * Template Name: Online Course Page
 */
get_header();
?>

<style>
/* Structure principale */
.online-course-container {
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
}

.courses-header {
  text-align: center;
  margin-bottom: 30px;
}

/* Grille de cours corrigée */
.courses-grid {
  display: flex;
  flex-direction: column;
  gap: 30px;
  align-items: center; /* Centrage horizontal */
}

.course-row {
  display: flex;
  justify-content: center;
  gap: 30px;
  width: 100%;
}

.course-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  width: 45%;
  max-width: 500px;
  overflow: hidden;
}

/* Styles des cartes */
.card-banner {
  padding: 20px;
  color: white;
}

.card-banner.purple { background: #6c5ce7; }
.card-banner.orange { background: #ff7979; }

.card-content {
  padding: 20px;
}

.progress-container {
  margin: 15px 0;
}

.progress-bar {
  height: 6px;
  background: #f0f0f0;
  border-radius: 3px;
}

.progress {
  height: 100%;
  border-radius: 3px;
}

.progress.purple { background: #6c5ce7; }
.progress.orange { background: #ff7979; }

/* Responsive */
@media (max-width: 768px) {
  .course-row {
    flex-direction: column;
    align-items: center;
  }
  .course-card {
    width: 100%;
  }
}
</style>

<div class="online-course-container">
  <div class="courses-header">
    <h1>Online Course</h1>
    <p>Smart Academy</p>
  </div>

  <div class="courses-grid">
    <!-- Première ligne -->
    <div class="course-row">
      <div class="course-card">
        <div class="card-banner purple">
          <h3>MATHEMATIQUES</h3>
          <h2>Algèbre niveau 2</h2>
        </div>
        <div class="card-content">
          <h4>Algèbre niveau 2</h4>
          <div class="progress-container">
            <div class="progress-bar">
              <div class="progress purple" style="width: 70%;"></div>
            </div>
            <p>70% complété</p>
          </div>
          <button class="continue-btn">CONTINUER</button>
        </div>
      </div>

      <div class="course-card">
        <div class="card-banner orange">
          <h3>BIOLOGIE</h3>
          <h2>Biologie cellulaire</h2>
        </div>
        <div class="card-content">
          <h4>Biologie cellulaire</h4>
          <button class="continue-btn">CONTINUER</button>
        </div>
      </div>
    </div>

    <!-- Deuxième ligne -->
    <div class="course-row">
      <div class="course-card">
        <div class="card-banner purple">
          <h3>MATHEMATIQUES</h3>
          <h2>Géométrie avancée</h2>
        </div>
        <div class="card-content">
          <h4>Géométrie avancée</h4>
          <button class="continue-btn">CONTINUER</button>
        </div>
      </div>

      <div class="course-card">
        <div class="card-banner orange">
          <h3>CHIMIE</h3>
          <h2>Chimie organique</h2>
        </div>
        <div class="card-content">
          <h4>Chimie organique</h4>
          <button class="continue-btn">CONTINUER</button>
        </div>
      </div>
    </div>
  </div>
</div>

<?php get_footer(); ?>