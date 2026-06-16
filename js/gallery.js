/**
 * Gallery Module - Studio 13
 * Maneja filtros de portafolio y lightbox.
 */
(function () {
  'use strict';

  const Gallery = {
    grid: null,
    filters: null,
    lightbox: null,
    activeFilter: 'all',
    filterTimeout: null,

    init() {
      this.grid = document.querySelector('[data-gallery-mount]');
      this.filters = document.querySelectorAll('[data-portfolio-filter]');
      this.lightbox = document.getElementById('portfolio-lightbox');

      if (!this.grid) return;

      this.setupFilters();
      this.setupLightbox();
    },

    setupFilters() {
      this.filters.forEach(button => {
        button.addEventListener('click', () => {
          this.filters.forEach(btn => {
            const isActive = btn === button;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
          });

          this.applyFilter(button.getAttribute('data-portfolio-filter'));
        });
      });
    },

    applyFilter(filter) {
      this.activeFilter = filter || 'all';
      const cards = Array.from(this.grid.querySelectorAll('.card'));

      clearTimeout(this.filterTimeout);
      this.grid.classList.add('is-filtering');

      cards.forEach(card => {
        const category = this.normalizeCategory(card.getAttribute('data-category'));
        const shouldShow =
          this.activeFilter === 'all' ||
          category === this.activeFilter ||
          (this.activeFilter === 'colorimetria' && category === 'arte');

        if (shouldShow) {
          card.hidden = false;
          card.classList.remove('will-hide');
          card.classList.add('will-show');

          requestAnimationFrame(() => {
            requestAnimationFrame(() => card.classList.remove('will-show'));
          });
        } else {
          card.classList.remove('will-show');
          card.classList.add('will-hide');

          setTimeout(() => {
            if (card.classList.contains('will-hide')) {
              card.hidden = true;
            }
          }, 340);
        }
      });

      this.filterTimeout = setTimeout(() => {
        this.grid.classList.remove('is-filtering');
      }, 420);
    },

    normalizeCategory(value) {
      return String(value || '').trim().toLowerCase();
    },

    getVisibleCards() {
      return Array.from(this.grid.querySelectorAll('.card')).filter(card => !card.hidden);
    },

    setupLightbox() {
      if (!this.lightbox || !this.grid) return;

      const image = this.lightbox.querySelector('.lightbox-img');
      const caption = this.lightbox.querySelector('.lightbox-caption');
      const closeBtn = this.lightbox.querySelector('[data-lightbox-close]');
      const prevBtn = this.lightbox.querySelector('[data-lightbox-prev]');
      const nextBtn = this.lightbox.querySelector('[data-lightbox-next]');
      let currentIndex = 0;

      const openLightbox = index => {
        const visibleCards = this.getVisibleCards();
        if (!visibleCards.length || index < 0 || index >= visibleCards.length) return;

        const card = visibleCards[index];
        const cardImage = card.querySelector('img');
        if (!cardImage || !image || !caption) return;

        currentIndex = index;
        image.src = cardImage.currentSrc || cardImage.src;
        image.alt = cardImage.alt || 'Imagen del portafolio Studio 13';

        const title = card.querySelector('.overlay strong');
        const label = card.querySelector('.overlay span');
        caption.textContent = [label?.textContent, title?.textContent].filter(Boolean).join(' - ');

        this.lightbox.hidden = false;
        document.body.classList.add('lightbox-open');
        requestAnimationFrame(() => this.lightbox.classList.add('is-visible'));
        closeBtn?.focus();
      };

      const closeLightbox = () => {
        this.lightbox.classList.remove('is-visible');
        document.body.classList.remove('lightbox-open');

        setTimeout(() => {
          if (!this.lightbox.classList.contains('is-visible')) {
            this.lightbox.hidden = true;
            image?.removeAttribute('src');
          }
        }, 240);
      };

      const move = step => {
        const visibleCards = this.getVisibleCards();
        if (!visibleCards.length) return;
        currentIndex = (currentIndex + step + visibleCards.length) % visibleCards.length;
        openLightbox(currentIndex);
      };

      this.grid.addEventListener('click', event => {
        const card = event.target.closest('.card');
        if (!card || card.hidden) return;
        openLightbox(this.getVisibleCards().indexOf(card));
      });

      closeBtn?.addEventListener('click', closeLightbox);
      prevBtn?.addEventListener('click', () => move(-1));
      nextBtn?.addEventListener('click', () => move(1));

      this.lightbox.addEventListener('click', event => {
        if (event.target === this.lightbox || event.target.getAttribute('data-lightbox-close') !== null) {
          closeLightbox();
        }
      });

      document.addEventListener('keydown', event => {
        if (this.lightbox.hidden) return;
        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      });
    },
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Gallery.init());
  } else {
    Gallery.init();
  }

  window.StudioGallery = Gallery;
})();
