---

description: "Lista de tareas de implementación — PresupuestosPro v0"
---

# Tasks: PresupuestosPro v0 — Generador de presupuestos para freelancers

**Input**: Documentos de diseño en `/specs/001-generador-presupuestos/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: SÍ se incluyen. El plan los especifica explícitamente (research.md → D9): cobertura exhaustiva del núcleo de dinero, impuestos, numeración, fechas, validación y copia de seguridad, más tres flujos de interfaz. El resto de la validación es manual, según el guion V1–V10 del quickstart (Principio IV de la constitución).

**Organization**: Las tareas se agrupan por historia de usuario para poder implementar, probar y entregar cada una por separado.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Puede ejecutarse en paralelo (archivo distinto, sin dependencias pendientes)
- **[Story]**: Historia de usuario a la que pertenece (US1…US5)
- Todas las rutas son relativas a la raíz del repositorio

## Path Conventions

Proyecto único en la raíz, sin backend. Código en `src/`, con pruebas junto al archivo que prueban (`*.test.ts`), tal y como fija la sección *Project Structure* del plan.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Dejar el proyecto arrancable, probable y publicable desde el primer día

- [X] T001 Inicializar el proyecto con Vite + React + TypeScript en la raíz, creando `package.json`, `tsconfig.json`, `vite.config.ts` e `index.html`, e instalando `react`, `react-dom` y `react-router-dom`
- [X] T002 [P] Configurar Vitest con entorno jsdom y `@testing-library/react` en `vite.config.ts`, añadiendo los scripts `test` y `test:watch` a `package.json`
- [X] T003 [P] Crear el árbol de carpetas vacío `src/dominio/`, `src/almacen/`, `src/pdf/`, `src/componentes/`, `src/pantallas/` y `src/estilos/` según el plan
- [X] T004 [P] Configurar formateo y linting mínimos (ESLint + Prettier con la configuración recomendada de TypeScript) en `eslint.config.js` y `.prettierrc`
- [X] T005 [P] Preparar `index.html` para móvil y para España: `<html lang="es">`, `<title>PresupuestosPro</title>`, meta viewport y `public/favicon.svg`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: El esqueleto que toda historia necesita — tipos, dinero, fechas, almacenamiento con autoguardado, navegación y componentes de formulario

**⚠️ CRITICAL**: Ninguna historia de usuario puede empezar hasta terminar esta fase

- [X] T006 [P] Definir los tipos compartidos (`Perfil`, `Servicio`, `Presupuesto`, `Cliente`, `Linea`, `EstadoApp`) en `src/dominio/tipos.ts` según [data-model.md](./data-model.md)
- [X] T006a [P] Implementar el generador de identificadores internos en `src/dominio/id.ts`: usa `crypto.randomUUID()` cuando existe y una reserva propia cuando no, porque esa función solo está disponible en contextos seguros y el servidor de desarrollo abierto a la red local (para probar en el móvil) va por HTTP plano
- [X] T007 [P] Implementar el módulo de dinero en `src/dominio/dinero.ts`: conversión euros↔céntimos, `redondearMitadArriba` y formateo con `Intl.NumberFormat('es-ES')` (`1.234,56 €`)
- [X] T008 [P] Escribir las pruebas de dinero en `src/dominio/dinero.test.ts`: redondeo de mitades hacia arriba, importes negativos con signo delante y formato español exacto
- [X] T009 [P] Implementar el módulo de fechas en `src/dominio/fechas.ts`: fecha de hoy en `AAAA-MM-DD`, caducidad a 30 días naturales y formateo `DD/MM/AAAA`
- [X] T010 [P] Escribir las pruebas de fechas en `src/dominio/fechas.test.ts`, incluyendo el salto de mes y de año en el cálculo de la caducidad
- [X] T011 Implementar la persistencia en `src/almacen/almacen.ts`: lectura y escritura de `presupuestospro.v1.datos` y `presupuestospro.v1.logo` en `localStorage`, con agrupación de escrituras a 300 ms y estado inicial vacío
- [X] T012 Implementar el estado global y el autoguardado en `src/almacen/AlmacenContexto.tsx`: carga al arrancar y guardado automático ante cualquier cambio, sin botón «Guardar» (FR-028a)
- [X] T013 Montar la aplicación y las rutas en `src/main.tsx` y `src/App.tsx` usando `HashRouter` con las rutas de lista, editor, catálogo y perfil
- [X] T013a Añadir la navegación entre pantallas en `src/App.tsx`: acceso permanente a presupuestos, catálogo y perfil desde cualquier punto, con objetivos táctiles de 44 px. Sin esto, las pantallas de perfil y catálogo quedan inalcanzables aunque sus rutas existan
- [X] T014 [P] Escribir la hoja de estilos base móvil primero en `src/estilos/base.css`: variables de color y tipografía, zonas pulsables de 44 px y prohibición de desplazamiento horizontal
- [X] T014a [P] Crear `src/estilos/pantallas.css` con la maquetación de las cuatro pantallas (formularios, tabla de líneas y bloque de totales) e importarlo desde `src/App.tsx`, para que las historias posteriores tengan dónde escribir sus estilos. El remate responsive llega en T054
- [X] T015 [P] Crear los componentes de formulario `src/componentes/Boton.tsx`, `src/componentes/CampoTexto.tsx` y `src/componentes/Aviso.tsx`
- [X] T016 [P] Crear `src/componentes/CampoImporte.tsx`: entrada en euros con `inputmode="decimal"` para que el móvil abra el teclado numérico, y conversión a céntimos hacia el modelo

**Checkpoint**: Base lista — las historias de usuario ya pueden empezar

---

## Phase 3: User Story 1 - Crear un presupuesto y que los impuestos se calculen solos (Priority: P1) 🎯 MVP

**Goal**: El freelancer crea un presupuesto, escribe líneas a mano y ve base, IVA, retención y total calculados solos, con su número y sus fechas.

**Independent Test**: Escribir las dos líneas del ejemplo de referencia (1.500,00 € y 500,00 €) con IVA 21 % y retención 15 % y comprobar en pantalla base 2.000,00 €, IVA 420,00 €, retención −300,00 € y **total 2.120,00 €**.

### Tests for User Story 1

> **NOTA: escribir estas pruebas ANTES y verificar que fallan**

- [X] T017 [P] [US1] Escribir `src/dominio/calculo.test.ts` con los tres resultados del ejemplo de referencia (2.120,00 €, 2.280,00 € y 2.420,00 €), el caso de cliente particular con retención activada que no debe aplicarla, y los tipos de IVA 10 %, 4 % y 0 %
- [X] T018 [P] [US1] Escribir `src/dominio/numeracion.test.ts`: formato `AAAA-NNN`, correlativo dentro del año, reinicio a `001` en año nuevo y hueco permanente al eliminar sin reutilizar el número

### Implementation for User Story 1

- [X] T019 [P] [US1] Implementar `src/dominio/calculo.ts` con la secuencia exacta de [data-model.md](./data-model.md): importe por línea redondeado, base como suma, IVA, IRPF condicionado a `cliente.tipo === "empresa"` y total
- [X] T020 [P] [US1] Implementar `src/dominio/numeracion.ts`: siguiente número a partir del mapa de contadores por año, sin decrementar nunca al eliminar
- [X] T021 [US1] Añadir a `src/almacen/AlmacenContexto.tsx` las acciones de presupuesto: crear (asigna número y fecha de hoy y hereda la configuración de IRPF del perfil), actualizar y añadir, editar o eliminar líneas
- [X] T022 [US1] Construir el bloque de cliente en `src/pantallas/EditorPresupuesto.tsx`: nombre, tipo empresa/autónomo o particular, NIF y dirección
- [X] T023 [US1] Añadir en `src/pantallas/EditorPresupuesto.tsx` la gestión de líneas escritas a mano: añadir, editar y eliminar descripción, cantidad y precio unitario
- [X] T024 [US1] Añadir en `src/pantallas/EditorPresupuesto.tsx` el selector de IVA (21/10/4/0) y el control de retención de IRPF (activar/desactivar y 15 %/7 %), deshabilitado cuando el cliente es particular
- [X] T025 [US1] Añadir en `src/pantallas/EditorPresupuesto.tsx` el bloque de totales en vivo junto al número de presupuesto, la fecha de emisión y la fecha de caducidad
- [X] T026 [US1] Implementar la validación de línea en `src/pantallas/EditorPresupuesto.tsx`: rechazar descripción vacía, cantidad ≤ 0 o precio negativo, explicando el motivo con `Aviso`
- [X] T027 [US1] Crear la pantalla de inicio mínima en `src/pantallas/ListaPresupuestos.tsx` con el botón «Nuevo presupuesto» que lleva al editor (la lista completa llega en US3)
- [X] T028 [US1] Escribir la prueba de flujo «crear presupuesto y ver totales» en `src/pantallas/flujos.test.tsx`, comprobando el total 2.120,00 € desde la interfaz

**Checkpoint**: US1 funciona sola — ya sustituye a la hoja de cálculo para hacer números fiables

---

## Phase 4: User Story 2 - Descargar el presupuesto en PDF con mi marca (Priority: P2)

**Goal**: El freelancer guarda su marca una vez y descarga un PDF presentable, listo para adjuntar a un email.

**Independent Test**: Rellenar el perfil con nombre, NIF y logo, abrir un presupuesto y descargar su PDF; el archivo debe abrirse y contener logo, datos de ambas partes, número, ambas fechas, la tabla y el desglose completo.

### Tests for User Story 2

- [X] T029 [P] [US2] Escribir `src/dominio/validacion.test.ts`: falta de nombre o NIF del freelancer, falta de nombre del cliente, falta de NIF cuando el cliente es empresa/autónomo y presupuesto sin líneas

### Implementation for User Story 2

- [X] T030 [P] [US2] Implementar `src/dominio/validacion.ts` devolviendo la lista de datos que faltan para poder emitir, con los mensajes exactos de [data-model.md](./data-model.md)
- [X] T031 [P] [US2] Implementar `src/pdf/imagenLogo.ts`: reescalado a 600 px de ancho máximo, rechazo con aviso por encima de 500 KB y conversión a data URL
- [X] T032 [US2] Construir `src/pantallas/Perfil.tsx` con nombre, NIF, email, teléfono, dirección, carga y borrado de logo, y la configuración por defecto de retención de IRPF (aplica sí/no y 15 %/7 %)
- [X] T033 [US2] Implementar en `src/pdf/generarPdf.ts` la cabecera, los bloques de emisor y cliente y la línea de fechas según [contracts/pdf-document.md](./contracts/pdf-document.md), importando jsPDF de forma dinámica y omitiendo los campos vacíos sin dejar hueco
- [X] T034 [US2] Añadir en `src/pdf/generarPdf.ts` la tabla de líneas con `jspdf-autotable`: columnas descripción, cantidad, precio unitario e importe, con cabecera repetida al pasar de página
- [X] T035 [US2] Añadir en `src/pdf/generarPdf.ts` el bloque de totales con la línea de retención solo cuando se aplica, el texto fijo «Operación exenta de IVA» cuando el IVA es 0 % y el pie «Página X de Y»
- [X] T036 [US2] Añadir el botón «Descargar PDF» en `src/pantallas/EditorPresupuesto.tsx`: descarga como `Presupuesto-AAAA-NNN.pdf` o muestra los avisos de `validacion.ts` sin generar nada
- [X] T037 [US2] Verificar visualmente sobre un PDF generado que «Diseño», «2.120,00 €» y «Operación exenta de IVA» se imprimen correctamente; si algún carácter falla, incrustar una fuente Unicode en `src/pdf/generarPdf.ts` y anotarlo en [research.md](./research.md)
- [X] T038 [US2] Escribir la prueba de flujo «descarga bloqueada por datos incompletos» en `src/pantallas/flujos.test.tsx`

**Checkpoint**: US1 + US2 funcionan — ya hay un documento enviable al cliente

---

## Phase 5: User Story 3 - Conservar y gestionar mis presupuestos (Priority: P3)

**Goal**: Lista de presupuestos con abrir, editar, eliminar y duplicar, más copia de seguridad exportable e importable.

**Independent Test**: Crear dos presupuestos, cerrar la aplicación del todo, reabrirla y comprobar que siguen en la lista; después duplicar uno y eliminar otro.

### Tests for User Story 3

- [X] T039 [P] [US3] Escribir `src/almacen/copia.test.ts`: exportar e importar deja los datos idénticos incluido el contador de numeración, y un archivo inválido no altera nada

### Implementation for User Story 3

- [X] T040 [P] [US3] Implementar `src/almacen/copia.ts` con la exportación y la importación del archivo descrito en [contracts/backup-file.md](./contracts/backup-file.md), validando `formato`, `version` y la presencia de las cuatro claves de datos
- [X] T041 [US3] Ampliar `src/pantallas/ListaPresupuestos.tsx` con la lista real: número, cliente, fecha de emisión y total de cada presupuesto, y apertura al pulsarlo
- [X] T042 [US3] Añadir en `src/pantallas/ListaPresupuestos.tsx` la eliminación con confirmación, sin tocar los contadores de numeración
- [X] T043 [US3] Añadir en `src/pantallas/ListaPresupuestos.tsx` la duplicación: mismas líneas, cliente e impuestos, con número nuevo y fecha de hoy, sin alterar el original
- [X] T044 [US3] Añadir en `src/pantallas/ListaPresupuestos.tsx` los botones de copia de seguridad: exportar (descarga `presupuestospro-copia-AAAA-MM-DD.json`) e importar con confirmación previa de que reemplazará los datos actuales
- [X] T045 [US3] Escribir la prueba de flujo «duplicar un presupuesto» en `src/pantallas/flujos.test.tsx`

**Checkpoint**: US1 + US2 + US3 — el producto deja de ser de una sola sesión y el histórico está a salvo

---

## Phase 6: User Story 4 - Reutilizar mis servicios habituales desde un catálogo (Priority: P4)

**Goal**: Catálogo de servicios con precio por defecto, del que tirar al montar un presupuesto.

**Independent Test**: Dar de alta tres servicios, crear un presupuesto y añadir dos líneas desde el catálogo comprobando que llegan con descripción y precio rellenos.

- [X] T046 [P] [US4] Añadir a `src/almacen/AlmacenContexto.tsx` las acciones de catálogo: crear, editar y eliminar servicios
- [X] T047 [US4] Construir `src/pantallas/Catalogo.tsx` con el alta, la edición y la baja de servicios (nombre y precio por defecto)
- [X] T048 [US4] Añadir en `src/pantallas/EditorPresupuesto.tsx` la opción de crear una línea desde el catálogo **copiando** nombre y precio, sin guardar referencia al servicio, y dejando ambos editables en la línea
- [X] T049 [US4] Escribir en `src/pantallas/flujos.test.tsx` la comprobación de que editar o eliminar un servicio del catálogo no altera las líneas ni los totales de un presupuesto ya creado

**Checkpoint**: Montar un presupuesto conocido baja a menos de un minuto

---

## Phase 7: User Story 5 - No reescribir los datos de un cliente que repite (Priority: P5)

**Goal**: Sugerir clientes de presupuestos anteriores al teclear su nombre.

**Independent Test**: Crear un presupuesto para «Estudio Norte S.L.», empezar otro, teclear «Estu» y aceptar la sugerencia.

- [X] T050 [P] [US5] Implementar `src/dominio/clientes.ts` y `src/dominio/clientes.test.ts`: recorrer los presupuestos y devolver, por cada nombre distinto, los datos del más reciente, filtrando por lo tecleado
- [X] T051 [US5] Conectar las sugerencias al campo de nombre de cliente en `src/pantallas/EditorPresupuesto.tsx`, rellenando nombre, tipo, NIF y dirección al aceptarlas y dejándolos editables sin afectar al presupuesto de origen

**Checkpoint**: Las cinco historias completas

---

## Phase 8: Primer uso, pulido y publicación

**Purpose**: Cerrar los requisitos transversales (FR-039 y FR-040 son requisitos de la spec, no adornos), verificar el comportamiento en móvil y publicar

- [X] T052 [P] Crear `src/componentes/EstadoVacio.tsx` y usarlo en `src/pantallas/ListaPresupuestos.tsx`, `src/pantallas/Catalogo.tsx` y `src/pantallas/Perfil.tsx` para explicar en lenguaje llano qué es cada pantalla y cuál es la acción para empezar (FR-040)
- [X] T053 Comprobar FR-039 con el almacenamiento del navegador vacío: `src/pantallas/ListaPresupuestos.tsx` y `src/pantallas/EditorPresupuesto.tsx` deben permitir crear un presupuesto y ver sus totales sin perfil, reclamando los datos solo al pulsar «Descargar PDF»
- [X] T054 [P] Rematar el diseño móvil en `src/estilos/pantallas.css`: la tabla de líneas se reorganiza en tarjetas por debajo de 600 px, sin desplazamiento horizontal y con objetivos táctiles de 44 px
- [X] T055 [P] Verificar sobre los fragmentos generados en `dist/assets/` por `npm run build` que el paquete inicial se mantiene en 150 KB comprimidos o menos y que jsPDF viaja en un fragmento aparte, cargado solo al descargar el PDF desde `src/pdf/generarPdf.ts`
- [ ] T056 Ejecutar el guion de validación manual V1–V10 de [quickstart.md](./quickstart.md) en escritorio y en un móvil real, dejando constancia del resultado
- [ ] T057 Ejecutar `npm run build` y publicar el contenido de `dist/` en un hosting estático, comprobando después la aplicación publicada desde el móvil
- [X] T058 [P] Escribir `README.md` en la raíz con cómo arrancar, cómo probar, cómo publicar y el aviso de que los datos viven solo en el navegador y conviene exportar la copia

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Fase 1)**: sin dependencias, empieza de inmediato
- **Foundational (Fase 2)**: depende de la Fase 1 — **bloquea todas las historias**
- **US1 (Fase 3)**: depende de la Fase 2
- **US2 (Fase 4)**: depende de la Fase 2. Necesita un presupuesto que imprimir, así que en la práctica se aborda tras US1
- **US3 (Fase 5)**: depende de la Fase 2. El autoguardado que ya trae la Fase 2 hace que la persistencia esté disponible desde el principio
- **US4 (Fase 6)**: depende de la Fase 2. T048 toca el editor creado en US1
- **US5 (Fase 7)**: depende de la Fase 2. T051 toca el editor creado en US1
- **Fase 8**: depende de las historias que se decida entregar

### User Story Dependencies

Ninguna historia depende del *resultado* de otra para ser probada, pero cuatro de ellas escriben en `EditorPresupuesto.tsx` o en `ListaPresupuestos.tsx`. Si se trabaja en paralelo, esos dos archivos son el punto de coordinación.

### Within Each User Story

- **Pruebas de dominio primero**: las que cubren funciones puras (T017, T018, T029, T039, y la de T050) se escriben antes que su implementación y deben fallar. Ahí es donde vive el riesgo y donde el ciclo rojo-verde paga.
- **Pruebas de flujo al cerrar**: las de React Testing Library (T028, T038, T045, T049) se escriben al final de su fase, cuando ya existe la pantalla que ejercitan. Escribirlas antes obligaría a inventar una interfaz que aún no está decidida, y el resultado sería una prueba acoplada a un diseño provisional.
- Dominio (funciones puras) → acciones del contexto → pantallas
- Una historia se termina y se valida antes de pasar a la siguiente prioridad

### Parallel Opportunities

- Fase 1: T002, T003, T004 y T005 en paralelo tras T001
- Fase 2: T006, T006a, T007–T010, T014, T014a, T015 y T016 en paralelo; T011 → T012 → T013 → T013a en serie
- US1: T017 y T018 en paralelo; después T019 y T020 en paralelo; T022–T026 son secuenciales por tocar el mismo archivo
- US2: T029, T030 y T031 en paralelo; T033–T035 secuenciales por compartir `generarPdf.ts`
- US3: T039 y T040 en paralelo; T041–T044 secuenciales por compartir `ListaPresupuestos.tsx`
- Fase 8: T052, T054, T055 y T058 en paralelo

---

## Parallel Example: User Story 1

```bash
# Primero, las dos pruebas del núcleo (deben fallar):
Task: "Escribir src/dominio/calculo.test.ts con los tres importes del ejemplo de referencia"
Task: "Escribir src/dominio/numeracion.test.ts con formato, reinicio anual y huecos"

