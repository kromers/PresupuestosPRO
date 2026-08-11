# Specification Quality Checklist: PresupuestosPro v0 — Generador de presupuestos para freelancers

**Purpose**: Validate specification completeness and quality before proceeding to planning
**Created**: 2026-08-05
**Feature**: [spec.md](../spec.md)

## Content Quality

- [x] No implementation details (languages, frameworks, APIs)
- [x] Focused on user value and business needs
- [x] Written for non-technical stakeholders
- [x] All mandatory sections completed

## Requirement Completeness

- [x] No [NEEDS CLARIFICATION] markers remain
- [x] Requirements are testable and unambiguous
- [x] Success criteria are measurable
- [x] Success criteria are technology-agnostic (no implementation details)
- [x] All acceptance scenarios are defined
- [x] Edge cases are identified
- [x] Scope is clearly bounded
- [x] Dependencies and assumptions identified

## Feature Readiness

- [x] All functional requirements have clear acceptance criteria
- [x] User scenarios cover primary flows
- [x] Feature meets measurable outcomes defined in Success Criteria
- [x] No implementation details leak into specification

## Validation Notes

**Iteración 1 — todos los ítems pasan.** Detalle de la comprobación:

- **Sin detalles de implementación**: la spec no menciona lenguaje, framework, base de datos ni hosting. La sección `Dependencies` deja explícito que esas decisiones corresponden a `/speckit.plan`, conforme a la constitución del proyecto ("Restricciones Adicionales"). "PDF" se usa como formato del entregable que el freelancer envía a su cliente, no como decisión técnica.
- **Sin marcadores [NEEDS CLARIFICATION]**: las seis ambigüedades detectadas (gestión de clientes, tipo de IVA configurable, ubicación de la configuración de IRPF, ciclo de vida tras generar el PDF, acciones sobre presupuestos guardados y tratamiento del IVA exento) se resolvieron con el solicitante antes de redactar y quedan registradas en `Assumptions`.
- **Requisitos verificables**: los FR describen comportamientos observables. Los importes del ejemplo de referencia (2.120,00 € / 2.280,00 € / 2.420,00 €) fijan un criterio numérico exacto para los cálculos (SC-003).
- **Criterios de éxito medibles y agnósticos**: los 9 SC usan tiempos, porcentajes y resultados observables; ninguno cita tecnología. SC-008 formaliza el Principio IV de la constitución (verificable por una persona no técnica).
- **Alcance acotado**: la sección `Out of Scope (v0)` enumera 11 exclusiones explícitas, incluidas las derivadas de las decisiones clarificadas (sin IVA por línea, sin CRUD de clientes, sin estados, sin campo libre de exención).
- **Casos límite**: 12 casos límite cubren presupuesto vacío, perfil incompleto, ausencia de logo, cliente particular con retención activada, cambio de tipo de cliente, dependencia del catálogo, reinicio anual del contador, huecos de numeración, validación de líneas, paginación del PDF e importes a cero.

**Iteración 2 (tras `/speckit.clarify`, sesión 2026-08-05) — siguen pasando los 16 ítems.** Cinco clarificaciones adicionales quedaron integradas en la spec (copia de seguridad, obligatoriedad de los datos del cliente, campos de contacto del freelancer, autoguardado y primer uso), lo que eliminó el único término vago que quedaba ("datos de contacto") y cerró dos huecos de fiabilidad y de flujo inicial. Ningún ítem regresó a no cumplido.

**Riesgo aceptado documentado**: FR-032 (presupuestos sin estados, siempre editables) permite que dos PDF distintos con el mismo número lleguen a circular. Fue una decisión consciente del solicitante y está recogida en `Assumptions`.

## Notes

- Items marked incomplete require spec updates before `/speckit.clarify` or `/speckit.plan`
