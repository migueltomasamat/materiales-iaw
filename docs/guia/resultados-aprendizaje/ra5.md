---
hide:
  - navigation
---

# RA5. Genera documentos Web utilizando lenguajes de guiones de servidor.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA5` |
| **Peso en el módulo** | **15 %** |
| **Unidad didáctica asociada** | [UD5. Programación en entorno servidor con lenguajes de guiones (PHP)](../../temario/ud05/index.md) |
| **Boletín de prácticas** | [Boletín UD5](../../ejercicios/ud05.md) |
| **Número de criterios** | 8 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE5a** | Se han identificado los lenguajes de guiones de servidor más relevantes. | 8 % | 1,20 % |
| **CE5b** | Se ha reconocido la relación entre los lenguajes de guiones de servidor y los lenguajes de marcas utilizados en los clientes. | 8 % | 1,20 % |
| **CE5c** | Se ha reconocido la sintaxis básica de un lenguaje de guiones concreto. | 12 % | 1,80 % |
| **CE5d** | Se han utilizado estructuras de control del lenguaje. | 14 % | 2,10 % |
| **CE5e** | Se han utilizado funciones para el tratamiento de cadenas, fechas y arrays. | 14 % | 2,10 % |
| **CE5f** | Se han gestionado formularios para el paso de parámetros. | 18 % | 2,70 % |
| **CE5g** | Se han utilizado mecanismos de mantenimiento del estado en las aplicaciones Web. | 16 % | 2,40 % |
| **CE5h** | Se han gestionado errores. | 10 % | 1,50 % |
| **Total** | **8 criterios de evaluación** | **100 %** | **15,00 %** |

---

## Rúbrica de evaluación (UD5 · Lenguajes de guiones de servidor)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al desarrollo de guiones web seguros y modernos en **PHP 8.x** trabajados en el [Boletín UD5](../../ejercicios/ud05.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE5a** *(8 %)*<br>Lenguajes de servidor | No distingue lenguajes de servidor de lenguajes de cliente. | Nombra PHP sin conocer alternativas actuales. | Identifica PHP, Python, Node.js (JS/TS), Java, C# y Go comparando su modelo de ejecución y ecosistema. | Relaciona cada lenguaje con su presencia en administración de sistemas, CMS y microservicios web. | Justifica con rigor qué lenguaje y modelo de despliegue conviene en distintos entornos empresariales. |
| **CE5b** *(8 %)*<br>Relación con marcas | Cree que el navegador ejecuta directamente el código PHP. | Inserta PHP en HTML generando código desordenado o inválido. | Comprende que el servidor ejecuta el guion y envía HTML5/JSON válido al navegador, separando lógica y plantilla. | Utiliza sintaxis alternativa limpia (`foreach:`/`endforeach;`) y parciales reutilizables (`require_once`) sin mezclar lógica compleja en vistas. | Aplica separación estricta controlador-vista y escapa sistemáticamente toda salida dinámica hacia HTML. |
| **CE5c** *(12 %)*<br>Sintaxis básica | Presenta errores de sintaxis que impiden ejecutar el script. | Usa variables y operadores con errores de tipos o comparaciones laxas (`==`). | Aplica sintaxis moderna de PHP 8.x (`declare(strict_types=1)`, variables, constantes, tipos escalares y comparación estricta `===`). | Aprovecha operadores modernos (`??`, `?->`, interpolación limpia) y organización modular en varios ficheros. | Escribe código legible, tipado estrictamente y conforme a las recomendaciones **PSR-12**. |
| **CE5d** *(14 %)*<br>Estructuras de control | No utiliza condicionales ni bucles correctamente. | Aplica `if` y `for` con fallos lógicos o bucles mal acotados. | Implementa `if`/`elseif`/`else`, `match`/`switch`, `for`, `foreach` y `while` resolviendo problemas reales de generación web. | Evita anidamientos excesivos mediante salidas tempranas (*early return*) y elige la estructura óptima en cada caso. | Combina estructuras de control y funciones auxiliares generando HTML dinámico limpio, semántico y mantenible. |
| **CE5e** *(14 %)*<br>Cadenas, fechas y arrays | Desconoce funciones estándar de cadenas, fechas o arrays. | Usa pocas funciones básicas con errores de codificación o zonas horarias. | Emplea funciones de cadenas (`mb_*`, `trim`, `explode`), fechas (`DateTimeImmutable`, `DateTimeZone`) y arrays (`array_filter`, `array_map`, `usort`). | Encadena transformaciones de arrays asociativos y formatea fechas en español controlando la zona horaria (`Europe/Madrid`). | Diseña funciones reutilizables tipadas con manejo robusto de codificación UTF-8 y colecciones complejas. |
| **CE5f** *(18 %)*<br>Formularios y parámetros | No recoge correctamente parámetros `GET` o `POST`. | Recoge datos sin validar ni escapar, exponiendo vulnerabilidades XSS. | Procesa formularios `GET`/`POST`, valida obligatoriedad, tipos y rangos (`filter_input`) y escapa salidas con `htmlspecialchars`. | Implementa patrón **PRG (Post/Redirect/Get)**, conservación de valores tras error y subida segura de archivos validando MIME y tamaño. | Añade protección **CSRF** con tokens de sesión y validación exhaustiva tanto estructural como de negocio. |
| **CE5g** *(16 %)*<br>Mantenimiento del estado | No logra conservar estado entre peticiones HTTP. | Usa cookies o sesiones sin opciones de seguridad ni cierre limpio. | Gestiona **cookies** (`HttpOnly`, `SameSite`, `Secure`) y **sesiones** (`session_start`, `$_SESSION`, cierre completo con `session_destroy`). | Protege sesiones regenerando identificadores (`session_regenerate_id(true)`) en inicio de sesión y controla caducidad por inactividad. | Construye un flujo completo de autenticación y preferencias de usuario resistente a fijación y secuestro de sesión. |
| **CE5h** *(10 %)*<br>Gestión de errores | Deja errores fatales visibles al usuario final en pantalla. | Silencia errores con `@` en lugar de controlarlos. | Gestiona excepciones con `try`/`catch`/`finally`, distingue configuración de desarrollo vs. producción (`display_errors=Off`, `log_errors=On`). | Registra incidencias estructuradas en logs del servidor (`error_log`) y devuelve códigos HTTP y páginas amigables al usuario. | Diseña manejo centralizado de excepciones y valida el comportamiento ante entradas malformadas o recursos caídos. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
