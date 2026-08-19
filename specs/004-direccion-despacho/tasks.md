# Tasks: Dirección visual A «Despacho»

**Input**: Documentos de diseño de `/specs/004-direccion-despacho/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: **no se añade ninguna prueba automática nueva.** Es una feature de presentación y el
proyecto no tiene pruebas de navegador a propósito ([D8](./research.md)). Las existentes deben
seguir pasando **sin modificarse**, y `src/pantallas/flujos.test.tsx` es la red de seguridad de
que esto no ha tocado la funcionalidad. Toda la validación visual es manual, con
[quickstart.md](./quickstart.md).

**Organization**: las tareas se agrupan por historia de usuario. La fase 2 es bloqueante: sin
los tokens nuevos y sin el componente de iconos no hay nada sobre lo que construir.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: se puede hacer en paralelo (archivo distinto, sin dependencias pendientes)
- **[Story]**: a qué historia pertenece (US1, US2, US3, US4)
- Toda tarea indica su archivo exacto

## Path Conventions

Proyecto único, SPA estática. Todo el código vive bajo `src/` en la raíz del repositorio. Las
pruebas viven junto al archivo que prueban. **`src/dominio/` y `src/almacen/` no se tocan**: si
una tarea acaba abriéndolos, la feature se ha salido de su alcance.

---

## Phase 1: Setup

**Purpose**: dejar la línea de partida capturada y comprobada. Se puede hacer en cualquier
momento —el código anterior sigue intacto en `main`—, pero hacerlo primero ahorra una ida y
vuelta entre ramas.

- [ ] T001 Sobre `main`, crear el presupuesto de ejemplo descrito en el paso 0 de [quickstart.md](./quickstart.md) —logo, cliente de nombre largo, cuatro líneas de longitudes dispares, IVA 21 % y retención— y descargar su PDF guardándolo aparte como `referencia.pdf`
- [ ] T002 Sobre `main`, exportar la copia de seguridad `.json` del paso 0 de [quickstart.md](./quickstart.md) y guardarla fuera del repositorio
- [X] T003 En la rama `004-direccion-despacho`, ejecutar `npm install && npm test && npm run lint && npm run build` y confirmar que todo pasa **antes** de tocar nada
- [X] T004 [P] Anotar el peso del paquete inicial que devuelve `npm run build` en `main`, para poder compararlo al final (SC-021)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: el vocabulario visual y las catorce formas. **Todas las historias dependen de
esta fase.**

- [X] T005 Reescribir la paleta de `src/estilos/tema.css` con los doce colores de tema claro y los doce de tema oscuro de [contracts/sistema-visual.md](./contracts/sistema-visual.md), conservando **exactamente los mismos nombres de token** que hay hoy
- [X] T006 Actualizar en `src/estilos/tema.css` los cuatro tokens `--pdf-*`, dejándolos **fuera** del bloque `prefers-color-scheme: dark`, tal como exige `src/pdf/temaPdf.test.ts`
- [X] T007 Escribir todos los valores de color de `src/estilos/tema.css` en **minúsculas** (`#1a1815`, no `#1A1815`): `src/pdf/temaPdf.test.ts` compara el texto declarado contra `RESERVA` carácter a carácter, y una diferencia de caja rompe la batería
- [X] T008 Añadir a `src/estilos/tema.css` la segunda familia `--familia-titulo` con la cadena de [D1](./research.md), y ajustar los cinco tamaños de texto a 32/22/18/16/14 px conservando el tope de cinco
- [X] T009 Ampliar en `src/estilos/tema.css` la escala de espaciado con `--espacio-7: 48px` y `--espacio-8: 64px`, y añadir `--medida: 68ch`
- [X] T010 Añadir a `src/estilos/tema.css` el segundo radio (`--radio: 6px`, `--radio-menor: 3px`) y las dos elevaciones `--elevacion-1` y `--elevacion-2`, construidas sobre `--sombra` para no introducir un color trece
- [X] T011 [P] Crear `src/componentes/Icono.tsx` con las catorce formas del inventario de [data-model.md](./data-model.md) como rutas SVG en línea, seleccionadas por nombre, con `currentColor`, `aria-hidden="true"`, `focusable="false"`, tamaño por propiedad (16 px por defecto, 20 px opcional) y trazo de 1,25 px con remates rectos
- [X] T012 Ejecutar `npm test` y confirmar que `src/pdf/temaPdf.test.ts` sigue en verde tras T005–T007 **sin haberlo modificado**

