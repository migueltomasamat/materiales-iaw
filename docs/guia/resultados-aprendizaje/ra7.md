---
hide:
  - navigation
---

# RA7. Realiza modificaciones en gestores de contenidos adaptando su apariencia y funcionalidades.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA7` |
| **Peso en el módulo** | **15 %** |
| **Unidad didáctica asociada** | [UD7. Adaptación y personalización de gestores de contenidos](../../temario/ud07/index.md) |
| **Boletín de prácticas** | [Boletín UD7](../../ejercicios/ud07.md) |
| **Número de criterios** | 4 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE7a** | Se ha analizado la estructura de ficheros y directorios de un gestor de contenidos. | 20 % | 3,00 % |
| **CE7b** | Se ha analizado la estructura de la base de datos de un gestor de contenidos. | 20 % | 3,00 % |
| **CE7c** | Se han modificado los scripts y las plantillas para adaptar el aspecto y el comportamiento. | 30 % | 4,50 % |
| **CE7d** | Se han desarrollado componentes para ampliar o modificar funcionalidades. | 30 % | 4,50 % |
| **Total** | **4 criterios de evaluación** | **100 %** | **15,00 %** |

---

## Rúbrica de evaluación (UD7 · Adaptación y personalización de CMS)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al análisis interno de **WordPress**, creación de **temas hijo** (*child themes*) y programación de **plugins** seguros trabajados en el [Boletín UD7](../../ejercicios/ud07.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE7a** *(20 %)*<br>Estructura de ficheros | Desconoce qué contiene cada carpeta del CMS y edita archivos del núcleo. | Ubica solo `wp-config.php` sin distinguir núcleo de contenido personalizable. | Analiza correctamente `wp-admin`, `wp-includes`, `wp-content` (`themes`, `plugins`, `uploads`) y `wp-config.php`, justificando por qué nunca se edita el núcleo. | Comprende la jerarquía de plantillas (*Template Hierarchy*), *block themes* (`theme.json`) y permisos de escritura mínimos por directorio. | Compara la organización modular de WordPress con otros CMS (Moodle/Drupal) y automatiza comprobaciones de integridad (`wp core verify-checksums`). |
| **CE7b** *(20 %)*<br>Estructura de base de datos | Desconoce las tablas principales del CMS. | Identifica las tablas solo por nombre sin comprender sus relaciones. | Analiza las tablas esenciales (`wp_posts`, `wp_postmeta`, `wp_users`, `wp_usermeta`, `wp_options`, `wp_terms`, `wp_term_taxonomy`, `wp_term_relationships`). | Ejecuta consultas SQL de diagnóstico seguras sobre el esquema del CMS (p. ej. opciones *autoload*, revisión de usuarios, tipos de post). | Relaciona el modelo EAV (*Entity-Attribute-Value*) de `*meta` con el impacto en el rendimiento y los índices de la BD. |
| **CE7c** *(30 %)*<br>Modificación de scripts y plantillas | Edita directamente el tema padre perdiendo los cambios al actualizar. | Crea un tema hijo pero no carga estilos correctamente o falla la activación. | Crea y activa un **tema hijo** (`style.css` + `functions.php` con `wp_enqueue_style`) adaptando estilos, `theme.json` o plantillas concretas. | Personaliza comportamiento desde `functions.php` mediante *hooks* y sobrescribe plantillas específicas respetando la jerarquía de WordPress. | Mantiene compatibilidad con actualizaciones, accesibilidad, rendimiento y depuración limpia (`WP_DEBUG_LOG`) sin advertencias PHP. |
| **CE7d** *(30 %)*<br>Desarrollo de componentes | No logra activar un plugin propio o provoca error fatal. | Crea un plugin mínimo sin medidas de seguridad ni limpieza al desactivar. | Desarrolla un **plugin propio** con cabecera válida, registro de *hooks* (`add_action`/`add_filter`) y *shortcode* o funcionalidad visible. | Añade *Custom Post Type*, página de ajustes o acceso seguro a BD con **`$wpdb->prepare()`**, saneamiento (`sanitize_*`), escape (`esc_html`) y *nonces*. | Empaqueta un plugin profesional con activación/desactivación limpia, internacionalización básica, documentación y pruebas de funcionamiento. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
