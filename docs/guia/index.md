---
hide:
  - navigation
---

# Guía didáctica

## Presentación

El Módulo Profesional de **Implantación de Aplicaciones Web (IAW)** proporciona al alumnado del Ciclo Formativo de Grado Superior en **Administración de Sistemas Informáticos en Red (2.º ASIR)** las competencias técnicas necesarias para diseñar, desplegar, asegurar, administrar y adaptar aplicaciones web en entornos de **Internet, intranet y extranet**.

A diferencia de un enfoque puramente de desarrollo de software, este módulo sitúa al futuro administrador de sistemas en el centro de todo el ciclo de vida operativo de una aplicación web: desde la preparación de las pilas **LAMP/LEMP** y su contenerización con **Docker Compose**, la implantación y optimización de **gestores de contenidos (CMS)** y plataformas de **ofimática web colaborativa**, hasta el desarrollo y diagnóstico de **guiones de servidor en PHP con acceso seguro a bases de datos** y la personalización controlada de CMS mediante temas hijo y complementos.

Las capacidades adquiridas conectan directamente con los módulos de *Servicios de Red e Internet*, *Administración de Sistemas Gestores de Bases de Datos*, *Seguridad y Alta Disponibilidad*, el **Proyecto de ASIR** y la **Formación en Centros de Trabajo (FCT)**.

## Características del módulo profesional

| Característica | Detalle |
| :--- | :--- |
| **Código oficial** | `0376` — Implantación de aplicaciones web |
| **Normativa de referencia** | Real Decreto 1629/2009 (estatal) · Orden 36/2012 (Comunitat Valenciana) |
| **Duración curricular** | 100 horas en el currículo de la Comunitat Valenciana |
| **Distribución semanal** | 5 sesiones de 55 minutos en 2.º curso (modalidad presencial) |
| **Unidad de competencia asociada** | *UC0493_3 — Implementar, verificar y documentar aplicaciones web en entornos Internet, intranet y extranet* |

Quien complete con aprovechamiento el módulo profesional podrá acreditar la unidad de competencia **UC0493_3** dentro de la cualificación profesional *Desarrollo de aplicaciones con tecnologías Web*.

## Metodología y entregas

La metodología del módulo combina exposiciones breves con laboratorios de administración reales, primando el principio de **infraestructura reproducible, segura y documentada**:

- **Bloque de infraestructura y CMS (`UD1`–`UD3`):** despliegue y endurecimiento de servidores web (**Apache 2.4** y **Nginx**) con **PHP-FPM**, **MariaDB** y **HTTPS/TLS**, primero sobre contenedores **Docker Compose** y máquinas Linux, seguido de la implantación, administración, copias de seguridad 3-2-1, restauración y ajuste de rendimiento de CMS como **WordPress** y **Moodle**.
- **Bloque de ofimática web colaborativa (`UD4`):** despliegue y explotación de una nube privada colaborativa (**Nextcloud Hub** integrado con **Collabora Online** mediante protocolo WOPI), gestionando usuarios, cuotas, autenticación en dos pasos y documentación de explotación.
- **Bloque de guiones de servidor y personalización (`UD5`–`UD7`):** programación de scripts web modernos en **PHP 8.x** con mantenimiento de estado, acceso seguro a bases de datos mediante **PDO** (sentencias preparadas y transacciones ACID) y personalización de **WordPress** respetando la integridad del núcleo (*child themes*, plantillas y plugins con *hooks*).

!!! info "Gestión de entregas, plazos y avisos de grupo"
    - Las entregas evaluables, plazos concretos, horarios de tutorías y fechas de pruebas de cada grupo se gestionan a través de la plataforma **Aules**.
    - Todas las configuraciones (`compose.yml`, *VirtualHosts*, scripts de backup y código PHP) deben versionarse con **Git y GitHub** sin incluir nunca secretos ni contraseñas en texto plano (ver [manual de Git y GitHub](../recursos/manuales/git-github.md)).

## Contenidos del módulo profesional