**Checkpoint**: la aplicación ya se ve con la paleta nueva aunque la maquetación siga siendo la
anterior. A partir de aquí las historias pueden abordarse por separado.

---

## Phase 3: User Story 1 — El cliente recibe un documento con autoridad (P1) 🎯 MVP

**Goal**: que el PDF adopte el contraste serif/sans y el verde botella sin cambiar ni un dato.

**Independent test**: descargar el PDF del presupuesto de ejemplo y abrirlo junto a
`referencia.pdf`. Los doce datos coinciden y el aspecto ha cambiado. No hace falta que ninguna
pantalla esté rediseñada.

- [X] T013 [US1] Actualizar los cuatro valores del mapa `RESERVA` en `src/pdf/temaPdf.ts` para que sean copia literal de los `--pdf-*` de `src/estilos/tema.css`, en minúsculas
- [X] T014 [US1] En `dibujarCabecera` de `src/pdf/generarPdf.ts`, pasar el titular `PRESUPUESTO` y el número a `times` bold (20 y 12) y dibujar el filete inferior en `--pdf-marca` a 1 pt, según [contracts/pdf-maquetacion.md](./contracts/pdf-maquetacion.md)
- [X] T015 [US1] En `dibujarPartes` de `src/pdf/generarPdf.ts`, mantener `helvetica` 10 y aplicar `--pdf-tinta-suave` a los rótulos secundarios
- [X] T016 [US1] En `dibujarFechas` de `src/pdf/generarPdf.ts`, aplicar el mismo tratamiento de rótulo secundario e importe que fija el contrato
- [X] T017 [US1] En `dibujarTabla` de `src/pdf/generarPdf.ts`, pasar la cabecera de la tabla a `times` bold 10 sobre fondo `--pdf-marca` con texto blanco, y dejar las celdas y las columnas de importes en `helvetica` 10
- [X] T018 [US1] En `dibujarTotales` de `src/pdf/generarPdf.ts`, pasar `TOTAL A PAGAR` y su importe a `times` bold 12, dejar base, IVA y retención en `helvetica` 10, y dibujar el filete superior en `--pdf-linea` a 0,5 pt
- [X] T019 [US1] En `dibujarPie` de `src/pdf/generarPdf.ts`, dejar `helvetica` 8 en `--pdf-tinta-suave`
- [X] T020 [US1] Revisar `src/pdf/generarPdf.ts` entero y confirmar que **ninguna cadena de texto ha cambiado** y que no se ha movido ningún dato de una función de dibujo a otra
- [ ] T021 [US1] Ejecutar el recorrido **V1** de [quickstart.md](./quickstart.md): comparar los doce datos contra `referencia.pdf`, comprobar el reparto serif/sans, descargar con el aparato en tema oscuro y verificar acentos, «ñ» y «€»

**Checkpoint**: US1 entregable por sí sola. El documento ya transmite la dirección aunque la
aplicación siga con el aspecto anterior.

---

## Phase 4: User Story 2 — El freelancer entra y sabe dónde mirar (P2)

**Goal**: las cinco pantallas con jerarquía, aire y un solo color de marca.

**Independent test**: recorrer las cinco pantallas en escritorio y en un móvil real. Sin
descargar nada y sin depender de US1.

