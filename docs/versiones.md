---
hide:
  - navigation
---

# Historial de versiones

Los apuntes de **Implantación de Aplicaciones Web (2.º ASIR)** siguen [**Versionado Semántico (`MAJOR.MINOR.PATCH`)**](https://semver.org/lang/es/) para facilitar el seguimiento de cambios entre cursos y revisiones:

| Segmento | Cuándo se incrementa | Ejemplo |
| :---: | :--- | :--- |
| **`MAJOR`** | Renovación de curso con cambio mayor de *stack* o reorganización profunda del temario | `1.0.0` → `2.0.0` |
| **`MINOR`** | Nuevas figuras interactivas, manuales, ejercicios, rúbricas, secciones o mejoras del portal | `1.0.0` → `1.1.0` |
| **`PATCH`** | Corrección de erratas, enlaces, ejemplos concretos o pequeños ajustes de estilo | `1.0.0` → `1.0.1` |

---

## `v1.0.0` *(22 de diciembre de 2026)*

Primera publicación estable y completa del portal público de apuntes con **Zensical** y **GitHub Pages**, redactado desde cero a partir del currículo oficial (RD 1629/2009 y Orden 36/2012 CV):

- **Guía didáctica y evaluación:** guía consolidada en una página, tabla interactiva filtrable con los **49 criterios de evaluación** (`RA1`–`RA7`), instrumentos de evaluación, bibliografía con portadas locales y **7 rúbricas detalladas de 5 niveles**.
- **Temario completo (`UD1`–`UD7`) y 7 boletines prácticos:**
  - **UD1:** arquitecturas web, pilas LAMP/LEMP, Apache 2.4, Nginx 1.30, PHP-FPM 8.5/8.6, MariaDB 12 LTS, TLS/HTTPS, endurecimiento y Docker Compose.
  - **UD2:** selección e implantación de CMS (WordPress 7.2, Moodle 5.3 LTS, Drupal 11, Joomla 5), configuración de *VirtualHost*/*server block*, instalación web y automatizada con WP-CLI.
  - **UD3:** administración de CMS, roles y mínimo privilegio, extensiones y temas, publicación estructurada, copias de seguridad 3-2-1, restauración verificada y optimización de rendimiento (OPcache, Redis, `wrk`/`ab`).
  - **UD4:** aplicaciones de ofimática web, comparativa SaaS vs. *self-hosted*, despliegue de **Nextcloud Hub + Collabora Online** vía WOPI, cuotas, control de acceso, colaboración y documentación de explotación.
  - **UD5:** programación en servidor con **PHP 8.x** (`strict_types`), estructuras de control, cadenas, fechas y arrays, formularios seguros, cookies, sesiones y gestión de errores.
  - **UD6:** acceso seguro a bases de datos con **PDO**, sentencias preparadas, presentación HTML semántica, operaciones CRUD, transacciones ACID y prevención OWASP Top 10.
  - **UD7:** adaptación y personalización de CMS: estructura de ficheros y base de datos de WordPress, *child themes*, modificación de plantillas y desarrollo de plugins mediante *hooks* (`add_action` y `add_filter`).
- **14 figuras interactivas HTML autocontenidas** (2 por unidad didáctica) adaptadas a modo claro y oscuro, con controles explícitos y reproducción paso a paso.
- **Recursos completos:** manuales de Git/GitHub, Docker Compose e infraestructura HTTPS/TLS, bibliografía comentada, vídeos explicativos, referencias y enlaces técnicos.
- **Exportación a PDF:** botón de impresión/PDF en el header con maquetación A4 limpia.

---

[:lucide-arrow-left: Volver al inicio](index.md) · [Etiquetas y releases en GitHub](https://github.com/migueltomasamat/materiales-iaw/tags)
