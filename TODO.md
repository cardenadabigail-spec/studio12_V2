# TODO - Rediseño Panel Admin Studio 13

- [ ] 1) Confirmar alcance exacto: mantener arquitectura actual y extender UI/UX sin romper Supabase Auth + Cloudinary.
- [ ] 2) Leer y mapear componentes actuales del panel admin: `admin/index.html`, `admin/admin.css`, `admin/admin.js`.
- [ ] 3) Definir sistema visual (tokens, layout App Shell, sidebar/header, modo oscuro, responsive) y ubicar estilos existentes a reutilizar.
- [x] 4) Rediseñar estructura del panel en `admin/index.html` para App Shell (sin cambiar lógica todavía).

- [ ] 5) Implementar nuevos módulos visuales dentro de la app shell (Dashboard, Fotos/Studio 13, Colorimetría, Artistas, Colecciones, Estadísticas, Configuración).
- [ ] 6) Actualizar estilos en CSS (probablemente crear/ajustar `admin/admin.css` y usar tokens existentes) para galería premium, tarjetas, toolbar, timeline.
- [ ] 7) Rediseñar modal/drawer de edición y previsualización en tiempo real (integrar con inputs actuales y con layout).
- [ ] 8) Implementar UI de Drag & Drop (solo UI/estados; luego integrar lógica con Cloudinary).
- [ ] 9) Mantener compatibilidad: Supabase Auth + CRUD existente de `gallery_items`.
- [ ] 10) Preparar endpoints/queries para `artists` (y luego colecciones si existen). Si no existen todavía, dejar UI listo y mensajes de “pendiente”.
- [ ] 11) Agregar módulo de analíticas con placeholders de gráficos y estructura lista para GA4/Plausible.
- [ ] 12) Test rápido: navegación entre secciones, open/close modal, guardar/editar/borrar (galería).
- [ ] 13) Validar sintaxis, evitar romper build en Vercel.
- [ ] 14) Documentar cómo presentar/usar el panel.


