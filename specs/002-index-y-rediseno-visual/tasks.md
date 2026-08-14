---
description: "Task list for 002-index-y-rediseno-visual"
---

# Tasks: Página de inicio y rediseño visual de PresupuestosPro

**Input**: Design documents from `/specs/002-index-y-rediseno-visual/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: se incluyen **solo** los que la spec exige: la prueba de la derivación Vigente/Caducado, la prueba de que los colores de reserva del PDF no se separan del tema, y el ajuste del punto de entrada de la batería existente. No se añade TDD generalizado ni comprobación automática del contenido del PDF (decisión D4 de [research.md](./research.md)).

**Organization**: por historia de usuario, para poder parar y validar en cada punto de control.

> **Regenerado el 2026-08-09** tras la segunda pasada de `/speckit-clarify`. Cambios respecto a la lista anterior de 53 tareas: la referencia del PDF se guarda ahora con una copia del generador (T001); `tema.css` incorpora tokens de movimiento y el bloque de movimiento reducido (T004, T005); y aparecen tareas nuevas para textos largos (T031), anchos de pantalla (T032), transiciones (T033), recuentos a cero (T014), excepciones del PDF (T048) y dos auditorías más (T052, T053).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: puede ejecutarse en paralelo (archivos distintos, sin dependencias pendientes)
- **[Story]**: US1, US2, US3
- Rutas exactas en cada descripción

## ⛔ Frontera que no se cruza

`src/dominio/` y `src/almacen/` **no se tocan en ninguna tarea**. Si una tarea parece necesitarlo, es señal de haberse salido del alcance: parar y revisar. Sus pruebas deben seguir pasando **sin modificarse**.

---

## Phase 1: Setup

**Purpose**: capturar el estado de partida antes de tocar nada. Sin esto no hay forma de demostrar después que el PDF no ha perdido datos.

- [X] T001 Generar el **PDF de referencia** siguiendo el apartado «Antes de empezar» de `specs/002-index-y-rediseno-visual/quickstart.md` —perfil completo con logo, cliente empresa/autónomo, tres líneas (una con cantidad decimal), IVA 21 % y retención activada— y guardarlo como `referencia.pdf` **fuera del repositorio, junto a una copia intacta de `src/pdf/generarPdf.ts`**. Como el proyecto no tiene control de versiones, esa copia es lo único que permite regenerar la referencia si se pierde (FR-037, FR-037a)
- [X] T002 Ejecutar `npm test` y anotar el resultado como línea base: debe estar en verde antes de empezar
- [X] T003 [P] Inventariar en `src/estilos/base.css` y `src/estilos/pantallas.css` el estado de partida y anotarlo **en el mensaje del commit de T004**, no en un archivo nuevo: los colores actuales, los tamaños de texto actuales (hoy son 8) y las tres medidas de anchura que T032 debe conservar intactas —el `max-width: 880px` de `base.css` y los dos puntos de corte `min-width: 600px` y `min-width: 720px` de `pantallas.css`. La lista de tamaños la consume T028 para saber qué tamaño viejo sustituye a cuál de los 5 del FR-020

**⚠️ T001 es bloqueante**: si se modifica `src/pdf/generarPdf.ts` antes de capturarlo, hay que revertir para obtenerlo.

**Checkpoint**: referencia guardada con su copia de respaldo, y batería en verde.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: el sistema visual único y la derivación de situación, de los que dependen las tres historias.

**⚠️ CRITICAL**: ninguna historia puede empezar hasta terminar esta fase.

- [X] T004 Crear `src/estilos/tema.css` con **todos** los tokens del contrato [contracts/sistema-visual.md](./contracts/sistema-visual.md): paleta clara, paleta oscura bajo `prefers-color-scheme: dark`, tokens `--pdf-*` **fuera** de ese bloque, escala tipográfica de 5 tamaños y 3 grosores, escala de espaciado, radios, `--toque` y los dos tokens de movimiento `--transicion` (150 ms) y `--aparicion` (200 ms) (FR-018, FR-019, FR-020, FR-021, FR-021a)
- [X] T005 Añadir al final de `src/estilos/tema.css` el bloque `@media (prefers-reduced-motion: reduce)` del contrato, que anula toda transición y toda animación del proyecto. Va **antes** de que T033 introduzca el primer movimiento, para que ninguna animación llegue a existir sin su interruptor (FR-029e, SC-011c)
- [X] T006 [P] Crear `src/componentes/situacion.ts` con la derivación Vigente/Caducado y los recuentos del resumen, importando `fechaCaducidad` y `hoyIso` de `src/dominio/fechas.ts` **sin modificarlo** (FR-008a, FR-026a; decisión D2 de research.md)
- [X] T007 Crear `src/componentes/situacion.test.ts` cubriendo: caducidad futura → vigente, caducidad pasada → caducado, **caducidad hoy → vigente**, que vigentes + caducados suma siempre el total, y que con cero presupuestos los tres recuentos valen cero sin fallar (FR-026a, FR-009b, SC-003)
- [X] T008 Eliminar el bloque `:root` y el bloque de tema oscuro de `src/estilos/base.css`, dejando que consuma las variables de `tema.css`; ningún color literal puede quedar en el archivo (FR-018, SC-004)
- [X] T009 Importar `./estilos/tema.css` **antes** que `base.css` y `pantallas.css` en `src/App.tsx`
- [X] T010 Ejecutar `npm test`: debe seguir en verde, con las pruebas de `src/dominio/` y `src/almacen/` **sin tocar**

**Checkpoint**: existe un único lugar con el sistema visual, la supresión de movimiento está puesta antes que el movimiento, la situación se deriva y se prueba, y nada funcional ha cambiado.

---

## Phase 3: User Story 1 - Aterrizar en una página de inicio que orienta (Priority: P1) 🎯 MVP

**Goal**: la raíz deja de ser la lista y pasa a ser una portada que orienta, con acción principal, accesos y resumen; y la barra superior permite saltar entre secciones desde cualquier página.

**Independent Test**: abrir la dirección base, ver la portada con su acción, sus tres accesos y su resumen; entrar en cada sección desde ahí y saltar entre secciones usando solo la barra, sin botón atrás.

- [X] T011 [US1] Crear `src/pantallas/Inicio.tsx` con: acción principal «Nuevo presupuesto», tres accesos rotulados a Presupuestos, Catálogo y Perfil, y el resumen de actividad (total, vigentes, caducados) consumiendo `src/componentes/situacion.ts`. La portada **no** muestra ningún aviso, marca ni indicador de perfil incompleto: esa condición se sigue comunicando solo al pulsar «Descargar PDF» en el editor (FR-006, FR-007, FR-007b, FR-008, FR-008a, FR-008b)
- [X] T012 [US1] En `src/pantallas/Inicio.tsx`, hacer que «Nuevo presupuesto» reutilice **exactamente** la misma función de creación que usa `src/pantallas/ListaPresupuestos.tsx`, sin variante propia (FR-007c)
- [X] T013 [US1] En `src/pantallas/Inicio.tsx`, redactar los recuentos con concordancia de número: «1 presupuesto» / «2 presupuestos» (FR-009a)
- [X] T014 [US1] En `src/pantallas/Inicio.tsx`, mostrar **siempre los tres recuentos**, incluidos los que valgan cero: con todo caducado se lee «0 vigentes». Ningún recuento se oculta ni cambia la disposición del bloque según qué situaciones haya (FR-009b)
- [X] T015 [US1] En `src/pantallas/Inicio.tsx`, añadir el estado vacío que explica el primer paso cuando no hay ningún presupuesto, coherente con `src/componentes/EstadoVacio.tsx` (FR-010)
- [X] T016 [US1] Reestructurar las rutas en `src/App.tsx`: `/` → `Inicio`, `/presupuestos` → `ListaPresupuestos`, comodín `*` → `Inicio`; mantener `/presupuesto/:id`, `/catalogo` y `/perfil` intactas (FR-006, FR-011, FR-012, FR-013, FR-013a, FR-013b)
- [X] T017 [US1] Cambiar el punto de entrada del ayudante `abrirAplicacion()` en `src/pantallas/flujos.test.tsx` a `initialEntries={['/presupuestos']}`; **no** relajar ninguna comprobación de las diez pruebas
- [X] T018 [US1] Corregir en `src/pantallas/EditorPresupuesto.tsx` los dos enlaces a `/` rotulados «Volver a mis presupuestos» (línea ~43) y «← Mis presupuestos» (línea ~102) para que apunten a `/presupuestos`

**⚠️ T016 deja las diez pruebas de `flujos.test.tsx` en rojo**: arrancaban en `/`, que ya no es la lista. T017 y T018 lo devuelven a verde. Hacer las tres seguidas y no empezar el rediseño visual con la batería en rojo.

- [X] T019 [US1] Rediseñar la barra de navegación en `src/App.tsx` y `src/estilos/base.css`: el rótulo «PresupuestosPro» enlaza a `/`, los tres enlaces de sección a su lado, marca de sección actual, 44 px de zona pulsable y tope de 96 px de alto total a 360 px (FR-014, FR-014a, FR-014b, FR-016, FR-017, FR-017a)
- [X] T020 [US1] Añadir a `src/estilos/pantallas.css` los estilos de la página de inicio: acción principal destacada, tarjetas de acceso y bloque de resumen, todo con tokens de `tema.css`
- [X] T021 [US1] Garantizar el recorrido por teclado de la portada y de la barra en `src/App.tsx`, `src/pantallas/Inicio.tsx` y `src/estilos/base.css`: todos los destinos alcanzables con tabulador y contorno de foco visible en `--marca` (FR-029a, FR-029b)
- [X] T022 [US1] Marcar la sección actual de la barra de forma que un lector de pantalla la anuncie, no solo por color, en `src/App.tsx` (FR-029c)
- [X] T023 [US1] Ejecutar `npm test` y recorrer las comprobaciones **B1–B19** de `specs/002-index-y-rediseno-visual/quickstart.md`, incluidas B14–B15 (la acción «Nuevo presupuesto» crea igual que desde la lista), B16 (singular), B17 (a 360 × 640 px todo se ve sin rodar la página, SC-001), **B18** (los recuentos a cero siguen visibles) y **B19** (la portada no avisa del perfil incompleto)

**Checkpoint**: la portada funciona, la barra lleva a todas partes en una pulsación y la batería sigue verde.

---

## Phase 4: User Story 2 - Ver una aplicación sobria y ordenada (Priority: P2)

**Goal**: las cinco pantallas se ven como un mismo producto, con jerarquía clara, totales que destacan y distintivo de situación en los presupuestos.

**Independent Test**: recorrer inicio, lista, editor, catálogo y perfil comprobando que títulos, tablas, formularios, botones, avisos, distintivos y totales siguen las mismas reglas, y que cada pareja de texto y fondo supera el listón de contraste.

- [X] T024 [P] [US2] Crear `src/componentes/DistintivoSituacion.tsx`: etiqueta con el color de su situación **y siempre su texto** («Vigente» / «Caducado»), consumiendo `src/componentes/situacion.ts` (FR-026, SC-011)
- [X] T025 [US2] Añadir a `src/estilos/pantallas.css` los estilos del distintivo con `--vigente` y `--caducado`, cumpliendo el listón de contraste también en su borde (FR-028b)
- [X] T026 [US2] Dar al distintivo un nombre accesible en `src/componentes/DistintivoSituacion.tsx` para que un lector de pantalla lo anuncie sin depender del color (FR-029c)
- [X] T027 [US2] Mostrar el distintivo en cada fila de `src/pantallas/ListaPresupuestos.tsx` y en la ficha de `src/pantallas/EditorPresupuesto.tsx`, **sin** alterar qué se puede hacer con un presupuesto caducado (FR-026c, FR-026d)
- [X] T028 [US2] Reducir a **5 tamaños y 3 grosores** todos los usos de texto en `src/estilos/base.css` y `src/estilos/pantallas.css`, sustituyendo los 8 tamaños actuales por los tokens de `tema.css` (FR-020, SC-005)
- [X] T029 [US2] Aplicar la jerarquía del contrato en `src/estilos/base.css`: título de página > título de sección > texto corriente, distinguidos por tamaño **y** grosor, con un único título por pantalla (FR-022)
- [X] T030 [US2] Rediseñar tablas y filas en `src/estilos/pantallas.css`: cabecera distinta de las filas, filas separadas por `--borde`, importes alineados a la derecha entre sí (FR-023)
- [X] T031 [US2] Hacer que los textos largos se partan en varias líneas en `src/estilos/pantallas.css` y `src/estilos/base.css`, dejando crecer el alto de su fila. **Prohibido en todo el proyecto** sobre contenido escrito por el usuario: `text-overflow: ellipsis`, `-webkit-line-clamp` y `white-space: nowrap`. Ningún dato visible puede quedar oculto ni exigir abrir el presupuesto para leerse entero (FR-023a, SC-008b)
- [X] T032 [US2] Conservar intactas las tres medidas de anchura inventariadas en T003 —`max-width: 880px` en `src/estilos/base.css` y los cortes `min-width: 600px` y `min-width: 720px` en `src/estilos/pantallas.css`—, adaptando su **contenido** al nuevo sistema visual sin añadir ningún punto de corte nuevo ni ampliar el ancho máximo (FR-027a, SC-008a)
- [X] T033 [US2] Añadir en `src/estilos/base.css` las transiciones de color de fondo, color de texto y contorno de foco en botones, enlaces y campos usando `--transicion`, y en `src/estilos/pantallas.css` la aparición del contenido al cambiar de sección usando `--aparicion`. **No** se anima ningún importe, recuento ni dato del presupuesto, ni ningún desplazamiento de maquetación. Ninguna duración se escribe suelta: todas salen de los tokens de T004 (FR-021a)
- [X] T034 [US2] Unificar la presentación de formularios en `src/estilos/base.css` y `src/componentes/CampoTexto.tsx` / `src/componentes/CampoImporte.tsx`: etiqueta, campo, ayuda y error con la misma disposición y espaciado en las tres pantallas con campos —editor, catálogo y perfil— (FR-024)
- [X] T035 [US2] Asociar cada mensaje de error a su campo en `src/componentes/CampoTexto.tsx`, `src/componentes/CampoImporte.tsx` y `src/componentes/Aviso.tsx`, de modo que un lector de pantalla lo lea al llegar al campo (FR-029d)
- [X] T036 [US2] Rediseñar el bloque de totales en `src/pantallas/EditorPresupuesto.tsx` y `src/estilos/pantallas.css`: el total a pagar, mayor tamaño y único grosor fuerte de su bloque, precedido de un filete (FR-025)
- [X] T037 [P] [US2] Aplicar el sistema visual a `src/pantallas/Catalogo.tsx` y sus estilos en `src/estilos/pantallas.css`
- [X] T038 [P] [US2] Aplicar el sistema visual a `src/pantallas/Perfil.tsx` y sus estilos en `src/estilos/pantallas.css`
- [X] T039 [US2] Aplicar el sistema visual a `src/pantallas/ListaPresupuestos.tsx` y `src/pantallas/EditorPresupuesto.tsx`, respetando el espaciado uniforme y las zonas pulsables de 44 px (FR-021, FR-027)
- [X] T040 [US2] Ejecutar `npm test` y recorrer las comprobaciones **C1–C7 y D1–D20** de `specs/002-index-y-rediseno-visual/quickstart.md`, incluidas D15–D16 (el Narrador anuncia el distintivo, la sección actual y el error asociado a su campo), **D17** (en monitor ancho el contenido queda centrado sin pasar de 880 px), **D18** (un texto de 120 caracteres se lee entero, sin puntos suspensivos), **D19** (las transiciones existen y ninguna pasa de 200 ms) y **D20** (con movimiento reducido no se mueve nada)

**Checkpoint**: la aplicación entera se ve como un producto, en tema claro y oscuro, sin desplazamiento horizontal a 360 px y sin movimiento cuando el usuario no lo quiere.

---

## Phase 5: User Story 3 - Enviar un PDF que transmita la misma imagen profesional (Priority: P3)

**Goal**: el documento que recibe el cliente se reconoce como el mismo producto que la aplicación, diciendo exactamente lo mismo que antes.

**Independent Test**: descargar el PDF de un presupuesto y compararlo con `referencia.pdf` dato a dato, y con la pantalla en cuanto a aspecto.

- [X] T041 [US3] Crear `src/pdf/temaPdf.ts`: lee las variables `--pdf-*` de `tema.css` con `getComputedStyle` sobre el elemento raíz y las convierte a las tripletas RGB de jsPDF, con valores de reserva para cuando no haya hojas de estilo cargadas (FR-031; decisión D1 de research.md)
- [X] T042 [US3] Crear `src/pdf/temaPdf.test.ts` que compruebe que los valores de reserva coinciden con los declarados en `src/estilos/tema.css`, de modo que no puedan separarse en silencio
- [X] T043 [US3] Sustituir en `src/pdf/generarPdf.ts` la tripleta escrita a mano `[29, 78, 216]` y el `setDrawColor(150)` por los valores de `temaPdf.ts`; ningún color literal puede quedar en el archivo (FR-031, SC-004)
- [X] T044 [US3] Rediseñar la maqueta en `src/pdf/generarPdf.ts` según [contracts/pdf-maquetacion.md](./contracts/pdf-maquetacion.md), **conservando las seis funciones y su orden de llamada** y sin mover ningún dato de una a otra: cabecera con filete, bloque de partes diferenciado, fechas, tabla y totales, manteniendo A4 y los márgenes de 18 mm actuales (FR-030, FR-032)
- [X] T045 [US3] En `src/pdf/generarPdf.ts`, destacar `TOTAL A PAGAR` por tamaño y grosor a la vez como importe mayor del documento, y mantener la repetición de la cabecera de tabla en cada página (FR-033, FR-034)
- [X] T046 [US3] Verificar en `src/pdf/generarPdf.ts` que los importes siguen formateándose con espacio normal y guion ASCII, para que acentos, «ñ» y «€» se impriman sin caracteres de sustitución (FR-036a)
- [X] T047 [US3] Comprobar que `src/pdf/temaPdf.ts` devuelve **siempre** los valores claros aunque el aparato esté en tema oscuro, por estar los tokens `--pdf-*` fuera del bloque `prefers-color-scheme: dark` (FR-030a)
- [X] T048 [US3] Comprobar en `src/pantallas/EditorPresupuesto.tsx` que las situaciones que hoy impiden generar el documento —presupuesto sin líneas, perfil incompleto— **siguen bloqueándose antes de generarlo** con la validación heredada `faltantesParaPdf`, con los mismos mensajes y en el mismo sitio. El rediseño **no** inventa ninguna presentación de esos casos dentro del PDF (FR-035b)
- [X] T049 [US3] Ejecutar `npm test` y recorrer las comprobaciones **E8–E18** de `specs/002-index-y-rediseno-visual/quickstart.md`

**Checkpoint**: el documento tiene la imagen de la aplicación. Falta demostrar que dice lo mismo (fase siguiente).

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: demostrar la restricción rectora y cerrar las auditorías que atraviesan las tres historias.

- [X] T050 **Comparación del PDF contra la referencia**: abrir `referencia.pdf` junto al PDF nuevo del mismo presupuesto y repasar la lista fija E1–E7 de `specs/002-index-y-rediseno-visual/quickstart.md`. Cualquier diferencia que no sea de color, tipografía, espaciado o posición es un fallo bloqueante (FR-038, FR-039, FR-040, SC-006)
- [X] T051 [P] **Auditoría de color**: buscar `#`, `rgb(` y `hsl(` en `src/estilos/base.css` y `src/estilos/pantallas.css`; el resultado debe ser cero —la sombra de las tarjetas es el token `--sombra` de `tema.css`—. En `src/pdf/*.ts` la única excepción admitida es el mapa `RESERVA` de `temaPdf.ts`, que `temaPdf.test.ts` vigila contra `tema.css`; cualquier otro color escrito a mano ahí es un fallo. Contar además los tokens de color de cada tema: **máximo doce** por tema de pantalla y **cuatro** `--pdf-*` (FR-018, FR-019, FR-019a, SC-004)
- [X] T052 [P] **Auditoría de movimiento**: buscar `transition` y `animation` en `src/estilos/base.css` y `src/estilos/pantallas.css`; ninguna duración puede aparecer escrita suelta, todas deben venir de `--transicion` o `--aparicion`. Confirmar además que el bloque `prefers-reduced-motion` de `src/estilos/tema.css` sigue presente y que ninguna regla posterior lo pisa (FR-021a, FR-029e)
- [X] T053 [P] **Auditoría de recorte de texto**: buscar `ellipsis`, `line-clamp` y `nowrap` en `src/estilos/base.css` y `src/estilos/pantallas.css`; el resultado debe ser cero sobre contenido escrito por el usuario (FR-023a, SC-008b)
- [X] T054 [P] **Auditoría de contraste**: pegar cada pareja de texto y fondo de `src/estilos/tema.css` en un comprobador gratuito y confirmar 4,5:1 y 3:1 en tema claro, oscuro y PDF, contra los valores de [contracts/sistema-visual.md](./contracts/sistema-visual.md). Los bordes decorativos (`--borde`) quedan exentos; los de control (`--borde-campo`) no (FR-028, SC-011a)
- [X] T055 [P] **Auditoría tipográfica**: contar los tamaños distintos en `src/estilos/tema.css` (máximo 5) y confirmar que no se ha añadido ningún archivo de fuente al proyecto (SC-005, SC-005a)
- [X] T056 **Recorrido completo por teclado** de las cinco pantallas: todos los controles alcanzables, contorno de foco visible en cada uno, ninguno inaccesible sin ratón (FR-029b, SC-011b)
- [X] T057 **Comprobación a 360 px** de las cinco pantallas: cero desplazamiento horizontal y zonas pulsables de al menos 44 px (FR-027, SC-008)
- [X] T058 **Comprobación en pantalla ancha**: abrir la aplicación maximizada en un monitor ancho y recorrer las cinco pantallas; el contenido queda centrado sin pasar de 880 px y la disposición solo cambia en 600 px y 720 px (FR-027a, SC-008a)
- [X] T059 **Comprobación de no regresión de datos**: recorrer A1–A6 de `specs/002-index-y-rediseno-visual/quickstart.md`, incluida la importación de una copia exportada **antes** del rediseño (FR-002, SC-007)
- [X] T060 Revisar el diff completo y confirmar que **ningún archivo bajo `src/dominio/` ni `src/almacen/` aparece tocado** y que `package.json` no ha cambiado (FR-001, FR-002, FR-005)
- [X] T061 [P] Ejecutar `npm run lint` y `npm run build` y dejar ambos limpios
- [X] T062 Marcar en `specs/002-index-y-rediseno-visual/checklists/ux.md` los tres ítems de detalle de diseño que la implementación haya resuelto: CHK001 (qué contiene cada acceso), CHK003 (orden de las tres secciones) y CHK005 (textos de primeros pasos)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: sin dependencias. **T001 bloquea todo**: sin el PDF de referencia y su copia del generador, la fase 6 es imposible
- **Phase 2 (Foundational)**: depende de la fase 1. **Bloquea las tres historias**
- **Phase 3 (US1)**: depende de la fase 2
- **Phase 4 (US2)**: depende de la fase 2. Consume el distintivo, que no existe hasta T024, y los tokens de movimiento, que no existen hasta T004
- **Phase 5 (US3)**: depende de la fase 2 (necesita `tema.css` para leer los tokens del PDF)
- **Phase 6 (Polish)**: depende de las historias que se hayan completado. **T050 exige que T001 se hiciera**

