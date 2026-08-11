# Implementation Plan: Página de inicio y rediseño visual de PresupuestosPro

**Branch**: `002-index-y-rediseno-visual` | **Date**: 2026-08-07 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/002-index-y-rediseno-visual/spec.md`

## Summary

Feature **solo de presentación** sobre la aplicación entregada en la spec 001. Tres piezas:

1. **Página de inicio** (`Inicio.tsx`) como punto de entrada, con la acción principal «Nuevo presupuesto», accesos a las tres secciones y un resumen de actividad calculado al vuelo. La lista de presupuestos se muda de `/` a `/presupuestos`.
2. **Sistema visual único** en `src/estilos/tema.css`: un solo archivo con todas las variables CSS de color, tipografía, espaciado y radios. Ninguna otra hoja declara colores.
3. **Rediseño del PDF** leyendo esas mismas variables en el momento de generarlo, de modo que la paleta tenga una única definición (FR-031) y no dos como hoy.

El stack, las convenciones y la estructura son los de la spec 001 ([plan.md](../001-generador-presupuestos/plan.md), [data-model.md](../001-generador-presupuestos/data-model.md)) y **no cambian**. No se añade ninguna dependencia. `src/dominio/` y `src/almacen/` **no se tocan en absoluto**: son la frontera que garantiza que los cálculos y los datos siguen intactos.

> **Actualizado el 2026-08-07** tras la revisión del [checklist de UX](./checklists/ux.md), que cerró cuatro decisiones y siete lagunas de la spec. Dos afectan al trabajo a realizar: la página de inicio incorpora una acción principal «Nuevo presupuesto» (FR-007b/c), y se añade una tanda de requisitos de accesibilidad (FR-029a a FR-029d: foco visible, recorrido completo por teclado, anuncio del distintivo y de la sección actual, y errores de formulario asociados a su campo). La accesibilidad no es un archivo aparte: se reparte entre `tema.css` (foco), `App.tsx` (navegación), `DistintivoSituacion.tsx` y los formularios de las pantallas.

### Ajustes al encargo, y por qué

Las instrucciones de planificación citaban tres rutas que no existen en el repositorio. Se han trasladado a sus equivalentes reales respetando la instrucción rectora («toma las convenciones de la spec 001 y respétalas»):

| Instrucción recibida | Qué existe de verdad | Decisión |
|---|---|---|
| `specs/001-presupuestospro-v0/` | `specs/001-generador-presupuestos/` | Se toma como referencia el directorio real |
| Plantilla del PDF en `src/services/plantillas/presupuesto.html` | No hay plantilla HTML. El PDF se dibuja por código con jsPDF en `src/pdf/generarPdf.ts` | Se rediseña ese módulo. No se introduce ninguna plantilla HTML ni motor de plantillas: sería una dependencia nueva y un cambio de arquitectura |
| Sistema visual en `public/css/estilos.css` | `public/` solo contiene `favicon.svg`. El CSS vive en `src/estilos/`, por decisión de estructura de la spec 001 | El sistema visual va a `src/estilos/tema.css`. En Vite, `public/` se copia sin procesar y quedaría fuera del empaquetado, contradiciendo la convención que se pide respetar |
| «Limita los cambios a `public/` y a la plantilla del PDF» | La página de inicio (FR-006) es un requisito aprobado y exige un componente y una ruta | Se amplía el alcance a los archivos de presentación estrictamente necesarios (lista abajo). Se mantiene intacto el resto: dominio, almacén y PDF en lo que dice, no en cómo lo dice |

## Technical Context

Se hereda **sin cambios** de [la spec 001](../001-generador-presupuestos/plan.md#technical-context): TypeScript 5 + React 18 + Vite 5, `react-router-dom` 6 en modo hash, `localStorage`, jsPDF bajo demanda, Vitest + React Testing Library, sin backend. Solo se anotan aquí las particularidades de esta feature:

**Dependencias nuevas**: ninguna. `package.json` no se modifica.

**Superficie de cambio**: exclusivamente capa de presentación. `src/dominio/`, `src/almacen/`, `package.json`, `vite.config.ts` y `tsconfig.json` quedan sin tocar.

**Testing**: las pruebas de dominio (`dominio/*.test.ts`, `almacen/copia.test.ts`) deben seguir pasando **sin modificarse** — es la prueba de que no se ha alterado la lógica. `pantallas/flujos.test.tsx` necesita un ajuste de una línea en su punto de entrada (ver «Riesgo conocido»). Se añade una prueba nueva para la derivación Vigente/Caducado.

**Constraints propios**: contraste AA verificable (4,5:1 y 3:1), como máximo 5 tamaños de texto por soporte, cero archivos de tipografía, sin desplazamiento horizontal a 360 px, zonas pulsables ≥ 44 px.

**Performance**: el presupuesto de 150 KB comprimidos de la spec 001 se mantiene. Esta feature solo añade CSS y un componente pequeño; no toca la carga bajo demanda de jsPDF.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Estado | Justificación |
|---|---|---|
| **I. Simplicidad Ante Todo** | ✅ PASS | Cero dependencias nuevas. Un archivo de variables, un componente de página, un componente de distintivo y una función pura. Se descartaron explícitamente: motor de plantillas para el PDF, fuentes incrustadas, barra de navegación inferior, pantalla de «no encontrado» y comprobación automática del contenido del PDF (ver [research.md](./research.md)). |
| **II. Idioma y Mercado: España** | ✅ PASS | Los textos nuevos se limitan a la página de inicio y al distintivo de situación, en español de España. El formato de importes y fechas sigue viviendo en `dominio/dinero.ts` y `dominio/fechas.ts`, que no se tocan. |
| **III. Cero Alcance Fantasma** | ✅ PASS | El plan cubre los FR de la spec y nada más. No se crea la sección «Clientes» (FR-007a), no se introducen los cuatro estados guardados (FR-026b) ni se dejan «preparados», y no se añaden búsqueda, filtros ni gráficas. La acción «Nuevo presupuesto» de la portada (FR-007b) reutiliza el comportamiento existente sin variarlo (FR-007c): es un segundo punto de entrada, no una capacidad nueva. |
| **IV. Verificable por una Persona No Técnica** | ✅ PASS | [quickstart.md](./quickstart.md) recoge el guion de validación manual, incluida la comparación del PDF contra su referencia (FR-037 a FR-040) y la medición de contraste con un comprobador gratuito. |
| **V. Datos del Usuario con Respeto** | ✅ PASS | No se recoge, guarda ni exporta ningún dato nuevo. `src/almacen/` no se modifica y el formato de la copia de seguridad queda idéntico. |

**Resultado del gate inicial: PASS.** Sin violaciones, por lo que *Complexity Tracking* queda vacío.

## Project Structure

### Documentation (this feature)

```text
specs/002-index-y-rediseno-visual/
├── spec.md              # Especificación (ya existente)
├── plan.md              # Este archivo
├── research.md          # Fase 0: las cuatro decisiones de diseño, con alternativas descartadas
├── data-model.md        # Fase 1: qué NO cambia, y la única derivación de vista que se añade
├── quickstart.md        # Fase 1: cómo validar el rediseño a mano, sin leer código
├── contracts/
│   ├── sistema-visual.md    # Contrato de las variables CSS: nombres, valores y contraste
│   └── pdf-maquetacion.md   # Contrato de la nueva maqueta del PDF (aspecto, no contenido)
├── checklists/
│   ├── requirements.md  # Checklist de calidad de la spec (ya existente)
│   └── ux.md            # Checklist de UX; su revisión cerró cuatro decisiones y siete lagunas
└── tasks.md             # Fase 2 (/speckit-tasks — NO lo crea este comando)
```

### Source Code (repository root)

Marcado sobre la estructura de la spec 001. **Solo aparecen los archivos que esta feature toca**; todo lo demás queda exactamente como está.

```text
src/
├── App.tsx                        # ✏️ Ruta «/» → Inicio; lista a «/presupuestos»; comodín → Inicio
├── estilos/
│   ├── tema.css                   # ➕ ÚNICO lugar del sistema visual: color, tipografía, espacio
│   ├── base.css                   # ✏️ Pierde sus variables; se rediseñan cabecera, botones, campos
│   └── pantallas.css              # ✏️ Rediseño de pantallas + estilos de inicio y distintivo
├── dominio/                       # ⛔ NO SE TOCA — es la garantía de que nada funcional cambia
├── almacen/                       # ⛔ NO SE TOCA
├── componentes/
│   ├── situacion.ts               # ➕ Vigente/Caducado y recuentos. Función pura, sin interfaz
│   ├── situacion.test.ts          # ➕ Prueba de la derivación y de la frontera del día
│   └── DistintivoSituacion.tsx    # ➕ La etiqueta visual, con su texto siempre presente
├── pantallas/
│   ├── Inicio.tsx                 # ➕ Página de inicio: accesos y resumen de actividad
│   ├── ListaPresupuestos.tsx      # ✏️ Distintivo en cada fila; clases del nuevo sistema
│   ├── EditorPresupuesto.tsx      # ✏️ Distintivo en la ficha; enlaces «/» → «/presupuestos»
│   ├── Catalogo.tsx               # ✏️ Solo clases y jerarquía visual
│   ├── Perfil.tsx                 # ✏️ Solo clases y jerarquía visual
│   └── flujos.test.tsx            # ✏️ Una línea: el punto de entrada pasa a «/presupuestos»
└── pdf/
    ├── temaPdf.ts                 # ➕ Lee las variables de tema.css y las traduce a RGB
    └── generarPdf.ts              # ✏️ Nueva maqueta. Mismos datos, mismo orden, mismos rótulos
```

**Structure Decision**: se mantiene el proyecto único de la spec 001 y su frontera por riesgo. Esta feature respeta esa frontera de forma estricta y la usa como mecanismo de garantía: **`src/dominio/` y `src/almacen/` no se modifican en ningún archivo**, y sus pruebas deben seguir pasando sin retocarse. Si una tarea de implementación necesita editar algo bajo esos dos directorios, es señal de que se ha salido del alcance de presentación y debe detenerse.

La única novedad estructural es `src/estilos/tema.css`, que existe para que «definida en un único lugar» (FR-018) sea comprobable con un vistazo en lugar de una promesa: es el único archivo del proyecto donde aparece un valor de color.

## Riesgo conocido: las pruebas de flujo existentes

`pantallas/flujos.test.tsx` arranca sus diez pruebas en `/` y pulsa acto seguido «Crear mi primer presupuesto», que es el estado vacío de la lista. Al pasar `/` a ser la página de inicio, **las diez fallan de golpe**. La corrección es una línea en el ayudante `abrirAplicacion()`: `initialEntries={['/presupuestos']}`.

Es un ajuste del punto de partida de la prueba, no de lo que la prueba comprueba, y no relaja ninguna comprobación. Se señala aquí porque, sin él, el criterio «la batería de la spec 001 sigue pasando íntegra» (Assumptions de la spec) es inalcanzable y podría interpretarse erróneamente como una regresión funcional.

Del mismo modo, `EditorPresupuesto.tsx` contiene dos enlaces a `/` rotulados «Volver a mis presupuestos» y «← Mis presupuestos» ([líneas 43 y 102](../../src/pantallas/EditorPresupuesto.tsx)). Deben apuntar a `/presupuestos`, o llevarían al freelancer a la página de inicio contradiciendo su propio rótulo.

## Complexity Tracking

> Sin violaciones de la constitución que justificar. El gate inicial y la reevaluación posterior al diseño resultan ambos PASS.

## Post-Design Constitution Re-Check

Reevaluación tras completar la Fase 1 (modelo de datos, contratos y quickstart):

| Principio | Estado | Comprobación tras el diseño |
|---|---|---|
| I. Simplicidad | ✅ PASS | El diseño no introdujo dependencias. La lectura de variables CSS desde el PDF resultó ser una función de una docena de líneas (`temaPdf.ts`), más simple que mantener la paleta duplicada, que es lo que hay hoy. |
| II. Idioma y Mercado | ✅ PASS | El contrato del PDF conserva literalmente los rótulos en español de la spec 001; el rediseño cambia dónde y cómo se pintan, no qué dicen. |
| III. Cero Alcance Fantasma | ✅ PASS | Los contratos describen el sistema visual y la maqueta del PDF, que son los dos entregables de la spec. No se diseñó ningún sistema de temas configurables ni catálogo de componentes. |
| IV. Verificable sin ser técnico | ✅ PASS | `quickstart.md` cierra con un guion de comprobación manual trazado a los criterios de aceptación, incluida la comparación del PDF con su referencia. |
| V. Datos con respeto | ✅ PASS | `data-model.md` confirma que no hay ni un campo nuevo: la única entidad añadida es una derivación de vista que no se guarda ni se exporta. |

**Resultado: PASS.** El plan puede avanzar a `/speckit-tasks`.
