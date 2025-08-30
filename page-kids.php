<?php
/**
 * Template Name: Kids Page
 * Template for Kids section
 */

get_header(); ?>

<main class="main-content">
    <div class="container">
        <div class="page-header">
            <h1 class="page-title">Kids - Smart Academy</h1>
            <p class="page-subtitle">Apprendre en s'amusant !</p>
        </div>
        
        <div class="page-content">
            <section class="hero-section">
                <h2>Espace Enfants</h2>
                <p>Découvre un monde d'apprentissage amusant et interactif conçu spécialement pour toi !</p>
            </section>
            
            <section class="features-section">
                <div class="features-grid">
                    <div class="feature-card">
                        <h3>🎮 Jeux Éducatifs</h3>
                        <p>Apprends en t'amusant avec nos jeux interactifs et captivants.</p>
                    </div>
                    <div class="feature-card">
                        <h3>📚 Cours Adaptés</h3>
                        <p>Des leçons conçues spécialement pour ton âge et ton niveau.</p>
                    </div>
                    <div class="feature-card">
                        <h3>🏆 Récompenses</h3>
                        <p>Gagne des badges et des étoiles pour tes progrès !</p>
                    </div>
                </div>
            </section>
            
            <section class="activities-section">
                <h2>Nos Activités Préférées</h2>
                <div class="activities-grid">
                    <div class="activity-card">
                        <div class="activity-icon">🔢</div>
                        <h4>Maths Magiques</h4>
                        <p>Résous des énigmes mathématiques amusantes.</p>
                    </div>
                    <div class="activity-card">
                        <div class="activity-icon">🔤</div>
                        <h4>Alphabet Aventure</h4>
                        <p>Explore le monde des lettres et des mots.</p>
                    </div>
                    <div class="activity-card">
                        <div class="activity-icon">🌍</div>
                        <h4>Découverte du Monde</h4>
                        <p>Voyage à travers les pays et les cultures.</p>
                    </div>
                    <div class="activity-card">
                        <div class="activity-icon">🎨</div>
                        <h4>Création Artistique</h4>
                        <p>Exprime ta créativité avec nos activités artistiques.</p>
                    </div>
                </div>
            </section>
            
            <section class="testimonials">
                <h2>Ce que disent nos jeunes apprenants</h2>
                <div class="testimonial-card">
                    <p>"J'adore les jeux de maths, c'est comme une aventure !" - Lucas, 8 ans</p>
                </div>
                <div class="testimonial-card">
                    <p>"J'ai appris l'anglais sans m'en rendre compte !" - Emma, 9 ans</p>
                </div>
            </section>
            
            <section class="cta-section">
                <h2>Prêt à commencer l'aventure ?</h2>
                <a href="<?php echo home_url('/online'); ?>" class="cta-button">Commencer maintenant</a>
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
    background: linear-gradient(135deg, #5ee7df 0%, #66a6ff 100%);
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
    color: #66a6ff;
    margin-bottom: 1rem;
}

.activities-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
    margin-bottom: 3rem;
}

.activity-card {
    background: #f8f9fa;
    padding: 1.5rem;
    border-radius: 8px;
    text-align: center;
}

.activity-icon {
    font-size: 2rem;
    margin-bottom: 1rem;
}

.testimonials {
    margin-bottom: 3rem;
}

.testimonials h2 {
    text-align: center;
    margin-bottom: 2rem;
    color: #333;
}

.testimonial-card {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    margin-bottom: 1rem;
    font-style: italic;
}

.cta-section {
    text-align: center;
    background: #f8f9fa;
    padding: 3rem 2rem;
    border-radius: 10px;
}

.cta-button {
    display: inline-block;
    background: #66a6ff;
    color: white;
    padding: 1rem 2rem;
    text-decoration: none;
    border-radius: 5px;
    font-weight: bold;
    transition: background 0.3s ease;
}

.cta-button:hover {
    background: #4a8cff;
}
</style>

<?php get_footer(); ?>