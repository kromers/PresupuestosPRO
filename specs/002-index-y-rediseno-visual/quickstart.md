# Quickstart — Validar el rediseño

**Feature**: [002-index-y-rediseno-visual](./spec.md) · **Fecha**: 2026-08-07

Guion para comprobar que la feature está terminada. Todo se valida **usando la aplicación y el PDF**, sin leer código ni consola (Principio IV de la constitución).

## Antes de empezar: capturar la referencia

> ⚠️ **Este paso ocurre ANTES de modificar nada.** Si se olvida, no hay forma de demostrar que el PDF no ha perdido datos y hay que revertir para capturarlo.

1. `npm install` y `npm run dev`, y abrir la dirección que indique Vite.
2. Rellenar el **perfil** con nombre, NIF, email, teléfono, dirección y un logo.
3. Crear un presupuesto que ejercite todos los bloques del documento:
   - Cliente de tipo **empresa/autónomo**, con nombre, NIF y dirección.
   - **Tres líneas**, una con cantidad decimal (p. ej. 1,5).
   - **IVA al 21 %** y **retención activada**.
4. Descargar su PDF y guardarlo como `referencia.pdf` fuera del repositorio.
5. Anotar sus totales en pantalla.
6. `npm test` y comprobar que **todo pasa**. Ese es el punto de partida.

## Comandos

```bash
npm run dev        # desarrollo
npm test           # pruebas
npm run lint       # estilo de código
npm run build      # construcción de producción
```

## A — La aplicación no ha cambiado por dentro

Es la comprobación más importante: la feature es solo de presentación.

| # | Comprobación | Resultado esperado |
|---|---|---|
| A1 | `npm test` | Todo pasa. Las pruebas de `src/dominio/` y `src/almacen/` **no se han modificado** |
| A2 | Revisar el diff | **Ningún archivo bajo `src/dominio/` ni `src/almacen/` aparece tocado.** Si aparece alguno, la feature se ha salido de su alcance |
| A3 | Revisar el diff | `package.json` sin cambios: ninguna dependencia nueva |
| A4 | Reabrir el presupuesto de referencia | Base, IVA, retención y total idénticos a lo anotado en el paso 5 |
| A5 | Exportar copia de seguridad, borrar los datos del navegador e importarla | Vuelve todo: perfil, logo, catálogo, presupuestos y numeración |
| A6 | Importar una copia exportada **antes** del rediseño | Se importa sin avisos ni pérdidas (FR-002) |

## B — Página de inicio y navegación

| # | Comprobación | Resultado esperado |
|---|---|---|
| B1 | Abrir la dirección base sin indicar sección | Aparece la **página de inicio**, no la lista (FR-006) |
| B2 | Mirar la página de inicio | Un acceso a **Presupuestos**, otro a **Catálogo** y otro a **Perfil**. **No hay ninguna sección «Clientes»** (FR-007a) |
| B3 | Pulsar cada acceso | Lleva a su sección |
| B4 | Con 5 presupuestos, 2 de ellos caducados, mirar el resumen | Total 5, vigentes 3, caducados 2. Vigentes + caducados = total (SC-003) |
| B5 | Contrastar el resumen con la lista de presupuestos | Los recuentos coinciden |
| B6 | Abrir el editor de un presupuesto | La barra de navegación sigue visible |
| B7 | Desde el editor, ir a Catálogo y de ahí a Perfil | Una pulsación cada salto, **sin usar el botón atrás** (SC-002) |
| B8 | Pulsar el rótulo «PresupuestosPro» | Lleva a la página de inicio |
| B9 | Estando en Catálogo, mirar la barra | «Catálogo» aparece marcado como sección actual |
| B10 | Datos borrados, abrir el inicio | Resumen a cero, sin errores, con un mensaje que explica por dónde empezar (FR-010) |
| B11 | Escribir una dirección inventada (p. ej. `#/loquesea`) | Aterriza en la página de inicio, **sin mensaje de error** (FR-013) |
| B12 | Abrir un enlace guardado a `#/catalogo` o `#/perfil` | Sigue llevando a su pantalla (FR-012) |
| B13 | En el editor, pulsar «Volver a mis presupuestos» | Lleva a la **lista**, no al inicio |
| B14 | Mirar la página de inicio | Hay una acción **«Nuevo presupuesto»** y se ve **más destacada** que los tres accesos (FR-007b) |
| B15 | Anotar el número del último presupuesto. Pulsar «Nuevo presupuesto» desde el inicio | Se abre el editor de un presupuesto nuevo, con el **número siguiente** y la **fecha de hoy** — exactamente lo mismo que al pulsar el botón de la lista (FR-007c) |
| B16 | Dejar **un solo** presupuesto guardado y mirar el resumen | Se lee «**1 presupuesto**», en singular (FR-009a) |
| B17 | Navegador a 360 × 640 px, abrir el inicio y **no rodar la página** | Se ven ya la acción «Nuevo presupuesto», los tres accesos **con su rótulo** y el resumen de actividad (SC-001) |
| B18 | Con **tres** presupuestos, todos caducados, mirar el resumen | Se lee «3 presupuestos», «**0 vigentes**» y «3 caducados»: ningún recuento desaparece por valer cero (FR-009b) |
| B19 | Vaciar un campo obligatorio del perfil (p. ej. el NIF) y abrir la página de inicio | **No** aparece ningún aviso ni marca sobre el perfil. El aviso sigue saliendo solo al pulsar «Descargar PDF» en el editor (FR-008b) |

