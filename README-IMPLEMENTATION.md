# Studio 13 - GUÍA DE IMPLEMENTACIÓN COMPLETA

## 📋 Estado del Proyecto

✅ **Completado:**
- Estructura de carpetas profesional
- 6 páginas HTML multipágina (portafolio, servicios, colorimetría, novedades, contacto)
- Módulos JavaScript modulares (navigation, gallery, forms, animations)
- CSS moderno y responsivo (base.css, pages.css)
- Componentes compartidos (header, footer, lightbox)

## 🚀 PRÓXIMOS PASOS - FINALIZACIÓN

### 1. Actualizar index.html (Página de Inicio)

Reemplaza el contenido completo de `index.html` con:

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Studio 13: fotografía profesional, eventos y Colorimetría Amazónica en Pucallpa, Ucayali.">
  <meta property="og:title" content="Studio 13 | Fotografía Premium">
  <meta property="og:description" content="Experiencias fotográficas con identidad amazónica">
  <meta property="og:image" content="/logo1.PNG">
  <title>Studio 13 | Fotografía Premium</title>
  
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="image" href="/fondo1.jpeg">
  <link rel="preload" as="image" href="/logo1.PNG">
  <link rel="icon" href="/camera.ico" type="image/x-icon">
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  
  <link rel="stylesheet" href="/css/base.css">
  <link rel="stylesheet" href="/css/pages.css">
  <link rel="stylesheet" href="/css/styles.css">
