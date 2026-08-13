# Tasks: Exportar todos mis presupuestos en un .zip

**Input**: Documentos de diseño de `/specs/003-exportar-todo-zip/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: **SÍ se incluyen.** La decisión [D7](./research.md) fija tres niveles de prueba y
[quickstart.md](./quickstart.md) exige que `npm test` incluya `nombresArchivo.test.ts` y
`exportarZip.test.ts`. Las pruebas de `src/dominio/` son exhaustivas por convención de
[CLAUDE.md](../../CLAUDE.md).

**Organization**: las tareas se agrupan por historia de usuario. La fase 2 es bloqueante:
sin `bytesPdf()` y sin los nombres de archivo no hay nada que empaquetar.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: se puede hacer en paralelo (archivo distinto, sin dependencias pendientes)
- **[Story]**: a qué historia pertenece (US1, US2, US3)
- Toda tarea indica su archivo exacto

## Path Conventions

Proyecto único, SPA estática. Todo el código vive bajo `src/` en la raíz del repositorio.
Las pruebas viven **junto al archivo que prueban** (`nombresArchivo.test.ts` al lado de
`nombresArchivo.ts`), según [CLAUDE.md](../../CLAUDE.md). No existe carpeta `tests/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: dejar el proyecto listo y con una foto en verde antes de tocar el archivo de más
riesgo de la feature.

- [x] T001 Ejecutar `npm test`, `npm run lint` y `npm run build` sin cambios y anotar que están en verde: es la línea base contra la que se compara el corte de `src/pdf/generarPdf.ts`
- [x] T002 Añadir `fflate` `^0.8.3` a `dependencies` en `package.json` y ejecutar `npm install`; comprobar con `npm view fflate dependencies` que no arrastra dependencias transitivas ([D1](./research.md))

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: las dos piezas que toda historia necesita: poder obtener los bytes de un PDF sin
descargarlo, y saber cómo se llama cada archivo.

**⚠️ CRITICAL**: ninguna historia puede empezar hasta que esta fase esté completa.

### El corte en el generador de PDF ([D2](./research.md), [contracts/modulo-exportacion.md](./contracts/modulo-exportacion.md) §1)

- [x] T003 Extraer el cuerpo de `generarPdf()` a una función privada `construirDocumento({ presupuesto, perfil, logo }: Entrada): jsPDF` en `src/pdf/generarPdf.ts`, cortando **solo** en la última línea para dejar fuera `doc.save()`; ni una línea de dibujo cambia de sitio y las seis funciones `dibujar*` conservan cuerpo, firma y orden de llamada
- [x] T004 Reescribir `generarPdf(entrada: Entrada): Promise<void>` en `src/pdf/generarPdf.ts` como envoltura de dos líneas sobre `construirDocumento()` + `doc.save(\`Presupuesto-${presupuesto.numero}.pdf\`)`, sin cambiar su firma pública ni el nombre del archivo descargado (FR-005)
- [x] T005 Añadir `export async function bytesPdf(entrada: Entrada): Promise<Uint8Array>` en `src/pdf/generarPdf.ts`, que llama a `construirDocumento()` y devuelve `new Uint8Array(doc.output('arraybuffer'))` sin descargar nada
- [x] T006 Ejecutar `npm test` y confirmar que `src/pantallas/flujos.test.tsx` pasa **sin modificarlo**; si hubiera que retocarlo, revertir y rehacer el corte de T003 (invariante 5 del contrato)

### Nombres de archivo ([data-model.md](./data-model.md), [contracts/modulo-exportacion.md](./contracts/modulo-exportacion.md) §2)

