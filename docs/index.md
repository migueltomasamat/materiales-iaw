---
hide:
  - navigation
  - toc
---

# Implantación de Aplicaciones Web (IAW)

Apuntes, boletines de prácticas y recursos comunes del módulo **Implantación de Aplicaciones Web (`0376`)** — **2.º de ASIR** *(IES Poeta Paco Mollà)*.

**Versión actual:** `v1.0.0` · [Historial de versiones](versiones.md)

!!! info "Contenidos comunes y gestión de grupo"
    En esta web encontrarás la teoría, los boletines de ejercicios y los recursos técnicos comunes del módulo. Las entregas evaluables, plazos concretos, pruebas y avisos particulares de cada grupo se gestionan en **Aules**.

## Acceso rápido

<div class="grid cards" markdown>

-   :lucide-book-open:{ .lg .middle } **Guía del módulo**

    ---

    Guía didáctica de la asignatura, resultados de aprendizaje (`RA1`–`RA7`), filtro de criterios de evaluación, rúbricas, bibliografía y contacto del docente.

    [:lucide-arrow-right: Ir a la guía](guia/index.md)

-   :lucide-layers:{ .lg .middle } **Temario**

    ---

    Siete unidades didácticas completas desde servidores LAMP/LEMP y Docker hasta CMS, ofimática web, programación PHP con PDO y personalización de WordPress.

    [:lucide-arrow-right: Explorar el temario](temario/index.md)

-   :lucide-clipboard-list:{ .lg .middle } **Ejercicios y boletines**

    ---

    Boletines de prácticas guiadas y casos reales de despliegue, administración y desarrollo servidor organizados por unidad didáctica.

    [:lucide-arrow-right: Ver boletines](ejercicios/index.md)

-   :lucide-wrench:{ .lg .middle } **Manuales adicionales**

    ---

    Guías técnicas transversales de **Git y GitHub**, despliegue con **Docker Compose** y endurecimiento con **HTTPS/TLS y proxy inverso**.

    [:lucide-arrow-right: Consultar manuales](recursos/manuales/index.md)

-   :lucide-book-marked:{ .lg .middle } **Bibliografía del módulo**

    ---

    Manuales y libros de referencia del módulo `0376` con fichas editoriales, ISBN y orientación docente.

    [:lucide-arrow-right: Ver bibliografía](recursos/bibliografia/index.md)

-   :lucide-library:{ .lg .middle } **Vídeos y recursos**

    ---

    Selección de vídeos por unidad, documentación oficial de referencia y herramientas útiles de administración y diagnóstico web.

    [:lucide-arrow-right: Abrir recursos](recursos/index.md)

</div>

## Mapa rápido de unidades

| Unidad | Título | Contenidos clave | Teoría | Práctica |
| :---: | :--- | :--- | :---: | :---: |
| **UD1** | Arquitecturas y servidores de aplicaciones web | Pilas LAMP/LEMP, Apache 2.4, Nginx, PHP-FPM, MariaDB, HTTPS/TLS y Docker Compose | [Apuntes](temario/ud01/index.md) | [Boletín](ejercicios/ud01.md) |
| **UD2** | Implantación de gestores de contenidos (CMS) | Selección de CMS, WordPress, Moodle, Drupal, requisitos, *VirtualHost*, instalación y WP-CLI | [Apuntes](temario/ud02/index.md) | [Boletín](ejercicios/ud02.md) |
| **UD3** | Administración y rendimiento de CMS | Roles y permisos, plugins, temas, copias de seguridad 3-2-1, restauración, caché y *benchmarking* | [Apuntes](temario/ud03/index.md) | [Boletín](ejercicios/ud03.md) |
| **UD4** | Aplicaciones de ofimática web | SaaS vs. *self-hosted*, despliegue de Nextcloud + Collabora Online (WOPI), usuarios, cuotas y colaboración | [Apuntes](temario/ud04/index.md) | [Boletín](ejercicios/ud04.md) |
| **UD5** | Lenguajes de guiones de servidor (PHP) | PHP 8.x estricto, estructuras de control, cadenas/fechas/arrays, formularios, cookies, sesiones y errores | [Apuntes](temario/ud05/index.md) | [Boletín](ejercicios/ud05.md) |
| **UD6** | Acceso a bases de datos y seguridad | PDO, consultas preparadas contra SQLi, presentación HTML segura, CRUD, transacciones ACID y OWASP Top 10 | [Apuntes](temario/ud06/index.md) | [Boletín](ejercicios/ud06.md) |
| **UD7** | Adaptación y personalización de CMS | Anatomía de ficheros y BD de WordPress, *child themes*, plantillas, *hooks* (`action`/`filter`) y plugins propios | [Apuntes](temario/ud07/index.md) | [Boletín](ejercicios/ud07.md) |

## Anuncios

!!! tip "Bienvenidos al curso"
    Espacio para avisos breves generales del módulo **Implantación de Aplicaciones Web (2.º ASIR)**. Recuerda consultar **Aules** para fechas de entrega, criterios de pruebas y convocatorias específicas de tu grupo.

!!! note "Entorno reproducible con Docker"
    Todos los despliegues del módulo (LAMP/LEMP, WordPress, Moodle, Nextcloud + Collabora Online y laboratorio PHP + MariaDB) se trabajan de forma reproducible sobre Linux y **Docker Compose**, documentando cada infraestructura bajo control de versiones con **Git**.
