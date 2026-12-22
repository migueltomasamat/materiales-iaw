---
hide:
  - navigation
---

# UD2. Implantación de gestores de contenidos (CMS)

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA2. Implanta gestores de contenidos seleccionándolos y estableciendo la configuración de sus parámetros.](../../guia/resultados-aprendizaje/ra2.md) |
| **Peso en el módulo** | **15 %** (`CE2a`–`CE2h`) |
| **Temas clave** | Concepto y arquitectura de un CMS, comparativa (WordPress, Moodle, Drupal, Joomla, PrestaShop, Headless), requisitos, *VirtualHost*, instalación web/WP-CLI, parámetros iniciales y verificación |
| **Boletín práctico** | [Boletín UD2 — Actividades y casos prácticos](../../ejercicios/ud02.md) |

---

## 1. Qué es un Gestor de Contenidos (CMS) y por qué utilizarlo

Un **CMS (*Content Management System*)** es una aplicación web diseñada para crear, organizar, editar, publicar y administrar contenidos digitales a través de un panel gráfico sin necesidad de programar HTML o SQL en cada actualización.

### Ventajas y compromisos frente a un desarrollo a medida

- **Ventajas principales:** separación estricta entre **contenido y diseño**, flujos editoriales multiusuario con roles, puesta en marcha muy rápida, amplio ecosistema de extensiones y comunidad activa de seguridad.
- **Compromisos a gestionar por el administrador ASIR:** consumo de recursos superior a una web estática, dependencia de actualizaciones constantes de seguridad (núcleo, temas y plugins) y mayor superficie de ataque si se instala software de terceros sin auditoría.

<iframe class="anatomy-embed" src="../../assets/ud02/arquitectura-cms.html" loading="lazy"></iframe>

---

## 2. Clasificación y comparativa de los CMS más relevantes

| CMS | Especialidad principal | Stack habitual | Licencia | Casos de uso óptimos |
| :--- | :--- | :--- | :---: | :--- |
| **WordPress (7.2)** | Web corporativa, blogs, portales y tiendas (con WooCommerce) | PHP 8.4/8.5 + MariaDB/MySQL | GPLv2+ | Portales institucionales, pymes, medios digitales, blogs |
| **Moodle (5.3 LTS)** | **LMS** (*Learning Management System* / aulas virtuales) | PHP 8.4/8.5 + MariaDB/PostgreSQL | GPLv3 | Centros educativos (como **Aules**), formación corporativa |
| **Drupal (11)** | Portales complejos, administración pública y grandes intranets | PHP 8.4+ (Symfony) + MariaDB/PostgreSQL | GPLv2+ | Portales con taxonomías complejas, flujos editoriales avanzados |
| **Joomla (5)** | Portales multiidioma y sitios comunitarios | PHP 8.3/8.4 + MariaDB/PostgreSQL | GPLv2+ | Asociaciones, portales con gestión nativa de varios idiomas y ACL |
| **PrestaShop / WooCommerce** | Comercio electrónico (*e-commerce*) | PHP + MariaDB | OSL 3.0 / GPL | Tiendas *online* con catálogo, pasarelas de pago y facturación |
| **Strapi / Directus / Ghost** | *Headless CMS* / publicación moderna | Node.js + PostgreSQL/MySQL | MIT / BSL | Contenidos consumidos vía API REST/GraphQL por apps móviles o SPAs |

### Criterios técnicos de selección en ASIR

Para seleccionar un CMS de forma profesional ante un cliente o departamento, nunca basta con elegir «el más popular». Debes ponderar:

1. **Ajuste funcional:** ¿es un aula virtual (Moodle), una tienda compleja (PrestaShop), un portal con flujos editoriales exigentes (Drupal) o una web corporativa ágil (WordPress)?
2. **Requisitos de infraestructura:** versión de PHP soportada, extensiones obligatorias, SGBD compatible y memoria RAM mínima.
3. **Ciclo de vida y soporte LTS:** frecuencia de parches de seguridad, política de versiones de soporte extendido y tamaño de la comunidad.
4. **Curva de aprendizaje del equipo editor** y coste total de propiedad (licencias de extensiones críticas, mantenimiento y copias).

