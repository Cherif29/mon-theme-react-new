<?php
/**
 * Template Name: Contact Page
 * Template for Contact section
 */

get_header(); ?>

<main class="main-content">
    <div class="container">
        <div class="page-header">
            <h1 class="page-title">Contact Us - Smart Academy</h1>
            <p class="page-subtitle">Nous sommes là pour vous aider</p>
        </div>
        
        <div class="page-content">
            <section class="hero-section">
                <h2>Contactez Smart Academy</h2>
                <p>Une question ? Un projet ? Notre équipe est à votre écoute pour vous accompagner.</p>
            </section>
            
            <div class="contact-wrapper">
                <section class="contact-form-section">
                    <h2>Envoyez-nous un message</h2>
                    <form class="contact-form" id="contactForm">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="firstName">Prénom *</label>
                                <input type="text" id="firstName" name="firstName" required>
                            </div>
                            <div class="form-group">
                                <label for="lastName">Nom *</label>
                                <input type="text" id="lastName" name="lastName" required>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label for="email">Email *</label>
                            <input type="email" id="email" name="email" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="subject">Sujet</label>
                            <select id="subject" name="subject">
                                <option value="">Choisissez un sujet</option>
                                <option value="kids">Programme Kids</option>
                                <option value="parents">Espace Parents</option>
                                <option value="partners">Partenariat</option>
                                <option value="online">Cours en ligne</option>
                                <option value="other">Autre</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="phone">Téléphone</label>
                            <input type="tel" id="phone" name="phone">
                        </div>
                        
                        <div class="form-group">
                            <label for="message">Message *</label>
                            <textarea id="message" name="message" rows="5" required placeholder="Décrivez votre demande..."></textarea>
                        </div>
                        
                        <button type="submit" class="submit-btn">Envoyer le message</button>
                    </form>
                </section>
                
                <section class="contact-info-section">
                    <h2>Nos coordonnées</h2>
                    <div class="contact-info">
                        <div class="info-item">
                            <div class="info-icon">📧</div>
                            <div class="info-content">
                                <h4>Email</h4>
                                <p>contact@smartacademy.com</p>
                                <p>support@smartacademy.com</p>
                            </div>
                        </div>
                        
                        <div class="info-item">
                            <div class="info-icon">📞</div>
                            <div class="info-content">
                                <h4>Téléphone</h4>
                                <p>+33 1 23 45 67 89</p>
                                <p>Lun-Ven: 9h-18h</p>
                            </div>
                        </div>
                        
                        <div class="info-item">
                            <div class="info-icon">📍</div>
                            <div class="info-content">
                                <h4>Adresse</h4>
                                <p>123 Avenue de l'Éducation</p>
                                <p>75001 Paris, France</p>
                            </div>
                        </div>
                        
                        <div class="info-item">
                            <div class="info-icon">⏰</div>
                            <div class="info-content">
                                <h4>Horaires</h4>
                                <p>Lundi - Vendredi: 9h - 18h</p>
                                <p>Samedi: 9h - 12h</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            
            <section class="faq-section">
                <h2>Questions fréquentes</h2>
                <div class="faq-grid">
                    <div class="faq-item">
                        <h4>Comment s'inscrire aux cours ?</h4>
                        <p>Vous pouvez vous inscrire directement en ligne ou nous contacter pour plus d'informations sur nos programmes.</p>
                    </div>
                    <div class="faq-item">
                        <h4>Quels sont les tarifs ?</h4>
                        <p>Nos tarifs varient selon le programme choisi. Contactez-nous pour un devis personnalisé.</p>
                    </div>
                    <div class="faq-item">
                        <h4>Y a-t-il un support technique ?</h4>
                        <p>Oui, notre équipe support est disponible du lundi au vendredi pour vous accompagner.</p>
                    </div>
                    <div class="faq-item">
                        <h4>Puis-je essayer gratuitement ?</h4>
                        <p>Absolument ! Nous proposons des essais gratuits pour tous nos programmes en ligne.</p>
                    </div>
                </div>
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
    background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
    color: #333;
    padding: 3rem 2rem;
    border-radius: 10px;
    text-align: center;
    margin-bottom: 3rem;
}

.hero-section h2 {
    font-size: 2rem;
    margin-bottom: 1rem;
}

.contact-wrapper {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 3rem;
    margin-bottom: 3rem;
}

.contact-form-section h2,
.contact-info-section h2 {
    margin-bottom: 1.5rem;
    color: #333;
}

.contact-form {
    background: white;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
}

.form-group {
    margin-bottom: 1.5rem;
}

.form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #333;
}

.form-group input,
.form-group select,
.form-group textarea {
    width: 100%;
    padding: 0.75rem;
    border: 2px solid #e9ecef;
    border-radius: 5px;
    font-size: 1rem;
    transition: border-color 0.3s ease;
    box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
    outline: none;
    border-color: #ff9a9e;
}

.form-group textarea {
    resize: vertical;
    min-height: 120px;
}

.submit-btn {
    background: #ff9a9e;
    color: white;
    padding: 1rem 2rem;
    border: none;
    border-radius: 5px;
    font-size: 1rem;
    font-weight: bold;
    cursor: pointer;
    transition: background 0.3s ease;
    width: 100%;
}

.submit-btn:hover {
    background: #ff8a95;
}

.submit-btn:disabled {
    background: #ccc;
    cursor: not-allowed;
}

.contact-info {
    background: white;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.info-item {
    display: flex;
    align-items: flex-start;
    margin-bottom: 2rem;
    padding-bottom: 1.5rem;
    border-bottom: 1px solid #f0f0f0;
}

.info-item:last-child {
    margin-bottom: 0;
    padding-bottom: 0;
    border-bottom: none;
}

.info-icon {
    font-size: 1.5rem;
    margin-right: 1rem;
    margin-top: 0.25rem;
}

.info-content h4 {
    margin-bottom: 0.5rem;
    color: #333;
}

.info-content p {
    margin-bottom: 0.25rem;
    color: #666;
}

.faq-section {
    margin-top: 3rem;
}

.faq-section h2 {
    text-align: center;
    margin-bottom: 2rem;
    color: #333;
}

.faq-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
}

.faq-item {
    background: #f8f9fa;
    padding: 1.5rem;
    border-radius: 8px;
    border-left: 4px solid #ff9a9e;
}

.faq-item h4 {
    margin-bottom: 0.5rem;
    color: #333;
}

.faq-item p {
    color: #666;
    line-height: 1.5;
}

@media (max-width: 768px) {
    .contact-wrapper {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
    
    .form-row {
        grid-template-columns: 1fr;
    }
    
    .faq-grid {
        grid-template-columns: 1fr;
    }
}
</style>

<script>
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupérer les données du formulaire
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Validation simple
            if (!firstName || !lastName || !email || !message) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            // Simulation d'envoi de formulaire
            const submitBtn = document.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Envoi en cours...';
            submitBtn.disabled = true;
            
            // Simuler un délai d'envoi
            setTimeout(() => {
                alert('Merci ' + firstName + ' ! Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.');
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                contactForm.reset();
            }, 2000);
        });
    }
});
</script>

<?php get_footer(); ?>