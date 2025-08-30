<?php
/**
 * Template Name: Partners Page
 * Template for Partners section
 */

get_header(); ?>

<main class="main-content">
    <div class="container">
        <div class="page-header">
            <h1 class="page-title">Partners - Smart Academy</h1>
            <p class="page-subtitle">Nos partenaires de confiance</p>
        </div>
        
        <div class="page-content">
            <section class="hero-section">
                <h2>Ensemble vers l'excellence éducative</h2>
                <p>Découvrez les entreprises et organisations qui partagent notre vision de l'éducation.</p>
            </section>
            
            <section class="partners-section">
                <h2>Nos partenaires principaux</h2>
                <div class="partners-grid">
                    <div class="partner-card">
                        <div class="partner-logo">
                            <h3>TechCorp</h3>
                        </div>
                        <p>Spécialiste en technologies éducatives innovantes</p>
                    </div>
                    <div class="partner-card">
                        <div class="partner-logo">
                            <h3>EduBooks</h3>
                        </div>
                        <p>Éditeur de contenus pédagogiques numériques</p>
                    </div>
                    <div class="partner-card">
                        <div class="partner-logo">
                            <h3>Learning Lab</h3>
                        </div>
                        <p>Centre de recherche en sciences de l'éducation</p>
                    </div>
                    <div class="partner-card">
                        <div class="partner-logo">
                            <h3>Digital Kids</h3>
                        </div>
                        <p>Plateforme d'apprentissage ludique pour enfants</p>
                    </div>
                </div>
            </section>
            
            <section class="benefits-section">
                <h2>Avantages du partenariat</h2>
                <div class="benefits-grid">
                    <div class="benefit-item">
                        <h4>🤝 Collaboration étroite</h4>
                        <p>Travail en équipe pour développer des solutions innovantes</p>
                    </div>
                    <div class="benefit-item">
                        <h4>🌟 Excellence partagée</h4>
                        <p>Mise en commun des expertises pour un enseignement de qualité</p>
                    </div>
                    <div class="benefit-item">
                        <h4>🚀 Innovation continue</h4>
                        <p>Développement constant de nouvelles approches pédagogiques</p>
                    </div>
                </div>
            </section>
            
            <section class="cta-section">
                <h2>Intéressé par un partenariat ?</h2>
                <p>Rejoignez notre réseau de partenaires et contribuez à l'avenir de l'éducation</p>
                <a href="<?php echo home_url('/contact'); ?>" class="cta-button">Devenir partenaire</a>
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
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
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

.partners-section {
    margin-bottom: 3rem;
}

.partners-section h2 {
    text-align: center;
    margin-bottom: 2rem;
    color: #333;
}

.partners-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    margin-bottom: 3rem;
}

.partner-card {
    background: white;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    text-align: center;
    transition: transform 0.3s ease;
}

.partner-card:hover {
    transform: translateY(-5px);
}

.partner-logo {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    color: white;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
}

.partner-logo h3 {
    margin: 0;
    font-size: 1.2rem;
}

.benefits-section {
    margin-bottom: 3rem;
}

.benefits-section h2 {
    text-align: center;
    margin-bottom: 2rem;
    color: #333;
}

.benefits-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
}

.benefit-item {
    background: #f8f9fa;
    padding: 1.5rem;
    border-radius: 8px;
    border-left: 4px solid #4facfe;
}

.benefit-item h4 {
    margin-bottom: 0.5rem;
    color: #333;
}

.cta-section {
    text-align: center;
    background: #f8f9fa;
    padding: 3rem 2rem;
    border-radius: 10px;
}

.cta-section p {
    margin-bottom: 1.5rem;
    font-size: 1.1rem;
    color: #666;
}

.cta-button {
    display: inline-block;
    background: #4facfe;
    color: white;
    padding: 1rem 2rem;
    text-decoration: none;
    border-radius: 5px;
    font-weight: bold;
    transition: background 0.3s ease;
}

.cta-button:hover {
    background: #3b9ae1;
}
</style>

<?php get_footer(); ?>