---

## 3. Requisitos previos y configuración del servidor de aplicaciones

Antes de descargar o arrancar el instalador de un CMS, el administrador debe preparar cuidadosamente la base técnica:

### 3.1. Extensiones PHP y ajustes `php.ini`

- **WordPress:** `php-mysql`, `php-curl`, `php-dom`, `php-imagick` (o `gd`), `php-mbstring`, `php-zip`, `php-intl`, `php-xml`. Recomendado: `memory_limit = 256M`, `upload_max_filesize = 32M`.
- **Moodle:** añade además `php-soap`, `php-exif` y exige `max_input_vars = 5000` (requisito crítico en formularios grandes de calificaciones) y un directorio de datos **`moodledata/` situado fuera del `DocumentRoot`** para evitar descargas directas no autorizadas.

### 3.2. Base de datos dedicada y sitio virtual endurecido

1. Crear base de datos con `CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci` y usuario SQL exclusivo.
2. Configurar *VirtualHost* (Apache) o bloque `server` (Nginx) con **HTTPS/TLS**, reescritura de URLs amigables (`AllowOverride All` / `try_files $uri $uri/ /index.php?$args;`) y reglas defensivas:
   - Bloquear la ejecución de ficheros `.php` dentro de `wp-content/uploads/`.
   - Impedir el acceso web directo a `wp-config.php`, `xmlrpc.php` (si no se usa) y archivos ocultos.

<iframe class="anatomy-embed" src="../../assets/ud02/flujo-despliegue-cms.html" loading="lazy"></iframe>

---

## 4. Métodos de instalación: Asistente web, WP-CLI y Docker Compose

### 4.1. Implantación reproducible de WordPress con Docker Compose

```yaml
services:
  wordpress:
    image: wordpress:latest
    ports:
      - "8080:80"
    environment:
      WORDPRESS_DB_HOST: db
      WORDPRESS_DB_NAME: ${WP_DB_NAME}
      WORDPRESS_DB_USER: ${WP_DB_USER}
      WORDPRESS_DB_PASSWORD: ${WP_DB_PASS}
      WORDPRESS_TABLE_PREFIX: asir_
    volumes:
      - wp_data:/var/www/html
    depends_on:
      db:
        condition: service_healthy
    networks: [frontend, backend]

  db:
    image: mariadb:12
    environment:
      MARIADB_ROOT_PASSWORD: ${DB_ROOT_PASS}
      MARIADB_DATABASE: ${WP_DB_NAME}
      MARIADB_USER: ${WP_DB_USER}
      MARIADB_PASSWORD: ${WP_DB_PASS}
    volumes:
      - db_data:/var/lib/mysql
    healthcheck:
      test: ["CMD", "healthcheck.sh", "--connect", "--innodb_initialized"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks: [backend]

networks:
  frontend:
  backend:
    internal: true

volumes:
  wp_data:
  db_data:
```

### 4.2. Instalación automatizada con WP-CLI

En servidores Linux de producción o *staging*, **WP-CLI** permite desplegar y configurar WordPress desde la terminal sin pasos manuales en el navegador:

```bash
wp core download --locale=es_ES
wp config create --dbname="cms_portal" --dbuser="wp_user" --dbpass="$DB_PASS" --dbprefix="asir_"
wp core install \
  --url="https://portal.asir.local" \
  --title="Portal Técnico ASIR" \
  --admin_user="admin_asir" \
  --admin_password="$ADMIN_PASS" \
  --admin_email="sistemas@asir.local"
```

### 4.3. Particularidades en la implantación de Moodle

A diferencia de WordPress, **Moodle** requiere prestar atención especial a tres elementos:

