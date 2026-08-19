# Contrato — Sistema visual «Despacho»

**Feature**: [004-direccion-despacho](../spec.md) · **Archivo**: `src/estilos/tema.css`

Este contrato **sustituye** al [de la spec 002](../../002-index-y-rediseno-visual/contracts/sistema-visual.md)
en sus valores y **hereda intacta su regla**: `tema.css` es el único lugar del proyecto donde
aparece un valor de color, un tamaño de texto, una medida de espaciado o una duración.

**Regla de verificación (FR-001, SC-022)**: buscar `#`, `rgb(` o `hsl(` en
`src/estilos/base.css` y `src/estilos/pantallas.css` debe dar **cero** resultados.

**Única excepción admitida**, heredada sin cambios: el mapa `RESERVA` de `src/pdf/temaPdf.ts`,
porque `src/pdf/temaPdf.test.ts` compara sus cuatro valores contra los de `tema.css` y rompe la
batería si se separan. Un color escrito a mano en cualquier otro punto de `src/pdf/*.ts` sigue
prohibido.

**Los nombres de los tokens no cambian** (FR-002). Cambian sus valores y se añaden los que la
dirección necesita. Eso hace que el diff sea legible y que la comparación entre las tres ramas
candidatas sea de valores, no de vocabulario.

## Paleta

Todos los contrastes de las tablas están **calculados**, no estimados. Cualquier comprobador
gratuito debe devolver los mismos números.

### Tema claro (`:root`) — doce colores, el tope del FR-003

| Variable         | Valor                 | Uso                                                     | Contraste               |
| ---------------- | --------------------- | ------------------------------------------------------- | ----------------------- |
| `--fondo`        | `#FAF8F4`             | Lienzo cálido de la página                              | —                       |
| `--papel`        | `#FFFFFF`             | Tarjetas, filas, campos, barra superior                 | —                       |
| `--tinta`        | `#1A1815`             | Texto corriente y titulares                             | 17,72:1 sobre papel     |
| `--tinta-suave`  | `#6B655C`             | Metadatos, etiquetas, ayuda, rótulos                    | 5,77:1 sobre papel      |
| `--marca`        | `#1F4A3A`             | Verde botella: rótulo, sección activa, acción principal | 10,01:1 sobre papel     |
| `--marca-oscura` | `#163527`             | Sobrevuelo y pulsado de la acción principal             | 13,35:1 con texto papel |
| `--borde`        | `#E3DED4`             | Filetes y separadores                                   | Decorativo (exento)     |
| `--borde-campo`  | `#8C857A`             | Contorno de campos y botones                            | 3,65:1 sobre papel      |
| `--peligro`      | `#7A2E2E`             | Burdeos: errores y confirmación de borrado              | 9,30:1 sobre papel      |
| `--vigente`      | `#2E6B4F`             | Punto del distintivo «Vigente»                          | 6,30:1 sobre papel      |
| `--caducado`     | `#8A5A18`             | Punto del distintivo «Caducado»                         | 5,90:1 sobre papel      |
| `--sombra`       | `rgb(26 24 21 / 10%)` | Color base de las dos elevaciones                       | Decorativo (exento)     |

### Tema oscuro (`@media (prefers-color-scheme: dark)`) — los mismos doce nombres

| Variable         | Valor              | Contraste                                       |
| ---------------- | ------------------ | ----------------------------------------------- |
| `--fondo`        | `#171613`          | —                                               |
| `--papel`        | `#2A251D`          | —                                               |
| `--tinta`        | `#F2EFE9`          | 13,25:1 sobre papel                             |
| `--tinta-suave`  | `#A9A296`          | 6,01:1 sobre papel                              |
| `--marca`        | `#7FBFA3`          | 7,16:1 sobre papel · 8,52:1 sobre lienzo |
| `--marca-oscura` | `#A5D6BF`          | 9,39:1 sobre papel                             |
| `--borde`        | `#403A30`          | Decorativo (exento)                             |
| `--borde-campo`  | `#857E72`          | 3,78:1 sobre papel                              |
| `--peligro`      | `#E8A79E`          | 7,57:1 sobre papel                              |
| `--vigente`      | `#B7EBCE`          | 11,43:1 sobre papel                             |
| `--caducado`     | `#D9AE6A`          | 7,40:1 sobre papel                              |
| `--sombra`       | `rgb(0 0 0 / 45%)` | Decorativo (exento)                             |