- [x] T007 [P] Crear `src/dominio/nombresArchivo.test.ts` con cobertura exhaustiva: los nueve caracteres `/ \ : * ? " < > |` sustituidos uno a uno por `-`, conservación de `ñ`, tildes, espacios interiores, `.`, `,`, `&`, `(`, `)`, recorte de espacios en los extremos, y los casos de referencia `Estudio García`, `Diseño/Web S.L.` → `Diseño-Web S.L.`, `A: B * C?` → `A- B - C-`, `  Espacios  ` → `Espacios` y cadena vacía → cadena vacía
- [x] T008 Crear `src/dominio/nombresArchivo.ts` con `sanearNombre(texto: string): string` (FR-017, FR-017a), `nombrePdfPresupuesto(presupuesto: Presupuesto): string` que produce `{número} - {cliente saneado}.pdf` y usa `Sin cliente todavía` cuando el nombre del cliente está vacío o solo tiene espacios (FR-016, FR-018, [D8](./research.md)), y `nombreArchivoZip(fecha = hoyIso()): string` que produce `presupuestospro-copia-{AAAA-MM-DD}.zip` (FR-015). Funciones puras: sin DOM, sin entrada/salida, sin fecha implícita distinta de la de por defecto
- [x] T009 Ampliar `src/dominio/nombresArchivo.test.ts` con los casos de composición: `nombrePdfPresupuesto` sobre `2026-001` de `Estudio García`, sobre `2026-003` de `Diseño/Web S.L.`, sobre un presupuesto sin cliente, y `nombreArchivoZip('2026-03-15')` → `presupuestospro-copia-2026-03-15.zip`
- [x] T010 Verificar en `src/almacen/copia.ts` que `nombreArchivoCopia(fecha)` acepta la fecha como parámetro y **no duplicar** esa función en `src/dominio/nombresArchivo.ts`: el `.json` del zip reutiliza la existente (FR-013a)

**Checkpoint**: `bytesPdf()` devuelve bytes, los nombres están cubiertos por pruebas y toda la
suite sigue en verde. Las historias pueden empezar.

---

## Phase 3: User Story 1 - Llevarme todos mis presupuestos de una vez (Priority: P1) 🎯 MVP

**Goal**: un botón en la lista de presupuestos que descarga un único `.zip` con un PDF por
presupuesto y el archivo de datos restaurable.

**Independent Test**: crear tres presupuestos (`Estudio García`, `Panadería Luis`,
`Diseño/Web S.L.`), pulsar **Exportar todo (.zip)** una vez y comprobar en la carpeta de
descargas que aparece **un** `presupuestospro-copia-AAAA-MM-DD.zip`; al descomprimirlo, tres
PDF con sus nombres correctos y un `presupuestospro-copia-AAAA-MM-DD.json`, y nada más.

### Tests for User Story 1 ⚠️

> **Escribir estas pruebas ANTES de la implementación y comprobar que fallan.**

- [x] T011 [P] [US1] Crear `src/almacen/exportarZip.test.ts` con el caso feliz: construir un `EstadoApp` de tres presupuestos, llamar a `construirZip()`, reabrir `resultado.bytes` con `unzipSync` de `fflate` y comprobar que hay exactamente **cuatro** entradas, con los nombres `2026-001 - Estudio García.pdf`, `2026-002 - Panadería Luis.pdf`, `2026-003 - Diseño-Web S.L.pdf` y `presupuestospro-copia-{AAAA-MM-DD}.json` (SC-002, FR-014)
- [x] T012 [P] [US1] Añadir a `src/almacen/exportarZip.test.ts` la prueba del archivo de datos: parsear el `.json` extraído del zip y comprobar que `validarCopia()` lo acepta con `ok: true` y que trae perfil, logo, catálogo y **todos** los presupuestos (FR-012, FR-013, FR-013a)
- [x] T013 [P] [US1] Añadir a `src/almacen/exportarZip.test.ts` la prueba de solo lectura: capturar una copia profunda del `EstadoApp` y de `localStorage` antes de exportar y comprobar que ninguno cambia después (FR-020, SC-007)
- [x] T014 [P] [US1] Añadir a `src/almacen/exportarZip.test.ts` la prueba de fallo aislado: forzar que `bytesPdf` lance para un presupuesto concreto, comprobar que el zip se produce igualmente, que `fallidos` contiene el **número** de ese presupuesto (`2026-002`, no su `id`) y que el `.json` sigue trayendo los tres presupuestos completos (FR-022, FR-022a, FR-022b, [D6](./research.md))
- [x] T015 [P] [US1] Añadir a `src/almacen/exportarZip.test.ts` la prueba de fecha única: fijar la fecha del sistema y comprobar que el nombre del zip, el nombre del `.json` de dentro y su campo `exportadoEl` llevan exactamente la misma (FR-015, FR-013a)
- [x] T015a [P] [US1] Añadir a `src/almacen/exportarZip.test.ts` la prueba de estado vacío: con `presupuestos: []`, `construirZip()` rechaza con `SinPresupuestos` y no llega a producir bytes ni a cargar `fflate` (FR-021, FR-014, SC-004)
- [x] T015b [P] [US1] Añadir a `src/almacen/exportarZip.test.ts` la prueba de los casos límite de la spec: un estado con un presupuesto sin líneas, uno caducado y **dos del mismo cliente** produce cuatro PDF, con cuatro nombres distintos y sin filtrar por situación ni por estado de relleno (FR-010, FR-019)
- [x] T015c [P] [US1] Crear `src/pantallas/ListaPresupuestos.test.tsx` con la prueba de fallo total: hacer que `construirZip` rechace con un error genérico y comprobar que aparece un `Aviso` en español, que **no** se llama a `descargarZip` y que el botón vuelve a estar habilitado (FR-022c)