### Dependencias entre historias

- **US1** es independiente: puede entregarse sola como MVP.
- **US2** es independiente de US1 en lo visual, pero **T027 toca la lista y el editor**, que US1 también modifica (T018). Si se trabajan en paralelo, coordinar esos dos archivos.
- **US3** es totalmente independiente de US1 y US2: solo depende de `tema.css`.

### Dentro de cada historia

- El sistema visual antes que las pantallas que lo consumen.
- **T005 (movimiento reducido) antes que T033 (transiciones)**: el interruptor se pone antes que la luz, para que no exista ni un momento en que haya animación sin forma de anularla.
- **T003 (inventario de anchuras) antes que T032**: sin saber qué había, «conservarlo» no es comprobable.
- `situacion.ts` antes que `DistintivoSituacion.tsx`, y este antes que las pantallas que lo muestran.
- `temaPdf.ts` antes de rediseñar `generarPdf.ts`.

### Oportunidades de paralelismo

- **Fase 2**: T006 (situacion.ts) en paralelo con T004 (tema.css) — archivos sin relación.
- **Fase 4**: T037 (Catálogo) y T038 (Perfil) en paralelo; T024 en paralelo con los trabajos de estilo.
- **Fase 6**: T051, T052, T053, T054, T055 y T061 son auditorías independientes.
- **Entre historias**: US3 puede ir en paralelo a US1 y US2 en cuanto termine la fase 2, porque no comparte ningún archivo con ellas.

