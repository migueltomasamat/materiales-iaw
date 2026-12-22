---
hide:
  - navigation
---

# UD6. Acceso a bases de datos y seguridad desde guiones de servidor

| Propiedad | Detalle |
| :--- | :--- |
| **Resultado de aprendizaje** | [RA6. Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.](../../guia/resultados-aprendizaje/ra6.md) |
| **Peso en el módulo** | **15 %** (`CE6a`–`CE6f`) |
| **Temas clave** | PHP PDO, conexión mediante variables de entorno, sentencias preparadas contra SQLi, consultas y presentación HTML5, operaciones CRUD, transacciones ACID y seguridad OWASP |
| **Boletín práctico** | [Boletín UD6 — Actividades y casos prácticos](../../ejercicios/ud06.md) |

---

## 1. Conexión segura con bases de datos mediante PDO

En PHP moderno, **PDO (*PHP Data Objects*)** es la interfaz estándar recomendada para acceder a bases de datos relacionales (**MariaDB/MySQL**, **PostgreSQL**, **SQLite**). Frente a la extensión `mysqli` (limitada a MySQL/MariaDB), PDO ofrece una API uniforme, soporte robusto de **marcadores nombrados (`:param`)** y gestión limpia de excepciones.

### Módulo centralizado de conexión (`config/db.php`)

Las credenciales **nunca** deben escribirse directamente en el código fuente ni subirse a Git; se leen desde variables de entorno (`.env` o configuración de Docker/PHP-FPM):

```php
<?php
declare(strict_types=1);

function getPdo(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $host = getenv('DB_HOST') ?: 'mariadb';
    $port = getenv('DB_PORT') ?: '3306';
    $name = getenv('DB_NAME') ?: 'inventario_asir';
    $user = getenv('DB_USER') ?: 'app_user';
    $pass = getenv('DB_PASS') ?: '';

    $dsn = "mysql:host={$host};port={$port};dbname={$name};charset=utf8mb4";

    $pdo = new PDO($dsn, $user, $pass, [
        PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES   => false,
    ]);

    return $pdo;
}
```

| Opción PDO | Valor obligatorio | Por qué es crítica |
| :--- | :---: | :--- |
| `charset=utf8mb4` en DSN | `utf8mb4` | Evita corrupción de tildes, `ñ`, emojis y problemas de codificación en consultas |
| `ATTR_ERRMODE` | `ERRMODE_EXCEPTION` | Lanza `PDOException` ante cualquier error SQL en lugar de fallar en silencio |
| `ATTR_DEFAULT_FETCH_MODE` | `FETCH_ASSOC` | Devuelve arrays asociativos claros y ahorra memoria frente a `FETCH_BOTH` |
| `ATTR_EMULATE_PREPARES` | `false` | Obliga a usar **sentencias preparadas nativas** en MariaDB/PostgreSQL |

---

## 2. Sentencias preparadas y prevención de Inyección SQL (SQLi)

La **inyección SQL** sigue siendo una de las vulnerabilidades más destructivas en aplicaciones web. Se elimina de raíz separando siempre la estructura SQL de los datos aportados por el usuario mediante `prepare()` y `execute()`.

<iframe class="anatomy-embed" src="../../assets/ud06/sentencias-preparadas-pdo.html" loading="lazy"></iframe>

### Consultas `SELECT`, búsqueda segura, ordenación y paginación

```php
<?php
declare(strict_types=1);

$pdo = getPdo();
$busqueda = trim((string)($_GET['q'] ?? ''));
$pagina   = max(1, (int)($_GET['page'] ?? 1));
$porPag   = 10;
$offset   = ($pagina - 1) * $porPag;

// Lista blanca obligatoria para columnas dinámicas en ORDER BY (los identificadores no admiten placeholders)
$ordenPermitido = ['hostname' => 'hostname', 'ip' => 'ip', 'aula' => 'aula'];
$colOrden = $ordenPermitido[$_GET['sort'] ?? ''] ?? 'hostname';

$sql = "SELECT id, hostname, ip, aula, estado
        FROM equipos
        WHERE hostname LIKE :q OR aula LIKE :q
        ORDER BY {$colOrden} ASC
        LIMIT :lim OFFSET :off";

$stmt = $pdo->prepare($sql);
$stmt->bindValue(':q', '%' . $busqueda . '%', PDO::PARAM_STR);
$stmt->bindValue(':lim', $porPag, PDO::PARAM_INT);
$stmt->bindValue(':off', $offset, PDO::PARAM_INT);
$stmt->execute();
$equipos = $stmt->fetchAll();
```