### Implementation for User Story 1

- [x] T016 [US1] Crear `src/almacen/exportarZip.ts` con las interfaces `OpcionesExportacion` (`estado`, `logo`, `onProgreso?`) y `ResultadoExportacion` (`nombreArchivo`, `bytes`, `fallidos`), más `export class SinPresupuestos extends Error` para el caso vacío, según [contracts/modulo-exportacion.md](./contracts/modulo-exportacion.md) §3. `construirZip` **lanza** `SinPresupuestos`; no devuelve un resultado vacío, porque `ResultadoExportacion` exige `bytes` y un `Uint8Array` vacío es descargable por descuido
- [x] T017 [US1] Implementar `construirZip(opciones): Promise<ResultadoExportacion>` en `src/almacen/exportarZip.ts`: **lanzar `SinPresupuestos` si `estado.presupuestos` está vacío, antes de nada** (FR-021); tomar la fecha **una sola vez** con `hoyIso()`; cargar el generador con `const { bytesPdf } = await import('../pdf/generarPdf')` —**nunca con import estático**, o jsPDF entra en el paquete inicial y revienta el presupuesto de 150 KB—; recorrer `estado.presupuestos` pidiendo los bytes a `bytesPdf({ presupuesto, perfil, logo })` dentro de un `try`/`catch` por presupuesto que apunta el `numero` en `fallidos` y continúa; acumular las entradas con el nombre de `nombrePdfPresupuesto()`
- [x] T018 [US1] Añadir en `construirZip()` de `src/almacen/exportarZip.ts` la entrada del archivo de datos: `JSON.stringify(construirCopia(estado, logo), null, 2)` codificado a `Uint8Array`, nombrado con `nombreArchivoCopia(fecha)`, construido **desde el estado completo** y no desde los PDF generados (FR-022a)
- [x] T019 [US1] Empaquetar con `zipSync` de `fflate` en `src/almacen/exportarZip.ts`, importándolo con `import()` dinámico igual que jsPDF, y fijar el nivel de compresión por archivo: `level: 0` para los PDF y nivel por defecto para el `.json` ([D3](./research.md)); devolver `{ nombreArchivo: nombreArchivoZip(fecha), bytes, fallidos }`
- [x] T020 [US1] Implementar `descargarZip(resultado: ResultadoExportacion): void` en `src/almacen/exportarZip.ts` con el mismo patrón de `descargarCopia()` en `src/almacen/copia.ts`: `Blob` de tipo `application/zip`, `<a download>` temporal, `click()`, retirada del nodo y `URL.revokeObjectURL()`
- [x] T021 [US1] Añadir el botón `Exportar todo (.zip)` a la `barraAcciones` de `src/pantallas/ListaPresupuestos.tsx`, junto a los existentes y sin tocar «Exportar copia de seguridad» ni «Importar copia» (FR-006, FR-005)
- [x] T022 [US1] Conectar el botón de `src/pantallas/ListaPresupuestos.tsx` a un manejador que carga el módulo con `const { construirZip, descargarZip, SinPresupuestos } = await import('../almacen/exportarZip')` —dinámico, para que ni `fflate` ni jsPDF lleguen al paquete inicial— y encadena `construirZip({ estado, logo })` con `descargarZip()` en una sola pulsación, sin diálogos ni pasos intermedios (FR-007)
- [x] T023 [US1] Mostrar en `src/pantallas/ListaPresupuestos.tsx` un `Aviso` con los números de los presupuestos cuyo PDF falló cuando `resultado.fallidos` no está vacío, indicando que la copia está incompleta (FR-022b)
- [x] T024 [US1] Envolver el manejador de `src/pantallas/ListaPresupuestos.tsx` en un `try`/`catch` que **distinga `SinPresupuestos` de cualquier otro error**: el primero produce el aviso de lista vacía, el resto un `Aviso` en español sin jerga técnica que deja la pantalla como estaba. Un `finally` restaura el botón en los tres caminos (FR-022c, FR-026a)

**Checkpoint**: la exportación funciona de punta a punta. Es el MVP: se puede entregar aquí.

