---
hide:
  - navigation
---

# RA6. Genera documentos Web con acceso a bases de datos utilizando lenguajes de guiones de servidor.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA6` |
| **Peso en el módulo** | **15 %** |
| **Unidad didáctica asociada** | [UD6. Acceso a bases de datos y seguridad desde guiones de servidor](../../temario/ud06/index.md) |
| **Boletín de prácticas** | [Boletín UD6](../../ejercicios/ud06.md) |
| **Número de criterios** | 6 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE6a** | Se ha establecido la conexión con el servidor de bases de datos desde el lenguaje de guiones. | 14 % | 2,10 % |
| **CE6b** | Se han realizado consultas a la base de datos utilizando el lenguaje de guiones. | 18 % | 2,70 % |
| **CE6c** | Se han insertado, actualizado y borrado registros de la base de datos desde los guiones. | 20 % | 3,00 % |
| **CE6d** | Se han presentado los resultados obtenidos de la base de datos formateados mediante lenguajes de marcas. | 14 % | 2,10 % |
| **CE6e** | Se han gestionado transacciones. | 16 % | 2,40 % |
| **CE6f** | Se han verificado los mecanismos de seguridad en el acceso a los datos. | 18 % | 2,70 % |
| **Total** | **6 criterios de evaluación** | **100 %** | **15,00 %** |

---

## Rúbrica de evaluación (UD6 · Acceso a bases de datos y seguridad)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al acceso seguro a MariaDB con **PHP PDO**, CRUD, transacciones ACID y prevención de vulnerabilidades trabajados en el [Boletín UD6](../../ejercicios/ud06.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE6a** *(14 %)*<br>Conexión con SGBD | No consigue establecer la conexión con la base de datos. | Conecta con credenciales incrustadas y usuario `root`. | Establece conexión con **PDO** configurando `charset=utf8mb4`, `ERRMODE_EXCEPTION`, `DEFAULT_FETCH_MODE` y `EMULATE_PREPARES=false`. | Centraliza la conexión en un módulo propio leyendo credenciales desde variables de entorno y sin exponer contraseñas en Git. | Gestiona errores de conexión con registro interno y respuesta controlada sin filtrar DSN ni credenciales al cliente. |
| **CE6b** *(18 %)*<br>Consultas a BD | No ejecuta consultas `SELECT` correctamente. | Ejecuta consultas simples concatenando parámetros directamente. | Realiza consultas `SELECT` con filtros, ordenación segura y `JOIN` usando **sentencias preparadas (`prepare`/`execute`)**. | Implementa búsquedas paginadas (`LIMIT`/`OFFSET`), contadores y lista blanca de columnas para `ORDER BY`. | Optimiza consultas evitando patrones N+1 y verifica índices básicos con `EXPLAIN`. |
| **CE6c** *(20 %)*<br>Operaciones CRUD | Falla al insertar, modificar o eliminar registros. | Implementa solo altas sin validación ni control de errores. | Implementa **CRUD completo** (`INSERT`, `UPDATE`, `DELETE`) con sentencias preparadas, `lastInsertId()` y `rowCount()`. | Aplica patrón **PRG**, validación en servidor, confirmaciones de borrado por `POST` y control de claves foráneas. | Estructura el acceso a datos en funciones/repositorios limpios manteniendo trazabilidad de errores e integridad referencial. |
| **CE6d** *(14 %)*<br>Presentación en marcas | Muestra volcados crudos (`var_dump`) en lugar de HTML. | Genera HTML desestructurado o sin escapar caracteres especiales. | Presenta resultados en tablas y fichas **HTML5 semánticas** (`<thead>`, `<tbody>`, mensajes de estado vacío) escapando cada celda. | Incorpora navegación de paginación, filtros persistentes en la interfaz y alertas accesibles tras cada operación. | Ofrece además exportación controlada de vistas (p. ej. CSV/JSON) manteniendo separación limpia de plantilla y datos. |
| **CE6e** *(16 %)*<br>Gestión de transacciones | Desconoce qué es una transacción o no usa `InnoDB`. | Inicia transacciones pero olvida hacer `rollBack()` en caso de error. | Implementa transacciones con `beginTransaction()`, `commit()` y `rollBack()` dentro de `try`/`catch` garantizando atomicidad. | Demuestra con pruebas reales de fallo intermedio que no quedan datos inconsistentes en operaciones compuestas. | Aplica bloqueo controlado (`SELECT ... FOR UPDATE`) o comprobación de estado en operaciones concurrentes críticas. |
| **CE6f** *(18 %)*<br>Seguridad en acceso a datos | Presenta inyección SQL, XSS o contraseñas en texto plano. | Aplica alguna medida aislada pero mantiene brechas graves (p. ej. borrado por `GET` sin CSRF). | Garantiza cero concatenaciones SQL, escape contra XSS, contraseñas con **`password_hash`/`password_verify`** y usuario BD de mínimo privilegio. | Añade tokens **CSRF** en formularios de mutación, autorización por sesión/rol y validación de entradas antes de tocar la BD. | Realiza pruebas de verificación de seguridad (intentos controlados de SQLi, XSS y acceso no autorizado) documentando evidencias. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
