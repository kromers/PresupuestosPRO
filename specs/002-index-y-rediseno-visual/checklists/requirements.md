# Specification Quality Checklist: Página de inicio y rediseño visual de PresupuestosPro

**Purpose**: Validate specification completeness and quality before proceeding to planning
**Created**: 2026-08-07
**Updated**: 2026-08-09 (tras la segunda pasada de `/speckit-clarify`: 16 aclaraciones resueltas en total)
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

## Notes

- **Todos los criterios superados** (16/16, sin cambios de estado tras ninguna de las dos pasadas de `/speckit-clarify`). La especificación está lista para implementar.
- **Segunda pasada, 2026-08-09**: cerró cinco decisiones más sobre los huecos del [checklist de UX](./ux.md), que pasa de 29/49 a 43/49. Cuatro confirmaron el statu quo o acotaron el alcance (anchos de pantalla, textos largos, sin aviso de perfil en la portada, custodia del PDF de referencia). La quinta **amplía el trabajo**: se decidió incorporar transiciones en hover y foco y una aparición al cambiar de sección (FR-021a), lo que arrastra un requisito nuevo de accesibilidad —respetar la preferencia de movimiento reducido (FR-029e, SC-011c)— que antes no hacía falta.
- Siete aclaraciones resueltas en la sesión del 2026-08-07. Las dos primeras eran contradicciones entre el encargo y la aplicación implementada; las cinco siguientes, ambigüedades que impedían comprobar la feature:
  - **Sección «Clientes»** → no se crea (FR-007a). El FR-008 de la spec 001 sigue vigente.
  - **Estados del presupuesto** → solo Vigente y Caducado, deducidos de la fecha de caducidad ya existente (FR-026a). Borrador, Enviado, Aceptado y Rechazado quedan expresamente fuera (FR-026b). El FR-032 de la spec 001 sigue vigente.
  - **Tipografía** → una familia por soporte, sin incrustar archivos de fuente (FR-020a, SC-005/SC-005a). Resuelve un SC-005 que antes era imposible de cumplir al pie de la letra.
  - **Contraste** → listón AA cuantificado, 4,5:1 y 3:1, en tema claro, oscuro y PDF (FR-028/028a/028b, SC-011a). Sustituye al vago «contraste suficiente».
  - **Navegación** → barra superior, con el rótulo del producto como acceso a Inicio (FR-014a/014b, FR-017/017a).
  - **Dirección desconocida** → página de inicio, en silencio, sin pantalla de «no encontrado» (FR-013/013a/013b).
  - **No regresión del PDF** → comparación manual contra un PDF de referencia guardado antes de empezar (FR-037 a FR-040, SC-006).
- La revisión del [checklist de UX](./ux.md) cerró cuatro decisiones más y siete lagunas de redacción: accesibilidad base exigible (FR-029a a FR-029d), cifras trasladadas al cuerpo de los requisitos, acción «Nuevo presupuesto» en la portada (FR-007b/c) y reescritura de SC-001, SC-009 y SC-010 como comprobaciones objetivas. La segunda pasada del 2026-08-09 cerró 14 de los 20 ítems que quedaban abiertos; los 6 restantes no son bloqueantes.
- Consecuencia: la feature **no guarda ningún dato nuevo, no incorpora ninguna dependencia y no enmienda la spec 001**. La única capacidad añadida es un segundo punto de entrada a la creación de presupuestos desde la portada, que reutiliza el comportamiento existente sin variarlo (FR-007c).
- Verificación del cumplimiento de la constitución:
  - **I. Simplicidad Ante Todo** — sin dependencias ni abstracciones nuevas; se descartaron el modelo de estados, la pantalla de clientes, las fuentes incrustadas, la barra de navegación inferior, la pantalla de «no encontrado» y la comprobación automática del PDF.
  - **II. Idioma y Mercado: España** — FR-029, SC-012.
  - **III. Cero Alcance Fantasma** — las contradicciones se elevaron como preguntas en lugar de construirse por iniciativa propia; se descartó incluso dejar «preparados» los estados no usados.
  - **IV. Verificable por una Persona No Técnica** — SC-013; todos los criterios se comprueban usando la aplicación y el PDF. El contraste se mide con un comprobador gratuito (SC-011a) y la no regresión del PDF, abriendo dos documentos en paralelo (FR-040).
  - **V. Datos del Usuario con Respeto** — no se recoge ni se guarda ningún dato nuevo (FR-002, FR-008).
