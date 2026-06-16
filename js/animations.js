/**
 * Animations Module - Studio 13
 * Maneja: Animaciones al scroll, efectos de revelación, transiciones suaves
 */

(function () {
  'use strict';

  const Animations = {
    observer: null,

    /**
     * Inicializa el sistema de animaciones
     */
    init() {
      this.setupRevealAnimations();
      this.smoothScrollBehavior();
    },

    /**
     * Configurar Intersection Observer para revelar elementos
     */
    setupRevealAnimations() {
      if (!window.IntersectionObserver) {
        // Fallback para navegadores sin soporte
        document.querySelectorAll('.reveal').forEach(el => {
          el.classList.add('is-inview');
        });
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-inview');
              this.observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -46px 0px'
        }
      );

      // Observar todos los elementos con clase "reveal"
      document.querySelectorAll('.reveal').forEach(el => {
        this.observer.observe(el);
      });

      // Observar dinámicamente nuevos elementos (para páginas que cargan contenido)
      this.observeNewElements();
    },

    /**
     * Observar nuevos elementos agregados dinámicamente
     */
    observeNewElements() {
      const mutationObserver = new MutationObserver((mutations) => {
        mutations.forEach(mutation => {
          if (mutation.type === 'childList') {
            mutation.addedNodes.forEach(node => {
              if (node.nodeType === 1) { // Element node
                if (node.classList?.contains('reveal')) {
                  this.observer.observe(node);
                }
                // Observar descendientes también
                node.querySelectorAll?.('.reveal').forEach(el => {
                  this.observer.observe(el);
                });
              }
            });
          }
        });
      });

      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true
      });
    },

    /**
     * Comportamiento de scroll suave mejorado
     */
    smoothScrollBehavior() {
      // Los navegadores modernos ya soportan scroll-behavior: smooth
      // Esta función es para mayor control si es necesario

      document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;

        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      });
    },

    /**
     * Agregar pausa a animaciones (para testing o accesibilidad)
     */
    pauseAnimations() {
      document.body.style.animationPlayState = 'paused';
      document.querySelectorAll('*').forEach(el => {
        el.style.animationPlayState = 'paused';
      });
    },

    /**
     * Reanudar animaciones
     */
    resumeAnimations() {
      document.body.style.animationPlayState = 'running';
      document.querySelectorAll('*').forEach(el => {
        el.style.animationPlayState = 'running';
      });
    }
  };

  // Inicializar
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Animations.init());
  } else {
    Animations.init();
  }

  window.StudioAnimations = Animations;
})();