!!! warning "Identificadores SQL dinámicos (`ORDER BY` / nombres de tabla)"
    Los marcadores `?` o `:nombre` de PDO solo sirven para **valores**, nunca para nombres de tablas ni de columnas. Si el usuario elige por qué columna ordenar, valida siempre contra una **lista blanca fija** en PHP como en el ejemplo anterior.

---

## 3. Operaciones CRUD y presentación en HTML5 semántico

### Alta (`INSERT`), modificación (`UPDATE`) y borrado (`DELETE`)

```php
// INSERT con recuperación de clave primaria autogenerada
$stmt = $pdo->prepare(
    'INSERT INTO equipos (hostname, ip, aula, estado) VALUES (:h, :ip, :a, :e)'
);
$stmt->execute([
    ':h'  => $hostname,
    ':ip' => $ip,
    ':a'  => $aula,
    ':e'  => 'operativo',
]);
$nuevoId = (int) $pdo->lastInsertId();

// UPDATE comprobando filas afectadas
$upd = $pdo->prepare('UPDATE equipos SET estado = :e WHERE id = :id');
$upd->execute([':e' => 'mantenimiento', ':id' => $id]);
$modificadas = $upd->rowCount();

// DELETE ejecutado SIEMPRE por POST + token CSRF (nunca mediante enlace GET)
$del = $pdo->prepare('DELETE FROM equipos WHERE id = :id');
$del->execute([':id' => $id]);
```

### Presentación segura en HTML5

- Mostrar los datos en tablas semánticas (`<table>`, `<caption>`, `<thead>`, `<tbody>`) con estado vacío informativo cuando `count($equipos) === 0`.
- Escapar **cada celda** proveniente de la base de datos con `htmlspecialchars()` para prevenir **XSS almacenado** (*Stored XSS*).
- Aplicar **PRG (*Post / Redirect / Get*)** tras cada `INSERT`, `UPDATE` o `DELETE` con mensajes *flash* en `$_SESSION`.

---

## 4. Gestión de transacciones ACID en PDO

Cuando una operación de negocio modifica **varias tablas o filas que deben quedar siempre coherentes** (transferir licencias entre aulas, registrar un pedido y descontar stock, crear un usuario y su perfil inicial), es imprescindible agrupar las sentencias en una **transacción** (requiere motor **InnoDB** en MariaDB):

- **Atomicidad:** se confirman todas las sentencias (`commit()`) o se deshacen todas (`rollBack()`).
- **Consistencia, Aislamiento y Durabilidad (ACID):** la base de datos nunca queda en un estado intermedio corrupto ante un corte eléctrico o una excepción PHP.

<iframe class="anatomy-embed" src="../../assets/ud06/transacciones-acid-pdo.html" loading="lazy"></iframe>

```php
<?php
declare(strict_types=1);

function transferirLicencias(PDO $pdo, int $origenId, int $destinoId, int $cantidad): void
{
    if ($cantidad <= 0 || $origenId === $destinoId) {
        throw new InvalidArgumentException('Parámetros de transferencia no válidos.');
    }

    try {
        $pdo->beginTransaction();

        // Bloqueo de fila para evitar condiciones de carrera
        $sel = $pdo->prepare('SELECT licencias FROM aulas WHERE id = :id FOR UPDATE');
        $sel->execute([':id' => $origenId]);
        $disponibles = (int) $sel->fetchColumn();

        if ($disponibles < $cantidad) {
            throw new RuntimeException('Licencias insuficientes en el aula origen.');
        }

        $pdo->prepare('UPDATE aulas SET licencias = licencias - :n WHERE id = :id')
            ->execute([':n' => $cantidad, ':id' => $origenId]);

        $updDest = $pdo->prepare('UPDATE aulas SET licencias = licencias + :n WHERE id = :id');
        $updDest->execute([':n' => $cantidad, ':id' => $destinoId]);

        if ($updDest->rowCount() !== 1) {
            throw new RuntimeException('El aula de destino no existe.');
        }

        $pdo->commit();
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        throw $e;
    }
}
```