| Unidad | Título | RA asociado | Peso del RA | Boletín |
| :---: | :--- | :---: | :---: | :---: |
| **UD1** | [Implantación de arquitecturas y servidores de aplicaciones web](../temario/ud01/index.md) | [RA1](resultados-aprendizaje/ra1.md) | 15 % | [Boletín UD1](../ejercicios/ud01.md) |
| **UD2** | [Implantación de gestores de contenidos (CMS)](../temario/ud02/index.md) | [RA2](resultados-aprendizaje/ra2.md) | 15 % | [Boletín UD2](../ejercicios/ud02.md) |
| **UD3** | [Administración, mantenimiento y rendimiento de CMS](../temario/ud03/index.md) | [RA3](resultados-aprendizaje/ra3.md) | 15 % | [Boletín UD3](../ejercicios/ud03.md) |
| **UD4** | [Aplicaciones de ofimática web y trabajo colaborativo](../temario/ud04/index.md) | [RA4](resultados-aprendizaje/ra4.md) | 10 % | [Boletín UD4](../ejercicios/ud04.md) |
| **UD5** | [Programación en entorno servidor con lenguajes de guiones (PHP)](../temario/ud05/index.md) | [RA5](resultados-aprendizaje/ra5.md) | 15 % | [Boletín UD5](../ejercicios/ud05.md) |
| **UD6** | [Acceso a bases de datos y seguridad desde guiones de servidor](../temario/ud06/index.md) | [RA6](resultados-aprendizaje/ra6.md) | 15 % | [Boletín UD6](../ejercicios/ud06.md) |
| **UD7** | [Adaptación y personalización de gestores de contenidos](../temario/ud07/index.md) | [RA7](resultados-aprendizaje/ra7.md) | 15 % | [Boletín UD7](../ejercicios/ud07.md) |

## Contenidos mínimos

Para superar el módulo profesional, el alumnado deberá demostrar el dominio práctico de los siguientes contenidos mínimos (correspondientes al **Nivel 3 · Suficiente** de las [rúbricas de evaluación](resultados-aprendizaje/index.md)):

