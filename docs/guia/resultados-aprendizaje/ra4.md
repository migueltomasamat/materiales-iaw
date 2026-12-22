---
hide:
  - navigation
---

# RA4. Gestiona aplicaciones de ofimática Web integrando funcionalidades y asegurando el acceso a la información.

| Propiedad | Valor |
| :--- | :--- |
| **Código** | `RA4` |
| **Peso en el módulo** | **10 %** |
| **Unidad didáctica asociada** | [UD4. Aplicaciones de ofimática web y trabajo colaborativo](../../temario/ud04/index.md) |
| **Boletín de prácticas** | [Boletín UD4](../../ejercicios/ud04.md) |
| **Número de criterios** | 7 |

## Criterios de evaluación

| Código | Criterio de evaluación | Peso en el RA | Peso global en el módulo |
| :---: | :--- | :---: | :---: |
| **CE4a** | Se han valorado la utilidad y las características de las aplicaciones ofimáticas basadas en Web. | 10 % | 1,00 % |
| **CE4b** | Se han seleccionado aplicaciones ofimáticas Web atendiendo a las necesidades de explotación. | 10 % | 1,00 % |
| **CE4c** | Se ha instalado y configurado la infraestructura hardware y software necesaria. | 16 % | 1,60 % |
| **CE4d** | Se ha instalado y configurado la aplicación ofimática Web. | 20 % | 2,00 % |
| **CE4e** | Se han gestionado los usuarios y el control de accesos. | 18 % | 1,80 % |
| **CE4f** | Se han utilizado las aplicaciones de forma cooperativa. | 14 % | 1,40 % |
| **CE4g** | Se ha elaborado documentación relativa al uso y gestión de las aplicaciones. | 12 % | 1,20 % |
| **Total** | **7 criterios de evaluación** | **100 %** | **10,00 %** |

---

## Rúbrica de evaluación (UD4 · Aplicaciones de ofimática web)

!!! info "Escala de consecución"
    Cada criterio se valora en 5 niveles progresivos aplicados al despliegue y gestión de **Nextcloud Hub + Collabora Online / ONLYOFFICE** trabajados en el [Boletín UD4](../../ejercicios/ud04.md).

<div class="rubric-wrap" markdown>

| Criterio (Peso) | Nivel 1 · Insuficiente (0–2) | Nivel 2 · En proceso (3–4) | Nivel 3 · Suficiente (5–6) | Nivel 4 · Notable (7–8) | Nivel 5 · Excelente (9–10) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CE4a** *(10 %)*<br>Utilidad y características | No reconoce las ventajas de la ofimática web frente a escritorio. | Señala únicamente el acceso desde el navegador. | Valora edición colaborativa en tiempo real, control de versiones, ubicuidad, independencia de SO y reducción de mantenimiento local. | Analiza privacidad, soberanía de datos, cumplimiento **RGPD** y dependencia de conectividad. | Contrasta modelos *SaaS* público frente a nube privada *self-hosted* con argumentos técnicos y legales. |
| **CE4b** *(10 %)*<br>Selección de aplicaciones | No compara opciones ni justifica la elección. | Nombra suites ofimáticas sin evaluar requisitos de explotación. | Compara Nextcloud + Collabora/ONLYOFFICE, Google Workspace y Microsoft 365 seleccionando la solución adecuada. | Evalúa licencias, compatibilidad con formatos abiertos (`ODF` / `OOXML`), integración LDAP/SSO y consumo de recursos. | Elabora un informe de decisión técnica con matriz de requisitos, estimación de costes y plan de migración. |
| **CE4c** *(16 %)*<br>Infraestructura necesaria | No prepara almacenamiento, red ni BD para la plataforma. | Instala contenedores sin persistencia ni configuración de proxy/HTTPS. | Configura infraestructura completa: servidor web/proxy inverso HTTPS, BD dedicada, Redis y volúmenes persistentes. | Dimensiona memoria PHP, límites de subida, `trusted_domains`, tareas en segundo plano (`cron`) y seguridad de red. | Despliega arquitectura limpia y reproducible con Docker Compose resolviendo sin advertencias las comprobaciones de seguridad. |
| **CE4d** *(20 %)*<br>Instalación de ofimática web | No consigue arrancar Nextcloud o falla la integración del editor. | Instala el almacenamiento en nube pero sin edición ofimática en navegador. | Instala **Nextcloud** e integra el editor colaborativo (**Collabora Online / ONLYOFFICE**) mediante protocolo **WOPI**. | Verifica creación y edición de documentos de texto, hojas de cálculo y presentaciones, además de apps complementarias (Calendario/Contactos). | Asegura el tráfico WOPI con lista blanca de orígenes (`allowlist`), certificados TLS y ajuste fino de rendimiento. |
| **CE4e** *(18 %)*<br>Usuarios y control de accesos | Todos los usuarios comparten cuenta o carecen de cuotas. | Crea usuarios sueltos sin grupos ni políticas de contraseñas. | Crea usuarios, grupos departamentales, cuotas de almacenamiento, permisos sobre carpetas compartidas y políticas de acceso. | Habilita **2FA (TOTP)**, caducidad y contraseña en enlaces públicos, auditoría de actividad y restricciones de compartición. | Integra autenticación centralizada (LDAP/OIDC) o políticas de retención/control de acceso por grupos con verificación completa. |
| **CE4f** *(14 %)*<br>Trabajo cooperativo | No demuestra edición ni compartición entre varios usuarios. | Comparte archivos en modo lectura sin edición conjunta. | Edita documentos simultáneamente con varios usuarios, utiliza comentarios, control de versiones y recuperación de papelera. | Configura carpetas de equipo (*Group Folders*), compartición externa controlada y sincronización con cliente de escritorio/WebDAV. | Coordina un flujo documental real entre departamentos demostrando resolución de versiones, trazabilidad y colaboración efectiva. |
| **CE4g** *(12 %)*<br>Documentación de uso y gestión | No aporta manual ni guía de administración. | Entrega capturas aisladas sin estructura ni explicaciones. | Elabora guía de usuario final (acceso, edición, compartición) y ficha básica de administración (altas, cuotas, backups). | Documenta arquitectura, parámetros WOPI, mantenimiento periódico, recuperación de ficheros y preguntas frecuentes. | Produce documentación profesional en Markdown con diagramas, procedimientos paso a paso y políticas de uso aceptable. |

</div>

---

[:lucide-arrow-left: Volver a resultados de aprendizaje](index.md) · [Guía didáctica](../index.md#resultados-de-aprendizaje)