---

## 5. Verificación de mecanismos de seguridad en el acceso a datos

Antes de dar por válida cualquier aplicación PHP conectada a base de datos, verifica estos seis controles (alineados con **OWASP Top 10**):

| Riesgo | Control obligatorio en código y sistema | Cómo verificarlo |
| :--- | :--- | :--- |
| **Inyección SQL (SQLi)** | Sentencias preparadas PDO (`EMULATE_PREPARES = false`) + listas blancas en `ORDER BY` | Probar entradas como `' OR '1'='1` en formularios y búsquedas |
| **XSS almacenado** | Escapar toda salida DB con `htmlspecialchars(..., ENT_QUOTES, 'UTF-8')` | Guardar `<img src=x onerror=alert(1)>` en un campo y comprobar renderizado inofensivo |
| **CSRF** | Token aleatorio en `$_SESSION['csrf']` verificado con `hash_equals()` en todo `POST` | Enviar un `POST` sin token o con token alterado y confirmar `403 Forbidden` |
| **Credenciales débiles** | Contraseñas cifradas con `password_hash($pwd, PASSWORD_DEFAULT)` y `password_verify()` | Inspeccionar tabla `usuarios` confirmando hashes `$2y$`/`$argon2id$` |
| **Privilegios excesivos** | Usuario SQL dedicado con permisos únicamente `SELECT, INSERT, UPDATE, DELETE` sobre su BD | Probar `DROP TABLE` o acceso a otra BD con el usuario de la app |
| **Fuga de errores/secretos** | `display_errors=Off`, `.env` fuera de Git y `chmod 600` | Provocar fallo de conexión BD y comprobar que no se muestran DSN ni credenciales |

---

## 6. Actividades de la unidad

| Actividad | Enfoque | Criterios | Enlace |
| :---: | :--- | :---: | :---: |
| **Act. 1** | Conexión PDO centralizada mediante variables de entorno y mínimo privilegio | `CE6a`, `CE6f` | [Ir a Act. 1](../../ejercicios/ud06.md#act-1-conexion-pdo-env) |
| **Act. 2** | Consultas parametrizadas, búsqueda, ordenación segura y paginación HTML5 | `CE6b`, `CE6d` | [Ir a Act. 2](../../ejercicios/ud06.md#act-2-consultas-filtrado-paginacion) |
| **Act. 3** | Aplicación CRUD completa de inventario de equipos con patrón PRG | `CE6c`, `CE6d` | [Ir a Act. 3](../../ejercicios/ud06.md#act-3-crud-completo-prg) |
| **Act. 4** | Transacción ACID con `beginTransaction`, `commit` y prueba real de `rollBack` | `CE6e` | [Ir a Act. 4](../../ejercicios/ud06.md#act-4-transaccion-acid-pdo) |
| **Act. 5** | Registro y login en BD con `password_hash` y protección CSRF | `CE6c`, `CE6f` | [Ir a Act. 5](../../ejercicios/ud06.md#act-5-autenticacion-csrf-bd) |
| **Act. 6** | Auditoría práctica de seguridad (pruebas controladas de SQLi, XSS y permisos) | `CE6f` | [Ir a Act. 6](../../ejercicios/ud06.md#act-6-auditoria-sqli-xss) |

---

## 7. Recursos y lecturas complementarias

- [PHP Manual — PHP Data Objects (PDO)](https://www.php.net/manual/es/book.pdo.php)
- [OWASP — SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [OWASP — Cross-Site Request Forgery (CSRF) Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
- [PHP Delusions — The Only Proper PDO Tutorial](https://phpdelusions.net/pdo)
