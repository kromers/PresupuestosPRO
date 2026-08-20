# Fase 0 — Investigación y decisiones

**Feature**: [005-direccion-terminal](./spec.md) · **Fecha**: 2026-08-19

La spec no dejó ningún marcador `[NEEDS CLARIFICATION]`. Lo que se resuelve aquí son las cuatro
decisiones que la pre-especificación dejó abiertas, más cuatro cuestiones técnicas que aparecen
al bajar la dirección a este código concreto.

---

## D1 — La escala de superficies del tema oscuro, medida

**Decisión**: lienzo `#0e0f12`, superficie `#1d1f25`, superficie alta `#2b2f37`.

**Rationale**: es el requisito que sostiene la dirección (FR-004) y el que la pre-especificación
tenía mal. Sus valores —`#0B0C0E`, `#141619`, `#1C1F24`— separaban los niveles contiguos
**1,08:1 y 1,10:1**, es decir, lo mismo que el diseño que se quiere sustituir (1,13:1) y menos
que la dirección hermana 004 tras corregirla (1,19:1). Un tema oscuro con tres niveles que no se
distinguen es peor que uno con dos, porque gasta un color de la paleta a cambio de nada.

Los valores elegidos dan:

| Par | Separación | Listón |
|---|---|---|
| lienzo → superficie | **1,16:1** | ≥ 1,15 |
| superficie → superficie alta | **1,23:1** | ≥ 1,15 |
| lienzo → superficie alta | **1,43:1** | ≥ 1,35 |

**Alternatives considered**:

- **Mantener los valores de la pre-especificación** y confiar en la sombra: en un fondo casi
  negro la sombra es invisible. Es exactamente el error que se cometió en la rama 004 y que hubo
  que corregir después.
- **Subir solo la superficie alta** y dejar el lienzo y la superficie pegados: la cabecera de
  tabla se distinguiría, pero las filas seguirían perdiéndose sobre el lienzo, que es el caso
  más frecuente.
- **Aclarar el lienzo hasta un gris medio**: resolvería el contraste por la vía fácil, pero
  destruye el «oscuro nativo» que define la dirección.

---

## D2 — Subir las superficies rompe tres colores de texto, y hay que rehacerlos

**Decisión**: `--tinta-suave` pasa a `#9aa0aa`, `--marca` a `#7ba2ff` y `--peligro` a `#f4767a`.
Todos los pares se verifican contra la **superficie más alta**, que es el peor caso.

**Rationale**: es la consecuencia directa de D1 y la tensión de fondo de cualquier tema oscuro
con varios niveles: **cada punto de luminosidad que gana la superficie lo pierde el texto**. Con
la escala nueva y los colores que proponía la pre-especificación, tres pares caían por debajo
del 4,5:1 sobre la superficie alta:

| Color | Antes, sobre superficie alta | Ahora |
|---|---|---|
| `--tinta-suave` `#8a9099` | 4,17:1 ❌ | `#9aa0aa` → **5,10:1** ✅ |
| `--marca` `#5b8cff` | 4,24:1 ❌ | `#7ba2ff` → **5,40:1** ✅ |
| `--peligro` `#e5484d` | 3,43:1 ❌ | `#f4767a` → **4,93:1** ✅ |

Con el cambio, los trece tokens del tema oscuro pasan AA **sobre las dos superficies a la vez**,
que es lo que hay que exigir cuando el mismo texto puede aparecer en una fila o en una cabecera.

**Alternatives considered**:

- **Verificar solo contra la superficie base** y aceptar que en la cabecera de tabla el texto
  quede por debajo: es lo que hace medio sector y es un incumplimiento real de AA.
- **Prohibir texto secundario sobre la superficie alta**: obligaría a una regla que nadie
  recuerda al añadir la siguiente pantalla.

---

## D3 — La lista pasa a tabla sin dejar de ser una lista

**Decisión**: la lista se mantiene como `ul`/`li` en el marcado, con una fila de cabecera de
columnas separada y las columnas alineadas por rejilla. **No** se convierte en `<table>`.

**Rationale**: el aspecto que pide la dirección es tabular, pero el marcado actual ya funciona,
tiene sus pruebas escritas contra él y se repliega solo en móvil (FR-013). Cambiarlo a `<table>`
obligaría a rehacer el replegado a 360 px, y una tabla real con celdas que contienen botones es
más difícil de recorrer con teclado que una lista, no menos. El proyecto ya usa esta técnica en
el editor: `.lineas__cabecera` es una rejilla que imita una cabecera de tabla y desaparece en
móvil.

**Alternatives considered**: `<table>` semántica. Aportaría navegación por celdas a los lectores
de pantalla, pero la lista no es una tabla de datos: es una lista de objetos con acciones. Y el
coste en marcado y en pruebas no lo compensa.

---

## D4 — Monoespaciada en el nombre del cliente: no

**Decisión**: el nombre del cliente se queda en la sans. La columna se alinea igual, porque la
alineación la da la rejilla, no la tipografía.

