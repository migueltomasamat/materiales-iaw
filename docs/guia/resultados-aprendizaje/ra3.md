---
hide:
  - navigation
---

# RA3. Administra gestores de contenidos adaptándolos a los requerimientos y garantizando la integridad de la información.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA3` |
| **Peso en el módulo** | **15 %** |
| **Unidad didáctica asociada** | [UD3. Administración, mantenimiento y rendimiento de CMS](../../temario/ud03/index.md) |
| **Boletín de prácticas** | [Boletín UD3](../../ejercicios/ud03.md) |
| **Número de criterios** | 7 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE3a** | Se han configurado perfiles de usuario y asignado privilegios. | 14 % | 2,10 % |
| **CE3b** | Se han instalado componentes (módulos, complementos y paquetes de idioma) para ampliar las funcionalidades. | 14 % | 2,10 % |
| **CE3c** | Se han instalado temas o plantillas para modificar la apariencia. | 12 % | 1,80 % |
| **CE3d** | Se han publicado contenidos estructurados. | 14 % | 2,10 % |
| **CE3e** | Se han planificado copias de seguridad de los ficheros y de la base de datos. | 16 % | 2,40 % |
| **CE3f** | Se han realizado operaciones de restauración a partir de copias de seguridad. | 16 % | 2,40 % |
| **CE3g** | Se ha verificado el rendimiento del sistema. | 14 % | 2,10 % |
| **Total** | **7 criterios de evaluación** | **100 %** | **15,00 %** |

---

## Rúbrica de evaluación (UD3 · Administración y rendimiento de CMS)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados a la operación diaria, política de backups 3-2-1, restauración verificada y optimización de rendimiento trabajados en el [Boletín UD3](../../ejercicios/ud03.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE3a** *(14 %)*<br>Perfiles y privilegios | Asigna rol administrador a todos los usuarios. | Crea usuarios sin respetar la separación de responsabilidades. | Configura perfiles (administrador, editor, autor, colaborador, suscriptor) aplicando el principio de mínimo privilegio. | Verifica en sesiones separadas qué puede y no puede hacer cada rol y activa políticas de contraseñas seguras / 2FA. | Diseña roles personalizados y audita capacidades (*capabilities*) adaptadas a un organigrama editorial real. |
| **CE3b** *(14 %)*<br>Componentes e idiomas | Instala plugins no verificados o provoca fallos fatales. | Instala complementos sin configurarlos ni revisar compatibilidad. | Instala, configura y actualiza plugins/módulos y paquetes de idioma desde repositorios oficiales (panel o CLI). | Evalúa mantenimiento, compatibilidad PHP y seguridad antes de instalar; elimina complementos inactivos. | Implementa flujos de actualización seguros (entorno de pruebas/*staging* + copia previa + actualización CLI). |
| **CE3c** *(12 %)*<br>Temas y plantillas | Mantiene el tema por defecto sin configurar. | Instala un tema pero no adapta menús, logotipo ni regiones. | Instala y configura un tema estable adaptando identidad visual, menús, cabecera, pie y diseño adaptable. | Gestiona widgets/bloques, tipografías locales y elimina temas sobrantes dejando solo uno de respaldo oficial. | Verifica accesibilidad básica, contraste y ausencia de recursos externos bloqueantes tras configurar el tema. |
| **CE3d** *(14 %)*<br>Contenidos estructurados | Publica contenido desordenado sin taxonomías ni jerarquía. | Crea entradas y páginas sueltas sin categorías ni navegación coherente. | Publica páginas estáticas, entradas, categorías, etiquetas, menús y multimedia optimizada con estructura clara. | Aplica flujo editorial (borrador, revisión, publicación programada) y metadatos SEO básicos. | Organiza un portal completo con taxonomías jerárquicas, bloques reutilizables y medios optimizados (`WebP`/`AVIF`). |
| **CE3e** *(16 %)*<br>Planificación de backups | No realiza copias de seguridad o solo respalda ficheros sin BD. | Realiza una copia manual puntual sin rotación ni documentación. | Planifica y ejecuta copias completas de **ficheros + base de datos** definiendo periodicidad, retención y ubicación. | Automatiza copias mediante script Bash + `cron` (`mariadb-dump` + `tar`) aplicando la **regla 3-2-1** y *checksums* SHA-256. | Cifra copias externas, implementa rotación automática y registra logs/alertas ante fallos de respaldo. |
| **CE3f** *(16 %)*<br>Restauración verificada | No ha probado nunca a restaurar una copia. | Intenta restaurar pero falla la BD, los permisos o las rutas. | Restaura completamente ficheros y BD tras un incidente simulado recuperando el CMS operativo. | Verifica integridad de tablas, enlaces, medios y credenciales tras restaurar, incluso cambiando de dominio/URL (`search-replace`). | Realiza simulacro completo de recuperación ante desastres midiendo **RPO** y **RTO** documentados. |
| **CE3g** *(14 %)*<br>Rendimiento del sistema | No mide tiempos de respuesta ni configura caché. | Ejecuta una prueba aislada sin interpretar los resultados. | Mide tiempos de carga y peticiones/segundo (`ab`/`wrk`/DevTools) y habilita **OPcache**, compresión y caché de página. | Integra caché de objetos (**Redis**), analiza métricas antes/después (TTFB, req/s, percentiles) y optimiza imágenes/BD. | Documenta un informe comparativo de rendimiento con recomendaciones justificadas sobre servidor web, PHP y caché. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