**Nota sobre la superficie en tema oscuro.** `--papel` y `--fondo` se separan **1,19:1**. Es
poco —es todo lo que da un tema oscuro sin aclarar el lienzo—, y esta dirección quita el borde
de 1 px a tarjetas y filas, así que esa diferencia es lo único que las dibuja: la sombra sobre
un fondo casi negro no se ve. Con el `#1f1d19` que se propuso primero la separación caía a
**1,08:1**, por debajo incluso del diseño anterior (1,13:1), y las tarjetas se perdían. Si al
validar en un monitor real siguen costando de distinguir, la salida es subir `--papel` otro
paso, no devolver el borde.

**Nota sobre el texto de la acción principal**: en tema claro va `--papel` sobre `--marca`
(10,01:1); en tema oscuro va `--fondo` sobre `--marca` (8,52:1), porque el verde claro del tema
oscuro exige texto oscuro. Es la única regla de la paleta que **no** se invierte sola, y hay
que escribirla explícitamente.

**Nota sobre los dos verdes** ([D3](../research.md)): `--marca` y `--vigente` se separan por
**1,59:1 en claro y 1,60:1 en oscuro**. Es poco, y por eso nunca comparten forma: `--marca` solo
aparece como superficie rellena o fondo de sección activa, y `--vigente` solo como punto de
6 px junto a su rótulo escrito. El color nunca es el único portador del estado (FR-026 de la
spec 002).

### Tema del PDF (`:root`, **fuera** del bloque oscuro) — cuatro, sin contar para el tope

El documento se imprime y se envía: siempre en claro, tenga el aparato el tema que tenga.

| Variable            | Valor     | Uso                                       | Contraste                |
| ------------------- | --------- | ----------------------------------------- | ------------------------ |
| `--pdf-tinta`       | `#1A1815` | Texto del documento                       | 17,72:1 sobre blanco     |
| `--pdf-tinta-suave` | `#6B655C` | Rótulos secundarios y pie                 | 5,77:1 sobre blanco      |
| `--pdf-marca`       | `#1F4A3A` | Cabecera de la tabla y filete del titular | 10,01:1 con texto blanco |
| `--pdf-linea`       | `#E3DED4` | Filete sobre el total y separadores       | Decorativo (exento)      |

## Tipografía

**Dos familias** (FR-005), **cinco tamaños y tres grosores** (FR-006).

| Variable           | Valor                                                             |
| ------------------ | ----------------------------------------------------------------- |
| `--familia-titulo` | `Charter, 'Iowan Old Style', 'Palatino Linotype', Georgia, serif` |
| `--familia`        | `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`        |

| Variable            | Valor              | Uso                                     | Familia                      |
| ------------------- | ------------------ | --------------------------------------- | ---------------------------- |
| `--texto-titulo`    | `2rem` (32 px)     | Título de página                        | Serif, 700, tracking −0.01em |
| `--texto-destacado` | `1.375rem` (22 px) | Total a pagar, cifras del resumen       | Serif, 700, tracking −0.01em |
| `--texto-seccion`   | `1.125rem` (18 px) | Títulos de sección y de tarjeta         | Serif, 700                   |
| `--texto-base`      | `1rem` (16 px)     | Texto corriente, campos, botones        | Sans, 400/600                |
| `--texto-menor`     | `0.875rem` (14 px) | Etiquetas, metadatos, ayuda, distintivo | Sans, 400/600                |

| Variable        | Valor | Nota                                                                           |
| --------------- | ----- | ------------------------------------------------------------------------------ |
| `--peso-normal` | `400` | Serif y sans                                                                   |
| `--peso-medio`  | `600` | **Solo sans**: Georgia y Charter no traen semibold y el navegador lo falsearía |
| `--peso-fuerte` | `700` | Serif y sans                                                                   |

