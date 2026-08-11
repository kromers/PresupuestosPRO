<!--
Sync Impact Report
==================
Version change: (template, unratified) → 1.0.0
Rationale for bump: Initial ratification of a concrete constitution — all placeholder
tokens filled with project-specific principles for the first time (MAJOR/initial per
semver convention for a first release: 1.0.0).

Modified principles:
  - [PRINCIPLE_1_NAME] → I. Simplicidad Ante Todo (new)
  - [PRINCIPLE_2_NAME] → II. Idioma y Mercado: España (new)
  - [PRINCIPLE_3_NAME] → III. Cero Alcance Fantasma (new)
  - [PRINCIPLE_4_NAME] → IV. Verificable por una Persona No Técnica (new)
  - [PRINCIPLE_5_NAME] → V. Datos del Usuario con Respeto (new)

Added sections:
  - Restricciones Adicionales (SECTION_2, filled)
  - Flujo de Desarrollo (SECTION_3, filled)
  - Governance (filled)

Removed sections: none

Deferred / TODO placeholders: none — all bracket tokens resolved. Technology stack
choices are explicitly deferred to per-feature planning (see "Restricciones
Adicionales"), not left as unresolved placeholders.

Templates checked for consistency:
  - plan-template.md: "Constitution Check" section reads gates dynamically from this
    file; no hardcoded principle names found — no edit required.
  - spec-template.md, tasks-template.md, checklist-template.md: no constitution-specific
    references found — no edit required.
-->

# PresupuestosPro Constitution

## Core Principles

### I. Simplicidad Ante Todo
Ante dos soluciones que cumplan el mismo requisito, se elige siempre la más simple de
implementar y mantener. Esta es la versión 1 del producto: no se debe anticipar
complejidad para necesidades futuras hipotéticas. Toda decisión de diseño MUST poder
justificarse como la opción más sencilla disponible para el problema actual.

**Rationale:** Un producto en v1 mantenido por un equipo pequeño no puede permitirse
pagar el coste de abstracciones prematuras.

### II. Idioma y Mercado: España
Todo el producto (interfaz, textos, mensajes de error, documentos PDF generados) MUST
ofrecerse en español de España. La moneda utilizada en presupuestos y cálculos es el
euro (€), con formato numérico y de fecha propios de España (p. ej. "1.234,56 €",
DD/MM/AAAA). No se soportan otros idiomas ni monedas en esta versión.

**Rationale:** El público objetivo son freelancers que operan en el mercado español;
añadir soporte multi-idioma o multi-moneda antes de validar el producto viola el
Principio I.

### III. Cero Alcance Fantasma
NO se implementa ninguna funcionalidad que no esté explícitamente escrita en la spec
vigente. Si durante el desarrollo surge una idea nueva o una mejora, se documenta como
propuesta separada (para una futura spec) y no se construye dentro de la tarea en curso.

**Rationale:** El scope creep es la principal causa de retrasos y complejidad no
planificada en productos v1.

### IV. Verificable por una Persona No Técnica
Cada criterio de éxito de una funcionalidad MUST poder comprobarse usando la
aplicación (haciendo clic, rellenando formularios, descargando el PDF), sin necesidad
de leer código, logs ni consola. Las specs MUST redactar sus criterios de aceptación en
términos de acciones y resultados observables en la interfaz.

**Rationale:** Garantiza que cualquier persona del equipo, técnica o no, puede validar
que una funcionalidad está terminada.

### V. Datos del Usuario con Respeto
La aplicación solicita únicamente los datos imprescindibles para generar el
presupuesto (datos del freelancer, del cliente y de las partidas presupuestadas). No se
piden datos adicionales "por si acaso". El código fuente MUST NOT contener claves,
contraseñas ni secretos embebidos: toda credencial se gestiona mediante variables de
entorno o un gestor de secretos.

**Rationale:** Minimizar los datos recogidos reduce el riesgo para el usuario; los
secretos embebidos en código son una vulnerabilidad de seguridad conocida y evitable.

## Restricciones Adicionales

No se fija todavía ningún stack tecnológico, hosting o framework concreto: se decide en
la fase de planificación (`/speckit-plan`) de cada feature, siempre respetando el
Principio I (Simplicidad). Cualquier elección técnica debe poder explicarse en una
frase a una persona no técnica.

## Flujo de Desarrollo

Toda feature sigue el flujo Spec Kit: `/speckit-specify` → `/speckit-plan` →
`/speckit-tasks` → `/speckit-implement`. Ninguna tarea de implementación se inicia sin
una spec aprobada que la respalde (Principio III).

## Governance

Esta constitución prevalece sobre cualquier otra práctica o convención del proyecto.
Las enmiendas requieren: (1) propuesta por escrito del cambio y su motivo, (2)
actualización de esta constitución con nueva versión, y (3) revisión de las specs y
planes afectados para verificar que siguen cumpliendo los principios. Toda spec, plan y
lista de tareas MUST verificar su cumplimiento con esta constitución antes de
aprobarse. Cualquier complejidad que se aparte del Principio I MUST justificarse
explícitamente en el plan correspondiente.

**Version**: 1.0.0 | **Ratified**: 2026-08-04 | **Last Amended**: 2026-08-04
