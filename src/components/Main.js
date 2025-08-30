import React from 'react';

function Main() {
    return (
        <main className="app-main">
            <section className="hero">
                <h2>Bienvenue sur mon site</h2>
                <p>Ce site est construit avec React et WordPress.</p>
            </section>
            
            <section className="content-section">
                <h3>Derniers articles</h3>
                <div className="articles-grid">
                    {/* Example of proper image loading */}
                    <article className="article-card">
                        <img 
                            src="placeholder.jpg" 
                            alt="Article thumbnail"
                            loading="lazy"
                            width="300"
                            height="200"
                        />
                        <h4>Titre de l'article</h4>
                    </article>
                </div>
            </section>
        </main>
    );
}

export default Main;