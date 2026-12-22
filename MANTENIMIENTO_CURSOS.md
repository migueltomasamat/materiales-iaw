# Guía de mantenimiento anual (curso a curso)

Este documento recopila los elementos del repositorio que **cambian de un curso escolar a otro** (versiones del *stack*, imágenes Docker, repositorios de clase y fechas) para actualizar el módulo sin dejar referencias obsoletas.

---

## 1. Variables del curso actual (`2026-2027`)

| Variable | Valor actual | Dónde aparece / qué revisar al cambiar de curso |
| :--- | :--- | :--- |
| **Curso escolar** | `2026-2027` | `docs/index.md`, `docs/guia/index.md`, enlaces a repositorios de clase |
| **Stack principal (lenguaje / framework)** | `Apache 2.4, Nginx 1.30, PHP 8.5/8.6 (PHP-FPM + PDO), MariaDB 12 LTS, WordPress 7.2, Moodle 5.3 LTS, Nextcloud 35 + Collabora Online, Docker Compose` | `docs/temario/ud*/index.md`, `docs/ejercicios/ud*.md`, `docs/assets/ud*/*.html` |
| **Imágenes Docker / BD** | `php:8.5-fpm, nginx:1.30-alpine, httpd:2.4, mariadb:12, wordpress:latest, nextcloud:35-apache, collabora/code` | `docs/temario/`, plantillas descargables y manuales |
| **Repositorios de clase (GitHub)** | `Prácticas de despliegue, administración de CMS, ofimática web y guiones PHP en contenedores Docker` | `docs/temario/`, `docs/ejercicios/`, `docs/recursos/repositorios.md` |
| **Versión de Zensical** | `uvx zensical` | `.github/workflows/docs.yml` y `zensical.toml` |

---

## 2. Checklist para renovar el repositorio al inicio de curso

1. Auditar versiones e imágenes antiguas en `docs/`.
2. Actualizar de forma sincronizada temario, plantillas descargables y figuras interactivas.
3. Revisar los repositorios de clase del nuevo curso y adaptar ejemplos y boletines.
4. Ejecutar el auditor de la skill y verificar `uvx zensical build --clean` (`No issues found`) antes de hacer `push` a `main`.
