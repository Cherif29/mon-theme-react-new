<?php
/**
 * Template Name: Parents Page
 * Template for Parents section
 */

get_header(); ?>

<main class="main-content">
    <div class="container">
        <div class="page-header">
            <h1 class="page-title">Parents - Smart Academy</h1>
            <p class="page-subtitle">Accompagnez votre enfant dans son apprentissage</p>
        </div>
        
        <div class="page-content">
            <section class="hero-section">
                <h2>Espace Parents</h2>
                <p>Découvrez comment participer activement à l'éducation de votre enfant avec Smart Academy.</p>
            </section>
            
            <section class="features-section">
                <div class="features-grid">
                    <div class="feature-card">
                        <h3>Suivi des Progrès</h3>
                        <p>Suivez en temps réel les progrès de votre enfant grâce à notre tableau de bord.</p>
                    </div>
                    <div class="feature-card">
                        <h3>Communication Directe</h3>
                        <p>Échangez directement avec les enseignants et le personnel éducatif.</p>
                    </div>
                    <div class="feature-card">
                        <h3>Ressources Pédagogiques</h3>
                        <p>Accédez à des ressources pour prolonger l'apprentissage à la maison.</p>
                    </div>
                </div>
            </section>
            
            <section class="info-section">
                <h2>Conseils pour accompagner votre enfant</h2>
                <div class="tips-list">
                    <div class="tip-item">
                        <h4>🎯 Créez un environnement d'apprentissage</h4>
                        <p>Aménagez un espace calme et organisé pour les devoirs et l'étude.</p>
                    </div>
                    <div class="tip-item">
                        <h4>⏰ Établissez une routine</h4>
                        <p>Fixez des horaires réguliers pour les activités éducatives.</p>
                    </div>
                    <div class="tip-item">
                        <h4>🎉 Célébrez les réussites</h4>
                        <p>Encouragez et félicitez votre enfant pour ses efforts et progrès.</p>
                    </div>
                </div>
            </section>
            
            <section class="cta-section">
                <h2>Des questions ? Nous sommes là pour vous aider</h2>
                <a href="<?php echo home_url('/contact'); ?>" class="cta-button">Nous contacter</a>
            </section>
        </div>
    </div>
</main>

<style>
.main-content {
    padding: 2rem 0;
    min-height: 80vh;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
}

.page-header {
    text-align: center;
    margin-bottom: 3rem;
}

.page-title {
    font-size: 2.5rem;
    color: #333;
    margin-bottom: 0.5rem;
}

.page-subtitle {
    font-size: 1.2rem;
    color: #666;
}

.hero-section {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: white;
    padding: 3rem 2rem;
    border-radius: 10px;
    text-align: center;
    margin-bottom: 3rem;
}

.hero-section h2 {
    font-size: 2rem;
    margin-bottom: 1rem;
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin-bottom: 3rem;
}

.feature-card {
    background: white;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    text-align: center;
}

.feature-card h3 {
    color: #f5576c;
    margin-bottom: 1rem;
}

.info-section {
    margin-bottom: 3rem;
}

.info-section h2 {
    text-align: center;
    margin-bottom: 2rem;
    color: #333;
}

.tips-list {
    display: grid;
    gap: 1.5rem;
}

.tip-item {
    background: #f8f9fa;
    padding: 1.5rem;
    border-radius: 8px;
    border-left: 4px solid #f5576c;
}

.tip-item h4 {
    margin-bottom: 0.5rem;
    color: #333;
}

.cta-section {
    text-align: center;
    background: #f8f9fa;
    padding: 3rem 2rem;
    border-radius: 10px;
}

.cta-button {
    display: inline-block;
    background: #f5576c;
    color: white;
    padding: 1rem 2rem;
    text-decoration: none;
    border-radius: 5px;
    font-weight: bold;
    transition: background 0.3s ease;
}

.cta-button:hover {
    background: #e74c3c;
}
</style>

<?php get_footer(); ?>