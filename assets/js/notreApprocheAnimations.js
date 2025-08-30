// notreApprocheAnimations.js - Version optimisée tout-en-un
document.addEventListener('DOMContentLoaded', function() {
  // Vérification des éléments du DOM
  const elementsExist = setInterval(function() {
    const titleWrapper = document.querySelector('.title-wrapper');
    const moodTags = document.querySelectorAll('.mood-tag');
    const approcheCards = document.querySelectorAll('.approche-card');
    
    if (titleWrapper && moodTags.length > 0 && approcheCards.length > 0) {
      clearInterval(elementsExist);
      initAnimations(titleWrapper, moodTags, approcheCards);
    }
  }, 100);

  function initAnimations(titleWrapper, moodTags, approcheCards) {
    // 1. Animations d'entrée
    if (typeof gsap !== 'undefined') {
      // Configuration GSAP
      const tl = gsap.timeline();
      tl.from(titleWrapper, {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power3.out'
      })
      .from(moodTags, {
        opacity: 0,
        y: 20,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.8')
      .from(approcheCards, {
        opacity: 0,
        y: 50,
        stagger: 0.3,
        duration: 1,
        ease: 'power3.out'
      }, '-=0.6');
    } else {
      // Fallback CSS
      titleWrapper.classList.add('animated');
      moodTags.forEach((tag, i) => {
        tag.style.setProperty('--delay', `${0.2 + i * 0.2}s`);
        tag.classList.add('animated');
      });
      approcheCards.forEach((card, i) => {
        card.style.setProperty('--delay', `${0.5 + i * 0.2}s`);
        card.classList.add('animated');
      });
    }

    // 2. Interactions des cartes
    approcheCards.forEach(card => {
      const cardInner = card.querySelector('.card-inner');
      const cardOverlay = card.querySelector('.card-overlay');
      
      if (!cardInner || !cardOverlay) return;

      // Effet 3D au survol
      card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        cardInner.style.transform = `
          perspective(1000px)
          rotateX(${((centerY - y) / centerY) * -5}deg)
          rotateY(${((x - centerX) / centerX) * 5}deg)
          translateY(-10px)
        `;
        
        cardOverlay.style.background = `
          linear-gradient(${y}deg, 
            rgba(255, 255, 255, 0.15), 
            rgba(255, 255, 255, 0.05)
          )
        `;
      });

      // Réinitialisation
      card.addEventListener('mouseleave', function() {
        cardInner.style.transform = '';
        cardOverlay.style.background = 'rgba(255, 255, 255, 0.1)';
      });

      // Animation au clic
      card.addEventListener('click', function() {
        this.classList.add('card-pulse');
        setTimeout(() => this.classList.remove('card-pulse'), 500);
      });
    });

    // 3. Interactions des tags
    moodTags.forEach(tag => {
      tag.addEventListener('click', function() {
        this.classList.add('tag-pulse');
        setTimeout(() => this.classList.remove('tag-pulse'), 500);
      });
    });
  }
});

/* CSS intégré pour le fallback (à placer dans votre fichier CSS principal) */
/*
.animated {
  opacity: 0;
  animation: fadeInUp 0.8s forwards;
  animation-delay: var(--delay, 0s);
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

.approche-card {
  perspective: 1000px;
}

.card-inner {
  transition: transform 0.3s ease-out;
  transform-style: preserve-3d;
}

.card-overlay {
  transition: background 0.3s ease;
}

.card-pulse, .tag-pulse {
  animation: pulse 0.5s ease-in-out;
}

@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}
*/