---
hide:
  - navigation
---

# RA2. Implanta gestores de contenidos seleccionándolos y estableciendo la configuración de sus parámetros.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA2` |
| **Peso en el módulo** | **15 %** |
| **Unidad didáctica asociada** | [UD2. Implantación de gestores de contenidos (CMS)](../../temario/ud02/index.md) |
| **Boletín de prácticas** | [Boletín UD2](../../ejercicios/ud02.md) |
| **Número de criterios** | 8 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE2a** | Se ha valorado el uso y utilidad de los gestores de contenidos (CMS). | 8 % | 1,20 % |
| **CE2b** | Se han analizado las características de los gestores de contenidos más relevantes. | 10 % | 1,50 % |
| **CE2c** | Se han seleccionado los gestores de contenidos en función de los requerimientos. | 10 % | 1,50 % |
| **CE2d** | Se han instalado los servidores y componentes software requeridos por el gestor de contenidos. | 14 % | 2,10 % |
| **CE2e** | Se han realizado las configuraciones oportunas sobre el servidor de aplicaciones para la implantación del gestor. | 14 % | 2,10 % |
| **CE2f** | Se ha instalado el gestor de contenidos. | 18 % | 2,70 % |
| **CE2g** | Se han establecido los parámetros de configuración iniciales. | 14 % | 2,10 % |
| **CE2h** | Se han verificado el funcionamiento y los accesos al gestor. | 12 % | 1,80 % |
| **Total** | **8 criterios de evaluación** | **100 %** | **15,00 %** |

---

## Rúbrica de evaluación (UD2 · Implantación de CMS)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al análisis, selección, despliegue y verificación de CMS (**WordPress**, **Moodle**, **Drupal** y alternativas) trabajados en el [Boletín UD2](../../ejercicios/ud02.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE2a** *(8 %)*<br>Utilidad de los CMS | Desconoce qué aporta un CMS frente a HTML estático. | Define un CMS de manera vaga sin señalar separación de contenido y diseño. | Valora correctamente la separación contenido/diseño, flujo editorial, extensibilidad y reducción de tiempos. | Contrasta ventajas e inconvenientes (mantenimiento, superficie de ataque, rendimiento) frente a desarrollo a medida. | Evalúa también arquitecturas *Headless CMS* y generadores estáticos frente a CMS tradicionales. |
| **CE2b** *(10 %)*<br>Análisis de CMS relevantes | Solo menciona un CMS sin conocer sus características. | Nombra varios CMS sin diferenciar su especialidad ni requisitos. | Analiza WordPress, Drupal, Joomla, Moodle y PrestaShop según arquitectura, licencia, comunidad y tipo de proyecto. | Compara requisitos técnicos (PHP, BD, extensiones, recursos), ecosistema y modelo de seguridad de cada uno. | Elabora una matriz técnica rigurosa con criterios ponderados de licencia, escalabilidad, soporte LTS y coste total. |
| **CE2c** *(10 %)*<br>Selección según requisitos | Elige un CMS al azar sin atender al caso planteado. | Justifica la elección solo por popularidad. | Selecciona el CMS adecuado para cada escenario (web corporativa, aula virtual, comercio electrónico, portal institucional). | Argumenta la elección cruzando requisitos funcionales, técnicos, presupuesto y curva de aprendizaje. | Propone una recomendación profesional acompañada de alternativas descartadas y análisis de riesgos. |
| **CE2d** *(14 %)*<br>Servidores y dependencias | Falta el SGBD o extensiones PHP críticas impidiendo instalar. | Instala dependencias de forma incompleta provocando avisos en el instalador. | Prepara servidor web, BD `utf8mb4` con usuario dedicado y todas las extensiones PHP requeridas por el CMS. | Ajusta `php.ini` (`max_input_vars`, `upload_max_filesize`, `memory_limit`) y permisos de directorios (`wp-content` / `moodledata`). | Despliega toda la infraestructura de requisitos de forma reproducible con Docker Compose y validación previa de dependencias. |
| **CE2e** *(14 %)*<br>Configuración del servidor | Deja el CMS en subcarpeta sin reescritura ni *VirtualHost*. | Configura un sitio básico pero fallan las URLs amigables o HTTPS. | Configura *VirtualHost*/*server block*, `mod_rewrite` / `try_files`, certificado TLS y acceso restringido a archivos sensibles. | Bloquea ejecución PHP en `/uploads`, protege `wp-config.php`/`xmlrpc.php` y configura *cron* del sistema. | Despliega tras proxy inverso HTTPS con cabeceras de seguridad y configuración afinada para producción. |
| **CE2f** *(18 %)*<br>Instalación del gestor | No completa la instalación del CMS. | Instala el CMS con errores parciales o credenciales por defecto (`admin`). | Completa limpiamente la instalación del CMS (asistente web o **WP-CLI**) con prefijo personalizado y usuario seguro. | Automatiza la instalación con scripts/WP-CLI o Docker Compose dejando el servicio reproducible desde cero. | Implanta más de un CMS (p. ej. WordPress y Moodle) completamente funcionales en sitios virtuales diferenciados. |
| **CE2g** *(14 %)*<br>Parámetros iniciales | Mantiene parámetros por defecto (idioma inglés, zona horaria UTC, URLs con `?p=1`). | Configura solo título e idioma. | Configura idioma, zona horaria, URLs amigables (*permalinks*), correo/SMTP, privacidad y claves *salt*. | Elimina contenido de ejemplo, configura páginas de inicio/políticas, límites de revisiones y deshabilita el editor de archivos en panel. | Aplica una *checklist* completa de posinstalación y endurecimiento inicial documentando cada directiva modificada. |
| **CE2h** *(12 %)*<br>Verificación de accesos | No comprueba el funcionamiento tras instalar. | Solo verifica que carga la portada principal. | Verifica portada, panel de administración, rutas amigables, subida de archivos, HTTPS y estado de salud del sitio. | Revisa logs de acceso/error, pruebas con `curl -I` y comprobación de permisos de sistema de archivos. | Entrega informe completo de verificación funcional, de seguridad y de estado de salud del CMS sin advertencias críticas. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
