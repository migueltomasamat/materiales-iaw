---
hide:
  - navigation
---

# UD7. Adaptación y personalización de gestores de contenidos

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA7. Realiza modificaciones en gestores de contenidos adaptando su apariencia y funcionalidades.](../../guia/resultados-aprendizaje/ra7.md) |
| **Peso en el módulo** | **15 %** (`CE7a`–`CE7d`) |
| **Temas clave** | Estructura de directorios y BD de WordPress, temas hijo (*child themes*), `theme.json` y jerarquía de plantillas, *hooks* (`add_action`/`add_filter`), plugins propios y seguridad con `$wpdb->prepare()` |
| **Boletín práctico** | [Boletín UD7 — Actividades y casos prácticos](../../ejercicios/ud07.md) |

---

## 1. Regla fundamental: nunca modificar el núcleo ni el tema padre

Cuando una organización necesita adaptar el aspecto corporativo o añadir una funcionalidad específica a un CMS (como **WordPress** o **Moodle**), el error más grave de un administrador principiante es editar directamente los archivos del núcleo (`wp-includes/`, `wp-admin/`) o del tema instalado.

- **¿Por qué es inaceptable?** En la siguiente actualización de seguridad, el CMS sobrescribe sus propios archivos y **borra por completo tus modificaciones** —o te obliga a dejar el sitio desactualizado y vulnerable.
- **Solución profesional:** toda adaptación de **apariencia** se realiza en un **tema hijo (*child theme*)** y toda ampliación de **funcionalidad** se encapsula en un **plugin o módulo propio** dentro de `wp-content/`.

---

## 2. Estructura de ficheros y base de datos de un CMS (WordPress)

Comprender dónde vive cada pieza en disco y en MariaDB te permite diagnosticar incidencias, optimizar rendimiento y desarrollar extensiones limpias.

<iframe class="anatomy-embed" src="../../assets/ud07/anatomia-wordpress-bd.html" loading="lazy"></iframe>

### 2.1. Directorios clave en disco

| Ruta | Contenido | Permisos recomendados | ¿Se edita? |
| :--- | :--- | :---: | :---: |
| `wp-admin/` y `wp-includes/` | Núcleo del CMS y APIs internas | `755` dir / `644` fich. | **Nunca** |
| `wp-config.php` | Credenciales BD, prefijo de tablas, sales y constantes | `640` o `600` | Solo ajustes de config. |
| `wp-content/themes/` | Temas padre y **temas hijo propios** | `755` / `644` | **Sí (en tema hijo)** |
| `wp-content/plugins/` | Plugins de terceros y **plugins propios** | `755` / `644` | **Sí (en plugin propio)** |
| `wp-content/uploads/` | Imágenes, PDFs y archivos subidos por usuarios | Escritura `www-data` (sin ejecutar PHP) | Automático |

### 2.2. Esquema esencial de la base de datos

Por defecto WordPress crea **12 tablas** con el prefijo definido en `$table_prefix` (recomendado cambiar `wp_` por un prefijo personalizado como `asir_`):

- **Contenidos y metadatos (patrón EAV):** `posts` (entradas, páginas, adjuntos, revisiones, menús y *Custom Post Types*) + `postmeta` (campos personalizados clave-valor).
- **Taxonomías:** `terms` (nombres), `term_taxonomy` (categoría, etiqueta o taxonomía propia) y `term_relationships` (relación N:M entre posts y términos).
- **Usuarios y permisos:** `users` (cuentas y hashes de contraseña) + `usermeta` (roles, capacidades y preferencias).
- **Configuración global:** `options` (`siteurl`, `home`, tema activo, lista de plugins activos y *transients*).
- **Comentarios:** `comments` + `commentmeta`.

Consulta diagnóstica útil para administradores ASIR (detectar opciones `autoload` sobredimensionadas que ralentizan cada carga):

```sql
SELECT option_name, LENGTH(option_value) AS bytes
FROM asir_options
WHERE autoload IN ('yes', 'on', 'auto')
ORDER BY bytes DESC
LIMIT 15;
```

---

## 3. Adaptación de aspecto y plantillas: Temas Hijo (*Child Themes*)

Un **tema hijo** hereda todos los estilos, bloques y plantillas de un tema padre, permitiendo sobrescribir solo lo necesario.

### 3.1. Estructura mínima de un Child Theme

Crea la carpeta `wp-content/themes/asir-child/` con dos archivos obligatorios:

**1. `style.css` (cabecera obligatoria con `Template:` apuntando a la carpeta del padre):**

```css
/*
 Theme Name:   ASIR Child
 Description:  Tema hijo corporativo para el departamento de 2.º ASIR
 Author:       Equipo ASIR
 Template:     twentytwentyfive
 Version:      1.0.0
*/

:root {
  --asir-accent: #1d4ed8;
}

.asir-aviso {
  padding: 0.9rem 1.1rem;
  border-left: 4px solid var(--asir-accent);
  background: #eff6ff;
  border-radius: 6px;
}
```

**2. `functions.php` (carga correcta de estilos mediante `wp_enqueue_scripts`):**

```php
<?php
declare(strict_types=1);

add_action('wp_enqueue_scripts', function (): void {
    wp_enqueue_style(
        'asir-child-style',
        get_stylesheet_uri(),
        [],
        wp_get_theme()->get('Version')
    );
});
```

### 3.2. Jerarquía de plantillas y `theme.json`

- **En temas clásicos:** WordPress selecciona la plantilla PHP más específica siguiendo la *Template Hierarchy* (p. ej., `single-incidencia.php` → `single.php` → `singular.php` → `index.php`). Copiar `footer.php` o `single.php` al tema hijo permite modificar únicamente esa vista.
- **En temas de bloques modernos (*Block Themes*):** la paleta de colores, tipografías, espaciados y estilos de bloques se personalizan de forma limpia y declarativa mediante el archivo **`theme.json`** dentro del tema hijo, y las plantillas HTML de bloques en `templates/` y `parts/`.