- [X] T022 [US2] En `src/estilos/base.css`, aplicar `--familia-titulo` a `h1`, `h2` y `h3` con el tracking del contrato, y `--familia` al resto; añadir `font-variant-numeric: tabular-nums lining-nums` a todo elemento serif que muestre cifras ([D5](./research.md))
- [X] T023 [US2] En `src/estilos/base.css`, aplicar el ritmo de espaciado del contrato: `--espacio-7` tras el título de página y en los bordes del contenido, `--espacio-6` entre bloques, y reservar los pasos de 4 a 16 px al interior de los componentes
- [X] T024 [US2] En `src/estilos/base.css`, aplicar `max-width: var(--medida)` al texto corrido —entradillas, ayudas y explicaciones de estado vacío— y **no** a celdas de tabla ni a campos ([D6](./research.md))
- [X] T025 [US2] En `src/estilos/pantallas.css`, sustituir el borde de `.tarjeta` por `--elevacion-1` y subir a `--elevacion-2` al sobrevolar; ajustar su relleno interior a `--espacio-5`
- [X] T026 [US2] En `src/estilos/pantallas.css`, rediseñar `.presupuestoFila`: elevación en lugar de borde, número en serif y sin color, importe como único elemento de peso 700 de la fila
- [X] T027 [US2] En `src/estilos/pantallas.css`, pasar las cifras de `.resumen__cifra` a serif de 22 px y hacer que **pierdan el color de estado cuando valen cero** (FR-013)
- [X] T028 [US2] En `src/estilos/pantallas.css`, dar a `.cabecera` la `--elevacion-2` y revisar que el relleno vertical siga permitiendo los 44 px de zona pulsable y el tope de alto en móvil
- [X] T029 [P] [US2] En `src/pantallas/Inicio.tsx`, rehacer la jerarquía de la portada según el contrato y añadir el icono de 20 px a cada una de las tres tarjetas de acceso, siempre acompañando al rótulo
- [X] T030 [P] [US2] En `src/pantallas/ListaPresupuestos.tsx`, añadir los iconos de `abrir`, `duplicar` y `eliminar` junto a sus rótulos, sin sustituirlos
- [X] T031 [P] [US2] En `src/pantallas/EditorPresupuesto.tsx`, aplicar el ritmo nuevo, pasar el total a serif de 22 px con cifras tabulares y añadir el icono de `anadir-linea` junto a su rótulo
- [X] T032 [P] [US2] En `src/pantallas/Catalogo.tsx`, aplicar el ritmo nuevo y revisar que la disposición de campos siga siendo la misma que en Perfil y en el editor
- [X] T033 [P] [US2] En `src/pantallas/Perfil.tsx`, aplicar el ritmo nuevo y revisar la misma disposición de campos
- [X] T034 [US2] Recorrer las cinco pantallas y **retirar el color de marca de todo elemento que no sea** el rótulo del producto, la sección activa de la navegación y la acción principal (FR-011): en particular el número de presupuesto y los títulos de las tarjetas de acceso, que pasan a distinguirse por familia y peso
- [X] T035 [US2] Comprobar en `src/pantallas/flujos.test.tsx` (**sin modificarlo**) que la consulta `getByRole('link', { name: 'Presupuestos' })` sigue encontrando el enlace: los iconos deben llevar `aria-hidden` para no alterar el nombre accesible
- [ ] T036 [US2] Ejecutar los recorridos **V2**, **V3**, **V5** y **V7** de [quickstart.md](./quickstart.md)

**Checkpoint**: US1 + US2 ya son la dirección completa de cara a mirarla. Faltan los estados.

---

## Phase 5: User Story 3 — La interfaz responde a lo que el freelancer hace (P3)

**Goal**: tres niveles de botón, estado pulsado, estado de trabajo y el peligro solo al
acercarse.

**Independent test**: con el ratón y el tabulador sobre la lista de presupuestos, sin tocar
ninguna otra pantalla.

- [X] T037 [US3] En `src/estilos/base.css`, definir los **tres niveles** de botón del contrato —principal relleno, secundario con contorno, terciario solo texto— y añadir el `:active` obligatorio a todos ellos
- [X] T038 [US3] En `src/estilos/base.css`, cambiar la acción de peligro para que en reposo se vea como terciario en `--tinta-suave` y solo adopte `--peligro` en `:hover` y `:focus-visible` (FR-019)
- [X] T039 [US3] En `src/estilos/base.css`, añadir `:active` a enlaces, enlaces de navegación y campos, y revisar que el contorno de foco siga cumpliendo el contraste del contrato
- [X] T040 [US3] En `src/componentes/Boton.tsx`, admitir el nivel terciario y una propiedad de **estado de trabajo** que deshabilite el botón y sustituya su rótulo por el texto de avance (FR-021)
- [X] T041 [US3] En `src/pantallas/ListaPresupuestos.tsx`, mover el contador de la exportación **al propio rótulo** del botón «Exportar todo (.zip)» y retirar el párrafo `.barraAcciones__avance`
- [X] T042 [US3] En `src/pantallas/ListaPresupuestos.tsx`, repartir las cuatro acciones de la barra entre los tres niveles: «Nuevo presupuesto» principal, «Exportar todo (.zip)» e «Importar copia» secundarios, «Exportar copia de seguridad» terciario (FR-018)
- [X] T043 [US3] En `src/estilos/pantallas.css`, retirar del párrafo de avance las reglas que quedan huérfanas tras T041
- [X] T044 [US3] En `src/componentes/DistintivoSituacion.tsx` y `src/estilos/pantallas.css`, sustituir el contorno completo por un **punto de color de 6 px** seguido del rótulo en `--tinta-suave`, conservando el texto siempre escrito y el anuncio al lector de pantalla
- [X] T045 [P] [US3] En `src/componentes/Aviso.tsx`, añadir los iconos `aviso-error` y `aviso-informacion` junto al título del aviso
- [X] T046 [P] [US3] En `src/componentes/CampoTexto.tsx` y `src/componentes/CampoImporte.tsx`, revisar los estados de sobrevuelo, foco y error contra el contrato
- [X] T047 [P] [US3] En `src/componentes/EstadoVacio.tsx`, aplicar el ritmo nuevo y la medida de lectura
- [ ] T048 [US3] Ejecutar el recorrido **V4** de [quickstart.md](./quickstart.md)

