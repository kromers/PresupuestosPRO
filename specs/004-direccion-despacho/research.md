# Fase 0 — Investigación y decisiones

**Feature**: [004-direccion-despacho](./spec.md) · **Fecha**: 2026-08-19

La spec no dejó ningún marcador `[NEEDS CLARIFICATION]`. Lo que se resuelve aquí son las tres
decisiones que la pre-especificación dejó abiertas, más cuatro cuestiones técnicas que aparecen
al bajar la dirección a este código concreto.

---

## D1 — Qué serif se usa, sin incrustar ningún archivo

**Decisión**: cadena `Charter, 'Iowan Old Style', 'Palatino Linotype', Georgia, serif` para
`--familia-titulo`.

**Rationale**: la restricción de no incrustar tipografías (FR-005) obliga a componer con lo que
ya hay en el aparato. Charter e Iowan Old Style están presentes en macOS e iOS y son serifas de
texto modernas, con buen color de página. `Palatino Linotype` y `Georgia` están en Windows
desde hace dos décadas; Georgia es la reserva efectiva en la mayoría de equipos Windows, y su
mayor altura de x la hace legible a 16 px pese a ser algo más blanda de lo ideal. El `serif`
final cubre Linux y Android, donde caerá en Liberation Serif, DejaVu Serif o Noto Serif según
la distribución.

**Alternatives considered**:

- **Incrustar una serif propia** (Source Serif, Charter libre): daría el mismo dibujo en todos
  los aparatos, pero rompe el FR-005 y añade 30–40 KB al presupuesto de 150 KB. Es exactamente
  la decisión que la spec hermana 006 sí toma para su sans; aquí no hace falta, porque las
  serifas del sistema son mucho mejores que las sans del sistema.
- **Usar solo `serif` genérica**: más simple, pero deja el resultado en manos de la
  configuración del navegador, que en Chrome sobre Windows suele ser Times New Roman —
  demasiado estrecha y con demasiado contraste para 32 px de titular.

**Consecuencia asumida**: la dirección se verá algo más blanda en Windows que en Apple. Queda
registrado en las Assumptions de la spec.

---

## D2 — Por qué no basta con cambiar los valores de `tema.css`

**Decisión**: la feature toca `tema.css`, `base.css`, `pantallas.css`, seis componentes, las
cinco pantallas y el generador de PDF. No se puede resolver solo con valores.

**Rationale**: la spec 002 dejó el sistema tan centralizado que la tentación es evidente, y
conviene dejar escrito por qué no llega. Cambiar valores resuelve el color, los tamaños y el
espaciado. **No** resuelve: el reparto serif/sans (es una regla de qué familia toca a qué
elemento, FR-007), los tres niveles de botón (FR-018), el estado pulsado y el de trabajo
(FR-020, FR-021), la fila que reacciona entera (FR-022), el distintivo con punto de color
(FR-023), los catorce iconos (FR-024) y las dos elevaciones aplicadas a los elementos
correctos (FR-017).

**Alternatives considered**: limitar la feature a un recoloreado. Se descarta porque
incumpliría trece de los treinta y dos requisitos y produciría exactamente la crítica de la que
parte el encargo: una plantilla con otros colores.

---

## D3 — El verde de marca y el verde de «Vigente» son el mismo color

**Decisión**: se aceptan los dos verdes, diferenciados por claridad y **nunca por la misma
forma**. `--marca` solo aparece como superficie rellena o como fondo de la sección activa;
`--vigente` solo aparece como punto de color de 6 px junto a un rótulo escrito.

**Rationale**: es la decisión abierta 4 de la pre-especificación y merecía medirse. La relación
de contraste entre `--marca` y `--vigente` es **1,59:1 en tema claro**; en oscuro, con el valor
que se propuso inicialmente, era de **1,12:1** —indistinguibles—, así que `--vigente` en oscuro
se aclara hasta `#B7EBCE`, que sube la separación a **1,60:1** y la deja igual en los dos temas.
Con eso, más el rótulo siempre escrito que exige el FR-026 de la spec 002, no hay pérdida de
información posible: el color nunca es el único portador del estado.

**Alternatives considered**:

- **Cambiar el color de marca** a un azul de tinta o un burdeos: elimina la coincidencia de
  raíz, pero desmonta la dirección, cuyo eje es precisamente el verde botella sobre crema.
- **Cambiar «Vigente» a otro tono** (azul, gris): pierde la convención verde = correcto, que el
  usuario ya tiene interiorizada de la versión actual.

---

## D4 — El PDF puede llevar serif sin incrustar nada

**Decisión**: `times` para titular, número, cabecera de tabla e importes; `helvetica` para el
cuerpo, los datos de las partes y el pie.

**Rationale**: jsPDF incluye las catorce fuentes estándar del formato PDF, entre ellas Times y
Courier, sin coste de bytes ni de descarga. Eso permite que el documento adopte el mismo
contraste serif/sans de la pantalla —el argumento más fuerte de esta dirección— sin romper el
FR-005 ni tocar el presupuesto de peso. **Times usa la misma codificación WinAnsi que Helvetica**,
así que los acentos, la «ñ» y el «€» siguen imprimiéndose igual que hoy: la advertencia del
contrato de la spec 002 sobre espacios duros y signos menos tipográficos sigue vigente y sin
cambios.

