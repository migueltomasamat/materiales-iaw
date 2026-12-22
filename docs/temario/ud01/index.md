---
hide:
  - navigation
---

# UD1. Implantación de arquitecturas y servidores de aplicaciones web

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA1. Prepara el entorno de desarrollo y los servidores de aplicaciones Web instalando e integrando las funcionalidades necesarias.](../../guia/resultados-aprendizaje/ra1.md) |
| **Peso en el módulo** | **15 %** (`CE1a`–`CE1i`) |
| **Temas clave** | Arquitecturas cliente/servidor, pilas LAMP y LEMP, Apache 2.4, Nginx, PHP-FPM, MariaDB, HTTPS/TLS, endurecimiento y Docker Compose |
| **Boletín práctico** | [Boletín UD1 — Actividades y casos prácticos](../../ejercicios/ud01.md) |

---

## 1. Arquitecturas web y procesamiento cliente frente a servidor

Una **aplicación web** funciona bajo el modelo **cliente-servidor** sobre el protocolo **HTTP/HTTPS** (actualmente HTTP/2 y HTTP/3 sobre QUIC). Comprender con exactitud **qué se ejecuta en el navegador del cliente** y **qué se procesa en la infraestructura del servidor** es esencial para desplegar, depurar y asegurar cualquier servicio web.

| Dimensión | Entorno Cliente (*Frontend*) | Entorno Servidor (*Backend*) |
| :--- | :--- | :--- |
| **Dónde se ejecuta** | Navegador del usuario (Chrome, Firefox, Safari) | Servidor web y de aplicaciones (Linux / contenedores) |
| **Tecnologías habituales** | HTML5, CSS3, JavaScript, WebAssembly | PHP, Python, Node.js, Java, C#, Go, Rust |
| **Visibilidad del código** | Totalmente visible e inspeccionable con DevTools | Oculto al cliente; solo se entrega la respuesta (HTML/JSON) |
| **Responsabilidad clave** | Estructura, diseño visual, accesibilidad e interactividad | Autenticación, autorización, lógica de negocio y acceso a BD |
| **Confianza en seguridad** | **Cero confianza:** el usuario puede alterar cualquier dato enviado | **Fuente de verdad:** toda validación y permiso se impone aquí |

### Arquitecturas de despliegue habituales

- **Web estática:** el servidor entrega archivos pregenerados (HTML, CSS, JS, imágenes) con latencia mínima. Ideal para documentación (como este portal Zensical) o portales corporativos sin lógica dinámica.
- **Arquitectura tradicional de 3 capas (SSR):** el servidor web delega en un motor de scripts (p. ej. PHP-FPM), este consulta el SGBD (MariaDB/PostgreSQL) y construye el documento HTML5 completo antes de devolverlo. Es el modelo de **WordPress**, **Moodle** o **Nextcloud**.
- **Arquitectura desacoplada (SPA + API + Proxy inverso):** un servidor web sirve la interfaz estática JavaScript y actúa como **proxy inverso** redirigiendo las llamadas `/api/*` hacia servicios *backend* internos.

---

## 2. Pilas de software: LAMP frente a LEMP

En administración de sistemas Linux, el software base para desplegar aplicaciones PHP/web se agrupa tradicionalmente en dos pilas de referencia:

- **LAMP:** **L**inux + **A**pache HTTP Server + **M**ariaDB/MySQL + **P**HP.
- **LEMP:** **L**inux + **E**ngine-X (**Nginx**) + **M**ariaDB/MySQL + **P**HP (**PHP-FPM**).

<iframe class="anatomy-embed" src="../../assets/ud01/arquitectura-lamp-lemp.html" loading="lazy"></iframe>

| Aspecto técnico | Apache HTTP Server 2.4 | Nginx 1.30 (Stable) |
| :--- | :--- | :--- |
| **Modelo de concurrencia** | Módulos MPM (`prefork`, `worker`, `event` recomendado) | Asíncrono dirigido por eventos (*event-driven*), consumo mínimo de RAM |
| **Ejecución de PHP** | `mod_php` (heredado, obliga a `prefork`) o **`proxy_fcgi` + PHP-FPM** (recomendado) | Exclusivamente mediante **FastCGI (`PHP-FPM`)** |
| **Configuración por directorio** | Soporta archivos `.htaccess` (`AllowOverride All`, útil en hostings compartidos) | Toda configuración centralizada en `server { ... }` (más rápido y seguro) |
| **Uso habitual en ASIR** | Compatibilidad directa con aplicaciones PHP clásicas y reglas `.htaccess` | Proxy inverso, balanceador de carga, terminación TLS y alto rendimiento |

---

## 3. Instalación y configuración de servidores web y PHP-FPM

### 3.1. Apache 2.4 con MPM Event y PHP-FPM (Debian / Ubuntu)

El uso moderno y recomendado de Apache abandona `libapache2-mod-php` (que fuerza el antiguo MPM `prefork` e impide usar HTTP/2 de forma eficiente) y combina **`mpm_event` + `php-fpm`**:

