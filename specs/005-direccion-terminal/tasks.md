# Tasks: Dirección visual B «Terminal»

**Input**: Documentos de diseño de `/specs/005-direccion-terminal/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: **no se añade ninguna prueba automática nueva.** Es una feature de presentación y el
proyecto no tiene pruebas de navegador a propósito ([D8](./research.md)). Las existentes deben
seguir pasando **sin modificarse**, y `src/pantallas/flujos.test.tsx` es la red de seguridad de
que esto no ha tocado la funcionalidad. La validación visual es manual, con
[quickstart.md](./quickstart.md).

**Organization**: las tareas se agrupan por historia de usuario. La fase 2 es bloqueante: sin los
trece tokens, el ancho único y el componente de iconos no hay nada sobre lo que construir.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: se puede hacer en paralelo (archivo distinto, sin dependencias pendientes)
- **[Story]**: a qué historia pertenece (US1 a US5)
- Toda tarea indica su archivo exacto

## Path Conventions

Proyecto único, SPA estática. Todo el código bajo `src/`. Las pruebas viven junto al archivo que
prueban. **`src/dominio/` y `src/almacen/` no se tocan**: si una tarea acaba abriéndolos, la
feature se ha salido de su alcance.

> ⚠️ **No ejecutar `npm run format`.** Su script es `prettier --write .` y pasa por todo el
> repositorio, incluidos `src/dominio/`, `src/almacen/` y `flujos.test.tsx`. En la rama 004
> reescribió unos 90 archivos y hubo que revertirlo entero. Ver T057.

---

## Phase 1: Setup

**Purpose**: línea de partida comprobada. El presupuesto de ejemplo y `referencia.pdf` **ya
existen** si se preparó la rama 004: se reutilizan, no se rehacen.

- [ ] T001 Confirmar que existe el `referencia.pdf` generado desde `main` y la copia `.json` del paso 0 de [quickstart.md](./quickstart.md). Si no existen, crearlos siguiendo ese paso
- [ ] T002 Duplicar el presupuesto de ejemplo hasta tener **diez o más**: la densidad es la apuesta de esta dirección y con uno solo no se puede validar (SC-001)
- [X] T003 En la rama `005-direccion-terminal`, ejecutar `npm install && npm test && npm run lint && npm run build` y confirmar que todo pasa **antes** de tocar nada
- [X] T004 [P] Anotar el peso del paquete inicial de `main` para comparar al final: la referencia medida es **67,7 kB comprimidos** (SC-027)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: el vocabulario visual, el ancho único y las catorce formas. **Todas las historias
dependen de esta fase.**

- [X] T005 Reescribir la paleta de `src/estilos/tema.css` con los **trece** colores del tema oscuro de [contracts/sistema-visual.md](./contracts/sistema-visual.md), añadiendo `--superficie-alta` como token nuevo y conservando los otros doce nombres
- [X] T006 Añadir en `src/estilos/tema.css` los trece del tema claro, con los mismos nombres, dentro del bloque `prefers-color-scheme: dark` invertido según el contrato
- [X] T007 Actualizar los cuatro tokens `--pdf-*` de `src/estilos/tema.css`, **fuera** del bloque de tema oscuro, tal como exige `src/pdf/temaPdf.test.ts`
- [X] T008 Escribir todos los valores de color de `src/estilos/tema.css` en **minúsculas**: `temaPdf.test.ts` compara el texto declarado contra `RESERVA` carácter a carácter y una diferencia de caja rompe la batería
- [X] T009 Añadir a `src/estilos/tema.css` la familia `--familia-mono` con la cadena del contrato, y ajustar los cinco tamaños a 28/20/18/16/13 px y los grosores a 400/500/700
- [X] T010 Ampliar en `src/estilos/tema.css` la escala de espaciado con `--espacio-7: 40px` y `--espacio-8: 56px`, y añadir `--ancho-contenido: 1120px` y `--ancho-formulario: 560px`
- [X] T011 Añadir a `src/estilos/tema.css` el segundo radio, las dos elevaciones sobre `--sombra` y bajar `--transicion` a 100 ms
- [X] T012 En `src/estilos/base.css`, aplicar `--ancho-contenido` **tanto a `.app__contenido` como a `.cabecera__interior`**, de modo que el rótulo del producto y el borde del contenido caigan en la misma vertical en las cinco pantallas (FR-016, SC-009)
- [X] T013 [P] Crear `src/componentes/Icono.tsx` con las catorce formas del inventario de [data-model.md](./data-model.md) como rutas SVG en línea, con `currentColor`, `aria-hidden="true"`, `focusable="false"` y **trazo geométrico de 1,5 px con esquinas vivas** (`stroke-linecap="butt"`, `stroke-linejoin="miter"`)
- [X] T014 Ejecutar `npm test` y confirmar que `src/pdf/temaPdf.test.ts` sigue en verde tras T005–T008 **sin haberlo modificado**

**Checkpoint**: la aplicación ya lleva la paleta y el ancho nuevos aunque la lista siga siendo de
tarjetas.

---

## Phase 3: User Story 1 — La lista se lee como un registro (P1) 🎯 MVP

**Goal**: convertir la lista en una tabla densa con columnas alineadas y datos en monoespaciada.

**Independent test**: con diez presupuestos, la lista cabe en una ventana de 900 px de alto y los
importes se alinean por su unidad. No hace falta tocar ninguna otra pantalla.

- [X] T015 [US1] En `src/estilos/pantallas.css`, rehacer `.listaPresupuestos` y `.presupuestoFila` como rejilla de columnas —identificador, cliente, situación, importe, acciones— según [data-model.md](./data-model.md), sin hueco entre filas y **sin radio de esquina** (FR-014)
- [X] T016 [US1] En `src/estilos/pantallas.css`, separar las filas con un filete de 1 px de `--borde` en lugar del hueco actual
- [X] T017 [US1] En `src/estilos/pantallas.css`, añadir la fila de cabecera de columnas con fondo `--superficie-alta` y rótulos a `--texto-menor` en `--tinta-suave` (FR-015)
- [X] T018 [US1] En `src/estilos/pantallas.css`, ocultar la cabecera de columnas y apilar las filas por debajo del punto de corte de 720 px, **sin añadir ningún punto de corte nuevo** (FR-030)
- [X] T019 [US1] En `src/estilos/pantallas.css`, aplicar `--familia-mono` con `font-variant-numeric: tabular-nums` al número de presupuesto, a la fecha y al importe de cada fila; dejar el nombre del cliente en sans ([D4](./research.md))
- [X] T020 [US1] En `src/estilos/pantallas.css`, retirar el color de marca del número de presupuesto: se distingue por familia (FR-011)
- [X] T021 [US1] En `src/pantallas/ListaPresupuestos.tsx`, añadir la fila de cabecera de columnas al marcado, manteniendo la lista como `ul`/`li` y **sin convertirla en `<table>`** ([D3](./research.md))
- [X] T022 [US1] En `src/pantallas/ListaPresupuestos.tsx`, añadir los iconos de `abrir`, `duplicar` y `eliminar` junto a sus rótulos, sin sustituirlos
- [ ] T023 [US1] Ejecutar el recorrido **V1** de [quickstart.md](./quickstart.md) con diez presupuestos

**Checkpoint**: US1 entregable por sí sola. La lista ya es la de esta dirección.

---

## Phase 4: User Story 2 — El tema oscuro deja de ser gris sobre gris (P2)

**Goal**: que los tres niveles de superficie se perciban de verdad y dibujen la interfaz sin
depender de bordes.

**Independent test**: con el aparato en modo oscuro, tapar los bordes de una fila y de una
cabecera y comprobar que siguen distinguiéndose.

- [X] T024 [US2] En `src/estilos/pantallas.css`, subir la fila sobrevolada a `--superficie-alta` y aplicar la transición de 100 ms (FR-013)
- [X] T025 [US2] En `src/estilos/pantallas.css`, dar `--superficie-alta` al bloque de totales del editor y a la cabecera de la tabla de líneas, para que los tres niveles se usen de forma coherente en toda la aplicación
- [X] T026 [US2] En `src/estilos/pantallas.css` y `src/estilos/base.css`, retirar de tarjetas y filas los bordes de 1 px que hoy hacen el trabajo de la elevación, dejando el filete solo donde separa (FR-005)
- [X] T027 [US2] En `src/estilos/base.css`, aplicar `--elevacion-1` y `--elevacion-2` donde corresponda, sabiendo que **en oscuro la elevación percibida la produce el salto de superficie y no la sombra** ([D1](./research.md))
- [X] T028 [US2] Verificar con un comprobador de contraste que las tres superficies del tema oscuro dan **1,16 / 1,23 / 1,43**, y corregir el contrato si algún número real no coincide (SC-005)
- [X] T029 [US2] Verificar que los ocho colores de texto del tema oscuro pasan AA **contra las dos superficies**, que es el caso que rompió los valores iniciales ([D2](./research.md))
- [ ] T030 [US2] Recorrer la aplicación en **tema claro** y confirmar que sigue siendo plenamente utilizable y legible (FR-032)
- [ ] T031 [US2] Ejecutar el recorrido **V2** de [quickstart.md](./quickstart.md)

---

## Phase 5: User Story 3 — El documento parece calculado (P3)

**Goal**: llevar la monoespaciada a los datos del PDF sin cambiar ni un dato.

**Independent test**: descargar el PDF y compararlo con `referencia.pdf`.

- [X] T032 [US3] Actualizar los cuatro valores del mapa `RESERVA` en `src/pdf/temaPdf.ts` para que sean copia literal en minúsculas de los `--pdf-*` de `src/estilos/tema.css`
- [X] T033 [US3] En `dibujarCabecera` de `src/pdf/generarPdf.ts`, pasar el número a `courier` bold 12 y **dejar el titular `PRESUPUESTO` en `helvetica`** ([D5](./research.md)); filete de marca según [contracts/pdf-maquetacion.md](./contracts/pdf-maquetacion.md)
- [X] T034 [US3] En `dibujarFechas` de `src/pdf/generarPdf.ts`, pasar las dos fechas a `courier` 10 conservando el rótulo en `helvetica`
- [X] T035 [US3] En `dibujarTabla` de `src/pdf/generarPdf.ts`, pasar las columnas de cantidad, precio unitario e importe a `courier` 10 mediante `columnStyles`, dejando la descripción y la cabecera en `helvetica`
- [X] T036 [US3] En `dibujarTotales` de `src/pdf/generarPdf.ts`, pasar los importes de base, IVA, retención y total a `courier`, dejando sus rótulos en `helvetica`
- [X] T037 [US3] Revisar `src/pdf/generarPdf.ts` entero y confirmar que **ninguna cadena de texto ha cambiado** y que no se ha movido ningún dato entre las seis funciones de dibujo
- [ ] T038 [US3] Ejecutar el recorrido **V4** de [quickstart.md](./quickstart.md), incluida la descarga con el aparato en modo oscuro y la comprobación de acentos y «€»

---

## Phase 6: User Story 4 — La interfaz responde (P4)

**Goal**: tres niveles de botón, estado pulsado, estado de trabajo y peligro solo al acercarse.

**Independent test**: con el ratón y el tabulador sobre la lista.

- [X] T039 [US4] En `src/estilos/base.css`, definir los **tres niveles** de botón del contrato y añadir el `:active` obligatorio a todos ellos (FR-020, FR-022)
- [X] T040 [US4] En `src/estilos/base.css`, hacer que la acción de peligro se vea como terciario en reposo y solo adopte `--peligro` en `:hover` y `:focus-visible` (FR-021)
- [X] T041 [US4] En `src/estilos/base.css`, añadir `:active` a enlaces, enlaces de navegación y campos, y revisar el contorno de foco contra el contraste del contrato
- [X] T042 [US4] En `src/componentes/Boton.tsx`, admitir el nivel terciario y una propiedad de **estado de trabajo** que deshabilite el botón y sustituya su rótulo por el texto de avance (FR-023)
- [X] T043 [US4] En `src/pantallas/ListaPresupuestos.tsx`, mover el contador de la exportación al propio rótulo del botón **conservando la redacción «Preparando la copia… N de M»**, para que `ListaPresupuestos.test.tsx` siga pasando sin tocarlo ([D8](./research.md))
- [X] T044 [US4] En `src/pantallas/ListaPresupuestos.tsx`, repartir las cuatro acciones de la barra entre los tres niveles (FR-020, SC-024)
- [X] T045 [US4] En `src/estilos/pantallas.css`, retirar las reglas huérfanas del párrafo de avance tras T043
- [X] T046 [US4] En `src/componentes/DistintivoSituacion.tsx` y `src/estilos/pantallas.css`, sustituir el contorno por un **punto de color de 6 px** más el rótulo en `--tinta-suave`, conservando el texto escrito y el anuncio al lector de pantalla (FR-024)
- [X] T047 [P] [US4] En `src/componentes/Aviso.tsx`, añadir los iconos `aviso-error` y `aviso-informacion` junto al título
- [X] T048 [P] [US4] En `src/componentes/CampoTexto.tsx` y `src/componentes/CampoImporte.tsx`, revisar los estados y **garantizar que ningún campo baja de `--texto-base`**, sea mono o sans (FR-009, SC-011)
- [ ] T049 [US4] Ejecutar el recorrido **V5** de [quickstart.md](./quickstart.md)

---

## Phase 7: User Story 5 — Comparación sin perder datos (P5)

**Goal**: garantizar que esta rama no ha tocado nada de lo que depende la comparación.

- [X] T050 [US5] Confirmar con `git diff main --name-only` que **ni `src/dominio/` ni `src/almacen/`** aparecen entre los archivos modificados
- [X] T051 [US5] Comprobar que las claves de almacenamiento y el formato guardado siguen siendo los de `main`, revisando `src/almacen/almacen.ts` **sin modificarlo**
- [ ] T052 [US5] Ejecutar el recorrido **V9** de [quickstart.md](./quickstart.md): alternar con `004-direccion-despacho` y comprobar que el presupuesto de ejemplo, el catálogo y el logo siguen intactos en las dos

---

## Phase 8: Polish & Cross-Cutting Concerns

- [X] T053 En las cinco pantallas —`src/pantallas/Inicio.tsx`, `ListaPresupuestos.tsx`, `EditorPresupuesto.tsx`, `Catalogo.tsx` y `Perfil.tsx`— aplicar el ritmo de espaciado nuevo y añadir los iconos que faltan, siempre acompañando a su rótulo
- [X] T054 En `src/estilos/pantallas.css`, limitar a `--ancho-formulario` la columna de campos del perfil, del catálogo y de la cabecera del editor (FR-017, SC-010)
- [X] T055 En `src/pantallas/Inicio.tsx`, dejar las cifras del resumen **en sans** con cifras tabulares ([D6](./research.md)) y hacer que **pierdan el color de estado cuando valen cero** (FR-012)
- [X] T056 Comprobar en `src/pantallas/flujos.test.tsx` (**sin modificarlo**) que la consulta `getByRole('link', { name: 'Presupuestos' })` sigue encontrando el enlace: los iconos deben llevar `aria-hidden`
- [X] T057 Ejecutar `npm test` y `npm run lint` y dejarlos en verde. **`npm run format` NO se ejecuta tal cual**: formatear solo lo modificado con `npx prettier --write src/estilos src/componentes src/pantallas/Inicio.tsx src/pantallas/ListaPresupuestos.tsx src/pantallas/EditorPresupuesto.tsx src/pantallas/Catalogo.tsx src/pantallas/Perfil.tsx src/pdf/generarPdf.ts src/pdf/temaPdf.ts`
- [ ] T058 [P] Ejecutar los recorridos **V3**, **V6** y **V7** de [quickstart.md](./quickstart.md): ancho único, color y ceros, iconos, móvil y accesibilidad
- [ ] T059 [P] Ejecutar el recorrido **V8**: cero peticiones de tipografía, cero a terceros, y peso del paquete
- [X] T060 Ejecutar el recorrido **V10**: cero resultados de `#`, `rgb(` y `hsl(` en `base.css` y `pantallas.css`, y `git diff main --name-only` sin `dominio/`, `almacen/` ni `flujos.test.tsx`
- [ ] T061 Repasar los 27 criterios de éxito de [spec.md](./spec.md) uno a uno contra lo implementado y anotar cualquiera que no se cumpla
- [X] T062 Actualizar [specs/README.md](../README.md) con la fila de esta feature, su estado y su rama