**Checkpoint**: la dirección está completa en pantalla y en documento.

---

## Phase 6: User Story 4 — Las tres direcciones se pueden comparar sin perder datos (P4)

**Goal**: garantizar que esta rama no ha tocado nada de lo que depende la comparación.

**Independent test**: importar la copia `.json` del paso 0 y comprobar que todo vuelve intacto.

- [X] T049 [US4] Confirmar con `git diff main --stat` que **ni `src/dominio/` ni `src/almacen/`** aparecen entre los archivos modificados
- [X] T050 [US4] Comprobar que las claves `presupuestospro.v1.datos` y `presupuestospro.v1.logo` y el formato de lo guardado siguen siendo los de `main`, revisando `src/almacen/almacen.ts` sin modificarlo
- [ ] T051 [US4] Ejecutar el paso 1 del recorrido **V9** de [quickstart.md](./quickstart.md): importar la copia `.json` del paso 0 y verificar que presupuestos, catálogo y logo vuelven intactos
- [X] T052 [US4] Dejar anotado en [quickstart.md](./quickstart.md) que los pasos 2 y 3 de V9 quedan pendientes hasta que exista una segunda rama terminada

---

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T053 [P] Verificar en un comprobador de contraste gratuito los pares de [contracts/sistema-visual.md](./contracts/sistema-visual.md) en los dos temas, y corregir la tabla si algún número real no coincide con el declarado
- [ ] T054 [P] Ejecutar el recorrido **V6** de [quickstart.md](./quickstart.md): ningún icono sin rótulo, tampoco a 360 px, y catorce formas exactas
- [ ] T055 [P] Ejecutar el recorrido **V8** de [quickstart.md](./quickstart.md): cero peticiones de tipografía, cero peticiones a terceros y ninguna llamada de red tras la carga inicial
- [X] T056 Ejecutar el recorrido **V10** de [quickstart.md](./quickstart.md): buscar `#`, `rgb(` y `hsl(` en `src/estilos/base.css` y `src/estilos/pantallas.css` debe dar **cero** resultados
- [X] T057 Confirmar que `src/pantallas/flujos.test.tsx` **no aparece** en `git diff main --name-only`
- [X] T058 Ejecutar `npm test` y `npm run lint`, y dejarlos en verde. **`npm run format` NO se ejecuta tal cual**: el script es `prettier --write .` y pasa por todo el repositorio, que nunca estuvo del todo formateado, así que reescribe ~90 archivos preexistentes —incluidos `src/dominio/`, `src/almacen/` y `flujos.test.tsx`— y rompe la regla de parada de esta feature. Formatear **solo los archivos tocados**: `npx prettier --write src/estilos src/componentes src/pantallas/Inicio.tsx src/pantallas/ListaPresupuestos.tsx src/pantallas/EditorPresupuesto.tsx src/pantallas/Catalogo.tsx src/pantallas/Perfil.tsx src/pdf/generarPdf.ts src/pdf/temaPdf.ts`
- [X] T059 Ejecutar `npm run build` y comparar el peso del paquete inicial con el anotado en T004: no debe subir (SC-021)
- [ ] T060 Revisar los 24 criterios de éxito de [spec.md](./spec.md) uno a uno contra lo implementado y anotar cualquiera que no se cumpla
- [X] T061 Actualizar [specs/README.md](../README.md) con la fila de esta feature, su estado y su rama

---

## Dependencies

```text
Fase 1 (Setup)
   └─> Fase 2 (Foundational: tokens + Icono)  ← BLOQUEANTE
          ├─> Fase 3 · US1 (PDF)         ── entregable por sí sola
          ├─> Fase 4 · US2 (jerarquía)   ── entregable por sí sola
          │      └─> Fase 5 · US3 (estados)
          └─> Fase 6 · US4 (compatibilidad)
                 └─> Fase 7 (Polish)
```

**Dependencias reales que conviene no olvidar:**

- **T005–T010 antes que todo lo demás.** Cambiar un token después obliga a repasar lo ya hecho.
- **T007 antes de T013.** Si `tema.css` lleva mayúsculas y `RESERVA` minúsculas, `temaPdf.test.ts`
  rompe y parecerá un fallo del PDF cuando es de caja.
