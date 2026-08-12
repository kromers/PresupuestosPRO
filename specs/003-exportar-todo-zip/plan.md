# Implementation Plan: Exportar todos mis presupuestos en un .zip

**Branch**: `003-exportar-todo-zip` | **Date**: 2026-08-12 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/003-exportar-todo-zip/spec.md`

## Summary

Un botón en la lista de presupuestos que empaqueta, en un solo `.zip`, un PDF por
presupuesto más el archivo de datos restaurable que la aplicación ya sabe producir.

La feature se apoya en dos piezas que **ya existen** y no reinventa ninguna: el generador de
PDF de [src/pdf/generarPdf.ts](../../src/pdf/generarPdf.ts) y el constructor de copias de
[src/almacen/copia.ts](../../src/almacen/copia.ts). El trabajo real son tres cosas:

1. **Partir `generarPdf` en constructor + consumidores**, para poder obtener los bytes de un
   PDF sin dispararlo como descarga. Esto hace que «el PDF del zip es idéntico al de la app»
   (FR-011) sea cierto por construcción y no por vigilancia (decisión [D2](./research.md)).
2. **Un módulo de orquestación** que recorre los presupuestos, acumula los fallos, empaqueta
   con `fflate` y descarga.
3. **Funciones puras de nombres de archivo**, con el saneado de caracteres de FR-017.

Se añade **una** dependencia (`fflate`), cargada bajo demanda igual que jsPDF, de modo que el
paquete inicial no crece. `src/dominio/calculo.ts`, `src/dominio/dinero.ts` y el contenido
del PDF no se tocan en absoluto: son la garantía de que los importes siguen cuadrando.

## Technical Context

Se hereda sin cambios de las specs [001](../001-generador-presupuestos/plan.md) y
[002](../002-index-y-rediseno-visual/plan.md). Solo se anota lo propio de esta feature.

**Language/Version**: TypeScript 5.6 + React 18.3, Vite 5.4. Node 20 LTS solo para construir.

**Primary Dependencies**: las actuales (`react`, `react-dom`, `react-router-dom`) más
`jspdf` / `jspdf-autotable` bajo demanda. **Nueva**: `fflate` ^0.8.3, sin dependencias
transitivas, también bajo demanda.

**Storage**: `localStorage`, en **solo lectura** para esta feature. No se escribe ni una
clave (FR-020).

**Testing**: Vitest sobre jsdom + React Testing Library. El contenido del zip se verifica
reabriéndolo con `unzipSync` dentro de la propia prueba (decisión [D7](./research.md)).

**Target Platform**: navegadores de escritorio y móvil actuales. El zip resultante se abre
con doble clic en Windows, macOS y Linux (SC-005).

**Project Type**: SPA estática, sin servidor. Cero llamadas de red tras la carga inicial.

**Performance Goals**: 50 presupuestos empaquetados en menos de 30 segundos (SC-006), con el
contador repintándose durante toda la espera. Paquete inicial ≤ 150 KB comprimidos: se
mantiene porque `fflate` entra por `import()` dinámico.

**Constraints**: todo ocurre en el ordenador del freelancer, sin red (FR-023). El hilo
principal debe cederse entre presupuestos o el contador no llega a pintarse
(decisión [D4](./research.md)).

**Scale/Scope**: de 1 a 200 presupuestos. Dos archivos nuevos de código, dos de prueba, y
una modificación acotada en dos archivos existentes.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Estado | Justificación |
|---|---|---|
| **I. Simplicidad Ante Todo** | ✅ PASS | Una dependencia nueva, sin transitivas, y justificada en [D1](./research.md) frente a las tres alternativas evaluadas. Ninguna carpeta nueva ([D5](./research.md)). Se descartan expresamente: Web Worker, escribir el ZIP a mano, motor de plantillas y cualquier estructura de carpetas dentro del zip. |
| **II. Idioma y Mercado: España** | ✅ PASS | Rótulo, contador, avisos y errores en español de España. El saneado de FR-017 conserva «ñ» y tildes justamente porque el mercado es español, y `fflate` marca los nombres como UTF-8 para que lleguen bien a Windows ([D1](./research.md)). La fecha del nombre del zip usa `AAAA-MM-DD`. |
| **III. Cero Alcance Fantasma** | ✅ PASS | No se construye la importación del zip, ni exportación a CSV, ni copias programadas, ni cifrado, ni selección de presupuestos. El botón «Exportar copia de seguridad» que ya existe **no se toca**, ni siquiera su rótulo, pese al riesgo anotado al final de [research.md](./research.md). |
| **IV. Verificable por una Persona No Técnica** | ✅ PASS | [quickstart.md](./quickstart.md) recorre los ocho criterios de éxito pulsando botones y descomprimiendo archivos. El único punto que exige juicio humano —comparar dos PDF— se hace abriéndolos uno al lado del otro, como en la spec 001. |
| **V. Datos del Usuario con Respeto** | ✅ PASS | No se pide ni un dato nuevo. Nada sale del ordenador (FR-023). No hay credenciales implicadas: no existe servicio externo al que autenticarse. La exportación es de solo lectura sobre `localStorage`. |

**Resultado del gate inicial: PASS.** Sin violaciones, por lo que *Complexity Tracking* queda
vacío.

**Re-evaluación tras el diseño de la Fase 1: PASS.** El diseño no introdujo ninguna pieza que
no estuviera prevista. La única decisión que rozó el Principio I fue el Web Worker para el
progreso, y se descartó a favor de ceder el hilo con `setTimeout` ([D4](./research.md)).

## Project Structure

### Documentation (this feature)

```text
specs/003-exportar-todo-zip/
├── plan.md              # Este archivo
├── research.md          # Fase 0: las ocho decisiones técnicas
├── data-model.md        # Fase 1: entidades y reglas de nombrado
├── quickstart.md        # Fase 1: guion de validación manual
├── contracts/
│   ├── contenido-zip.md         # Qué hay dentro del archivo y cómo se llama
│   └── modulo-exportacion.md    # Firma y comportamiento de las funciones nuevas
├── checklists/
│   └── requirements.md          # De /speckit-specify
└── tasks.md             # Lo genera /speckit-tasks, no este comando
```

### Source Code (repository root)

```text
src/
├── dominio/
│   └── nombresArchivo.ts        # NUEVO · saneado y composición de nombres (puro)
│   └── nombresArchivo.test.ts   # NUEVO · cobertura exhaustiva
├── almacen/
│   ├── copia.ts                 # SIN CAMBIOS · se reutiliza construirCopia()
│   ├── exportarZip.ts           # NUEVO · orquestación del empaquetado
│   └── exportarZip.test.ts      # NUEVO · se reabre el zip y se comprueba
├── pdf/
│   └── generarPdf.ts            # MODIFICADO · se parte en constructor + consumidores
├── pantallas/
│   └── ListaPresupuestos.tsx    # MODIFICADO · botón, contador y avisos
└── estilos/
    └── tema.css                 # MODIFICADO si hace falta · estilo del contador