```bash
sudo apt update
sudo apt install -y apache2 php-fpm php-mysql php-mbstring php-xml php-curl php-zip php-gd php-intl
sudo a2dismod mpm_prefork 2>/dev/null || true
sudo a2enmod mpm_event proxy_fcgi setenvif rewrite headers ssl http2
sudo a2enconf php*-fpm
```

Ejemplo de ***VirtualHost*** (`/etc/apache2/sites-available/intranet.conf`):

```apache
<VirtualHost *:80>
    ServerName intranet.asir.local
    Redirect permanent / https://intranet.asir.local/
</VirtualHost>

<VirtualHost *:443>
    ServerName intranet.asir.local
    DocumentRoot /var/www/intranet/public

    Protocols h2 http/1.1
    SSLEngine on
    SSLCertificateFile /etc/ssl/certs/intranet.crt
    SSLCertificateKeyFile /etc/ssl/private/intranet.key

    <Directory /var/www/intranet/public>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>

    ErrorLog ${APACHE_LOG_DIR}/intranet-error.log
    CustomLog ${APACHE_LOG_DIR}/intranet-access.log combined
</VirtualHost>
```

Antes de recargar cualquier cambio en Apache, verifica siempre la sintaxis:

```bash
sudo a2ensite intranet.conf
sudo apache2ctl configtest
sudo systemctl reload apache2
```

### 3.2. Nginx + PHP-FPM

Ejemplo de bloque `server` (`/etc/nginx/sites-available/intranet.conf`):

```nginx
server {
    listen 80;
    server_name intranet.asir.local;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name intranet.asir.local;
    root /var/www/intranet/public;
    index index.php index.html;

    ssl_certificate     /etc/ssl/certs/intranet.crt;
    ssl_certificate_key /etc/ssl/private/intranet.key;
    ssl_protocols       TLSv1.2 TLSv1.3;

    server_tokens off;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/run/php/php-fpm.sock;
    }

    location ~ /\. {
        deny all;
    }
}
```

Validación y recarga en Nginx:

```bash
sudo ln -s /etc/nginx/sites-available/intranet.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### 3.3. Directivas esenciales de `php.ini`

| Directiva | Desarrollo | Producción | Motivo |
| :--- | :---: | :---: | :--- |
| `display_errors` | `On` | **`Off`** | Evitar filtrar rutas internas y consultas al visitante |
| `log_errors` | `On` | **`On`** | Registrar incidencias en el log del servidor |
| `expose_php` | `Off` | **`Off`** | No divulgar la versión exacta en la cabecera `X-Powered-By` |
| `memory_limit` | `256M` | `256M`–`512M` | Ajustar según aplicación (WordPress, Moodle, Nextcloud) |
| `upload_max_filesize` / `post_max_size` | `32M` / `40M` | Según política | Controlar subidas de archivos y evitar agotamiento de disco |
| `opcache.enable` | `1` | **`1`** | Cachear *bytecode* compilado en RAM para máximo rendimiento |
| `date.timezone` | `Europe/Madrid` | `Europe/Madrid` | Consistencia en logs, sesiones y fechas de base de datos |

---

## 4. Servidor de bases de datos (MariaDB 12 LTS) y acceso seguro

Tras instalar `mariadb-server`, el endurecimiento inicial (`mariadb-secure-installation`) y la creación de una cuenta dedicada por aplicación son obligatorios:

```sql
CREATE DATABASE app_inventario
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE USER 'inv_user'@'localhost' IDENTIFIED BY 'ClaveSegura#2026!';
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, INDEX
  ON app_inventario.* TO 'inv_user'@'localhost';
