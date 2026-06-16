/**
 * Navigation Module - Studio 13
 * Maneja: Navegación activa, menú móvil, scroll feedback, navegación entre páginas
 */

(function () {
  'use strict';

  const Navigation = {
    nav: null,
    toggle: null,
    menu: null,
    links: null,
    currentPage: null,

    /**
     * Inicializa el sistema de navegación
     */
    init() {
      this.nav = document.getElementById('nav');
      this.toggle = document.querySelector('[data-nav-toggle]');
      this.menu = document.getElementById('main-menu');
      this.links = document.querySelectorAll('.nav-link');

      if (!this.nav) return;

      this.setupScrollHandler();
      this.setupMobileMenu();
      this.setActiveLink();
    },

    /**
     * Maneja el estado de scroll en la navegación
     */
    setupScrollHandler() {
      let ticking = false;

      const handleScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scrolled = window.scrollY > 12;
            this.nav.classList.toggle('scrolled', scrolled);
            ticking = false;
          });
          ticking = true;
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      // Llamada inicial
      handleScroll();
    },

    /**
     * Configura el menú móvil (hamburguesa)
     */
    setupMobileMenu() {
      if (!this.toggle || !this.menu) return;

      // Click en botón hamburguesa
      this.toggle.addEventListener('click', () => {
        const isOpen = this.menu.classList.toggle('is-open');
        this.toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      // Cerrar menú al hacer click en un link
      this.links.forEach(link => {
        link.addEventListener('click', () => {
          this.menu.classList.remove('is-open');
          this.toggle.setAttribute('aria-expanded', 'false');
        });
      });

      // Cerrar menú al hacer click fuera
      document.addEventListener('click', (e) => {
        if (!this.nav.contains(e.target)) {
          this.menu.classList.remove('is-open');
          this.toggle.setAttribute('aria-expanded', 'false');
        }
      });

      // Cerrar con tecla Escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          this.menu.classList.remove('is-open');
          this.toggle.setAttribute('aria-expanded', 'false');
        }
      });
    },

    /**
     * Detecta la página actual y marca el link como activo
     */
    setActiveLink() {
      const currentPath = window.location.pathname;
      
      // Detectar la página actual
      let activePage = 'inicio';
      if (currentPath.includes('portafolio')) activePage = 'portafolio';
      else if (currentPath.includes('servicios')) activePage = 'servicios';
      else if (currentPath.includes('colorimetria')) activePage = 'colorimetria';
      else if (currentPath.includes('novedades')) activePage = 'novedades';
      else if (currentPath.includes('contacto')) activePage = 'contacto';

      // Marcar el link activo
      this.links.forEach(link => {
        const target = link.getAttribute('data-nav-target');
        if (target === activePage) {
          link.classList.add('active');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        }
      });
    }
  };

  // Inicializar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Navigation.init());
  } else {
    Navigation.init();
  }

  // Exportar para acceso global (si es necesario)
  window.StudioNavigation = Navigation;
})();