| Unidad / RA | Contenidos mínimos exigibles |
| :---: | :--- |
| **UD1 · [RA1](resultados-aprendizaje/ra1.md)** *(15 %)* | Diferenciar procesamiento cliente y servidor, instalar y configurar una pila **LAMP/LEMP** (Apache o Nginx + PHP-FPM + MariaDB) con **HTTPS/TLS**, permisos seguros y entorno reproducible en **Docker Compose**, documentando el procedimiento completo. |
| **UD2 · [RA2](resultados-aprendizaje/ra2.md)** *(15 %)* | Evaluar y seleccionar un CMS acorde a requisitos reales, preparar su base de datos y *VirtualHost*/*server block*, completar la instalación (web o CLI) de **WordPress** o **Moodle**, fijar sus parámetros iniciales y verificar el acceso seguro. |
| **UD3 · [RA3](resultados-aprendizaje/ra3.md)** *(15 %)* | Administrar usuarios y roles con mínimo privilegio, instalar extensiones, idiomas y temas, publicar contenido estructurado, ejecutar y automatizar **copias de seguridad** completas (ficheros + BD), comprobar la **restauración** y medir el rendimiento básico. |
| **UD4 · [RA4](resultados-aprendizaje/ra4.md)** *(10 %)* | Desplegar una suite de ofimática web colaborativa (**Nextcloud + Collabora Online**), gestionar usuarios, grupos, cuotas y permisos, editar y compartir documentos de forma cooperativa y redactar la guía de uso y administración. |
| **UD5 · [RA5](resultados-aprendizaje/ra5.md)** *(15 %)* | Desarrollar scripts en **PHP 8.x** integrados con HTML5 usando variables, estructuras de control, funciones sobre cadenas/fechas/arrays, procesamiento seguro de formularios (`htmlspecialchars`), **cookies** y **sesiones**, controlando errores sin exponer trazas internas. |
| **UD6 · [RA6](resultados-aprendizaje/ra6.md)** *(15 %)* | Conectar PHP con MariaDB mediante **PDO**, ejecutar operaciones **CRUD** usando obligatoriamente **sentencias preparadas** contra inyección SQL, formatear los resultados en HTML seguro, gestionar **transacciones** (`commit`/`rollBack`) y aplicar medidas básicas de seguridad. |
| **UD7 · [RA7](resultados-aprendizaje/ra7.md)** *(15 %)* | Identificar la estructura de directorios y tablas de base de datos de un CMS (**WordPress**), crear y activar un **tema hijo** (*child theme*) que modifique apariencia o plantillas sin alterar el núcleo y programar un **plugin** funcional usando *hooks* (`add_action`/`add_filter`). |

## Bibliografía recomendada

Pulsa en la portada o el título de cada libro para consultar su ficha completa (también disponible desde [Recursos → Bibliografía](../recursos/bibliografia/index.md)).

| Portada | Título | Autor/es | Editorial | Año | ISBN |
| :---: | :--- | :--- | :--- | :---: | :--- |
| [![Portada Implantación de aplicaciones web en entornos internet, intranet y extranet (Paraninfo 2025)](../assets/bibliografia/talledo-2025.svg){ .book-cover-thumb }](../recursos/bibliografia/talledo-2025.md) | [**Implantación de aplicaciones web en entornos internet, intranet y extranet**](../recursos/bibliografia/talledo-2025.md) | José Venancio Talledo San Miguel | Ediciones Paraninfo | 2025 | `978-84-283-6607-6` |
| [![Portada Implantación de aplicaciones web 2.ª ed. (Síntesis 2022)](../assets/bibliografia/paredes-2022.svg){ .book-cover-thumb }](../recursos/bibliografia/paredes-2022.md) | [**Implantación de aplicaciones web (2.ª edición)**](../recursos/bibliografia/paredes-2022.md) | María del Pilar Paredes Colmenar | Editorial Síntesis | 2022 | `978-84-9171-350-0` |
| [![Portada Implantación de Aplicaciones Web (Garceta 2015)](../assets/bibliografia/sanchez-2015.svg){ .book-cover-thumb }](../recursos/bibliografia/sanchez-2015.md) | [**Implantación de Aplicaciones Web**](../recursos/bibliografia/sanchez-2015.md) | Jorge Sánchez Asenjo | Garceta Grupo Editorial | 2015 | `978-84-16228-30-0` |
| [![Portada Implantación de aplicaciones web - Grado Superior (RA-MA 2012)](../assets/bibliografia/ferrer-2012.svg){ .book-cover-thumb }](../recursos/bibliografia/ferrer-2012.md) | [**Implantación de aplicaciones web (Grado Superior)**](../recursos/bibliografia/ferrer-2012.md) | Juan Ferrer Martínez | RA-MA Editorial | 2012 | `978-84-9964-160-7` |

## Evaluación

### Resultados de aprendizaje

A continuación se recogen los **7 resultados de aprendizaje** oficiales del módulo (`RD 1629/2009`) y su peso orientativo en la calificación global. Pulsa en cualquier **RA** para abrir su ficha completa con criterios y rúbrica, o consulta el [resumen de resultados de aprendizaje](resultados-aprendizaje/index.md).

| RA | Resultado de aprendizaje | Unidad | Peso en el módulo |
| :---: | :--- | :---: | :---: |
| [**RA1**](resultados-aprendizaje/ra1.md) | [Prepara el entorno de desarrollo y los servidores de aplicaciones Web instalando e integrando las funcionalidades necesarias.](resultados-aprendizaje/ra1.md) | [UD1](../temario/ud01/index.md) | **15 %** |
| [**RA2**](resultados-aprendizaje/ra2.md) | [Implanta gestores de contenidos seleccionándolos y estableciendo la configuración de sus parámetros.](resultados-aprendizaje/ra2.md) | [UD2](../temario/ud02/index.md) | **15 %** |
| [**RA3**](resultados-aprendizaje/ra3.md) | [Administra gestores de contenidos adaptándolos a los requerimientos y garantizando la integridad de la información.](resultados-aprendizaje/ra3.md) | [UD3](../temario/ud03/index.md) | **15 %** |
| [**RA4**](resultados-aprendizaje/ra4.md) | [Gestiona aplicaciones de ofimática Web integrando funcionalidades y asegurando el acceso a la información.](resultados-aprendizaje/ra4.md) | [UD4](../temario/ud04/index.md) | **10 %** |
| [**RA5**](resultados-aprendizaje/ra5.md) | [Genera documentos Web utilizando lenguajes de guiones de servidor.](resultados-aprendizaje/ra5.md) | [UD5](../temario/ud05/index.md) | **15 %** |
| [**RA6**](resultados-aprendizaje/ra6.md) | [Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.](resultados-aprendizaje/ra6.md) | [UD6](../temario/ud06/index.md) | **15 %** |
| [**RA7**](resultados-aprendizaje/ra7.md) | [Realiza modificaciones en gestores de contenidos adaptando su apariencia y funcionalidades.](resultados-aprendizaje/ra7.md) | [UD7](../temario/ud07/index.md) | **15 %** |
| **Total** | **7 resultados de aprendizaje** | **7 UDs** | **100 %** |

### Criterios de evaluación

Utiliza el filtro por **RA** o el buscador para consultar los **49 criterios de evaluación** del módulo junto con su peso dentro del resultado de aprendizaje y su peso global.

<div class="ce-filter-widget" data-ce-filter-widget>
  <div class="ce-filter-controls">
    <div class="ce-filter-pills" role="group" aria-label="Filtrar criterios por Resultado de Aprendizaje">
      <button type="button" class="ce-pill is-active" data-ra="ALL" aria-pressed="true">Todos (49)</button>
      <button type="button" class="ce-pill" data-ra="RA1" aria-pressed="false">RA1 (15 %)</button>
      <button type="button" class="ce-pill" data-ra="RA2" aria-pressed="false">RA2 (15 %)</button>
      <button type="button" class="ce-pill" data-ra="RA3" aria-pressed="false">RA3 (15 %)</button>
      <button type="button" class="ce-pill" data-ra="RA4" aria-pressed="false">RA4 (10 %)</button>
      <button type="button" class="ce-pill" data-ra="RA5" aria-pressed="false">RA5 (15 %)</button>
      <button type="button" class="ce-pill" data-ra="RA6" aria-pressed="false">RA6 (15 %)</button>
      <button type="button" class="ce-pill" data-ra="RA7" aria-pressed="false">RA7 (15 %)</button>
    </div>
    <div class="ce-filter-row">
      <input type="search" class="ce-search-input" placeholder="Buscar por código (ej. CE3e) o palabra clave..." aria-label="Buscar criterio de evaluación" />
      <div class="ce-summary" aria-live="polite">
        <span class="ce-badge">Criterios: <strong data-ce-count>49</strong></span>
        <span class="ce-badge">Peso en RA: <strong data-ce-ra-sum>—</strong></span>
        <span class="ce-badge">Peso global: <strong data-ce-global-sum>100,00 %</strong></span>
      </div>
    </div>
  </div>
  <div class="ce-ra-banner" hidden></div>
  <div class="ce-table-wrap">
    <table class="ce-table">
      <thead>
        <tr>
          <th>RA</th>
          <th>Código</th>
          <th>Criterio de evaluación</th>
          <th class="num">Peso en RA</th>
          <th class="num">Peso global</th>
        </tr>
      </thead>
      <tbody>
        <tr data-ra="RA1" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1a</td><td>Se ha identificado el software necesario para su funcionamiento.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1b</td><td>Se han identificado las diferentes tecnologías empleadas.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="16.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1c</td><td>Se han instalado y configurado servidores Web y de bases de datos.</td><td class="num">16 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1d</td><td>Se han reconocido las posibilidades de procesamiento en los entornos cliente y servidor.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1e</td><td>Se han añadido y configurado los componentes y módulos necesarios para el procesamiento de código en el servidor.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1f</td><td>Se ha instalado y configurado el acceso a bases de datos.</td><td class="num">12 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1g</td><td>Se ha establecido y verificado la seguridad en los accesos al servidor.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="12.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1h</td><td>Se han utilizado plataformas integradas orientadas a la prueba y desarrollo de aplicaciones Web.</td><td class="num">12 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA1" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra1/">RA1</a></td><td class="ce-code">CE1i</td><td>Se han documentado los procedimientos realizados.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2a</td><td>Se ha valorado el uso y utilidad de los gestores de contenidos (CMS).</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="1.50"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2b</td><td>Se han analizado las características de los gestores de contenidos más relevantes.</td><td class="num">10 %</td><td class="num">1,50 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="10.00" data-peso-global="1.50"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2c</td><td>Se han seleccionado los gestores de contenidos en función de los requerimientos.</td><td class="num">10 %</td><td class="num">1,50 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2d</td><td>Se han instalado los servidores y componentes software requeridos por el gestor de contenidos.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2e</td><td>Se han realizado las configuraciones oportunas sobre el servidor de aplicaciones para la implantación del gestor.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="18.00" data-peso-global="2.70"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2f</td><td>Se ha instalado el gestor de contenidos.</td><td class="num">18 %</td><td class="num">2,70 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2g</td><td>Se han establecido los parámetros de configuración iniciales.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA2" data-peso-ra="12.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra2/">RA2</a></td><td class="ce-code">CE2h</td><td>Se han verificado el funcionamiento y los accesos al gestor.</td><td class="num">12 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3a</td><td>Se han configurado perfiles de usuario y asignado privilegios.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3b</td><td>Se han instalado componentes (módulos, complementos y paquetes de idioma) para ampliar las funcionalidades.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="12.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3c</td><td>Se han instalado temas o plantillas para modificar la apariencia.</td><td class="num">12 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3d</td><td>Se han publicado contenidos estructurados.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="16.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3e</td><td>Se han planificado copias de seguridad de los ficheros y de la base de datos.</td><td class="num">16 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="16.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3f</td><td>Se han realizado operaciones de restauración a partir de copias de seguridad.</td><td class="num">16 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA3" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra3/">RA3</a></td><td class="ce-code">CE3g</td><td>Se ha verificado el rendimiento del sistema.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4a</td><td>Se han valorado la utilidad y las características de las aplicaciones ofimáticas basadas en Web.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="10.00" data-peso-global="1.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4b</td><td>Se han seleccionado aplicaciones ofimáticas Web atendiendo a las necesidades de explotación.</td><td class="num">10 %</td><td class="num">1,00 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="16.00" data-peso-global="1.60"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4c</td><td>Se ha instalado y configurado la infraestructura hardware y software necesaria.</td><td class="num">16 %</td><td class="num">1,60 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="20.00" data-peso-global="2.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4d</td><td>Se ha instalado y configurado la aplicación ofimática Web.</td><td class="num">20 %</td><td class="num">2,00 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="18.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4e</td><td>Se han gestionado los usuarios y el control de accesos.</td><td class="num">18 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="14.00" data-peso-global="1.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4f</td><td>Se han utilizado las aplicaciones de forma cooperativa.</td><td class="num">14 %</td><td class="num">1,40 %</td></tr>
        <tr data-ra="RA4" data-peso-ra="12.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra4/">RA4</a></td><td class="ce-code">CE4g</td><td>Se ha elaborado documentación relativa al uso y gestión de las aplicaciones.</td><td class="num">12 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5a</td><td>Se han identificado los lenguajes de guiones de servidor más relevantes.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="8.00" data-peso-global="1.20"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5b</td><td>Se ha reconocido la relación entre los lenguajes de guiones de servidor y los lenguajes de marcas utilizados en los clientes.</td><td class="num">8 %</td><td class="num">1,20 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="12.00" data-peso-global="1.80"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5c</td><td>Se ha reconocido la sintaxis básica de un lenguaje de guiones concreto.</td><td class="num">12 %</td><td class="num">1,80 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5d</td><td>Se han utilizado estructuras de control del lenguaje.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5e</td><td>Se han utilizado funciones para el tratamiento de cadenas, fechas y arrays.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="18.00" data-peso-global="2.70"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5f</td><td>Se han gestionado formularios para el paso de parámetros.</td><td class="num">18 %</td><td class="num">2,70 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="16.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5g</td><td>Se han utilizado mecanismos de mantenimiento del estado en las aplicaciones Web.</td><td class="num">16 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA5" data-peso-ra="10.00" data-peso-global="1.50"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra5/">RA5</a></td><td class="ce-code">CE5h</td><td>Se han gestionado errores.</td><td class="num">10 %</td><td class="num">1,50 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6a</td><td>Se ha establecido la conexión con el servidor de bases de datos desde el lenguaje de guiones.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="18.00" data-peso-global="2.70"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6b</td><td>Se han realizado consultas a la base de datos utilizando el lenguaje de guiones.</td><td class="num">18 %</td><td class="num">2,70 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="20.00" data-peso-global="3.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6c</td><td>Se han insertado, actualizado y borrado registros de la base de datos desde los guiones.</td><td class="num">20 %</td><td class="num">3,00 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="14.00" data-peso-global="2.10"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6d</td><td>Se han presentado los resultados obtenidos de la base de datos formateados mediante lenguajes de marcas.</td><td class="num">14 %</td><td class="num">2,10 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="16.00" data-peso-global="2.40"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6e</td><td>Se han gestionado transacciones.</td><td class="num">16 %</td><td class="num">2,40 %</td></tr>
        <tr data-ra="RA6" data-peso-ra="18.00" data-peso-global="2.70"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra6/">RA6</a></td><td class="ce-code">CE6f</td><td>Se han verificado los mecanismos de seguridad en el acceso a los datos.</td><td class="num">18 %</td><td class="num">2,70 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="20.00" data-peso-global="3.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7a</td><td>Se ha analizado la estructura de ficheros y directorios de un gestor de contenidos.</td><td class="num">20 %</td><td class="num">3,00 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="20.00" data-peso-global="3.00"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7b</td><td>Se ha analizado la estructura de la base de datos de un gestor de contenidos.</td><td class="num">20 %</td><td class="num">3,00 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="30.00" data-peso-global="4.50"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7c</td><td>Se han modificado los scripts y las plantillas para adaptar el aspecto y el comportamiento.</td><td class="num">30 %</td><td class="num">4,50 %</td></tr>
        <tr data-ra="RA7" data-peso-ra="30.00" data-peso-global="4.50"><td><a class="ce-ra-tag" href="resultados-aprendizaje/ra7/">RA7</a></td><td class="ce-code">CE7d</td><td>Se han desarrollado componentes para ampliar o modificar funcionalidades.</td><td class="num">30 %</td><td class="num">4,50 %</td></tr>
        <tr class="ce-empty-row" hidden>
          <td colspan="5">No hay criterios de evaluación que coincidan con el filtro seleccionado.</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="3">Total visible</td>
          <td class="num" data-ce-foot-ra>—</td>
          <td class="num" data-ce-foot-global>100,00 %</td>
        </tr>
      </tfoot>
    </table>
  </div>
</div>

### Instrumentos de evaluación

| Instrumento | Descripción | Ficha |
| :--- | :--- | :---: |
| [**Pruebas objetivas**](instrumentos/pruebas-objetivas.md) | Exámenes teóricos y prácticos individuales sobre despliegue, administración y guiones PHP | [Ver detalle](instrumentos/pruebas-objetivas.md) |
| [**Actividades entregables**](instrumentos/actividades-entregables.md) | Boletines prácticos, configuraciones Docker/Nginx/Apache y documentación entregada en Aules o GitHub | [Ver detalle](instrumentos/actividades-entregables.md) |
| [**Observación directa**](instrumentos/observacion-directa.md) | Seguimiento diario en laboratorio del trabajo técnico, resolución de incidencias y buenas prácticas | [Ver detalle](instrumentos/observacion-directa.md) |
| [**Exposiciones y defensa**](instrumentos/exposiciones.md) | Demostración en vivo y defensa técnica de despliegues, copias/restauraciones y personalizaciones | [Ver detalle](instrumentos/exposiciones.md) |

## Contacto del profesor

| Campo | Información |
| :--- | :--- |
| **Docente** | Miguel Ángel Tomás Amat |
| **Centro** | IES Poeta Paco Mollà (Petrer) |
| **Correo electrónico** | `migueltomas.informatica@iespacomolla.es` |
| **GitHub** | [github.com/migueltomasamat](https://github.com/migueltomasamat) |
| **Tutorías y avisos de grupo** | Consultar horarios y convocatorias actualizadas en **Aules** |