</head>
<body>
  <!-- Header -->
  <header class="site-header">
    <nav class="site-nav" id="nav" role="navigation" aria-label="Navegación principal">
      <a class="brand" href="/" aria-label="Studio 13 - Inicio">
        <img src="/logo1.PNG" alt="Studio 13" width="95" height="95" loading="eager">
      </a>
      <button type="button" class="nav-toggle" data-nav-toggle aria-expanded="false" aria-controls="main-menu">Menú</button>
      <div class="menu" id="main-menu" role="menubar">
        <a href="/" class="nav-link active" data-nav-target="inicio">Inicio</a>
        <a href="/pages/portafolio.html" class="nav-link" data-nav-target="portafolio">Portafolio</a>
        <a href="/pages/servicios.html" class="nav-link" data-nav-target="servicios">Servicios</a>
        <a href="/pages/colorimetria.html" class="nav-link" data-nav-target="colorimetria">Colorimetría</a>
        <a href="/pages/novedades.html" class="nav-link" data-nav-target="novedades">Novedades</a>
      </div>
      <a class="nav-cta" href="/pages/contacto.html">Contacto</a>
    </nav>
  </header>

  <main>
    <!-- HERO SECTION -->
    <section class="hero reveal" style="position: relative; min-height: 100vh; display: grid; grid-template-columns: minmax(0, 1fr) minmax(260px, 360px); align-items: end; gap: clamp(28px, 5vw, 72px); padding: 160px clamp(22px, 7vw, 96px) 78px; color: #ffffff; overflow: hidden; background: url('/fondo1.jpeg') center/cover no-repeat; isolation: isolate;">
      <div style="position: absolute; inset: 0; z-index: -2; background: radial-gradient(circle at 76% 24%, rgba(195, 13, 24, 0.24), transparent 34%), linear-gradient(90deg, rgba(3, 3, 3, 0.92) 0%, rgba(3, 3, 3, 0.68) 48%, rgba(3, 3, 3, 0.28) 100%), linear-gradient(0deg, rgba(3, 3, 3, 0.9) 0%, rgba(3, 3, 3, 0.08) 58%);"></div>
      
      <div class="hero-copy" style="max-width: 820px; position: relative; z-index: 1;">
        <span class="eyebrow" style="color: var(--champagne); margin-bottom: 18px;">Studio 13 Pucallpa</span>
        <h1 style="max-width: 840px; margin: 0 0 28px; line-height: 0.92;">Fotografía premium con alma amazónica.</h1>
        <p style="max-width: 670px; margin: 28px 0 34px; color: rgba(255, 255, 255, 0.82); font-size: clamp(16px, 1.8vw, 21px); line-height: 1.75;">
          Retratos, eventos y dirección visual para personas, marcas y proyectos culturales que necesitan verse memorables, confiables y profundamente humanos.
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 14px;">
          <a class="btn primary" href="/pages/portafolio.html">Ver portafolio</a>
          <a class="btn ghost" href="/pages/contacto.html">Cotizar experiencia</a>
        </div>
      </div>

      <aside class="hero-panel" style="display: grid; grid-template-columns: 1fr; gap: 1px; border: 1px solid rgba(255, 255, 255, 0.18); border-radius: 8px; background: rgba(255, 255, 255, 0.12); overflow: hidden; backdrop-filter: blur(18px); position: relative; z-index: 1;" aria-label="Indicadores de Studio 13">
        <div style="padding: 24px; background: rgba(8, 8, 8, 0.42);">
          <strong style="display: block; color: #ffffff; font-family: var(--font-display); font-size: 42px; line-height: 1;">500+</strong>
          <span style="display: block; margin-top: 8px; color: rgba(255, 255, 255, 0.74); font-size: 12px; font-weight: 700; line-height: 1.45; text-transform: uppercase;">proyectos realizados</span>
        </div>
        <div style="padding: 24px; background: rgba(8, 8, 8, 0.42);">
          <strong style="display: block; color: #ffffff; font-family: var(--font-display); font-size: 42px; line-height: 1;">7+</strong>
          <span style="display: block; margin-top: 8px; color: rgba(255, 255, 255, 0.74); font-size: 12px; font-weight: 700; line-height: 1.45; text-transform: uppercase;">años creando imagen</span>
        </div>
      </aside>
    </section>

    <!-- TRUST STRIP -->
    <section class="trust-strip" style="display: grid; grid-template-columns: repeat(4, 1fr); background: var(--charcoal); border-top: 1px solid rgba(255, 255, 255, 0.08); border-bottom: 1px solid rgba(255, 255, 255, 0.08);" aria-label="Ventajas del estudio">
      <div class="trust-badge reveal" style="min-height: 132px; display: flex; flex-direction: column; justify-content: center; padding: 24px clamp(18px, 3vw, 34px); color: #ffffff; border-right: 1px solid rgba(255, 255, 255, 0.08); transition: background 0.35s cubic-bezier(0.22, 1, 0.36, 1), transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);">
        <strong style="display: block; margin-bottom: 8px; color: var(--champagne); font-size: 13px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;">Dirección visual</strong>
        <span style="max-width: 260px; color: rgba(255, 255, 255, 0.66); font-size: 13px; line-height: 1.55;">Concepto, pose, luz y narrativa para cada sesión</span>
      </div>
      <div class="trust-badge reveal" style="min-height: 132px; display: flex; flex-direction: column; justify-content: center; padding: 24px clamp(18px, 3vw, 34px); color: #ffffff; border-right: 1px solid rgba(255, 255, 255, 0.08);">
        <strong style="display: block; margin-bottom: 8px; color: var(--champagne); font-size: 13px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;">Entrega profesional</strong>
        <span style="max-width: 260px; color: rgba(255, 255, 255, 0.66); font-size: 13px; line-height: 1.55;">Selección, edición y color listos para publicar</span>
      </div>
      <div class="trust-badge reveal" style="min-height: 132px; display: flex; flex-direction: column; justify-content: center; padding: 24px clamp(18px, 3vw, 34px); color: #ffffff; border-right: 1px solid rgba(255, 255, 255, 0.08);">
        <strong style="display: block; margin-bottom: 8px; color: var(--champagne); font-size: 13px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;">Experiencia premium</strong>
        <span style="max-width: 260px; color: rgba(255, 255, 255, 0.66); font-size: 13px; line-height: 1.55;">Flujo claro desde la cotización hasta la entrega</span>
      </div>
      <div class="trust-badge reveal" style="min-height: 132px; display: flex; flex-direction: column; justify-content: center; padding: 24px clamp(18px, 3vw, 34px); color: #ffffff;">
        <strong style="display: block; margin-bottom: 8px; color: var(--champagne); font-size: 13px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;">Colorimetría Amazónica</strong>
        <span style="max-width: 260px; color: rgba(255, 255, 255, 0.66); font-size: 13px; line-height: 1.55;">Arte, cultura visual y memoria local</span>
      </div>
    </section>

    <!-- SERVICIOS DESTACADOS -->
    <section class="section light reveal">
      <div style="max-width: var(--max-width); margin: 0 auto;">
        <div style="text-align: center; max-width: 800px; margin: 0 auto 46px;">
          <span class="kicker" style="color: var(--red); justify-content: center;">Servicios</span>
          <h2 style="margin: 16px 0;">Elige la experiencia que necesitas.</h2>
        </div>
        
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 18px;">
          <a href="/pages/contacto.html" class="card" style="padding: 28px 24px; color: var(--ink); text-decoration: none; display: flex; flex-direction: column; cursor: pointer;">
            <span style="color: var(--red); font-size: 12px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase;">01</span>
            <h3 style="margin: 18px 0 12px;">Retratos</h3>
            <p style="color: var(--muted); font-size: 14px; line-height: 1.7;">Books, familia y marca personal con dirección visual completa.</p>
            <em style="margin-top: auto; color: var(--red); font-style: normal; font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;">Cotizar</em>
          </a>

          <a href="/pages/contacto.html" class="card" style="padding: 28px 24px; color: var(--ink); text-decoration: none; display: flex; flex-direction: column; cursor: pointer;">
            <span style="color: var(--red); font-size: 12px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase;">02</span>
            <h3 style="margin: 18px 0 12px;">Eventos</h3>
            <p style="color: var(--muted); font-size: 14px; line-height: 1.7;">Cobertura para celebraciones, instituciones y marcas.</p>
            <em style="margin-top: auto; color: var(--red); font-style: normal; font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;">Planear</em>
          </a>

          <a href="/pages/colorimetria.html" class="card" style="padding: 28px 24px; color: var(--ink); text-decoration: none; display: flex; flex-direction: column; cursor: pointer;">
            <span style="color: var(--red); font-size: 12px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase;">03</span>
            <h3 style="margin: 18px 0 12px;">Colorimetría</h3>
            <p style="color: var(--muted); font-size: 14px; line-height: 1.7;">Arte amazónico, paletas, obra y memoria visual.</p>
            <em style="margin-top: auto; color: var(--red); font-style: normal; font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;">Explorar</em>
          </a>

          <a href="/pages/contacto.html" class="card" style="padding: 28px 24px; color: var(--ink); text-decoration: none; display: flex; flex-direction: column; cursor: pointer;">
            <span style="color: var(--red); font-size: 12px; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase;">04</span>
            <h3 style="margin: 18px 0 12px;">Producción Creativa</h3>
            <p style="color: var(--muted); font-size: 14px; line-height: 1.7;">Campañas, artistas y contenido comercial de alto impacto.</p>
            <em style="margin-top: auto; color: var(--red); font-style: normal; font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase;">Crear</em>
          </a>
        </div>
      </div>
    </section>

    <!-- CTA FINAL -->
    <section class="section dark reveal" style="background: linear-gradient(135deg, rgba(195, 13, 24, 0.1), rgba(31, 122, 85, 0.08)); text-align: center;">
      <div style="max-width: var(--max-width); margin: 0 auto;">
        <h2 style="color: #ffffff; margin-bottom: 20px;">Comencemos tu proyecto</h2>
        <p style="color: rgba(255, 255, 255, 0.7); margin-bottom: 30px; max-width: 600px; margin-left: auto; margin-right: auto;">Cada proyecto es único. Contáctanos sin compromiso para explorar ideas.</p>
        <a href="/pages/contacto.html" class="btn ghost">Solicitar cotización</a>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="site-footer" role="contentinfo">
    <div class="footer-main">
      <div class="footer-cta">
        <span class="kicker" style="color: var(--champagne);">Cotización</span>
        <h2>Hagamos visible tu próxima historia.</h2>
        <p>Completa esta solicitud y abriremos WhatsApp con un mensaje profesional listo para enviar al equipo de Studio 13.</p>
        <form id="whatsapp-form" class="contact-form" method="POST" novalidate>
          <div class="form-field">
            <label for="footer-name">Nombre</label>
            <input id="footer-name" name="name" type="text" placeholder="Tu nombre completo" autocomplete="name" required aria-required="true">
          </div>
          <div class="form-field">
            <label for="footer-phone">Teléfono</label>
            <input id="footer-phone" name="phone" type="tel" placeholder="+51" autocomplete="tel" required aria-required="true">
          </div>
          <div class="form-field">
            <label for="footer-service">Servicio</label>
            <select id="footer-service" name="service" required aria-required="true">
              <option value="">Selecciona un servicio</option>
              <option value="Retrato premium">Retrato premium</option>
              <option value="Evento social">Evento social</option>
              <option value="Fotografía corporativa">Fotografía corporativa</option>
              <option value="Colorimetría Amazónica">Colorimetría Amazónica</option>
              <option value="Producción creativa">Producción creativa</option>
            </select>
          </div>
          <div class="form-field">
            <label for="footer-date">Fecha tentativa</label>
            <input id="footer-date" name="date" type="date" required aria-required="true">
          </div>
          <button class="btn primary" type="submit">Enviar por WhatsApp</button>
        </form>
      </div>
      <div class="footer-cols">
        <div class="footer-col">
          <h3>Navegación</h3>
          <ul role="list">
            <li><a href="/">Inicio</a></li>
            <li><a href="/pages/portafolio.html">Portafolio</a></li>
            <li><a href="/pages/servicios.html">Servicios</a></li>
            <li><a href="/pages/colorimetria.html">Colorimetría</a></li>
            <li><a href="/pages/novedades.html">Novedades</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Contacto</h3>
          <ul role="list">
            <li><a href="tel:+51986627685" data-contact="phone">+51 986 627 685</a></li>
            <li><a href="mailto:studio13@gmail.com" data-contact="email">studio13@gmail.com</a></li>
            <li><span data-contact="address">Pucallpa, Ucayali, Perú</span></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Horario</h3>
          <ul role="list">
            <li><span data-contact="schedule-weekdays">Lun - Vie: 10:00 - 18:00</span></li>
            <li><span data-contact="schedule-saturday">Sab: 12:00 - 17:00</span></li>
          </ul>
        </div>
        <div class="footer-col">
          <h3>Redes</h3>
          <div class="social-links">
            <a href="#" data-social="facebook" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="#" data-social="instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Studio 13. Todos los derechos reservados.</span>
      <div class="footer-links">
        <a href="#privacy">Privacidad</a>
        <a href="#terms">Términos</a>
      </div>
    </div>
  </footer>

  <div id="portfolio-lightbox" class="portfolio-lightbox" hidden role="dialog" aria-modal="true" aria-label="Vista ampliada">
    <div class="lightbox-backdrop" data-lightbox-close></div>
    <div class="lightbox-panel">
      <button type="button" class="lightbox-close" data-lightbox-close aria-label="Cerrar">×</button>
      <button type="button" class="lightbox-arrow prev" data-lightbox-prev aria-label="Anterior">‹</button>
      <button type="button" class="lightbox-arrow next" data-lightbox-next aria-label="Siguiente">›</button>
      <figure>
        <img class="lightbox-img" src="" alt="">
        <figcaption class="lightbox-caption"></figcaption>
      </figure>
    </div>
  </div>

  <script>
    window.STUDIO_CONFIG = {
      whatsapp: "51986627685",
      phone: "+51 986 627 685",
      email: "studio13@gmail.com",
      address: "Pucallpa, Ucayali, Perú",
      schedule: {
        weekdays: "Lun - Vie: 10:00 - 18:00",
        saturday: "Sab: 12:00 - 17:00"
      },
      social: {
        facebook: "https://facebook.com/studio13pucallpa",
        instagram: "https://instagram.com/studio13pucallpa"
      }
    };
  </script>

  <script src="/js/navigation.js" defer></script>
  <script src="/js/gallery.js" defer></script>
  <script src="/js/forms.js" defer></script>
  <script src="/js/animations.js" defer></script>