**Rationale**: es la decisión abierta 2 de la pre-especificación, y partía de una premisa
equivocada: que el nombre en sans «rompe la alineación de la columna». No la rompe —las columnas
las fija la rejilla—; lo que la monoespaciada aporta es que **dos cifras de la misma longitud
ocupen el mismo ancho**, y eso solo importa en datos comparables entre filas: identificadores,
fechas e importes. Un nombre propio no se compara con el de la fila de abajo. Además, la
monoespaciada es entre un 10 % y un 15 % más ancha para el mismo cuerpo, así que en nombres
largos le robaría sitio a las columnas de datos, que es donde esta dirección quiere el espacio.

**Alternatives considered**: todo en monoespaciada. Da un aspecto más rotundo, pero convierte el
texto explicativo y los nombres largos en algo trabajoso de leer, y agrava el problema de ancho
en móvil.

---

## D5 — Courier en el PDF: sí, pero solo en los datos

**Decisión**: `courier` para el número, las fechas y los importes; `helvetica` para todo lo
demás.

**Rationale**: es la decisión abierta 4. Courier es tipográficamente pobre —trazo fino, muy
ancha, color de página irregular—, así que un documento entero en Courier sería peor que el
actual. Pero aplicada **solo a los datos** hace exactamente el trabajo que hace en pantalla:
convierte `2026-014` en un identificador reconocible y alinea la columna de importes. Y viene de
serie entre las catorce fuentes estándar del PDF, así que **no se incrusta nada** y **la
codificación WinAnsi no cambia**: acentos, «ñ» y «€» se siguen imprimiendo igual, y la
advertencia del contrato de la spec 002 sobre espacios duros y signos menos tipográficos sigue
vigente sin tocar.

**Alternatives considered**:

- **PDF entero en `helvetica`**, con el vínculo hecho solo por el color: es lo que hará la
  dirección 006. Aquí desaprovecharía el argumento de la dirección.
- **Incrustar una monoespaciada buena** en el documento: engorda cada PDF generado en cientos de
  KB y contradice el FR-010.

---

## D6 — Las cifras del resumen de actividad se quedan en sans

**Decisión**: los tres recuentos de la portada van en sans, no en monoespaciada.

**Rationale**: es la decisión abierta 3. La monoespaciada existe aquí para alinear columnas y
para marcar identificadores. Los tres recuentos de la portada no están en columna ni son
identificadores: son cifras de negocio sueltas y grandes. En mono a 20 px se leerían como código
—que es justo el reproche que se le hace a esta dirección— sin ganar nada a cambio. Sí llevan
cifras tabulares, para que no bailen al cambiar de valor.

**Alternatives considered**: mono en el resumen, por coherencia. Coherencia mal entendida: la
regla no es «todo número en mono», es «todo dato comparable en mono» (FR-008).

---

## D7 — El tema claro es una conversión declarada, no un diseño propio

**Decisión**: el tema claro se deriva del oscuro invirtiendo los roles de superficie, cumple los
mismos listones de contraste y **no** se le exige el mismo grado de acabado. Queda escrito en las
Assumptions de la spec.

**Rationale**: es la decisión abierta 5. Esta dirección elige explícitamente a un usuario que
trabaja en oscuro. Fingir que los dos temas están igual de trabajados sería mentir en la
comparación entre las tres direcciones. Lo que no se negocia es el contraste: los trece tokens
del tema claro se verifican igual que los del oscuro.

**Consecuencia medida**: en el tema claro, lienzo y superficie se separan **1,06:1** —mucho
menos que en oscuro—. No es un defecto: sobre fondo claro la sombra sí se ve, y es ella la que
dibuja el relieve. Por eso el FR-004 se limita al tema oscuro.

**Alternatives considered**: diseñar los dos con el mismo detalle. Duplicaría el trabajo de una
rama que tiene dos tercios de probabilidad de no fusionarse nunca.

---

## D8 — Cómo se garantiza que esto no toca la funcionalidad

**Decisión**: `src/pantallas/flujos.test.tsx` **no se modifica**, y esa es la comprobación. Los
componentes conservan sus rótulos de texto y sus roles accesibles.

**Rationale**: es la misma red que usaron las specs 003 y 004, y funcionó las dos veces. Las
pruebas de flujo buscan por texto y por rol, así que sobreviven a un rediseño mientras no cambien
los rótulos. Hay tres puntos de fricción conocidos, todos ya vistos en la rama 004:

1. El enlace de navegación **«Presupuestos» se consulta por nombre exacto**. Los iconos deben
   llevar `aria-hidden` o el nombre accesible cambia y la prueba deja de encontrarlo.
2. El rótulo del botón de exportación **cambia mientras trabaja**. Se conserva la redacción
   existente —«Preparando la copia… N de M»— para que `ListaPresupuestos.test.tsx` siga pasando
   sin tocarlo: el FR-023 exige que el avance viva en el botón, no que cambie de palabras.
3. **`npm run format` es `prettier --write .`** y pasa por todo el repositorio, incluidos
   `src/dominio/`, `src/almacen/` y `flujos.test.tsx`. En la rama 004 reescribió ~90 archivos y
   hubo que revertirlo. Aquí se formatea **solo lo modificado**.

**Alternatives considered**: añadir pruebas de instantánea visual. Descartado: el proyecto no
tiene pruebas de navegador a propósito, y una instantánea en jsdom no comprueba nada de lo que
esta feature cambia.