```

**Structure Decision**: se mantiene la estructura por riesgo de CLAUDE.md, sin carpetas
nuevas. Lo puro y crítico (`nombresArchivo.ts`) va a `src/dominio/` con cobertura
exhaustiva; la orquestación va a `src/almacen/`, junto a `copia.ts`, porque pertenece a la
misma familia —llevarse los datos— y se apoya en ella. La pantalla solo consume. El
razonamiento completo está en [D5](./research.md).

### Superficie de cambio en archivos existentes

| Archivo | Cambio | Riesgo |
|---|---|---|
| `src/pdf/generarPdf.ts` | Extraer el cuerpo a `construirDocumento()`; `generarPdf()` pasa a ser una envoltura de dos líneas y se añade `bytesPdf()` | **El más alto de la feature.** Toca el archivo que produce el documento del cliente. Mitigación: no se mueve ni una línea de dibujo entre funciones, solo se corta al final; `flujos.test.tsx` debe seguir pasando sin tocarse |
| `src/pantallas/ListaPresupuestos.tsx` | Un botón, dos estados (`exportando`, `avance`) y un aviso | Bajo. Solo presentación |
| `package.json` | `fflate` en `dependencies` | Bajo, pero es la única dependencia nueva del proyecto en dos specs |
| `src/estilos/tema.css` | Solo si el contador necesita estilo propio | Bajo. Ningún valor de color nuevo fuera de este archivo |
| `CLAUDE.md` | Añadir las convenciones nuevas que sean transversales, en el paso final de mantenimiento (ver más abajo) | Bajo. Documentación. Se hace al terminar, no antes |

## Mantenimiento: último paso de la fase final

**Este es el último paso de la implementación, después de que todo lo demás esté terminado y
en verde.** `/speckit-tasks` debe recogerlo como tarea final de la última fase.

> **Actualizar [CLAUDE.md](../../CLAUDE.md) con las decisiones de diseño y convenciones
> nuevas de esta feature, una línea por decisión, con referencia a la spec (p. ej.
> «[003] …»). No incluyas entradas por incluir: asegúrate siempre de que es información
> transversal y relevante para el proyecto que puedan aprovechar futuras features.**

### El filtro, antes de escribir nada

`CLAUDE.md` es la memoria técnica que se lee al empezar **cualquier** trabajo futuro, así que
cada línea que se añade se paga en atención en todas las sesiones siguientes. Una entrada
entra solo si pasa las tres:

1. **Transversal**: sirve fuera de esta feature. Si solo describe cómo funciona el
   empaquetado del zip por dentro, su sitio es [research.md](./research.md), no `CLAUDE.md`.
2. **Duradera**: seguirá siendo cierta dentro de un año. Los números de rendimiento y los
   criterios de aceptación viven en la spec, que es donde se comprueban.
3. **No deducible del código**: si se ve leyendo el archivo o el historial de git, no hace
   falta escribirla.

Ante la duda, **no se añade**. Una `CLAUDE.md` de 60 líneas útiles vale más que una de 200
donde lo importante se diluye.

### Candidatas previstas

Se anotan aquí para no tener que redescubrirlas al final, pero **se revalida cada una en el
momento**: si al implementar resulta que alguna quedó distinta, se corrige o se descarta.

| Candidata | Por qué pasa el filtro |
|---|---|
| `[003]` El PDF tiene un único constructor, `construirDocumento()`. Para obtener bytes se usa `bytesPdf()`; nunca se duplica el dibujo | Es la convención que protege el cuadre de importes en cualquier feature futura que necesite un PDF |
| `[003]` `fflate` empaqueta los `.zip`, cargado bajo demanda como jsPDF. Sin dependencias transitivas | Cambia el stack. La futura spec de importar el zip parte de aquí |
| `[003]` Los bucles largos sobre datos del usuario ceden el hilo entre elementos, o el indicador de avance no se repinta | Trampa transversal: aplica a cualquier operación futura que procese muchos elementos |
| `[003]` El saneado de nombres de archivo vive en `dominio/nombresArchivo.ts`. Cualquier exportación futura lo reutiliza | Fija dónde está y evita una segunda implementación divergente |

### Lo que NO debe subir a `CLAUDE.md`

Se deja escrito para que la tarea final tenga también un criterio de exclusión:

- El reparto STORE/deflate por tipo de archivo: detalle interno de este módulo.
- El objetivo de 30 segundos con 50 presupuestos: es un criterio de éxito y vive en
  [spec.md](./spec.md).
- El riesgo de los dos rótulos de exportación parecidos: observación de esta feature, ya
  anotada en [research.md](./research.md).
- El texto `Sin cliente todavía`: ya está en el código y se ve leyéndolo.

### Alcance del cambio

Solo se añaden líneas a las secciones que ya existen en `CLAUDE.md` («Stack y decisiones
vigentes» y «Convenciones»). No se reestructura el archivo, no se reescriben entradas de las
specs 001 y 002, y no se toca `.specify/memory/constitution.md`: las reglas de producto no
cambian con esta feature.

## Complexity Tracking

> Sin violaciones del Constitution Check. Sección vacía a propósito.