---

## 4. Desarrollo de componentes propios: sistema de *Hooks* y Plugins

Para ampliar funcionalidades sin acoplarlas al diseño visual, WordPress expone un potente sistema orientado a eventos basado en **Hooks**:

- **Acciones (`add_action`):** ejecutan una función en un momento determinado del ciclo de vida (`init`, `wp_enqueue_scripts`, `save_post`, `admin_menu`). No devuelven ningún valor.
- **Filtros (`add_filter`):** reciben un dato, lo transforman y **deben devolverlo** (`the_content`, `the_title`, `excerpt_length`, `login_errors`).

<iframe class="anatomy-embed" src="../../assets/ud07/sistema-hooks-child-theme.html" loading="lazy"></iframe>

### 4.1. Ejemplo completo de plugin seguro (`wp-content/plugins/asir-incidencias/asir-incidencias.php`)

```php
<?php
/**
 * Plugin Name: ASIR Gestión de Incidencias
 * Description: Registra el tipo de contenido Incidencias TI y un shortcode resumen seguro.
 * Version:     1.0.0
 * Author:      2.º ASIR
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit; // Impide ejecución directa del archivo PHP
}

// 1. Registrar Custom Post Type (CPT) en el hook init
add_action('init', function (): void {
    register_post_type('incidencia', [
        'labels' => [
            'name'          => 'Incidencias TI',
            'singular_name' => 'Incidencia TI',
        ],
        'public'       => true,
        'show_in_rest' => true,
        'menu_icon'    => 'dashicons-warning',
        'supports'     => ['title', 'editor', 'author', 'revisions'],
        'has_archive'  => true,
    ]);
});

// 2. Filtro seguro al pie de cada entrada informativa
add_filter('the_content', function (string $content): string {
    if (!is_singular('incidencia')) {
        return $content;
    }
    $aviso = '<p class="asir-aviso">' .
        esc_html('Soporte técnico: notifica cambios de estado al departamento ASIR.') .
        '</p>';
    return $content . $aviso;
});

// 3. Shortcode [asir_estado_incidencias] usando $wpdb->prepare()
add_shortcode('asir_estado_incidencias', function (): string {
    global $wpdb;
    $sql = $wpdb->prepare(
        "SELECT COUNT(*) FROM {$wpdb->posts} WHERE post_type = %s AND post_status = %s",
        'incidencia',
        'publish'
    );
    $total = (int) $wpdb->get_var($sql);

    return sprintf(
        '<div class="asir-aviso"><strong>Incidencias publicadas actualmente:</strong> %d</div>',
        $total
    );
});
```

### 4.2. Buenas prácticas de seguridad al programar extensiones para CMS

1. **Protección frente a ejecución directa:** comprobar siempre `if (!defined('ABSPATH')) { exit; }`.
2. **Saneamiento al recibir datos:** `sanitize_text_field()`, `sanitize_email()`, `absint()`.
3. **Escape al emitir salida:** `esc_html()`, `esc_attr()`, `esc_url()`, `wp_kses_post()`.
4. **Consultas seguras:** emplear siempre `WP_Query` o `$wpdb->prepare()` (nunca concatenar variables en SQL).
5. **Autorización y CSRF en formularios del panel:** comprobar capacidades con `current_user_can('manage_options')` y verificar *nonces* con `wp_nonce_field()` / `check_admin_referer()`.
6. **Depuración controlada en desarrollo:** activar `WP_DEBUG`, `WP_DEBUG_LOG` y `WP_DEBUG_DISPLAY = false` en `wp-config.php` para revisar `wp-content/debug.log` sin romper la interfaz web.

---

## 5. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Auditoría de ficheros, directorios, permisos e integridad del núcleo | `CE7a` | [Ir a Act. 1](../../ejercicios/ud07.md#act-1-auditoria-directorios-wp) |
| **Act. 2** | Exploración SQL del esquema de tablas y diagnóstico de `options` | `CE7b` | [Ir a Act. 2](../../ejercicios/ud07.md#act-2-analisis-esquema-bd-cms) |
| **Act. 3** | Creación y activación de un tema hijo (*Child Theme*) y plantillas | `CE7c` | [Ir a Act. 3](../../ejercicios/ud07.md#act-3-tema-hijo-estilos-plantillas) |
| **Act. 4** | Personalización de comportamiento mediante *hooks* en `functions.php` | `CE7c` | [Ir a Act. 4](../../ejercicios/ud07.md#act-4-hooks-functions-comportamiento) |
| **Act. 5** | Desarrollo de plugin propio con *Custom Post Type* y *shortcode* | `CE7d` | [Ir a Act. 5](../../ejercicios/ud07.md#act-5-plugin-propio-cpt-shortcode) |
| **Act. 6** | Ampliación del plugin con página de ajustes, *nonce* y `$wpdb->prepare()` | `CE7b`, `CE7d` | [Ir a Act. 6](../../ejercicios/ud07.md#act-6-plugin-wpdb-seguridad) |

---

## 6. Recursos y lecturas complementarias

- [WordPress — Theme Developer Handbook (Child Themes & `theme.json`)](https://developer.wordpress.org/themes/)
- [WordPress — Plugin Developer Handbook (Hooks, Seguridad y `$wpdb`)](https://developer.wordpress.org/plugins/)
- [WordPress — Database Description oficial](https://codex.wordpress.org/Database_Description)
- [Moodle Developer Resources — Arquitectura de plugins y temas](https://moodledev.io/)