- **US3 después de US2**, aunque sean historias distintas: las dos tocan `src/estilos/base.css`
  y `src/pantallas/ListaPresupuestos.tsx`, así que hacerlas a la vez es pedir un conflicto.
- **T041 antes de T043**: primero se mueve el contador, después se limpian sus reglas huérfanas.
- **US1 es independiente de US2 y US3**: solo comparte con ellas los tokens de la fase 2.

## Parallel Execution Examples

**Dentro de la fase 2**: T011 (`Icono.tsx`) es un archivo nuevo y va en paralelo con T005–T010,
que son todos sobre `tema.css`.

**Dentro de US2**: T029 a T033 tocan cinco pantallas distintas y se pueden repartir. T022–T028
son sobre los dos archivos de estilo y **no** son paralelizables entre sí.

**Dentro de US3**: T045, T046 y T047 tocan componentes distintos y van en paralelo. T037–T039
comparten `base.css` y van en fila.

**En la fase 7**: T053, T054 y T055 son tres validaciones manuales independientes.

**Entre historias**: si hay dos personas, US1 (PDF) y US2 (pantallas) pueden avanzar a la vez en
cuanto termine la fase 2. No comparten un solo archivo.

## Implementation Strategy

**MVP: fase 1 + fase 2 + US1.** Con eso el documento que recibe el cliente ya transmite la
dirección, que es el destinatario real de esta feature y lo primero que se compara entre las
tres ramas candidatas. Son 21 tareas.

**Incremento 2: US2.** La aplicación entera adopta la dirección. Aquí ya se puede enseñar.

**Incremento 3: US3 + US4 + polish.** Los estados y la comprobación de que nada se ha movido.

**Regla de parada**: si una tarea obliga a abrir `src/dominio/` o `src/almacen/`, o a modificar
`src/pantallas/flujos.test.tsx`, hay que parar y revisar el alcance antes de seguir.

---

## Estado de la ejecución (2026-08-19)

**52 de 61 hechas.** Las nueve pendientes son las que exigen un navegador, un móvil real o el
PDF de referencia, y ninguna se puede cerrar desde la línea de órdenes:

| Tarea | Por qué sigue abierta |
|---|---|
| T001, T002 | Exigen navegador: crear el presupuesto de ejemplo (en la rama que sea: el `localStorage` va por dirección, no por rama) y descargar `referencia.pdf` **desde `main`**, que es donde vive el código anterior. Se puede hacer en cualquier momento |
| T021 | Recorrido V1: comparar los doce datos contra `referencia.pdf` |
| T036 | Recorridos V2, V3, V5 y V7 en escritorio y en móvil |
| T048 | Recorrido V4: sobrevuelo, pulsado, foco y estado de trabajo |
| T051 | Recorrido V9 paso 1: importar la copia `.json` |
| T054, T055 | Recorridos V6 y V8: iconos a 360 px y pestaña de Red |
| T060 | Repaso final de los 24 criterios de éxito con la aplicación delante |

**Comprobado automáticamente:** 135 de 135 pruebas en verde **sin modificar ninguna**;
`flujos.test.tsx` intacto; cero resultados de `#`, `rgb(` o `hsl(` en `base.css` y
`pantallas.css`; ni un archivo de `src/dominio/` ni de `src/almacen/` en el diff; ESLint y
Prettier limpios; paquete inicial en **68,8 kB comprimidos** (150 kB de tope).

**Segunda desviación, ya corregida:** ejecutar `npm run format` reformateó ~90 archivos
preexistentes del repositorio, entre ellos `src/dominio/`, `src/almacen/` y `flujos.test.tsx`.
Eran cambios de formato puro, sin lógica, pero rompían la regla de parada de esta feature y
dejaban el diff irrevisable. Revertidos con `git checkout main -- <rutas>`; el diff vuelve a
ser los quince archivos de la feature más los dos nuevos. La tarea T058 queda reescrita para
que las ramas 005 y 006 no tropiecen con lo mismo.

**Desviación registrada:** el rótulo de avance del botón conserva la redacción que ya existía
—«Preparando la copia… N de M»— en lugar de la que proponía el ejemplo del plan
(«Exportando… N de M»). El requisito FR-021 es que el avance viva **en el botón**, no que cambie
de palabras, y conservarlo deja `ListaPresupuestos.test.tsx` pasando sin tocarlo. Los documentos
de la feature se han alineado con la cadena real.
