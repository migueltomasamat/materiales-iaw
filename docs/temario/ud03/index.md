---
hide:
  - navigation
---

# UD3. Administración, mantenimiento y rendimiento de CMS

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA3. Administra gestores de contenidos adaptándolos a los requerimientos y garantizando la integridad de la información.](../../guia/resultados-aprendizaje/ra3.md) |
| **Peso en el módulo** | **15 %** (`CE3a`–`CE3g`) |
| **Temas clave** | Perfiles y privilegios, gestión segura de plugins e idiomas, temas, contenidos estructurados, backups 3-2-1, restauración verificada y optimización de rendimiento |
| **Boletín práctico** | [Boletín UD3 — Actividades y casos prácticos](../../ejercicios/ud03.md) |

---

## 1. Gestión de usuarios, roles y principio de mínimo privilegio

En un portal corporativo o educativo en producción **no todos los usuarios pueden ser administradores**. La administración responsable de un CMS asigna a cada persona el **rol mínimo imprescindible** para su función, reduciendo el impacto de errores humanos o robo de credenciales.

| Rol en WordPress | Capacidades principales | Perfil humano típico |
| :--- | :--- | :--- |
| **Administrador** | Control total: plugins, temas, usuarios, actualizaciones y ajustes | Equipo técnico ASIR (1–2 cuentas con **2FA obligatorio**) |
| **Editor** | Publicar, editar y borrar entradas/páginas propias y de otros usuarios | Responsable de comunicación / jefatura de redacción |
| **Autor** | Crear, publicar y gestionar únicamente sus propias entradas y medios | Redactor habitual o docente con autonomía |
| **Colaborador** | Redactar borradores y enviarlos a revisión (no puede publicar ni subir ficheros) | Redactor externo o alumno en prácticas |
| **Suscriptor** | Solo gestionar su perfil y leer contenidos restringidos | Usuario registrado del portal |

!!! tip "Buenas prácticas en gestión de cuentas"
    - Utiliza una cuenta con rol **Editor** o **Autor** para publicar contenido habitual y reserva la cuenta **Administrador** únicamente para tareas de sistema.
    - Activa **autenticación en dos pasos (2FA/TOTP)** y limitación de intentos de inicio de sesión para todos los perfiles con capacidad de publicación o administración.

---

## 2. Gestión de componentes: plugins, módulos, idiomas y temas

### 2.1. Criterios de auditoría antes de instalar un plugin o módulo

Más del 80 % de los incidentes de seguridad en CMS se originan en **complementos de terceros vulnerables o abandonados**. Antes de instalar cualquier componente:

1. **Procedencia oficial:** instalar solo desde el repositorio oficial (`wordpress.org/plugins`, `moodle.org/plugins`) o distribuidor auditado; **jamás** usar plugins piratas (*nulled*).
2. **Mantenimiento activo:** comprobar fecha de última actualización, compatibilidad con la versión actual del CMS y de PHP, e incidencias conocidas en bases de datos CVE (p. ej. WPScan / Patchstack).
3. **Política de limpieza:** desinstalar por completo los plugins y temas inactivos (un plugin desactivado sigue ocupando código ejecutable en disco). Conservar únicamente el tema activo y **un único tema oficial** de respaldo.
4. **Paquetes de idioma:** instalar y actualizar traducciones de núcleo y complementos (con WP-CLI: `wp language core install es_ES && wp language plugin update --all`).

### 2.2. Temas, plantillas y publicación estructurada

- **Temas modernos (*Block Themes* / responsivos):** permiten definir menús, cabeceras, pies de página, paleta corporativa y tipografías **locales** (evitando cargas externas innecesarias que afecten a privacidad y velocidad).
- **Contenido estructurado:** diferenciar **páginas estáticas** (jerárquicas: *Contacto*, *Quiénes somos*, *Aviso legal*) de **entradas periódicas** (cronológicas, clasificadas con **categorías** jerárquicas y **etiquetas** transversales).
- **Optimización multimedia:** subir imágenes redimensionadas y en formatos modernos (**WebP** o **AVIF**), incluyendo siempre texto alternativo (`alt`) para accesibilidad y SEO.

---

## 3. Copias de seguridad (Backup 3-2-1) y restauración verificada

La integridad de la información es la primera responsabilidad del administrador de sistemas. Como vimos en la UD2, un CMS requiere respaldar de forma sincronizada **dos elementos**:

1. **Base de datos relacional** (mediante volcado consistente con `mariadb-dump --single-transaction`).
2. **Ficheros de aplicación y medios** (`wp-content/`, `wp-config.php` o `moodledata/` + `config.php`).

<iframe class="anatomy-embed" src="../../assets/ud03/estrategia-backup-321.html" loading="lazy"></iframe>

### Métricas clave en un plan de continuidad

| Indicador | Significado | Ejemplo en un portal educativo |
| :--- | :--- | :--- |
| **RPO (*Recovery Point Objective*)** | Cantidad máxima de datos que la organización tolera perder (tiempo desde el último backup) | `24 h` con copia diaria nocturna (`1 h` si hay respaldos horarios de BD) |
| **RTO (*Recovery Time Objective*)** | Tiempo máximo admisible hasta devolver el servicio operativo tras un desastre | `< 30 min` si el procedimiento de restauración está automatizado y ensayado |

### Script automatizado de copia de seguridad con retención e integridad

