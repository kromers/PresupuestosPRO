# Contrato — Sistema visual «Terminal»

**Feature**: [005-direccion-terminal](../spec.md) · **Archivo**: `src/estilos/tema.css`

Este contrato **sustituye** al [de la spec 002](../../002-index-y-rediseno-visual/contracts/sistema-visual.md)
en sus valores y **hereda intacta su regla**: `tema.css` es el único lugar del proyecto donde
aparece un valor de color, un tamaño de texto, una medida de espaciado o una duración.

**Regla de verificación (FR-001, SC-023)**: buscar `#`, `rgb(` o `hsl(` en
`src/estilos/base.css` y `src/estilos/pantallas.css` debe dar **cero** resultados.

**Única excepción admitida**: el mapa `RESERVA` de `src/pdf/temaPdf.ts`, porque
`src/pdf/temaPdf.test.ts` compara sus cuatro valores contra los de `tema.css` y rompe la batería
si se separan. **Los valores se escriben en minúsculas en los dos sitios**: esa prueba compara
el texto carácter a carácter y una diferencia de caja la tumba.

## Paleta

Todos los contrastes están **calculados**, no estimados. Cada color de texto se verifica contra
**las dos superficies**, porque el mismo texto puede aparecer en una fila o en una cabecera de
tabla.

### Tema oscuro (`@media (prefers-color-scheme: dark)`) — el principal, trece colores

| Variable | Valor | Uso | Sobre superficie | Sobre superficie alta |
|---|---|---|---|---|
| `--fondo` | `#0e0f12` | Lienzo | — | — |
| `--papel` | `#1d1f25` | Filas, campos, barra de navegación | — | — |
| `--superficie-alta` | `#2b2f37` | **Nuevo.** Cabecera de tabla, fila sobrevolada, bloque de totales | — | — |
| `--tinta` | `#e6e8eb` | Texto corriente y titulares | 13,42:1 | 10,93:1 |
| `--tinta-suave` | `#9aa0aa` | Metadatos, etiquetas, cabeceras de columna | 6,26:1 | 5,10:1 |
| `--marca` | `#7ba2ff` | Sección activa, acción principal, foco | 6,63:1 | 5,40:1 |
| `--marca-oscura` | `#a8c2ff` | Sobrevuelo de la acción principal | 9,28:1 | 7,56:1 |
| `--borde` | `#383d46` | Filetes entre filas (decorativo, exento) | Decorativo | Decorativo |
| `--borde-campo` | `#767e84` | Contorno de campos y botones | 3,99:1 | 3,25:1 |
| `--peligro` | `#f4767a` | Errores y confirmación de borrado | 6,05:1 | 4,93:1 |
| `--vigente` | `#3fb27f` | Punto del distintivo «Vigente» | 6,19:1 | 5,04:1 |
| `--caducado` | `#e0a34a` | Punto del distintivo «Caducado» | 7,46:1 | 6,08:1 |
| `--sombra` | `rgb(0 0 0 / 50%)` | Base de las dos elevaciones | Decorativo | Decorativo |

**Separación entre superficies (FR-004)** — es el requisito que sostiene la dirección:

| Par | Medido | Listón |
|---|---|---|
| `--fondo` → `--papel` | **1,16:1** | ≥ 1,15 |
| `--papel` → `--superficie-alta` | **1,23:1** | ≥ 1,15 |
| `--fondo` → `--superficie-alta` | **1,43:1** | ≥ 1,35 |

Los valores que proponía la pre-especificación daban 1,08 y 1,10 y **no cumplían**: es el mismo
error que hubo que corregir en la rama 004. Ver [D1](../research.md) y [D2](../research.md):
subir las superficies obligó a rehacer `--tinta-suave`, `--marca` y `--peligro`, que caían por
debajo de AA sobre la superficie alta.