## C — Situación de los presupuestos

| # | Comprobación | Resultado esperado |
|---|---|---|
| C1 | Mirar la lista | Cada presupuesto muestra su distintivo: **Vigente** o **Caducado** |
| C2 | Leer un distintivo en blanco y negro (o entornando los ojos) | Se entiende por su **texto**, sin depender del color (SC-011) |
| C3 | Un presupuesto emitido hace menos de 30 días | **Vigente** |
| C4 | Un presupuesto emitido hace más de 30 días | **Caducado** |
| C5 | Uno cuya caducidad sea justo hoy | **Vigente**; mañana pasará a Caducado (FR-026a) |
| C6 | Abrir un presupuesto caducado | Se puede editar, duplicar y descargar su PDF con normalidad (FR-026c) |
| C7 | Buscar en la interfaz | **No aparecen** Borrador, Enviado, Aceptado ni Rechazado (FR-026b) |

## D — Sistema visual

| # | Comprobación | Resultado esperado |
|---|---|---|
| D1 | Buscar `#`, `rgb(` o `hsl(` en `base.css`, `pantallas.css` y `src/pdf/*.ts` | **Cero** colores, sin excepciones: hasta la sombra de las tarjetas es un token. Todos viven en `tema.css` (SC-004) |
| D2 | Recorrer las cinco pantallas | Misma familia tipográfica; títulos, secciones y texto corriente claramente jerarquizados |
| D3 | Contar los tamaños de texto distintos | **Cinco como máximo** (SC-005) |
| D4 | Buscar archivos de fuente en el proyecto | **Ninguno** (SC-005a) |
| D5 | Mirar el bloque de totales del editor | El **total a pagar** es el importe más destacado; se distingue sin leer las etiquetas (SC-010) |
| D6 | Mirar la lista con varias filas | Cabecera distinta de las filas; filas separadas; importes alineados entre sí |
| D7 | Recorrer los formularios de Perfil y Catálogo | Etiquetas, campos y ayudas con la misma disposición y espaciado |
| D8 | Pegar cada pareja de texto y fondo de `tema.css` en un comprobador de contraste gratuito | 4,5:1 en texto corriente, 3:1 en texto grande y bordes de campo (SC-011a). Los valores esperados están en [contracts/sistema-visual.md](./contracts/sistema-visual.md) |
| D9 | Cambiar el sistema a tema oscuro y repetir D8 | Se cumple igual |
| D10 | Navegador a 360 px de ancho, recorrer las cinco pantallas | **Sin desplazamiento horizontal** en ninguna; botones y enlaces de al menos 44 px (SC-008) |
| D11 | A 360 px, mirar la barra de navegación | Los cuatro destinos legibles y pulsables, sin rótulos recortados. La barra **no pasa de 96 px de alto**, relleno incluido: aunque se parta en dos filas, debajo de ella ya empieza a verse el contenido (FR-017a) |
| D12 | Recorrer la aplicación leyendo los textos | Todo en español de España; importes `1.234,56 €`; fechas `DD/MM/AAAA` (SC-012) |
| D13 | Recorrer con el tabulador | Cada elemento enfocado muestra un contorno visible |
| D14 | Recorrer las cinco pantallas **solo con el tabulador**, activando con Enter o Espacio | Todos los controles se alcanzan y funcionan; ninguno queda inaccesible sin ratón (SC-011b) |
| D15 | Encender el **Narrador de Windows** (Ctrl + ⊞ + Intro) o VoiceOver, y tabular por la barra y por un presupuesto de la lista | Se oye qué sección es la actual y se oye «Vigente» o «Caducado» — no basta con el color (FR-029c) |
| D16 | Con el Narrador encendido, guardar el perfil dejando un campo obligatorio vacío y tabular hasta ese campo | Al llegar al campo se oye **su** mensaje de error, no solo un aviso suelto al principio de la página (FR-029d) |
| D17 | Abrir la aplicación **maximizada en un monitor ancho** y recorrer las cinco pantallas | El contenido queda **centrado, sin pasar de 880 px**; ningún bloque de texto se estira de borde a borde. Al estrechar la ventana, la disposición solo cambia en **600 px** y **720 px** (SC-008a) |
| D18 | Crear un presupuesto con un nombre de cliente y una descripción de línea de **120 caracteres**, y mirarlo en la lista a 360 px | El texto se lee **entero**, repartido en varias líneas y con la fila más alta. **Sin puntos suspensivos**, sin recorte y sin desplazamiento horizontal (SC-008b) |
| D19 | Pasar el ratón por encima de un botón y de un enlace, y cambiar de sección | Se aprecia una transición breve de color y una aparición suave del contenido. **Nada tarda más de 200 ms** ni retrasa la respuesta a la pulsación (FR-021a) |
| D20 | Activar **movimiento reducido** en el sistema (Windows: Configuración → Accesibilidad → Efectos visuales → Efectos de animación, apagado) y repetir D19 | **Cero** movimiento: ni transición, ni aparición gradual. Todas las funciones siguen disponibles (FR-029e, SC-011c) |