---

## Dependencies

```text
Fase 1 (Setup)
   └─> Fase 2 (Foundational: 13 tokens + ancho único + Icono)  ← BLOQUEANTE
          ├─> Fase 3 · US1 (la tabla)      ── entregable por sí sola
          │      └─> Fase 4 · US2 (superficies aplicadas)
          ├─> Fase 5 · US3 (PDF)           ── entregable por sí sola
          ├─> Fase 6 · US4 (estados)
          └─> Fase 7 · US5 (compatibilidad)
                 └─> Fase 8 (Polish)
```

**Dependencias reales:**

- **T005–T012 antes que todo.** Cambiar un token después obliga a repasar lo hecho.
- **T008 antes de T032.** Si `tema.css` lleva mayúsculas y `RESERVA` minúsculas, `temaPdf.test.ts`
  rompe y parecerá un fallo del PDF cuando es de caja. Ocurrió en la rama 004.
- **US2 después de US1**: la superficie alta se aplica sobre la cabecera de tabla, que la crea US1.
- **T043 antes de T045**: primero se mueve el contador, después se limpian sus reglas huérfanas.
- **US3 (PDF) es independiente de US1, US2 y US4**: solo comparte con ellas los tokens.

## Parallel Execution Examples

**Fase 2**: T013 (`Icono.tsx`) es un archivo nuevo y va en paralelo con T005–T012, que son sobre
`tema.css` y `base.css`.