---

## Phase 4: User Story 2 - Que me avise si no hay nada que guardar (Priority: P2)

**Goal**: con cero presupuestos, un aviso claro en pantalla y **ninguna** descarga.

**Independent Test**: en una aplicación recién abierta y sin presupuestos, pulsar el botón y
comprobar que aparece el aviso y que la carpeta de descargas sigue igual; crear el primer
presupuesto y comprobar que ahora sí descarga.

### Tests for User Story 2 ⚠️

- [x] T026 [P] [US2] Añadir a `src/pantallas/ListaPresupuestos.test.tsx` (creado en T015c) una prueba de React Testing Library: sin presupuestos, pulsar `Exportar todo (.zip)` muestra el aviso de lista vacía y **no** se llama a `descargarZip`

### Implementation for User Story 2

- [x] T028 [US2] Dar en `src/pantallas/ListaPresupuestos.tsx` un `Aviso` propio a `SinPresupuestos`, con el texto en español de España indicando que todavía no hay presupuestos que exportar, distinto del mensaje de error genérico de T024 (FR-021, FR-024)
- [x] T029 [US2] Limpiar en `src/pantallas/ListaPresupuestos.tsx` el aviso de lista vacía al iniciar una exportación posterior, para que al crear el primer presupuesto y volver a pulsar la descarga se produzca con normalidad y sin el aviso anterior colgando

**Checkpoint**: US1 y US2 funcionan de forma independiente.

---

## Phase 5: User Story 3 - Ver que está trabajando cuando tengo muchos presupuestos (Priority: P3)

**Goal**: un contador `Preparando la copia… N de M` que avanza de verdad, con el botón
deshabilitado mientras dura.

**Independent Test**: con cincuenta presupuestos, pulsar el botón y comprobar que el contador
avanza durante toda la espera, que un segundo clic no lanza una segunda exportación y que al
final se descarga un único zip.

### Tests for User Story 3 ⚠️

- [x] T030 [P] [US3] Añadir a `src/almacen/exportarZip.test.ts` la prueba de progreso: pasar un `onProgreso` espía y comprobar que se llama exactamente `total` veces, con `hechos` de 1 a `total`, **incluyendo** los presupuestos cuyo PDF falla (invariante 7 del contrato)
- [x] T031 [P] [US3] Añadir a `src/pantallas/ListaPresupuestos.test.tsx` (creado en T015c) la prueba de doble pulsación: mientras hay una exportación en curso, el botón está deshabilitado y un segundo clic no inicia una segunda exportación (FR-008, FR-026a)

### Implementation for User Story 3

- [x] T032 [US3] Llamar a `opciones.onProgreso?.(hechos, total)` tras cada presupuesto en el bucle de `construirZip()` en `src/almacen/exportarZip.ts`, con `total` calculado una sola vez al arrancar (`Avance` de [data-model.md](./data-model.md))
- [x] T033 [US3] Ceder el hilo principal entre presupuesto y presupuesto en `src/almacen/exportarZip.ts` con `await new Promise((r) => setTimeout(r, 0))`, sin `requestAnimationFrame` ni Web Worker; dejar el motivo en un comentario que apunte a [D4](./research.md), porque sin esto el contador no se repinta aunque el estado de React cambie
- [x] T034 [US3] Añadir en `src/pantallas/ListaPresupuestos.tsx` los estados `exportando: boolean` y `avance: { hechos, total } | null`, alimentados desde el `onProgreso` que se pasa a `construirZip()`
- [x] T035 [US3] Pintar en `src/pantallas/ListaPresupuestos.tsx` el texto `Preparando la copia… {hechos} de {total}` mientras `exportando` es cierto (FR-026)
- [x] T036 [US3] Deshabilitar el botón `Exportar todo (.zip)` en `src/pantallas/ListaPresupuestos.tsx` mientras `exportando` es cierto y devolverlo a su estado normal tanto al empezar la descarga como al producirse un error, con un `finally` que no deje la pantalla bloqueada (FR-008, FR-026a)
- [x] T037 [US3] Añadir en `src/estilos/tema.css` el estilo del texto de avance **solo si hace falta** uno propio; ningún valor de color puede aparecer fuera de este archivo. Si los estilos existentes bastan, no tocar el archivo y anotarlo al cerrar la tarea

**Checkpoint**: las tres historias funcionan de forma independiente.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: comprobar lo que ninguna prueba en jsdom puede ver y dejar la memoria técnica al día.