**Texto de la acción principal**: `--fondo` sobre `--marca`, **7,72:1**. Aquí no vale la regla
de la spec 002 de usar `--papel`, porque con tres superficies el par deja de invertirse solo.

### Tema claro (`:root`) — los mismos trece nombres

Conversión declarada, no diseño propio ([D7](../research.md)). Cumple los mismos listones de
contraste; **no** se le aplica el FR-004, porque sobre fondo claro es la sombra la que dibuja el
relieve.

| Variable | Valor | Sobre papel | Sobre superficie alta |
|---|---|---|---|
| `--fondo` | `#f7f8f9` | — | — |
| `--papel` | `#ffffff` | — | — |
| `--superficie-alta` | `#eef0f3` | — | — |
| `--tinta` | `#0e0f12` | 19,17:1 | 16,79:1 |
| `--tinta-suave` | `#5c636d` | 6,07:1 | 5,32:1 |
| `--marca` | `#2f5fe0` | 5,48:1 | 4,80:1 |
| `--marca-oscura` | `#1f44a8` | 8,57:1 | 7,51:1 |
| `--borde` | `#e1e4e8` | Decorativo | Decorativo |
| `--borde-campo` | `#767e88` | 4,11:1 | 3,60:1 |
| `--peligro` | `#c0322f` | 5,62:1 | 4,92:1 |
| `--vigente` | `#0a7c53` | 5,22:1 | 4,57:1 |
| `--caducado` | `#8a5a00` | 5,93:1 | 5,19:1 |
| `--sombra` | `rgb(14 15 18 / 10%)` | Decorativo | Decorativo |

**Texto de la acción principal**: `--papel` sobre `--marca`, **5,48:1**.

### Tema del PDF (`:root`, **fuera** del bloque oscuro) — cuatro, sin contar para el tope

El documento se imprime y se envía: **siempre en claro**, tenga el aparato el tema que tenga. En
esta dirección conviene subrayarlo: el PDF **no** hereda el fondo oscuro.

| Variable | Valor | Uso | Contraste |
|---|---|---|---|
| `--pdf-tinta` | `#0e0f12` | Texto del documento | 19,17:1 sobre blanco |
| `--pdf-tinta-suave` | `#5c636d` | Rótulos secundarios y pie | 6,07:1 sobre blanco |
| `--pdf-marca` | `#2f5fe0` | Cabecera de la tabla y filete del titular | 5,48:1 con texto blanco |
| `--pdf-linea` | `#e1e4e8` | Filete sobre el total y separadores | Decorativo |

## Tipografía

**Dos familias** (FR-006), **cinco tamaños y tres grosores** (FR-007).

| Variable | Valor |
|---|---|
| `--familia-mono` | `ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, 'Liberation Mono', monospace` |
| `--familia` | `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif` |

| Variable | Valor | Uso | Familia |
|---|---|---|---|
| `--texto-titulo` | `1.75rem` (28 px) | Título de página | Sans, 700, tracking −0.02em |
| `--texto-destacado` | `1.25rem` (20 px) | Total a pagar, cifras del resumen | Sans/mono según D6 |
| `--texto-seccion` | `1.125rem` (18 px) | Títulos de sección | Sans, 500 |
| `--texto-base` | `1rem` (16 px) | Texto corriente, **campos**, botones | Sans o mono |
| `--texto-menor` | `0.8125rem` (13 px) | Metadatos, cabeceras de columna, distintivo | Sans o mono |

| Variable | Valor | Nota |
|---|---|---|
| `--peso-normal` | `400` | |
| `--peso-medio` | `500` | Sustituye al 600 de la spec 002: con densidad alta el 600 emborrona la mono |
| `--peso-fuerte` | `700` | |

**Reparto (FR-008)** — monoespaciada, **siempre con `font-variant-numeric: tabular-nums`**, en:
número de presupuesto, fechas, importes, cantidades, porcentajes de IVA y de retención, y
nombres de archivo. Sans en: titulares, rótulos de botón, etiquetas de campo, **nombre del
cliente** ([D4](../research.md)), texto explicativo y **cifras del resumen de actividad**
([D6](../research.md)).