**Entre historias**: con dos personas, US3 (PDF) y US1 (la tabla) avanzan a la vez en cuanto
termine la fase 2. No comparten un solo archivo.

**Fase 6**: T047 y T048 tocan componentes distintos. T039–T041 comparten `base.css` y van en fila.

**Fase 8**: T058, T059 y T060 son tres validaciones manuales independientes.

## Implementation Strategy

**MVP: fase 1 + fase 2 + US1 (23 tareas).** Con la tabla puesta ya se ve si la apuesta de esta
dirección —la densidad— funciona o no, que es lo primero que hay que saber antes de invertir el
resto.

**Incremento 2: US2.** El tema oscuro con sus tres planos. Aquí la dirección está completa de
cara a mirarla.

**Incremento 3: US3 + US4 + US5 + polish.**

**Reglas de parada**:

- Si una tarea obliga a abrir `src/dominio/` o `src/almacen/`, o a modificar
  `src/pantallas/flujos.test.tsx`, parar y revisar el alcance.
- Si al medir, las superficies del tema oscuro no alcanzan 1,15:1 entre contiguas, **parar**: es
  el FR-004 y sin él esta dirección no aporta nada sobre el diseño que sustituye.

---

## Estado de la ejecución (2026-08-20)

**51 de 62 hechas.** Las once pendientes exigen navegador, móvil real o el PDF de referencia.

