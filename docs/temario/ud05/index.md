---
hide:
  - navigation
---

# UD5. Programación en entorno servidor con lenguajes de guiones (PHP)

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA5. Genera documentos Web utilizando lenguajes de guiones de servidor.](../../guia/resultados-aprendizaje/ra5.md) |
| **Peso en el módulo** | **15 %** (`CE5a`–`CE5h`) |
| **Temas clave** | Lenguajes de guiones de servidor, relación con HTML5, PHP 8.x estricto, control de flujo, cadenas/fechas/arrays, formularios, cookies, sesiones y gestión de errores |
| **Boletín práctico** | [Boletín UD5 — Actividades y casos prácticos](../../ejercicios/ud05.md) |

---

## 1. Lenguajes de guiones de servidor y su relación con los lenguajes de marcas

Un **lenguaje de guiones de servidor** permite generar dinámicamente documentos HTML5, JSON, CSV o cabeceras HTTP en función de la petición del usuario, del estado de la sesión o de datos del sistema/base de datos.

| Lenguaje / Runtime | Ecosistema habitual en web y sistemas | Puntos fuertes en ASIR |
| :--- | :--- | :--- |
| **PHP (8.5 / 8.6)** | Apache / Nginx + PHP-FPM, WordPress, Moodle, Nextcloud, Drupal, Laravel | Estándar dominante en CMS, despliegue directo, sintaxis moderna con tipado estricto |
| **Python (3.13+)** | WSGI/ASGI (Gunicorn, Uvicorn), Django, FastAPI, Flask | Automatización de sistemas, scripts de administración, APIs y datos |
| **JavaScript / TypeScript (Node.js)** | Express, Fastify, Next.js, Strapi | Mismo lenguaje cliente y servidor, alto rendimiento en I/O asíncrona |
| **Go / Rust** | Binarios compilados tras proxy inverso Nginx/Caddy | Consumo mínimo de memoria, alta concurrencia y servicios de infraestructura |
| **Java / C# (.NET)** | Tomcat, Spring Boot, ASP.NET Core | Grandes aplicaciones corporativas y banca |

### Integración limpia de PHP con HTML5

El intérprete PHP únicamente ejecuta el código encerrado entre `<?php ... ?>` (y la etiqueta corta de impresión `<?= ... ?>`). Todo lo que queda fuera se envía directamente como HTML5 al navegador.

<iframe class="anatomy-embed" src="../../assets/ud05/ciclo-peticion-php.html" loading="lazy"></iframe>

---

## 2. Sintaxis moderna de PHP 8.x

En este módulo trabajamos con **PHP 8.x moderno y estricto**, evitando malas prácticas heredadas:

- Activar **`declare(strict_types=1);`** al inicio de los scripts de lógica.
- Usar **comparación estricta** (`===` y `!==`) en lugar de la comparación laxa (`==`, que realiza conversiones implícitas peligrosas como `"0" == false`).
- Aprovechar el operador de fusión de nulo (`??`) y el tipado de parámetros y retornos en funciones.

```php
<?php
declare(strict_types=1);

const NOMBRE_PORTAL = 'Panel Técnico ASIR';

$servidor = 'srv-web-01';
$puerto = 443;
$activo = true;
$cargaCpu = 0.42;

// Función auxiliar de escape obligatorio para HTML
function e(string $texto): string
{
    return htmlspecialchars($texto, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
```

---

## 3. Estructuras de control de flujo

### Condicionales (`if` / `elseif` / `else` y `match`)

PHP 8 introduce la expresión **`match`**, mucho más limpia y segura que `switch` (usa comparación estricta `===` y no necesita `break`):

```php
$estadoHttp = 403;

$mensaje = match ($estadoHttp) {
    200, 201 => 'Operación correcta',
    301, 302 => 'Redirección activa',
    403      => 'Acceso prohibido',
    404      => 'Recurso no encontrado',
    default  => 'Código de estado no previsto',
};
```