## E — El PDF dice exactamente lo mismo

Es la comprobación que protege al cliente final (FR-037 a FR-040).

1. Abrir el **mismo** presupuesto de referencia y descargar su PDF.
2. Abrirlo junto a `referencia.pdf`.
3. Repasar la lista fija, dato por dato:

| # | Dato | Debe coincidir |
|---|---|---|
| E1 | Número del presupuesto | Idéntico |
| E2 | Fecha de emisión y fecha de caducidad | Idénticas |
| E3 | Datos del freelancer: nombre, NIF, dirección, teléfono, email | Idénticos |
| E4 | Datos del cliente: nombre, NIF, dirección | Idénticos |
| E5 | Cada línea: descripción, cantidad, precio unitario e importe | Idénticos, **al céntimo** |
| E6 | Base imponible, IVA, retención y total | Idénticos, **al céntimo** |
| E7 | Rótulos | Palabra por palabra |

> Cualquier diferencia que **no** sea de color, tipografía, espaciado o posición es un fallo que impide dar la feature por terminada (FR-039, SC-006).

Y después, el aspecto:

| # | Comprobación | Resultado esperado |
|---|---|---|
| E8 | Mirar el PDF nuevo junto a la aplicación | Se reconocen como el mismo producto (SC-009) |
| E9 | Mirar el desglose | El **total a pagar** destaca sobre los demás importes (FR-033) |
| E10 | Mirar el documento entero | Cabecera, partes, fechas, tabla y totales claramente diferenciados (FR-032) |
| E11 | Quitar el logo del perfil y volver a descargar | Se genera sin logo, sin huecos ni descuadres (FR-035) |
| E12 | Presupuesto con 30 líneas | Varias páginas, mismo diseño en todas, sin recortar (FR-034) |
| E13 | Presupuesto sin retención (cliente particular) | **No** aparece la línea de retención (FR-036) |
| E14 | Presupuesto con IVA al 0 % | Aparece «Operación exenta de IVA» (FR-036) |
| E15 | Logo muy ancho, y después muy alto | Encaja sin deformarse ni invadir el bloque del número |
| E16 | Con el sistema en **tema oscuro**, descargar el PDF | El documento sale igualmente en **claro** |
| E17 | Revisar caracteres | Las «ñ», los acentos y el «€» se ven bien, sin caracteres basura |
| E18 | Intentar descargar el PDF de un presupuesto **sin ninguna línea**, y después con el perfil incompleto | En ambos casos **no se genera** el documento y sale el mismo aviso de siempre, en el mismo sitio. El PDF no inventa ninguna presentación para esos casos (FR-035b) |

## Trazabilidad

| Historia de usuario | Comprobaciones |
|---|---|
| US1 — Página de inicio que orienta (P1) | B1 – B19 |
| US2 — Aplicación sobria y ordenada (P2) | C1 – C7, D1 – D20 |
| US3 — PDF con la misma imagen (P3) | E8 – E18 |
| Restricción rectora — nada funcional cambia | A1 – A6, E1 – E7 |

> **Actualizado el 2026-08-09** con las comprobaciones de la segunda pasada de `/speckit-clarify`: B18 y B19 (recuentos a cero y ausencia de aviso de perfil), D17 y D18 (anchos y textos largos), D19 y D20 (movimiento y su supresión) y E18 (excepciones del PDF).