| Tarea | Por qué sigue abierta |
|---|---|
| T001, T002 | Confirmar el `referencia.pdf` y llegar a diez presupuestos: hace falta el navegador |
| T023 | Recorrido V1: la densidad, con diez presupuestos en una ventana de 900 px |
| T030, T031 | Recorrido V2 y repaso del tema claro |
| T038 | Recorrido V4: comparar el PDF contra la referencia |
| T049 | Recorrido V5: sobrevuelo, pulsado, foco y estado de trabajo |
| T052 | Recorrido V9: alternar con la rama 004 |
| T058, T059 | Recorridos V3, V6, V7 y V8 |
| T061 | Repaso final de los 27 criterios con la aplicación delante |

**Comprobado automáticamente:** 135 de 135 pruebas en verde **sin modificar ninguna**;
`flujos.test.tsx` intacto; cero archivos de `src/dominio/` y `src/almacen/` en el diff; cero
resultados de `#`, `rgb(` y `hsl(` en `base.css` y `pantallas.css`; ESLint limpio; Prettier
ejecutado **solo sobre los archivos de la feature**.

**Contrastes (T028, T029)**: calculados con la fórmula de WCAG, la misma que aplica cualquier
comprobador. Superficies del tema oscuro **1,16 / 1,23 / 1,43**, por encima del listón del
FR-004; los ocho colores de texto pasan AA **contra las dos superficies**.

**Dos desviaciones registradas:**

1. **El marcado de la fila se reestructuró** para tener cinco hijos directos, uno por columna.
   La primera versión usaba `display: contents` con colocación manual en la rejilla, que se
   rompía en cuanto cambiaba el número de elementos.
2. **Las fechas del PDF avanzan midiendo** con `getTextWidth()` en lugar de con posiciones
   fijas, que se solaparían con una fecha más ancha o un rótulo más largo. Las cuatro piezas
   concatenan **exactamente el mismo texto visible** que la cadena anterior: solo cambia con qué
   fuente se pinta cada trozo, que es lo que exige T037.