### Bucles (`for`, `while`, `foreach`) y sintaxis de plantilla

Para recorrer colecciones y generar tablas o listas HTML, **`foreach`** combinado con la sintaxis alternativa (`:` / `endforeach;`) mantiene las vistas legibles:

```php
<?php
$servicios = [
    ['nombre' => 'nginx',   'puerto' => 443,  'activo' => true],
    ['nombre' => 'php-fpm', 'puerto' => 9000, 'activo' => true],
    ['nombre' => 'mariadb', 'puerto' => 3306, 'activo' => false],
];
?>
<table>
  <thead>
    <tr><th>Servicio</th><th>Puerto</th><th>Estado</th></tr>
  </thead>
  <tbody>
    <?php foreach ($servicios as $srv): ?>
      <tr>
        <td><?= e($srv['nombre']) ?></td>
        <td><?= (int) $srv['puerto'] ?></td>
        <td><?= $srv['activo'] ? 'Activo' : 'Detenido' ?></td>
      </tr>
    <?php endforeach; ?>
  </tbody>
</table>
```

---

## 4. Funciones y tratamiento de cadenas, fechas y arrays

### Cadenas de texto (con soporte UTF-8)

Usa siempre las funciones multibyte **`mb_*`** cuando manipules textos en español (tildes, `ñ`, `€`):

- Limpieza y formato: `trim()`, `mb_strtolower()`, `mb_strtoupper()`, `mb_strlen()`, `str_contains()`, `str_starts_with()`, `str_ends_with()`.
- División y unión: `explode(',', $lista)` y `implode(' · ', $elementos)`.
- Validación por expresión regular: `preg_match('/^[a-z0-9-]+$/i', $hostname)`.

### Fechas y horas (`DateTimeImmutable`)

Evita las funciones antiguas dependientes de zona local sin control; utiliza **`DateTimeImmutable`** con **`DateTimeZone`**:

```php
$tz = new DateTimeZone('Europe/Madrid');
$ahora = new DateTimeImmutable('now', $tz);
$caduca = $ahora->modify('+7 days');

echo $ahora->format('d/m/Y H:i');   // Ej.: 22/12/2026 16:30
echo $caduca->format(DateTimeInterface::ATOM);
```

### Arrays indexados, asociativos y funciones de orden superior

```php
$puertos = [80, 443, 22, 3306, 8080];
$soloWeb = array_filter($puertos, fn(int $p): bool => in_array($p, [80, 443, 8080], true));
sort($soloWeb);

$etiquetas = array_map(fn(int $p): string => "TCP/{$p}", $soloWeb);
// ['TCP/80', 'TCP/443', 'TCP/8080']
```

---

## 5. Gestión segura de formularios y paso de parámetros

Los formularios HTML envían datos mediante dos métodos principales:

- **`GET` (`$_GET`):** parámetros visibles en la URL (`?q=nginx&page=2`). Adecuado para búsquedas, filtros y paginación (**idempotente**, nunca para contraseñas ni borrados).
- **`POST` (`$_POST`):** parámetros en el cuerpo HTTP. Obligatorio para inicios de sesión, altas, ediciones, borrados y subida de archivos (`$_FILES` con `enctype="multipart/form-data"`).

### Reglas esenciales al procesar formularios

1. Comprobar `$_SERVER['REQUEST_METHOD'] === 'POST'`.
2. Validar siempre en el servidor (`trim()`, `filter_var($email, FILTER_VALIDATE_EMAIL)`, listas blancas de opciones válidas).
3. **Escapar toda salida hacia HTML** con `htmlspecialchars()` contra **XSS**.
4. Aplicar el patrón **PRG (*Post / Redirect / Get*)** tras operaciones de escritura para evitar reenvíos duplicados al pulsar `F5`.
5. En subida de archivos (`$_FILES`), validar tamaño máximo, comprobar el **tipo MIME real** con `finfo_file()` (no confiar en la extensión del nombre), renombrar el archivo con nombre aleatorio (`bin2hex(random_bytes(16))`) y almacenarlo sin permisos de ejecución PHP.

