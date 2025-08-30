import { useEffect } from 'react';
import gsap from 'gsap';

export const useNotreApprocheAnimations = () => {
  useEffect(() => {
    // Animations d'entrée
    gsap.from('.title-wrapper', {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power3.out',
    });

    gsap.from('.mood-tag', {
      opacity: 0,
      y: 20,
      stagger: 0.2,
      duration: 0.8,
      delay: 0.4,
      ease: 'power3.out',
    });

    gsap.from('.approche-card', {
      opacity: 0,
      y: 50,
      stagger: 0.3,
      duration: 1,
      delay: 0.6,
      ease: 'power3.out',
    });

    // Animation des motifs en arrière-plan
    gsap.to('.card-pattern.circles', {
      rotation: 360,
      duration: 40,
      repeat: -1,
      ease: 'linear',
    });

    gsap.to('.card-pattern.waves', {
      backgroundPosition: '-200px 0',
      duration: 15,
      repeat: -1,
      ease: 'linear',
    });

    // Gestion des interactions sur les cartes
    const cards = document.querySelectorAll('.approche-card');
    const eventHandlers = [];

    cards.forEach((card, index) => {
      const handlers = {
        mouseMove: (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          const rotateY = (x / (rect.width / 2)) * 5;
          const rotateX = -(y / (rect.height / 2)) * 5;

          const inner = card.querySelector('.card-inner');
          const overlay = card.querySelector('.card-overlay');
          if (inner && overlay) {
            inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            overlay.style.background = `linear-gradient(${y}deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))`;
          }
        },
        mouseLeave: () => {
          const inner = card.querySelector('.card-inner');
          const overlay = card.querySelector('.card-overlay');
          if (inner && overlay) {
            inner.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            overlay.style.background = 'rgba(255, 255, 255, 0.1)';
          }
        },
      };

      card.addEventListener('mousemove', handlers.mouseMove);
      card.addEventListener('mouseleave', handlers.mouseLeave);

      eventHandlers[index] = handlers;
    });

    // Nettoyage
    return () => {
      cards.forEach((card, index) => {
        const handlers = eventHandlers[index];
        if (handlers) {
          card.removeEventListener('mousemove', handlers.mouseMove);
          card.removeEventListener('mouseleave', handlers.mouseLeave);
        }
      });
    };
  }, []);
};