---

## Parallel Example: Phase 6

```bash
# Seis auditorías independientes, ningún archivo compartido:
Task: "T051 Auditoría de color en src/estilos/ y src/pdf/"
Task: "T052 Auditoría de movimiento en src/estilos/"
Task: "T053 Auditoría de recorte de texto en src/estilos/"
Task: "T054 Auditoría de contraste sobre src/estilos/tema.css"
Task: "T055 Auditoría tipográfica en src/estilos/tema.css"
Task: "T061 npm run lint && npm run build"
```

---

## Implementation Strategy

### MVP primero (solo US1)

1. Fase 1 (**T001 el primero de todos**)
2. Fase 2 completa
3. Fase 3 (US1)
4. **Parar y validar**: B1–B19 del quickstart
5. Ya hay valor entregable: la aplicación orienta al entrar

### Entrega incremental

1. Setup + Foundational → sistema visual único disponible
2. US1 → portada y navegación → validar → entregar (MVP)
3. US2 → aplicación rediseñada → validar → entregar
4. US3 → PDF rediseñado → validar → entregar
5. Fase 6 → demostrar que nada funcional ha cambiado

### Con varias personas

Tras la fase 2: una persona con US1 + US2 (comparten pantallas), otra con US3 en paralelo (no comparte ningún archivo). La fase 6 la hacen entre las dos.

---

## Notes

- **T001 es lo primero que se hace.** Es la única tarea que no se puede recuperar después sin revertir trabajo, y ahora incluye la copia del generador que la hace realmente recuperable.
- `src/dominio/` y `src/almacen/` no aparecen en ninguna tarea: es deliberado y es la garantía de que la feature es solo de presentación.
- Las pruebas de dominio y almacén **no se modifican**. La única prueba existente que se toca es `flujos.test.tsx`, y solo su punto de entrada (T017).
- Se añade un archivo nuevo (`tema.css`), tres módulos nuevos (`situacion.ts`, `DistintivoSituacion.tsx`, `temaPdf.ts`), una pantalla nueva (`Inicio.tsx`) y dos pruebas nuevas. Cero dependencias.
- **El movimiento es lo único que amplía el alcance** respecto a la lista anterior. Si hubiera que recortar por tiempo, T033 es la tarea que se puede dejar fuera sin romper nada: T005 quedaría inerte pero correcto, y D19 dejaría de aplicar. Recortarlo exige enmendar antes el FR-021a.
- Comprometer los cambios por tarea o por grupo lógico; parar en cada punto de control para validar.
