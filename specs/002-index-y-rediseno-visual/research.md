# Fase 0 — Decisiones de diseño

**Feature**: [002-index-y-rediseno-visual](./spec.md) · **Fecha**: 2026-08-07

La spec entró en esta fase **sin ningún `NEEDS CLARIFICATION`**: las siete ambigüedades se cerraron en `/speckit-clarify`. Lo que queda por resolver aquí no es *qué* hacer, sino *cómo* hacerlo sin romper la restricción rectora. Son cuatro decisiones.

---

## D1 — Cómo comparte el PDF la paleta con la aplicación

**Problema**: el FR-031 exige que los colores del PDF procedan de la **misma** definición que los de la aplicación. Hoy están duplicados: la aplicación los declara en `base.css` y el PDF lleva el azul escrito a mano como `[29, 78, 216]` en [generarPdf.ts:132](../../src/pdf/generarPdf.ts). jsPDF trabaja con tripletas RGB numéricas y no entiende CSS.

**Decisión**: el archivo `src/estilos/tema.css` es la **única** fuente. En el momento de generar el PDF, un módulo nuevo `src/pdf/temaPdf.ts` lee las variables con `getComputedStyle(document.documentElement).getPropertyValue(...)` y las convierte a la tripleta RGB que jsPDF espera.

Para que el PDF salga siempre en su versión clara —el documento se imprime y se envía, no tiene tema oscuro—, el tema define un juego aparte de variables `--pdf-*` **fuera** del bloque `prefers-color-scheme: dark`. Así, aunque el freelancer tenga el móvil en modo oscuro, `getComputedStyle` devuelve siempre los valores claros del documento.

`temaPdf.ts` incluye valores de reserva idénticos a los del archivo, para el caso en que las hojas de estilo no estén cargadas (por ejemplo, al ejecutarse dentro de una prueba). Una prueba comprueba que reserva y archivo coinciden, de modo que no puedan separarse en silencio.

**Por qué**: es la única opción que deja una sola definición de verdad, que es literalmente lo que pide el FR-031 y lo que pedía la instrucción de planificación («centraliza el sistema visual en variables CSS»). Cuesta unas quince líneas.

**Alternativas descartadas**:

| Alternativa | Por qué no |
|---|---|
| Un módulo TypeScript con los tokens, y el CSS escrito a mano replicándolos | Vuelve a haber dos fuentes que pueden desincronizarse: exactamente el problema que hay hoy |
| Un módulo TypeScript que inyecte las variables en el documento al arrancar | Una sola fuente, sí, pero mete el sistema visual en JavaScript, retrasa el primer pintado y deja el CSS sin poder leerse solo |
| Un complemento de Vite que genere el CSS desde el TypeScript | Dependencia nueva. Prohibido por el encargo y contrario al Principio I |
| Dejar los colores del PDF escritos aparte y documentar que deben copiarse | Incumple el FR-031 y el SC-004 |

---

## D2 — Dónde vive la derivación Vigente/Caducado

**Problema**: el distintivo necesita saber si un presupuesto está vigente. El dato no existe: se deduce comparando su fecha de caducidad con hoy. La tentación es añadir la función a `src/dominio/fechas.ts`, que ya tiene `fechaCaducidad()` y `hoyIso()`.

**Decisión**: **no se toca `src/dominio/`**. La derivación vive en `src/componentes/situacion.ts`, que importa `fechaCaducidad` y `hoyIso` del dominio sin modificarlos.

Las fechas se guardan como `AAAA-MM-DD`, texto que se ordena igual que la fecha que representa, así que la comparación es directa:

> un presupuesto está **vigente** cuando su fecha de caducidad es mayor o igual que la de hoy; **caducado** en caso contrario.

Eso implementa la frontera del día que fija el FR-026a: caducidad hoy = vigente; mañana, caducado.

**Por qué**: `src/dominio/` es la frontera que demuestra que esta feature no ha cambiado la lógica de negocio. Si el directorio queda intacto y sus pruebas pasan sin retocarse, la garantía es visible en el diff, no una promesa. Añadir aunque sea una función inofensiva ahí disuelve esa señal.