**Regla dura (FR-009)**: `--texto-menor` (13 px) **nunca** se aplica a un campo de formulario.
Todo campo va como mínimo a `--texto-base`, sea mono o sans. Por debajo de 16 px, iOS amplía la
página al enfocarlo y rompe el FR-030.

## Espaciado, ancho, radios y elevación

**Ocho pasos** (FR-018). Esta dirección usa los mayores con moderación: separan secciones, no
bloques.

| Variable | Valor | Ámbito |
|---|---|---|
| `--espacio-1` a `--espacio-4` | 4 · 8 · 12 · 16 px | Interior de un componente |
| `--espacio-5` | `24px` | Relleno de tarjeta |
| `--espacio-6` | `32px` | Entre bloques |
| `--espacio-7` | `40px` | **Nuevo.** Entre secciones de una pantalla |
| `--espacio-8` | `56px` | **Nuevo.** Bordes del contenido |

| Variable | Valor | Uso |
|---|---|---|
| `--ancho-contenido` | `1120px` | **El mismo en las cinco pantallas y en la barra** (FR-016) |
| `--ancho-formulario` | `560px` | Tope interior de la columna de campos (FR-017) |
| `--radio` | `6px` | Tarjetas, campos, botones |
| `--radio-menor` | `4px` | Distintivo |
| `--elevacion-1` | `0 1px 2px var(--sombra)` | Reposo |
| `--elevacion-2` | `0 4px 12px var(--sombra)` | Sobrevuelo |
| `--toque` | `44px` | Alto mínimo de zona pulsable. **Sin cambios** |

**Las filas de la lista pierden el radio por completo**: son filas de tabla, no tarjetas.

**En tema oscuro la elevación percibida la produce el salto de superficie, no la sombra**
(FR-005): sobre un lienzo casi negro, una sombra negra no se ve. La sombra queda para el tema
claro.

## Movimiento

`--transicion: 100ms ease` —baja desde los 150 ms de la spec 002, porque la sensación de
instantaneidad forma parte del carácter—, `--aparicion: 200ms ease-out`, tope de 200 ms sin
cambios, y el bloque `prefers-reduced-motion` que suprime todo movimiento vive en este mismo
archivo.

Esta feature **no añade ninguna animación nueva**.

## Reglas de componente que este contrato fija

| Elemento | Regla |
|---|---|
| Lista de presupuestos | Rejilla de columnas alineadas con cabecera propia; filas separadas por filete de `--borde`, sin hueco y sin radio (FR-013, FR-014) |
| Cabecera de columnas | Fondo `--superficie-alta`, rótulos a `--texto-menor` en `--tinta-suave` (FR-015) |
| Fila sobrevolada | Sube a `--superficie-alta` (FR-013) |
| Botón principal | Relleno `--marca`, texto `--fondo` en oscuro y `--papel` en claro |
| Botón secundario | Contorno `--borde-campo`, texto `--tinta` |
| Botón terciario | Sin fondo ni contorno, texto `--tinta-suave` |
| Eliminar | Terciario en reposo; adopta `--peligro` en `:hover` y `:focus-visible` (FR-021) |
| Todo control | `:active` obligatorio (FR-022) |
| Botón en tarea larga | `disabled` + avance en su propio rótulo (FR-023) |
| Distintivo | Punto de 6 px del color de estado + rótulo en `--tinta-suave` (FR-024) |
| Iconos | 16 px, `currentColor`, `aria-hidden`, **trazo geométrico de 1,5 px, esquinas vivas, sin curvas de adorno** (FR-025) |
| Formularios | Columna de campos limitada a `--ancho-formulario` (FR-017) |
| Recuento en cero | Sin color de estado (FR-012) |
