---
hide:
  - navigation
---

# RA1. Prepara el entorno de desarrollo y los servidores de aplicaciones Web instalando e integrando las funcionalidades necesarias.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA1` |
| **Peso en el módulo** | **15 %** |
| **Unidad didáctica asociada** | [UD1. Implantación de arquitecturas y servidores de aplicaciones web](../../temario/ud01/index.md) |
| **Boletín de prácticas** | [Boletín UD1](../../ejercicios/ud01.md) |
| **Número de criterios** | 9 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE1a** | Se ha identificado el software necesario para su funcionamiento. | 8 % | 1,20 % |
| **CE1b** | Se han identificado las diferentes tecnologías empleadas. | 8 % | 1,20 % |
| **CE1c** | Se han instalado y configurado servidores Web y de bases de datos. | 16 % | 2,40 % |
| **CE1d** | Se han reconocido las posibilidades de procesamiento en los entornos cliente y servidor. | 8 % | 1,20 % |
| **CE1e** | Se han añadido y configurado los componentes y módulos necesarios para el procesamiento de código en el servidor. | 14 % | 2,10 % |
| **CE1f** | Se ha instalado y configurado el acceso a bases de datos. | 12 % | 1,80 % |
| **CE1g** | Se ha establecido y verificado la seguridad en los accesos al servidor. | 14 % | 2,10 % |
| **CE1h** | Se han utilizado plataformas integradas orientadas a la prueba y desarrollo de aplicaciones Web. | 12 % | 1,80 % |
| **CE1i** | Se han documentado los procedimientos realizados. | 8 % | 1,20 % |
| **Total** | **9 criterios de evaluación** | **100 %** | **15,00 %** |

---

## Rúbrica de evaluación (UD1 · Arquitecturas y servidores web)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al despliegue, integración, aseguramiento y documentación de pilas **LAMP/LEMP** y entornos **Docker Compose** trabajados en el [Boletín UD1](../../ejercicios/ud01.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE1a** *(8 %)*<br>Software necesario | No identifica los componentes mínimos de una pila web. | Nombra el servidor web pero omite motor de scripts o SGBD. | Identifica servidor web, intérprete de servidor, SGBD y herramientas de administración. | Relaciona cada paquete con sus puertos, demonios, archivos de configuración y logs. | Dimensiona el software completo (incluyendo proxy inverso, caché y TLS) justificando cada elección. |
| **CE1b** *(8 %)*<br>Tecnologías empleadas | Confunde protocolos, servidores y lenguajes. | Reconoce algunas siglas (HTTP, PHP, SQL) con imprecisiones. | Diferencia arquitecturas LAMP, LEMP y contenedores, así como HTTP/HTTPS y FastCGI. | Compara Apache (`mod_php`/MPM event) frente a Nginx + PHP-FPM con criterios técnicos. | Evalúa cuándo elegir cada arquitectura según concurrencia, aislamiento y facilidad de mantenimiento. |
| **CE1c** *(16 %)*<br>Instalación de servidores | No consigue arrancar el servidor web o el SGBD. | Instala paquetes por defecto sin configurar sitios virtuales ni servicios. | Instala y configura correctamente Apache/Nginx con *VirtualHosts*/*server blocks* y MariaDB. | Aplica permisos correctos (`www-data`), separación de logs por sitio y persistencia limpia. | Automatiza despliegues multi-sitio reproducibles con comprobación de sintaxis (`apache2ctl`/`nginx -t`) y *healthchecks*. |
| **CE1d** *(8 %)*<br>Cliente vs. servidor | No distingue qué se ejecuta en el navegador y qué en el servidor. | Diferencia HTML de PHP de forma parcial o confusa. | Distingue procesamiento en cliente (HTML/CSS/JS) y en servidor (PHP/Python/Node) sobre el ciclo HTTP. | Traza peticiones y respuestas reales con DevTools/`curl` identificando cabeceras y códigos de estado. | Analiza arquitecturas híbridas (SSR, SPA, API + proxy inverso) justificando carga y seguridad en cada extremo. |
| **CE1e** *(14 %)*<br>Módulos de procesamiento | El servidor devuelve el código fuente PHP en lugar de ejecutarlo. | Ejecuta PHP pero sin ajustar extensiones ni `php.ini`. | Integra PHP-FPM o módulo de servidor y habilita extensiones necesarias (`pdo_mysql`, `mbstring`, `intl`, `gd`). | Ajusta directivas de `php.ini` (`memory_limit`, `upload_max_filesize`, `opcache`, zona horaria) por entorno. | Optimiza *pools* de PHP-FPM (`pm.max_children`) y deshabilita funciones peligrosas verificándolo con pruebas reales. |
| **CE1f** *(12 %)*<br>Acceso a bases de datos | Usa `root` sin contraseña o no logra conectar a MariaDB. | Crea la base de datos pero con permisos globales excesivos. | Crea base de datos y usuario dedicado con mínimo privilegio y verifica la conexión desde PHP/CLI. | Configura autenticación segura, conjunto de caracteres `utf8mb4` y restricción de acceso por red interna. | Gestiona credenciales exclusivamente mediante variables de entorno/secretos y comprueba conectividad y backups iniciales. |
| **CE1g** *(14 %)*<br>Seguridad en accesos | Mantiene HTTP sin cifrar, listados de directorios y firmas visibles. | Aplica alguna medida aislada sin verificar el resultado. | Habilita **HTTPS/TLS**, desactiva listado de directorios (`Options -Indexes`), oculta versiones y restringe accesos sensibles. | Añade redirección HTTP→HTTPS, cabeceras de seguridad (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`) y cortafuegos. | Verifica el endurecimiento con pruebas reales (`curl -I`, `openssl s_client`) y aislamiento de redes en contenedores. |
| **CE1h** *(12 %)*<br>Plataformas integradas | No utiliza entornos integrados ni contenedores para pruebas. | Levanta un contenedor aislado sin red ni volúmenes persistentes. | Despliega un stack completo (web + PHP-FPM + BD + Adminer/phpMyAdmin) con **Docker Compose**. | Estructura `compose.yml` con `.env`, redes frontend/backend, volúmenes nombrados y `depends_on`. | Construye entornos de desarrollo/producción reproducibles con `Dockerfile` propio, *healthchecks* y perfiles de servicio. |
| **CE1i** *(8 %)*<br>Documentación | No documenta pasos, rutas ni comandos. | Entrega notas incompletas que no permiten reproducir el entorno. | Documenta instalación, rutas de configuración, comandos de verificación y capturas/salidas relevantes. | Incluye diagrama de arquitectura, puertos, variables de entorno (`.env.example`) y resolución de errores frecuentes. | Elabora una guía técnica impecable en Markdown versionada en Git lista para cualquier administrador del equipo. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
