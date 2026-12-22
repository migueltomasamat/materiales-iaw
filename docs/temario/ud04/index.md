---
hide:
  - navigation
---

# UD4. Aplicaciones de ofimática web y trabajo colaborativo

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA4. Gestiona aplicaciones de ofimática Web integrando funcionalidades y asegurando el acceso a la información.](../../guia/resultados-aprendizaje/ra4.md) |
| **Peso en el módulo** | **10 %** (`CE4a`–`CE4g`) |
| **Temas clave** | Ofimática web SaaS vs. *self-hosted*, Nextcloud Hub + Collabora Online / ONLYOFFICE (WOPI), infraestructura, cuotas, usuarios, grupos, 2FA, trabajo cooperativo y documentación |
| **Boletín práctico** | [Boletín UD4 — Actividades y casos prácticos](../../ejercicios/ud04.md) |

---

## 1. Utilidad y características de la ofimática web

Las **aplicaciones de ofimática web** permiten crear, editar, almacenar y compartir documentos de texto, hojas de cálculo, presentaciones, calendarios y archivos desde cualquier navegador moderno, sin instalar licencias de escritorio en cada puesto.

### Ventajas operativas y riesgos a evaluar

- **Ubicuidad e independencia de plataforma:** acceso desde Windows, Linux, macOS o dispositivos móviles mediante navegador o sincronización **WebDAV**.
- **Colaboración en tiempo real:** edición simultánea de un mismo documento con cursores compartidos, comentarios, menciones y **control automático de versiones** (fin de los archivos `Informe_final_v3_definitivo.docx`).
- **Mantenimiento centralizado:** las actualizaciones de seguridad se despliegan en un único servidor en lugar de cientos de estaciones cliente.
- **Soberanía digital y RGPD:** frente a servicios *SaaS* de terceros ubicados fuera del control directo de la entidad, las soluciones **autoalojadas (*self-hosted*)** permiten conservar el 100 % de los datos corporativos en infraestructura propia o europea, cumpliendo políticas estrictas de protección de datos.

---

## 2. Selección de plataformas de ofimática web

| Plataforma | Modelo | Suite ofimática integrada | Formatos nativos | Perfil recomendado |
| :--- | :---: | :--- | :--- | :--- |
| **Nextcloud Hub (35) + Collabora Online (CODE)** | *Self-hosted* (AGPLv3 / MPL) | LibreOffice Online vía protocolo **WOPI** | `ODF` (`.odt`, `.ods`, `.odp`) + `OOXML` | Administraciones públicas, centros educativos, pymes con exigencia RGPD |
| **Nextcloud + ONLYOFFICE Docs** | *Self-hosted* (AGPLv3) | Motor propio compatible con OOXML | `OOXML` (`.docx`, `.xlsx`, `.pptx`) | Entornos con alta dependencia de fidelidad visual con Microsoft Office |
| **Google Workspace** | *SaaS* propietario | Google Docs, Sheets, Slides | Formato propio + exportación | Organizaciones que delegan por completo infraestructura y alta disponibilidad |
| **Microsoft 365** | *SaaS* propietario | Word, Excel, PowerPoint Web + Teams | `OOXML` | Empresas integradas en ecosistema Entra ID / Active Directory y Windows |
| **CryptPad / OwnCloud Infinite Scale** | *Self-hosted* | Edición cifrada de extremo a extremo / WOPI | `ODF` / `OOXML` | Proyectos con requisitos extremos de cifrado o microservicios en Go |

---

## 3. Infraestructura necesaria y arquitectura WOPI

Desplegar una suite colaborativa autoalojada requiere planificar cuidadosamente el hardware, el almacenamiento y la red:

- **Dimensionamiento orientativo (30–50 usuarios activos):** mínimo `4 vCPU`, `8 GB RAM` (el motor ofimático Collabora/ONLYOFFICE consume memoria por documento abierto en tiempo real), SSD rápido para base de datos/Redis y volumen independiente con copias de seguridad para el directorio de datos (`/var/www/html/data`).
- **Servicios complementarios obligatorios:**
  - **Proxy inverso HTTPS** (Nginx o Caddy) con soporte de **WebSockets** (`Upgrade` / `Connection`) para la edición simultánea.
  - **SGBD dedicado** (MariaDB 12 o PostgreSQL 17) y **Redis** para bloqueos transaccionales de archivos (*file locking*) y caché de memoria.
  - **Tareas en segundo plano (`cron`):** imprescindible en Nextcloud cada 5 minutos para limpieza de versiones, notificaciones y vistas previas.

<iframe class="anatomy-embed" src="../../assets/ud04/arquitectura-ofimatica-web.html" loading="lazy"></iframe>

---

## 4. Implantación reproducible de Nextcloud + Collabora Online

Ejemplo de pila lista para laboratorio en **Docker Compose** (detrás de un proxy inverso HTTPS):