# Después, las dos implementaciones que las hacen pasar:
Task: "Implementar src/dominio/calculo.ts"
Task: "Implementar src/dominio/numeracion.ts"
```

---

## Implementation Strategy

### MVP primero (solo US1)

1. Fase 1: Setup
2. Fase 2: Foundational (crítica, bloquea todo)
3. Fase 3: US1
4. **PARAR Y VALIDAR**: comprobar V2, V3, V4 y V5 del quickstart
5. Ya hay algo demostrable: una calculadora de presupuestos fiable que no pierde los datos

### Entrega incremental

1. Setup + Foundational → base lista
2. + US1 → totales correctos al céntimo → **MVP**
3. + US2 → PDF con marca → **primera versión realmente enviable a un cliente**
4. + US3 → histórico, gestión y copia de seguridad → **publicable como v1**
5. + US4 → catálogo → se cumple el objetivo de los 5 minutos de forma repetida
6. + US5 → autocompletado de clientes → comodidad
7. + Fase 8 → primer uso, móvil y publicación

El corte natural para publicar online es **después de US3**: en ese punto el producto hace lo que promete y los datos del usuario están a salvo. US4 y US5 son mejoras de velocidad que pueden llegar después.

### Estrategia con varias personas

Tras la Fase 2: una persona con US1 y otra con US2 (perfil, logo y PDF, que apenas rozan el editor). US3 puede arrancar en paralelo salvo `ListaPresupuestos.tsx`, que comparte con US1. US4 y US5 conviene abordarlas cuando el editor de US1 esté estable.

---

## Notes

- `[P]` = archivos distintos, sin dependencias pendientes
- Cada historia es completable y validable por separado
- Verificar que las pruebas de dominio fallan antes de implementar (las de flujo cierran cada historia; ver «Within Each User Story»)
- Confirmar cada tarea o grupo lógico con un commit
- Los importes del ejemplo de referencia (2.120,00 € / 2.280,00 € / 2.420,00 €) son la red de seguridad del producto: si T017 falla, no se sigue
- Evitar: tareas vagas, conflictos sobre el mismo archivo y dependencias cruzadas que rompan la independencia de las historias