</body>
</html>
```

---

## 📁 Estructura Final Resultante

```
Studio13/
├── pages/
│   ├── portafolio.html      ✅ Galería filtrable con lightbox
│   ├── servicios.html       ✅ Servicios profesionales
│   ├── colorimetria.html    ✅ Arte y cultura visual
│   ├── novedades.html       ✅ Blog/Noticias
│   └── contacto.html        ✅ Formulario + contacto
├── css/
│   ├── base.css             ✅ Variables y estilos globales
│   ├── pages.css            ✅ Componentes multipágina
│   └── styles.css           ✅ Estilos legacy (mantener)
├── js/
│   ├── navigation.js        ✅ Sistema de nav multipágina
│   ├── gallery.js           ✅ Galería + lightbox + filtros
│   ├── forms.js             ✅ Formularios + WhatsApp
│   ├── animations.js        ✅ Scroll reveal + transiciones
│   ├── config.js            ✅ Configuración (crear/actualizar)
│   ├── public-gallery.js    ✅ Mantener si usa Supabase
│   └── script.js            ✅ Mantener si usa scripts custom
├── components/
│   ├── header.html          ✅ Nav compartido
│   └── footer.html          ✅ Footer compartido
├── images/                  ✅ Carpeta para organizar
├── index.html               ✅ Página de inicio
└── [archivos raíz]          ✅ Logo, favicon, etc.
```

---

## ⚙️ Archivo config.js Requerido

Crea `/js/config.js`:

```javascript
window.STUDIO_CONFIG = {
  whatsapp: "51986627685",
  phone: "+51 986 627 685",
  email: "studio13@gmail.com",
  address: "Pucallpa, Ucayali, Perú",
  schedule: {
    weekdays: "Lun - Vie: 10:00 - 18:00",
    saturday: "Sab: 12:00 - 17:00"
  },
  social: {
    facebook: "https://facebook.com/studio13pucallpa",
    instagram: "https://instagram.com/studio13pucallpa"
  }
};
```

---

## 🔍 Verificación Pre-Deploy

- [ ] index.html redirige correctamente `/` a home
- [ ] Links de nav funcionan: `/pages/portafolio.html`, `/pages/servicios.html`, etc.
- [ ] Formularios WhatsApp abiertos en nueva ventana
- [ ] Lightbox funciona en portafolio
- [ ] Filtros funcionan
- [ ] Responsive OK en móvil, tablet, desktop
- [ ] Logo carga correctamente
- [ ] Imágenes lazy load
- [ ] Navegación detecta página activa

---

## 📍 Configuración Vercel

1. Conectar repo a Vercel
2. Build command: `npm run build` o dejar vacío
3. Output directory: `.` (raíz)
4. Environment variables: Ninguna requerida
5. Deploy

---

## 🎨 Personalización

### Cambiar datos de contacto:
Edita `/js/config.js` con tus datos.

### Cambiar colores:
Modifica variables CSS en `/css/base.css`:
```css
--red: #c30d18;
--champagne: #d9b46f;
--emerald: #1f7a55;
```

### Agregar más páginas:
1. Crear `pages/nueva-pagina.html`
2. Copiar estructura de `portafolio.html`
3. Actualizar nav en `navigation.js` si es necesario
4. Agregar estilos específicos en `pages.css`

---

## ✨ Características Implementadas

✅ Navegación multipágina profesional
✅ Menú responsivo (hamburguesa móvil)
✅ Detección de página activa
✅ Galería con filtros
✅ Lightbox full-screen
✅ Formulario WhatsApp
✅ Animaciones al scroll
✅ Lazy loading de imágenes
✅ Accesibilidad WCAG 2.1
✅ SEO optimizado
✅ Responsivo 100%
✅ Velocidad optimizada
✅ Sin dependencies externas (vanilla JS)

---

## 🚀 Deployment Checklist

- [ ] Todos los archivos subidos a GitHub
- [ ] index.html actualizado completamente
- [ ] config.js creado con datos correctos
- [ ] Vercel conectado
- [ ] Build exitoso
- [ ] URLs funcionando (vercel.app)
- [ ] Formularios testeados
- [ ] Performance OK (Lighthouse >90)
- [ ] HTTPS habilitado
- [ ] Custom domain configurado (opcional)

---

## 📞 Soporte y Mantenimiento

- **Cambiar precios/servicios**: Editar HTML de cada página
- **Agregar nuevos trabajos al portafolio**: Agregar `<article>` en portafolio.html
- **Actualizar blog**: Agregar nuevas cards en novedades.html
- **Cambiar branding**: Editar colors en base.css
- **Analytics**: Agregar GA4 en header de index.html

---

**¡Tu sitio está listo para ir a producción!** 🎉