- [x] T038 [P] Ejecutar `npm run lint` y `npm run format` sobre los archivos nuevos y modificados (`src/dominio/nombresArchivo.ts`, `src/almacen/exportarZip.ts`, `src/pdf/generarPdf.ts`, `src/pantallas/ListaPresupuestos.tsx`) y dejarlos conformes a Prettier: comillas simples, punto y coma, coma final, ancho 100
- [x] T039 Ejecutar `npm run build` y comprobar en su salida que `fflate` aparece como **fragmento aparte** y no dentro del paquete inicial, y que el paquete inicial sigue por debajo de 150 KB comprimidos (apartado 9 de [quickstart.md](./quickstart.md))
- [x] T040 Recorrer los apartados 1 a 4 de [quickstart.md](./quickstart.md) con `npm run dev`: el camino feliz con los tres clientes, el cuadre al céntimo del ejemplo de control (base 2.000,00 € · IVA 420,00 € · retención −300,00 € · **total 2.120,00 €**) abriendo los dos PDF uno al lado del otro, el caso de cero presupuestos y la descompresión del zip comprobando que `Panadería` conserva sus tildes y que `Diseño/Web` no crea ninguna carpeta (SC-001 a SC-005)
- [x] T041 Recorrer los apartados 5 a 8 de [quickstart.md](./quickstart.md): duplicar hasta unos 50 presupuestos y cronometrar que la exportación termina en menos de 30 segundos con el contador avanzando sin tramos congelados, comprobar tras exportar que la lista y los importes no han cambiado ni después de recargar con F5, importar el `.json` sacado del zip con «Importar copia» y comprobar que un presupuesto sin cliente produce `{número} - Sin cliente todavía.pdf` (SC-006, SC-007, FR-013a, FR-018)
- [x] T042 Ejecutar `npm test` completo por última vez y confirmar que las pruebas heredadas de las specs 001 y 002 siguen pasando sin haberse modificado, en especial `src/pantallas/flujos.test.tsx` y las de `src/dominio/calculo.test.ts` con los importes de control 2.120,00 €, 2.280,00 € y 2.420,00 € (FR-001, FR-002)
- [x] T043 **Último paso.** Actualizar `CLAUDE.md` con las convenciones nuevas y transversales de esta feature, una línea por decisión y con el prefijo `[003]`, solo en las secciones «Stack y decisiones vigentes» y «Convenciones» que ya existen. Revalidar cada candidata contra el filtro de tres criterios de [plan.md](./plan.md) —transversal, duradera y no deducible del código— y descartar la que no lo pase: el constructor único del PDF (`construirDocumento()` / `bytesPdf()`), `fflate` bajo demanda para los `.zip`, ceder el hilo en bucles largos sobre datos del usuario, y el saneado de nombres en `dominio/nombresArchivo.ts`. **No** subir el reparto STORE/deflate, el objetivo de 30 segundos, el riesgo de los dos rótulos parecidos ni el texto `Sin cliente todavía`. No reestructurar el archivo ni tocar `.specify/memory/constitution.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Fase 1)**: sin dependencias. T002 antes de T019, que es quien importa `fflate`
- **Foundational (Fase 2)**: depende de la fase 1. **Bloquea todas las historias**
- **US1 (Fase 3)**: depende de la fase 2
- **US2 (Fase 4)**: depende de la fase 2 y del módulo creado en T016–T017
- **US3 (Fase 5)**: depende de la fase 2 y del bucle creado en T017
- **Polish (Fase 6)**: depende de las historias que se quieran entregar. T043 es la última tarea de todo el trabajo

### User Story Dependencies

- **US1 (P1)**: independiente. Es la funcionalidad entera y el MVP
- **US2 (P2)**: da un aviso propio y comprensible al caso vacío, que US1 ya detecta lanzando `SinPresupuestos`. **Se apoya en el módulo de US1**, pero su comportamiento se prueba y se valida por separado: con cero presupuestos no hace falta que US1 funcione para comprobar que no se descarga nada
- **US3 (P3)**: añade el progreso al bucle de US1 y dos estados a la pantalla. Igualmente se prueba por separado. Es lo último que se puede recortar sin romper la promesa de la spec

> **Nota honesta**: US2 y US3 no son historias «independientes de código» —ambas amplían el
> módulo de US1—, sino incrementos independientemente **verificables**. La spec las plantea
> así a propósito: US1 sola ya entrega la copia de seguridad completa.

### Within Each User Story

- Las pruebas se escriben primero y deben fallar antes de implementar
- En la fase 2: T003 → T004 → T005 (mismo archivo, en ese orden), y T006 cierra la fase
- En US1: interfaces (T016) → bucle (T017) → JSON (T018) → empaquetado (T019) → descarga (T020) → pantalla (T021–T024)
- En US3: módulo (T032–T033) antes que pantalla (T034–T036)

### Parallel Opportunities

- **Fase 2**: T007 (pruebas de nombres) puede escribirse en paralelo con T003–T005, que tocan otro archivo. T008–T009 dependen de T007
- **US1**: las siete tareas de prueba T011–T015c son de dos archivos y de casos independientes; se pueden repartir si se acuerda el orden de escritura. La implementación T016–T020 es secuencial sobre un único archivo
- **US2 y US3**: T026 y T030/T031 tocan archivos distintos y son paralelizables entre sí
- **Fase 6**: T038 es paralelizable con el resto; T039–T042 son comprobaciones que conviene hacer en orden; T043 va sola al final
- **Entre historias**: una vez cerrada la fase 2, US2 y US3 pueden repartirse entre dos personas siempre que US1 haya creado ya `src/almacen/exportarZip.ts` (T016–T017)

---

## Parallel Example: Fase 2

```bash
# Dos frentes que no se pisan: el archivo de PDF y el de nombres.
Task: "T003 Extraer construirDocumento en src/pdf/generarPdf.ts"
Task: "T007 Crear src/dominio/nombresArchivo.test.ts con los nueve caracteres conflictivos"
```

## Parallel Example: pruebas de US1

```bash
# Casos independientes del mismo archivo de prueba:
Task: "T011 Caso feliz: cuatro entradas con sus nombres en src/almacen/exportarZip.test.ts"
Task: "T012 El .json del zip pasa validarCopia() en src/almacen/exportarZip.test.ts"
Task: "T013 La exportación no muta el estado en src/almacen/exportarZip.test.ts"
Task: "T014 Un PDF que falla no cancela el zip en src/almacen/exportarZip.test.ts"
Task: "T015 Las tres fechas coinciden en src/almacen/exportarZip.test.ts"
Task: "T015a Sin presupuestos, construirZip rechaza con SinPresupuestos en src/almacen/exportarZip.test.ts"
Task: "T015b Casos límite: sin líneas, caducado y dos del mismo cliente en src/almacen/exportarZip.test.ts"
Task: "T015c Fallo total: aviso en español y botón habilitado en src/pantallas/ListaPresupuestos.test.tsx"
```

---

## Implementation Strategy

### MVP First (solo User Story 1)

1. Fase 1: Setup (T001–T002)
2. Fase 2: Foundational (T003–T010) — **crítica, bloquea todo**
3. Fase 3: User Story 1 (T011–T024, incluidas T015a–T015c)
4. **PARAR Y VALIDAR**: apartados 1, 2, 3 y 6 de [quickstart.md](./quickstart.md) — el apartado 3 ya aplica, porque la guarda de estado vacío entra con T017
5. Con esto el freelancer ya tiene su copia de seguridad completa

### Incremental Delivery

1. Setup + Foundational → `bytesPdf()` y los nombres listos
2. US1 → validar → **MVP entregable**
3. US2 → volver al apartado 3 del quickstart y comprobar que el aviso ya se entiende sin explicación → entregable
4. US3 → validar el apartado 5 del quickstart → entregable
5. Fase 6 → cerrar con T043, la actualización de `CLAUDE.md`

### Riesgo a vigilar

La tarea de mayor riesgo de toda la feature es **T003**: toca el archivo que produce el
documento que el freelancer manda a sus clientes. Su red de seguridad es T006 —
`flujos.test.tsx` debe pasar sin tocarse— y T042. Si en algún momento hace falta modificar
esa prueba, el corte se hizo mal: revertir y rehacerlo.

---

## Notes

- `src/dominio/calculo.ts` y `src/dominio/dinero.ts` **no se tocan en ninguna tarea**: son la garantía de que los importes siguen cuadrando (FR-001)
- Ninguna tarea escribe en `localStorage`. La exportación es de solo lectura de principio a fin (FR-020)
- Todo el texto visible va en español de España: rótulo, contador, avisos y errores (FR-024)
- Commits sin referencias a IA ni coautorías generadas, según [CLAUDE.md](../../CLAUDE.md)
- Conviene hacer commit tras cada tarea o grupo lógico, y parar en cada checkpoint para validar la historia por separado