**Reparto (FR-007)** — serif en: título de página, títulos de sección, número de presupuesto,
importe total y cifras del resumen de actividad. Sans en todo lo demás, **incluidas las columnas
de importes de tablas y filas** ([D5](../research.md)).

**Cifras** — todo elemento con serif que muestre un número lleva
`font-variant-numeric: tabular-nums lining-nums`. Sin eso, Georgia usa números de altura
variable y el importe total se lee mal.

**Medida de lectura (FR-009)** — `--medida: 68ch`, aplicada al texto corrido. **No** se aplica
a celdas de tabla ni a campos ([D6](../research.md)).

## Espaciado, radios y elevación

**Ocho pasos** (FR-014). Los cuatro primeros son para el interior de un componente; los cuatro
últimos, para la separación entre bloques.

| Variable      | Valor  | Ámbito                                                   |
| ------------- | ------ | -------------------------------------------------------- |
| `--espacio-1` | `4px`  | Interior                                                 |
| `--espacio-2` | `8px`  | Interior                                                 |
| `--espacio-3` | `12px` | Interior                                                 |
| `--espacio-4` | `16px` | Interior                                                 |
| `--espacio-5` | `24px` | Relleno de tarjeta                                       |
| `--espacio-6` | `32px` | Entre bloques                                            |
| `--espacio-7` | `48px` | **Nuevo.** Tras el título de página; borde del contenido |
| `--espacio-8` | `64px` | **Nuevo.** Entre secciones mayores de la portada         |

**Ritmo obligado (FR-015)**: entre bloques, mínimo `--espacio-6`; entre el título de página y
lo que le sigue, `--espacio-7`; borde superior e inferior del contenido, `--espacio-7`.

| Variable        | Valor                                               | Uso                                                             |
| --------------- | --------------------------------------------------- | --------------------------------------------------------------- |
| `--radio`       | `6px`                                               | Tarjetas, filas, botones, campos                                |
| `--radio-menor` | `3px`                                               | Distintivo de situación, único elemento con esquina más cerrada |
| `--elevacion-1` | `0 1px 2px var(--sombra)`                           | Tarjetas y filas en reposo                                      |
| `--elevacion-2` | `0 2px 4px var(--sombra), 0 8px 16px var(--sombra)` | Elemento sobrevolado, barra superior                            |
| `--toque`       | `44px`                                              | Alto mínimo de zona pulsable. **Sin cambios**                   |

Las dos elevaciones se construyen sobre `--sombra` (FR-004): **no** añaden un color trece.

## Movimiento

Sin cambios respecto de la spec 002. `--transicion: 150ms ease`, `--aparicion: 200ms ease-out`,
tope de 200 ms, y el bloque `prefers-reduced-motion` que suprime todo movimiento vive en este
mismo archivo para que nunca pueda existir una animación sin su interruptor.

Esta feature **no añade ninguna animación nueva**: los estados que faltaban se resuelven con
color y elevación.

## Reglas de componente que este contrato fija

| Elemento             | Regla                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------- |
| Botón principal      | Relleno `--marca`, texto `--papel` en claro y `--fondo` en oscuro, peso 600                                   |
| Botón secundario     | Contorno `--borde-campo`, texto `--tinta`                                                                     |
| Botón terciario      | Sin contorno ni fondo, texto `--tinta-suave`                                                                  |
| Eliminar             | Terciario en reposo; adopta `--peligro` en `:hover` y `:focus-visible` (FR-019)                               |
| Todo control         | `:active` obligatorio: baja a `--marca-oscura` o pierde una elevación (FR-020)                                |
| Botón en tarea larga | `disabled` + rótulo propio con el avance (FR-021)                                                             |
| Fila de la lista     | `--elevacion-1` en reposo, `--elevacion-2` al sobrevolar la fila entera (FR-022)                              |
| Distintivo           | Punto de 6 px del color de estado + rótulo en `--tinta-suave`, `--radio-menor` (FR-023)                       |
| Iconos               | 16 px (20 px en accesos de la portada), `currentColor`, `aria-hidden`, trazo 1,25 px, remates rectos (FR-024) |
| Recuento en cero     | Sin color de estado (FR-013)                                                                                  |