**Alternativas descartadas**: añadir `estaVigente()` a `dominio/fechas.ts` (borra la señal de «el dominio no se ha tocado»); calcularlo dentro de cada componente que lo necesita (se duplicaría en la lista, en el editor y en el resumen del inicio, con riesgo de que uno derive).

---

## D3 — Qué hacer con la ruta de la lista de presupuestos

**Problema**: hoy `/` es la lista. El FR-006 exige que `/` sea la página de inicio, y el FR-011 que la lista siga siendo una sección propia con todas sus funciones.

**Decisión**: la lista se muda a `/presupuestos`. `/` pasa a Inicio y el comodín `*` deja de llevar a la lista para llevar a Inicio (FR-013).

Consecuencias que hay que atender, y no son cosméticas:

1. `flujos.test.tsx` arranca sus diez pruebas en `/`. Su ayudante `abrirAplicacion()` pasa a entrar por `/presupuestos`. Es un cambio del punto de partida, no de lo que se comprueba.
2. `EditorPresupuesto.tsx` tiene dos enlaces a `/` rotulados «Volver a mis presupuestos» y «← Mis presupuestos». Deben apuntar a `/presupuestos`, o el rótulo mentiría.
3. Los enlaces guardados a `#/catalogo`, `#/perfil` y `#/presupuesto/:id` siguen funcionando igual (FR-012). El único que cambia de destino es `#/`, y cambia porque es justo lo que la feature pide.

**Alternativas descartadas**: dejar la lista en `/` y poner el inicio en `/inicio` (incumple el FR-006: la raíz dejaría de ser el punto de entrada); mostrar el resumen encima de la lista en la misma página (no es una página de inicio, y mezcla el vistazo con la herramienta de trabajo).

---

## D4 — Cómo se garantiza que el PDF sigue diciendo lo mismo

**Problema**: el rediseño reescribe la maqueta entera del documento. Las pruebas existentes no comprueban el contenido del PDF: `flujos.test.tsx` solo pulsa «Descargar PDF» para verificar que la validación lo bloquea, y no existe ningún archivo de prueba bajo `src/pdf/`. Un dato perdido llegaría al cliente final sin que nada avise.

**Decisión**: la acordada en la spec (FR-037 a FR-040): comparación manual contra un **PDF de referencia** capturado antes de tocar la plantilla, sobre un presupuesto de ejemplo que ejercite todos los bloques (logo, cliente empresa/autónomo, varias líneas, IVA distinto de cero y retención aplicada). El guion está en [quickstart.md](./quickstart.md).

Se refuerza con una medida barata dentro del código: `generarPdf.ts` conserva la **misma estructura de funciones y el mismo orden de llamada** (`dibujarCabecera → dibujarPartes → dibujarFechas → dibujarTabla → dibujarTotales → dibujarPie`). El rediseño cambia coordenadas, colores y tamaños dentro de cada función; no mueve datos de una a otra ni altera qué cadena se pinta. Eso hace que el diff sea legible y que un dato perdido salte a la vista al revisarlo.

**Por qué no automatizarlo**: extraer el texto de un PDF generado exige otra librería (dependencia nueva, prohibida) o afirmaciones frágiles sobre las llamadas internas de jsPDF, que se romperían con cualquier cambio de maqueta —justo lo que esta feature hace— sin detectar ningún fallo real. Coste alto, señal baja: contradice el Principio I.

---

## Decisiones ya cerradas en la spec

No se reabren aquí. Se listan para que el implementador no las reinvente:

| Asunto | Decisión | Referencia |
|---|---|---|
| Sección «Clientes» | No se crea | FR-007a |
| Estados del presupuesto | Solo Vigente y Caducado, deducidos | FR-026a, FR-026b |
| Tipografía | Una familia por soporte, sin incrustar archivos | FR-020a, SC-005a |
| Contraste | AA: 4,5:1 y 3:1, en claro, oscuro y PDF | FR-028 |
| Navegación | Barra superior; el rótulo del producto es Inicio | FR-014a, FR-014b |
| Dirección desconocida | Página de inicio, en silencio | FR-013 |