```bash
#!/usr/bin/env bash
set -euo pipefail

FECHA="$(date +%F_%H-%M)"
DEST="/var/backups/cms/$FECHA"
WEB_ROOT="/var/www/portal"
DB_NAME="cms_portal"
mkdir -p "$DEST"

# 1. Volcado consistente de MariaDB (credenciales en ~/.my.cnf con permisos 600)
mariadb-dump --single-transaction --routines --triggers "$DB_NAME" \
  | gzip -9 > "$DEST/db_${DB_NAME}.sql.gz"

# 2. Empaquetado de ficheros dinámicos y configuración
tar -czf "$DEST/files_portal.tar.gz" -C "$WEB_ROOT" wp-content wp-config.php

# 3. Huellas de integridad SHA-256
(cd "$DEST" && sha256sum * > SHA256SUMS)

# 4. Retención: conservar únicamente los últimos 14 días en disco local
find /var/backups/cms -mindepth 1 -maxdepth 1 -type d -mtime +14 -exec rm -rf {} +
```

!!! warning "La regla de oro de la restauración"
    Una copia de seguridad **no existe** hasta que has ejecutado y verificado una restauración completa en un entorno limpio. Al restaurar en otro dominio o entorno de pruebas (*staging*), recuerda actualizar las URLs serializadas en la base de datos usando `wp search-replace "https://prod.ejemplo.es" "https://staging.ejemplo.es"` (nunca con `sed` sobre el `.sql`, porque corrompe las longitudes de arrays serializados de PHP).

---

## 4. Verificación y optimización del rendimiento

Un CMS sin optimizar puede pasar de responder en `20 ms` a colapsar con unas pocas decenas de visitas simultáneas. En ASIR abordamos el rendimiento por **capas medibles**:

<iframe class="anatomy-embed" src="../../assets/ud03/capas-cache-rendimiento.html" loading="lazy"></iframe>

### 4.1. Medidas técnicas por capa

1. **Capa de red y servidor web:** activar **HTTP/2** (o HTTP/3), compresión **Brotli / Gzip**, y cabeceras `Cache-Control` largas para recursos estáticos (`.css`, `.js`, `.webp`, `.woff2`).
2. **Capa PHP:** habilitar **OPcache** (`opcache.memory_consumption=128`, `opcache.max_accelerated_files=10000`) y dimensionar adecuadamente el *pool* de **PHP-FPM** según la RAM disponible.
3. **Capa de caché de objetos:** conectar **Redis** (o Valkey/Memcached) para almacenar en memoria opciones repetitivas, consultas frecuentes y sesiones.
4. **Capa de caché de página:** habilitar **Nginx FastCGI Cache** o un plugin de caché de página estática para visitantes anónimos, saltando la caché para usuarios autenticados o carritos de compra.
5. **Base de datos y medios:** revisar filas `autoload='yes'` excesivas en `wp_options`, limpiar revisiones antiguas y servir imágenes en WebP/AVIF con `loading="lazy"`.

### 4.2. Herramientas de medición y *benchmarking*

Antes y después de aplicar cada optimización, mide objetivamente con herramientas reproducibles:

```bash
# Prueba de carga HTTP con ApacheBench (500 peticiones, 20 concurrentes)
ab -n 500 -c 20 https://portal.asir.local/

# Prueba moderna multihilo con wrk (30 segundos, 4 hilos, 50 conexiones)
wrk -t4 -c50 -d30s https://portal.asir.local/

# Inspección de tiempos detallados (DNS, TLS, TTFB, total) con curl
curl -o /dev/null -s -w "TLS: %{time_appconnect}s | TTFB: %{time_starttransfer}s | Total: %{time_total}s\n" \
  https://portal.asir.local/
```

En el navegador, complementa las pruebas de servidor con **Chrome DevTools (Network + Lighthouse)** comprobando *Core Web Vitals* (`LCP`, `CLS`, `INP`).

---

## 5. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Configuración de perfiles, mínimo privilegio y 2FA | `CE3a` | [Ir a Act. 1](../../ejercicios/ud03.md#act-1-roles-minimo-privilegio) |
| **Act. 2** | Auditoría e instalación de plugins y paquetes de idioma | `CE3b` | [Ir a Act. 2](../../ejercicios/ud03.md#act-2-plugins-idiomas-seguridad) |
| **Act. 3** | Instalación y adaptación de tema corporativo y menús | `CE3c` | [Ir a Act. 3](../../ejercicios/ud03.md#act-3-temas-apariencia-menus) |
| **Act. 4** | Publicación de contenidos estructurados y flujo editorial | `CE3d` | [Ir a Act. 4](../../ejercicios/ud03.md#act-4-publicacion-contenidos-estructurados) |
| **Act. 5** | Planificación y script automatizado de backups 3-2-1 con `cron` | `CE3e` | [Ir a Act. 5](../../ejercicios/ud03.md#act-5-plan-backup-321-cron) |
| **Act. 6** | Simulacro de incidente y restauración íntegra verificada | `CE3f` | [Ir a Act. 6](../../ejercicios/ud03.md#act-6-simulacro-restauracion-verificada) |
| **Act. 7** | Medición de rendimiento antes/después con OPcache, Redis y `ab`/`wrk` | `CE3g` | [Ir a Act. 7](../../ejercicios/ud03.md#act-7-auditoria-cache-rendimiento) |

---

## 6. Recursos y lecturas complementarias

- [WordPress — Roles and Capabilities](https://wordpress.org/documentation/article/roles-and-capabilities/)
- [WordPress — Optimization & Performance Handbook](https://developer.wordpress.org/advanced-administration/performance/optimization/)
- [MariaDB — Documentación oficial de `mariadb-dump`](https://mariadb.com/kb/en/mariadb-dump/)
- [web.dev — Core Web Vitals y optimización web](https://web.dev/articles/vitals)