- **`$CFG->dataroot` (`moodledata/`):** almacena entregas, copias de cursos y caché; debe estar **fuera de la raíz pública web** con permisos exclusivos para `www-data`.
- **Tarea programada `cron.php`:** Moodle depende de la ejecución cada minuto de `php /var/www/moodle/admin/cli/cron.php` (mediante `cron` del sistema) para enviar notificaciones, recalcular calificaciones y limpiar sesiones.
- **Formato de tablas InnoDB y `max_input_vars >= 5000`:** verificables desde *Administración del sitio → Servidor → Entorno*.

---

## 5. Parámetros iniciales y verificación del despliegue

Una vez finalizada la instalación, aplica siempre esta **lista de posinstalación y verificación**:

1. **Parámetros generales:** título del sitio, idioma (`es_ES`), zona horaria (`Europe/Madrid`), formato de fecha y correo saliente (SMTP autenticado en lugar de `mail()` sin SPF/DKIM).
2. **Enlaces permanentes (*permalinks*):** cambiar la estructura por defecto `?p=123` a `/%postname%/` y comprobar que la reescritura del servidor web funciona sin devolver `404`.
3. **Endurecimiento inmediato:**
   - Eliminar entrada/página de ejemplo y plugins preinstalados innecesarios (*Hello Dolly*).
   - Desactivar el editor de temas y plugins desde el panel web (`define('DISALLOW_FILE_EDIT', true);` en `wp-config.php`).
   - Configurar *cron* real del sistema (`define('DISABLE_WP_CRON', true);` + tarea en crontab).
4. **Verificación de accesos y salud:**
   - Comprobar navegación en portada, inicio de sesión en `/wp-admin/` (o `/login/`), subida de una imagen a la biblioteca de medios y validez de HTTPS.
   - Revisar **Herramientas → Salud del sitio** (en WordPress) o **Entorno** (en Moodle) y los logs del servidor web para confirmar cero errores críticos.

---

## 6. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Utilidad y comparativa técnica de gestores de contenidos | `CE2a`, `CE2b` | [Ir a Act. 1](../../ejercicios/ud02.md#act-1-valoracion-comparativa-cms) |
| **Act. 2** | Selección razonada de CMS para cuatro escenarios reales | `CE2b`, `CE2c` | [Ir a Act. 2](../../ejercicios/ud02.md#act-2-seleccion-cms-casos) |
| **Act. 3** | Preparación de requisitos PHP, base de datos y *server block* | `CE2d`, `CE2e` | [Ir a Act. 3](../../ejercicios/ud02.md#act-3-requisitos-servidor-bd) |
| **Act. 4** | Implantación automatizada de WordPress con WP-CLI y ajustes iniciales | `CE2f`, `CE2g` | [Ir a Act. 4](../../ejercicios/ud02.md#act-4-instalacion-wordpress-cli) |
| **Act. 5** | Despliegue de un aula virtual Moodle en contenedores Docker | `CE2d`, `CE2e`, `CE2f`, `CE2g` | [Ir a Act. 5](../../ejercicios/ud02.md#act-5-despliegue-moodle-docker) |
| **Act. 6** | Verificación funcional, de accesos y de salud del CMS implantado | `CE2g`, `CE2h` | [Ir a Act. 6](../../ejercicios/ud02.md#act-6-verificacion-salud-accesos) |

---

## 7. Recursos y lecturas complementarias

- [WordPress — Advanced Administration Handbook](https://developer.wordpress.org/advanced-administration/)
- [WP-CLI — Documentación oficial de comandos](https://developer.wordpress.org/cli/commands/)
- [Moodle Docs — Guía de instalación y requisitos del servidor](https://docs.moodle.org/es/Instalaci%C3%B3n_de_Moodle)
- [Drupal — System Requirements & Installation Guide](https://www.drupal.org/docs/getting-started/installing-drupal)