```yaml
services:
  nextcloud:
    image: nextcloud:35-apache
    ports:
      - "8080:80"
    environment:
      MYSQL_HOST: db
      MYSQL_DATABASE: ${NC_DB_NAME}
      MYSQL_USER: ${NC_DB_USER}
      MYSQL_PASSWORD: ${NC_DB_PASS}
      REDIS_HOST: redis
      NEXTCLOUD_ADMIN_USER: ${NC_ADMIN_USER}
      NEXTCLOUD_ADMIN_PASSWORD: ${NC_ADMIN_PASS}
      NEXTCLOUD_TRUSTED_DOMAINS: "cloud.asir.local localhost"
      PHP_MEMORY_LIMIT: 512M
      PHP_UPLOAD_LIMIT: 512M
    volumes:
      - nc_html:/var/www/html
      - nc_data:/var/www/html/data
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_started
    networks: [frontend, backend]

  collabora:
    image: collabora/code:latest
    ports:
      - "9980:9980"
    environment:
      aliasgroup1: "https://cloud.asir.local:443"
      extra_params: "--o:ssl.enable=false --o:ssl.termination=true"
    cap_add:
      - MKNOD
    networks: [frontend, backend]

  db:
    image: mariadb:12
    command: --transaction-isolation=READ-COMMITTED --binlog-format=ROW
    environment:
      MARIADB_ROOT_PASSWORD: ${DB_ROOT_PASS}
      MARIADB_DATABASE: ${NC_DB_NAME}
      MARIADB_USER: ${NC_DB_USER}
      MARIADB_PASSWORD: ${NC_DB_PASS}
    volumes:
      - nc_db:/var/lib/mysql
    healthcheck:
      test: ["CMD", "healthcheck.sh", "--connect", "--innodb_initialized"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks: [backend]

  redis:
    image: redis:7-alpine
    networks: [backend]

networks:
  frontend:
  backend:
    internal: true

volumes:
  nc_html:
  nc_data:
  nc_db:
```

### Integración y mantenimiento con `occ`

La herramienta CLI oficial **`occ`** (*OwnCloud/Nextcloud Console*) permite administrar la instancia desde terminal de forma automatizada:

```bash
# Instalar y activar la app Nextcloud Office (richdocuments)
docker compose exec -u www-data nextcloud php occ app:install richdocuments
docker compose exec -u www-data nextcloud php occ config:app:set richdocuments wopi_url --value="https://office.asir.local"

# Comprobar estado del sistema y añadir índices faltantes
docker compose exec -u www-data nextcloud php occ status
docker compose exec -u www-data nextcloud php occ db:add-missing-indices
```

---

## 5. Usuarios, grupos, control de acceso y trabajo cooperativo

Una vez operativa la suite ofimática, la explotación segura se apoya en cinco pilares:

1. **Grupos departamentales y carpetas de equipo (*Group Folders*):** centralizar la documentación por departamento evitando que los archivos clave dependan de la cuenta personal de un empleado.
2. **Cuotas de almacenamiento:** asignar límites realistas por perfil para impedir que un usuario agote el espacio del volumen compartido.
3. **Autenticación robusta:** política de contraseñas fuertes, **2FA (TOTP)** obligatorio para administradores y docentes, y preparación para federación **LDAP / OpenID Connect (Keycloak)** en organizaciones medianas.
4. **Políticas de compartición externa:** exigir fecha de caducidad, contraseña y permisos mínimos (*Solo lectura* o *Buzón de subida / File Drop*) en cualquier enlace público.
5. **Trabajo cooperativo real:** edición simultánea, control de cambios y comentarios, restauración de versiones anteriores ante errores y recuperación desde la papelera.

<iframe class="anatomy-embed" src="../../assets/ud04/control-acceso-colaboracion.html" loading="lazy"></iframe>

---

## 6. Documentación de uso y explotación

Implantar una herramienta colaborativa solo tiene éxito si los usuarios saben utilizarla de forma segura y el equipo de sistemas puede mantenerla. Toda implantación debe entregarse con dos documentos:

- **Guía rápida de usuario final:** acceso web y 2FA, creación/edición colaborativa de documentos, compartición segura con caducidad, restauración de versiones y configuración del cliente de sincronización.
- **Manual técnico de explotación:** arquitectura y diagrama de red, ubicación de volúmenes, comandos `occ` habituales, procedimiento de copias de seguridad (BD + `config.php` + `data/`) y verificación tras actualizaciones.

---

## 7. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Evaluación comparativa SaaS frente a ofimática web *self-hosted* | `CE4a`, `CE4b` | [Ir a Act. 1](../../ejercicios/ud04.md#act-1-saas-vs-selfhosted) |
| **Act. 2** | Dimensionamiento y preparación de infraestructura (BD, Redis y TLS) | `CE4c` | [Ir a Act. 2](../../ejercicios/ud04.md#act-2-infraestructura-nextcloud) |
| **Act. 3** | Implantación de Nextcloud + Collabora Online vía protocolo WOPI | `CE4c`, `CE4d` | [Ir a Act. 3](../../ejercicios/ud04.md#act-3-despliegue-nextcloud-collabora) |
| **Act. 4** | Gestión de usuarios, grupos, cuotas, 2FA y políticas de compartición | `CE4e` | [Ir a Act. 4](../../ejercicios/ud04.md#act-4-usuarios-grupos-cuotas-2fa) |
| **Act. 5** | Práctica de edición cooperativa simultánea, versiones y *File Drop* | `CE4f` | [Ir a Act. 5](../../ejercicios/ud04.md#act-5-trabajo-cooperativo-versiones) |
| **Act. 6** | Elaboración de guía de usuario y manual de explotación del servicio | `CE4g` | [Ir a Act. 6](../../ejercicios/ud04.md#act-6-manual-usuario-administracion) |

---

## 8. Recursos y lecturas complementarias

- [Nextcloud — Administration Manual oficial](https://docs.nextcloud.com/server/latest/admin_manual/)
- [Collabora Online (CODE) — Guía de integración con Nextcloud](https://sdk.collaboraonline.com/docs/installation/index.html)
- [ONLYOFFICE Docs — Documentación para integración Docker y WOPI](https://helpcenter.onlyoffice.com/installation/docs-community-install-docker.aspx)
- [INCIBE — Guías de seguridad para servicios en la nube y teletrabajo](https://www.incibe.es/empresas)