---

## 6. Mantenimiento del estado: Cookies y Sesiones

HTTP es un protocolo **sin estado (*stateless*)**: el servidor no recuerda peticiones anteriores salvo que se utilicen **cookies** o **sesiones**.

<iframe class="anatomy-embed" src="../../assets/ud05/estado-cookies-sesiones.html" loading="lazy"></iframe>

### Configuración segura de sesiones

```php
<?php
declare(strict_types=1);

session_set_cookie_params([
    'lifetime' => 0,
    'path'     => '/',
    'secure'   => isset($_SERVER['HTTPS']),
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

// Al autenticar correctamente a un usuario:
session_regenerate_id(true);
$_SESSION['usuario'] = 'operador_asir';
$_SESSION['rol'] = 'admin';
$_SESSION['ultimo_acceso'] = time();
```

---

## 7. Gestión de errores y excepciones

Un administrador web distingue claramente el comportamiento ante fallos entre desarrollo y producción:

- **En desarrollo:** `error_reporting(E_ALL)` y depuración detallada para corregir cada *warning* o *notice*.
- **En producción:** `display_errors = Off`, `log_errors = On` y manejo estructurado mediante **`try` / `catch` / `finally`** registrando detalles técnicos con `error_log()` y mostrando al usuario un mensaje limpio con código HTTP adecuado (`400`, `404`, `500`).

```php
try {
    $contenido = @file_get_contents($rutaConfig);
    if ($contenido === false) {
        throw new RuntimeException("No se pudo leer el fichero de configuración.");
    }
    $datos = json_decode($contenido, true, 512, JSON_THROW_ON_ERROR);
} catch (JsonException $e) {
    error_log('[JSON] Error de sintaxis: ' . $e->getMessage());
    http_response_code(500);
    echo 'Error interno al cargar la configuración.';
} catch (Throwable $e) {
    error_log('[APP] ' . $e->getMessage());
    http_response_code(500);
    echo 'Servicio temporalmente no disponible.';
}
```

---

## 8. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Lenguajes de servidor e integración limpia con HTML5 | `CE5a`, `CE5b` | [Ir a Act. 1](../../ejercicios/ud05.md#act-1-lenguajes-servidor-html) |
| **Act. 2** | Sintaxis PHP 8.x estricta y estructuras de control (`if`, `match`, `foreach`) | `CE5c`, `CE5d` | [Ir a Act. 2](../../ejercicios/ud05.md#act-2-sintaxis-control-flujo) |
| **Act. 3** | Tratamiento de cadenas UTF-8, fechas y arrays de inventario | `CE5e` | [Ir a Act. 3](../../ejercicios/ud05.md#act-3-cadenas-fechas-arrays) |
| **Act. 4** | Formulario `POST` con validación en servidor y protección XSS | `CE5b`, `CE5f` | [Ir a Act. 4](../../ejercicios/ud05.md#act-4-formulario-validacion-xss) |
| **Act. 5** | Preferencias de interfaz persistentes con cookies seguras | `CE5g` | [Ir a Act. 5](../../ejercicios/ud05.md#act-5-cookies-preferencias) |
| **Act. 6** | Autenticación con sesiones seguras, control de roles y cierre limpio | `CE5f`, `CE5g` | [Ir a Act. 6](../../ejercicios/ud05.md#act-6-sesiones-autenticacion) |
| **Act. 7** | Control de excepciones, códigos HTTP y registro en `error_log` | `CE5h` | [Ir a Act. 7](../../ejercicios/ud05.md#act-7-gestion-errores-logs) |

---

## 9. Recursos y lecturas complementarias

- [PHP Manual oficial en español](https://www.php.net/manual/es/)
- [PHP: The Right Way — Buenas prácticas modernas](https://phptherightway.com/)
- [OWASP — Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [mclibre — Apuntes y ejercicios de PHP](https://www.mclibre.org/consultar/php/)