FLUSH PRIVILEGES;
```

!!! warning "Principio de mínimo privilegio en SGBD"
    - **Nunca** utilices el usuario `root` desde una aplicación web ni dejes contraseñas vacías.
    - En servidores dedicados, asegura que `bind-address = 127.0.0.1` (o la IP de la red interna privada) en `/etc/mysql/mariadb.conf.d/50-server.cnf` para que el puerto `3306` no sea accesible desde Internet.

---

## 5. Seguridad en los accesos al servidor web

Antes de publicar una aplicación web en intranet o Internet, aplica esta lista de comprobación mínima:

1. **Cifrado en tránsito (HTTPS/TLS):** utilizar certificados válidos (Let's Encrypt con Certbot en producción o `mkcert` / CA interna en laboratorio) con `TLSv1.2` y `TLSv1.3` únicamente, redirigiendo todo HTTP (`80`) a HTTPS (`443`).
2. **Ocultación de información:** `ServerTokens Prod` y `ServerSignature Off` en Apache; `server_tokens off;` en Nginx; `expose_php = Off` en PHP.
3. **Sin listado de directorios:** `Options -Indexes` en Apache (`autoindex off;` por defecto en Nginx).
4. **Bloqueo de ficheros sensibles:** impedir el acceso HTTP a `.env`, `.git`, `.htaccess`, copias `.sql` o `.bak`.
5. **Permisos del sistema de archivos:** propietario distinto de `www-data` para el código (ej. `deploy:www-data`, ficheros `640`/`644`, directorios `750`/`755`) y escritura para `www-data` **solo** en la carpeta de subidas/caché.
6. **Cortafuegos y protección de accesos:** habilitar `ufw` permitiendo únicamente los puertos necesarios (`22`, `80`, `443`) y proteger SSH/paneles frente a fuerza bruta (`fail2ban`).

---

## 6. Plataformas integradas de desarrollo y Docker Compose

Frente a paquetes monolíticos tradicionales (*XAMPP*, *WAMP*) que mezclan dependencias en el sistema anfitrión y difieren del entorno de producción Linux, el estándar actual en **ASIR** es desplegar pilas reproducibles con **Docker y Docker Compose**.

<iframe class="anatomy-embed" src="../../assets/ud01/stack-docker-iaw.html" loading="lazy"></iframe>

Ejemplo completo de `compose.yml` para un entorno LEMP reproducible:

```yaml
services:
  nginx:
    image: nginx:1.30-alpine
    ports:
      - "8080:80"
    volumes:
      - ./src:/var/www/html:ro
      - ./docker/nginx/default.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - php
    networks: [frontend, backend]

  php:
    build: ./docker/php
    volumes:
      - ./src:/var/www/html
    environment:
      DB_HOST: mariadb
      DB_NAME: ${MYSQL_DATABASE}
      DB_USER: ${MYSQL_USER}
      DB_PASS: ${MYSQL_PASSWORD}
    depends_on:
      mariadb:
        condition: service_healthy
    networks: [backend]

  mariadb:
    image: mariadb:12
    environment:
      MARIADB_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD}
      MARIADB_DATABASE: ${MYSQL_DATABASE}
      MARIADB_USER: ${MYSQL_USER}
      MARIADB_PASSWORD: ${MYSQL_PASSWORD}
    volumes:
      - db_data:/var/lib/mysql
    healthcheck:
      test: ["CMD", "healthcheck.sh", "--connect", "--innodb_initialized"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks: [backend]

  adminer:
    image: adminer:latest
    ports:
      - "8081:8080"
    depends_on: [mariadb]
    networks: [frontend, backend]

networks:
  frontend:
  backend:
    internal: true

volumes:
  db_data:
```

Consulta el [Manual de Docker Compose para IAW](../../recursos/manuales/docker-compose-iaw.md) para profundizar en `Dockerfile`, redes y resolución de problemas.

---

## 7. Documentación de procedimientos de implantación

Todo administrador de sistemas debe dejar documentado cualquier despliegue en un `README.md` versionado en Git que incluya:

- **Diagrama o tabla de arquitectura** (servicios, versiones exactas, puertos y redes).
- **Requisitos previos y variables de entorno** (adjuntando siempre un `.env.example` sin contraseñas reales).
- **Pasos de instalación y comandos de verificación** (`nginx -t`, `curl -I`, `docker compose ps`, consultas de prueba).
- **Ubicación de logs y solución de errores frecuentes** (errores `502 Bad Gateway`, permisos `403`, fallos de conexión BD).

---

## 8. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Análisis de pilas LAMP/LEMP y procesamiento cliente-servidor | `CE1a`, `CE1b`, `CE1d` | [Ir a Act. 1](../../ejercicios/ud01.md#act-1-pilas-lamp-lemp) |
| **Act. 2** | Despliegue de sitios virtuales con Apache 2.4 y PHP-FPM | `CE1c`, `CE1e` | [Ir a Act. 2](../../ejercicios/ud01.md#act-2-apache-virtualhosts) |
| **Act. 3** | Configuración de Nginx + PHP-FPM y ajuste de `php.ini` | `CE1b`, `CE1c`, `CE1e` | [Ir a Act. 3](../../ejercicios/ud01.md#act-3-nginx-php-fpm) |
| **Act. 4** | Instalación de MariaDB, usuario dedicado y prueba de conexión | `CE1c`, `CE1f` | [Ir a Act. 4](../../ejercicios/ud01.md#act-4-mariadb-usuario-seguro) |
| **Act. 5** | Endurecimiento HTTPS/TLS, cabeceras de seguridad y permisos | `CE1g` | [Ir a Act. 5](../../ejercicios/ud01.md#act-5-https-endurecimiento) |
| **Act. 6** | Pila LEMP reproducible con Docker Compose y redes aisladas | `CE1h` | [Ir a Act. 6](../../ejercicios/ud01.md#act-6-stack-docker-compose) |
| **Act. 7** | Documentación técnica de despliegue en repositorio Git | `CE1i` | [Ir a Act. 7](../../ejercicios/ud01.md#act-7-documentacion-despliegue) |

---

## 9. Recursos y lecturas complementarias

- [Apache HTTP Server 2.4 — Documentación oficial](https://httpd.apache.org/docs/2.4/)
- [Nginx — Documentación oficial y guías de administración](https://nginx.org/en/docs/)
- [PHP Manual — Instalación y configuración de PHP-FPM](https://www.php.net/manual/es/install.fpm.php)
- [Docker Docs — Referencia de Docker Compose](https://docs.docker.com/compose/)
- [Manual de HTTPS, certificados TLS y seguridad web](../../recursos/manuales/https-certificados-seguridad.md)
