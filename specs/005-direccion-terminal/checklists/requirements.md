# Specification Quality Checklist: Dirección visual B «Terminal»

**Purpose**: Validate specification completeness and quality before proceeding to planning
**Created**: 2026-08-19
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

Cuatro observaciones de la validación, ninguna bloqueante:

- **El FR-004 se cuantificó a propósito.** La pre-especificación pedía «tres niveles de
  superficie separados por luminancia real», que no es verificable. Al medir los valores que
  proponía —`#0B0C0E` / `#141619` / `#1C1F24`— resultaron separaciones de **1,08:1 y 1,10:1**
  entre niveles contiguos: exactamente el defecto que esta dirección dice venir a corregir, y el
  mismo con el que tropezó la rama 004. El requisito pasa a exigir **1,15:1 entre contiguos y
  1,35:1 entre extremos**, y se comprobó antes de escribirlo que es alcanzable sin romper ningún
  contraste de texto. Los valores definitivos los fija el contrato en `/speckit-plan`.
- **Valores concretos fuera de la spec, a propósito.** Códigos de color, tamaños y cadenas
  tipográficas viven en la
  [pre-especificación](../../preespecificaciones/005-direccion-terminal.md#reglas-de-diseño-tokens)
  y pasarán al contrato del sistema visual, igual que hicieron las specs 002 y 004. La spec fija
  las reglas y las cardinalidades, que sí son verificables tal cual.
- **SC-023 y SC-027 rozan lo técnico.** La búsqueda de un código de color en archivos y el
  presupuesto de peso son criterios de proyecto vigentes desde la spec 002, no detalles de
  implementación introducidos aquí. Están redactados en términos de lo observable.
- **Cinco historias en lugar de cuatro.** Esta dirección separa «densidad» de «superficies»
  porque son dos apuestas distintas que pueden fallar por separado: se puede conseguir una tabla
  densa con un tema oscuro plano, y al revés. Cada una tiene su prueba independiente.