**Alternatives considered**:

- **Dejar el PDF entero en Helvetica** y vincular pantalla y documento solo por el color: es lo
  que hace la spec hermana 006. Aquí sería desaprovechar el mejor argumento de la dirección.
- **Incrustar en el PDF la misma serif de la pantalla**: daría unidad total, pero engorda cada
  documento generado en cientos de KB y contradice el FR-010.

---

## D5 — Serif también en los importes (decisión abierta 2 de la pre-especificación)

**Decisión**: sí, la serif alcanza al importe total y a las cifras del resumen de actividad,
**siempre con cifras tabulares**; los importes de las tablas y las filas de la lista se quedan
en la sans.

**Rationale**: el importe total es el dato que el cliente busca primero en el documento y el
freelancer en la pantalla; llevarlo a serif es lo que hace que pantalla y PDF se reconozcan
como parientes. El riesgo real de la serif en cifras es la legibilidad de los números viejos
(los de altura variable) de Georgia y Charter: se neutraliza pidiendo `font-variant-numeric:
tabular-nums lining-nums`, que además mantiene la alineación en columna que ya exige el FR-023
de la spec 002. Donde no se aplica es en las **columnas de importes de tablas y filas**: ahí
manda la alineación entre muchas cifras seguidas, y la sans del sistema es más regular.

**Alternatives considered**: dejar todos los importes en sans y limitar la serif a los
titulares. Más seguro, pero el parentesco pantalla-documento se debilita justo en el dato que
más se mira.

---

## D6 — La medida de 68 caracteres no se aplica a las tablas (decisión abierta 3)

**Decisión**: el límite de 68 caracteres por línea (FR-009) se aplica al **texto corrido**
—entradillas, descripciones de las tarjetas de acceso, textos de ayuda, explicaciones de estado
vacío— y **no** a las celdas de tabla ni a los campos de formulario.

**Rationale**: la medida de lectura existe para que un párrafo no se lea en zigzag. Una
descripción de línea de presupuesto no es un párrafo: es un dato dentro de una rejilla cuyo
ancho lo fijan las otras columnas. Estrechar la tabla para cumplir la medida obligaría a
recortar las columnas de cantidad e importe o a partir descripciones cortas sin motivo, y
chocaría con el FR-023a de la spec 002, que prohíbe ocultar o recortar texto del usuario.

**Alternatives considered**: aplicar la medida en todas partes. Se descarta por el choque con
el FR-023a, que es un requisito de accesibilidad de datos y pesa más que una convención
tipográfica.

---

## D7 — Cómo se dibujan catorce iconos sin archivo ni biblioteca

**Decisión**: un componente `src/componentes/Icono.tsx` con las catorce formas como rutas SVG
en línea, seleccionadas por nombre, con `currentColor`, `aria-hidden` y tamaño por propiedad
(16 px o 20 px).

**Rationale**: el FR-024 prohíbe archivo, biblioteca y fuente de iconos. Un único componente
con un mapa de rutas mantiene las catorce formas en un solo sitio —igual que `tema.css` hace
con el color— y hace trivial cambiarles el trazo si la dirección se ajusta. `currentColor` hace
que hereden el color del texto que acompañan, así que ningún icono necesita un token propio y
la paleta sigue en doce. El trazo de esta dirección es fino (1,25 px sobre rejilla de 16) y de
remates rectos.

**Alternatives considered**:

- **SVG suelto en cada pantalla**: sin sitio común, catorce formas repetidas en cinco pantallas
  divergirían, que es exactamente lo que le pasó a la paleta antes de la spec 002.
- **Una biblioteca de iconos** (lucide, feather): prohibida por el FR-027, y añadiría una
  dependencia para catorce formas.

---

## D8 — Cómo se garantiza que esto no toca la funcionalidad

**Decisión**: `src/pantallas/flujos.test.tsx` **no se modifica**, y esa es la comprobación. Los
cambios en componentes conservan sus rótulos de texto y sus roles accesibles.

**Rationale**: es la misma red que usó la spec 003 al partir el generador de PDF, y funcionó.
Las pruebas de flujo buscan los elementos por su texto y su rol, no por clases ni por
estructura, así que sobreviven a un rediseño **siempre que** el rediseño no cambie rótulos ni
convierta un botón en otra cosa. Hay un punto de fricción conocido y previsto: el FR-021 hace
que el rótulo de «Exportar todo (.zip)» cambie mientras trabaja. La prueba correspondiente
consulta el botón en reposo, así que no se ve afectada; si lo estuviera, la salida correcta es
ajustar el componente, **no** la prueba.

**Alternatives considered**: añadir pruebas de instantánea visual. Se descarta: el proyecto no
tiene pruebas de navegador a propósito, y una instantánea en jsdom no comprueba nada de lo que
esta feature cambia.
