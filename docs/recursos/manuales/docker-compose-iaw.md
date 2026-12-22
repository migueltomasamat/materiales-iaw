---
hide:
  - navigation
---

# Docker y Docker Compose para IAW

Guía práctica de referencia para desplegar, depurar y mantener servicios web reproducibles durante todo el módulo de **Implantación de Aplicaciones Web (2.º ASIR)**.

## 1. Principios clave para despliegues ASIR

1. **Un proceso principal por contenedor:** separa Nginx/Apache, PHP-FPM, MariaDB y Redis en servicios distintos.
2. **Aislamiento de red:** define una red `backend` con `internal: true` para que las bases de datos y PHP-FPM nunca queden expuestos al anfitrión ni a Internet.
3. **Persistencia explícita:** los contenedores se destruyen y recrean al actualizar versiones; guarda siempre `/var/lib/mysql`, `wp-content/` y `data/` en **volúmenes nombrados**.
4. **Orden de arranque fiable:** utiliza `healthcheck` en MariaDB y `depends_on: { condition: service_healthy }` en el contenedor de aplicación.

## 2. Comandos imprescindibles de operación y diagnóstico

| Tarea | Comando Docker Compose v2 |
| :--- | :--- |
| Levantar servicios en segundo plano | `docker compose up -d` |
| Reconstruir imágenes tras editar `Dockerfile` | `docker compose up -d --build` |
| Ver estado y *healthchecks* | `docker compose ps` |
| Seguir logs en tiempo real de un servicio | `docker compose logs -f --tail=100 nginx` |
| Ejecutar shell interactivo dentro de un servicio | `docker compose exec php sh` |
| Ejecutar consulta SQL o volcado desde host | `docker compose exec -T mariadb mariadb-dump -u root -p"$PASS" bd > backup.sql` |
| Reiniciar un único servicio tras cambiar config | `docker compose restart nginx` |
| Detener conservando datos (volúmenes intactos) | `docker compose down` |
| Detener **y borrar volúmenes** (entorno limpio) | `docker compose down -v` |

## 3. Resolución rápida de incidencias frecuentes

- **`502 Bad Gateway` en Nginx:** PHP-FPM aún no arrancó o el nombre del servicio/puerto en `fastcgi_pass php:9000;` no coincide con `compose.yml`. Comprueba `docker compose logs php`.
- **Error de permisos al subir imágenes (`wp-content/uploads`):** el usuario interno `www-data` (UID `33` en Debian / `82` en Alpine) no tiene permiso de escritura sobre el volumen montado.
- **No conecta a MariaDB usando `localhost`:** dentro de un contenedor, `localhost` apunta al propio contenedor PHP, no al contenedor `mariadb`. Utiliza siempre el **nombre del servicio** (`DB_HOST=mariadb`).

---

[:lucide-arrow-left: Volver a Manuales adicionales](index.md)
