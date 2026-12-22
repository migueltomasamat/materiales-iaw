# Instrucciones para agentes de IA (`materiales-iaw`)

Este repositorio contiene los apuntes públicos del módulo **Implantación de Aplicaciones Web (IAW · 2.º ASIR)** construidos con **Zensical** y desplegados en **GitHub Pages** (`.github/workflows/docs.yml`).

## Reglas editoriales y técnicas del proyecto

1. **Mantenimiento curso a curso:** antes de actualizar versiones de Apache, Nginx, PHP, MariaDB, WordPress, Moodle, Nextcloud o imágenes Docker, consulta siempre [`MANTENIMIENTO_CURSOS.md`](./MANTENIMIENTO_CURSOS.md).
2. **Estructura de páginas:**
   - La **Guía del módulo** (`docs/guia/index.md`), cada **Unidad Didáctica** (`docs/temario/udXX/index.md`) y cada **Boletín** (`docs/ejercicios/udXX.md`) se consolidan en **una sola página** con `hide: [navigation]` en el frontmatter (sin barra lateral izquierda; la tabla de contenidos derecha permanece ocultable desde el botón del header).
   - No crear los apartados *Temporalización*, *Recuperación* ni *Horarios concretos* salvo indicación expresa del docente (los aspectos específicos de grupo se gestionan en **Aules**).
   - En `Recursos`, mantener una única entrada en el menú lateral para *Manuales adicionales* y otra para *Bibliografía del módulo*.
3. **Estilos globales (`docs/stylesheets/extra.css`):**
   - Todas las tablas del sitio (`.md-typeset__scrollwrap`, `.md-typeset__table`, `table:not([class])` y `.ce-table`) ocupan el **100 % del ancho** del contenido y llevan encabezado diferenciado en azul marino (adaptado a modo claro y oscuro).
4. **Figuras interactivas (`docs/assets/udXX/*.html`):**
   - Deben ser archivos HTML **100 % autocontenidos** (sin dependencias CDN externas).
   - Se incrustan con `<iframe class="anatomy-embed" src="../../assets/udXX/..." loading="lazy"></iframe>`.
   - Deben implementar sincronización de tema (`type: "anatomy-theme"`), autoaltura (`type: "anatomy-resize"` + `ResizeObserver`), controles explícitos por clic y botón **`▶ Play`** a la izquierda con **2 segundos de pausa** entre pasos, respetando `prefers-reduced-motion`.
   - Verificar contraste en modo claro **y** oscuro (`--ok-fg: #052e16` en modo oscuro).
5. **Recursos locales:** no enlazar imágenes a servidores externos; almacenar cualquier recurso gráfico en `docs/assets/`.
6. **Exportación a PDF:** botón de impresión/PDF en el header (`docs/javascripts/pdf-export.js`) y reglas `@media print` en `docs/stylesheets/extra.css`.
7. **Control de versiones (SemVer):** mantener sincronizada la versión en `VERSION`, `CHANGELOG.md`, `docs/versiones.md`, `docs/index.md` y `copyright` de `zensical.toml`.
8. **Compilación y despliegue:** antes de hacer `commit` y `push` a `main`, verificar siempre con `uvx zensical build --clean` (`No issues found`) y el script `audit_site.py audit`.
