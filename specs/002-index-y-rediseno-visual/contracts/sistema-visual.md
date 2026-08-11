# Contrato — Sistema visual

**Feature**: [002-index-y-rediseno-visual](../spec.md) · **Archivo**: `src/estilos/tema.css`

Este archivo es el **único lugar del proyecto donde aparece un valor de color** (FR-018, SC-004). `base.css` y `pantallas.css` solo consumen variables; `src/pdf/temaPdf.ts` lee de aquí las suyas.

**Regla de verificación**: buscar `#`, `rgb(` o `hsl(` en `src/estilos/base.css` y `src/estilos/pantallas.css` debe dar **cero** resultados, sin ninguna excepción. La sombra de las tarjetas también es un token (`--sombra`), precisamente para que el «cero» del SC-004 sea literal y no admita interpretaciones.

> **Corregido el 2026-08-09.** La regla decía antes «cero, sin ninguna excepción» incluyendo `src/pdf/*.ts`, y eso se contradecía con lo que este mismo contrato exige unas líneas más abajo: que `temaPdf.ts` lleve valores de reserva para cuando no hay hojas de estilo cargadas. Las dos cosas no podían cumplirse a la vez.
>
> **Única excepción admitida**: el mapa `RESERVA` de `src/pdf/temaPdf.ts`. Lo que el SC-004 persigue es que ningún color pueda divergir en silencio, y esa reserva no puede: `src/pdf/temaPdf.test.ts` compara sus cuatro valores contra los declarados en `tema.css` y rompe la batería si se separan. Un color escrito a mano en cualquier otro punto de `src/pdf/*.ts` —como el `[29, 78, 216]` que había antes— **sigue prohibido**, porque nada lo vigilaría.

## Paleta

Todos los pares texto/fondo de las tablas siguientes han sido **calculados y verificados** contra el listón AA del FR-028. La columna «Contraste» es el valor real medido; el implementador puede recomprobarlo con cualquier comprobador gratuito.

### Tema claro (`:root`)

| Variable | Valor | Uso | Contraste |
|---|---|---|---|
| `--fondo` | `#f4f5f7` | Fondo de la página | — |
| `--papel` | `#ffffff` | Tarjetas, cabecera, campos | — |
| `--tinta` | `#16191d` | Texto principal, títulos, importes | 17,63:1 sobre papel |
| `--tinta-suave` | `#5a626d` | Etiquetas, metadatos, texto de ayuda | 6,17:1 sobre papel |
| `--marca` | `#1d4ed8` | Enlaces, botón principal, acentos | 6,70:1 sobre papel |
| `--marca-oscura` | `#1a3fae` | Botón principal al pasar por encima | 8,88:1 con texto blanco |
| `--borde` | `#d6dae0` | Separadores decorativos, filas de tabla | Decorativo (exento) |
| `--borde-campo` | `#767e88` | Contorno de campos de formulario | 4,11:1 sobre papel |
| `--peligro` | `#b42318` | Errores, acción de eliminar | 6,57:1 sobre papel |
| `--vigente` | `#0a7c53` | Distintivo «Vigente» | 5,22:1 sobre papel |
| `--caducado` | `#8a5a00` | Distintivo «Caducado» | 5,93:1 sobre papel |
| `--sombra` | `rgba(0, 0, 0, 0.08)` | Sombra de tarjetas y de la barra superior | Decorativo (exento) |

Son **doce** tokens: el máximo que permite el FR-019. Añadir un color trece exige modificar antes la spec.

### Tema oscuro (`@media (prefers-color-scheme: dark)`)

Solo se redefinen estas variables; el resto del sistema (tipografía, espaciado, radios) es común.

| Variable | Valor | Contraste |
|---|---|---|
| `--fondo` | `#14171a` | — |
| `--papel` | `#1e2227` | — |
| `--tinta` | `#f2f4f6` | 14,50:1 sobre papel |
| `--tinta-suave` | `#b0b8c2` | 7,98:1 sobre papel |
| `--marca` | `#7aa5ff` | 6,59:1 sobre papel |
| `--marca-oscura` | `#a3c0ff` | — |
| `--borde` | `#333a42` | Decorativo (exento) |
| `--borde-campo` | `#737d8a` | 3,83:1 sobre papel |
| `--peligro` | `#ff9d94` | 8,00:1 sobre papel |
| `--vigente` | `#5fd0a0` | 8,39:1 sobre papel |
| `--caducado` | `#e0b35c` | 8,20:1 sobre papel |
| `--sombra` | `rgba(0, 0, 0, 0.32)` | Decorativo (exento) |

### Tema del PDF (`:root`, **fuera** del bloque oscuro)

El PDF se imprime y se envía: siempre va en claro. Estas variables se declaran aparte y **nunca** se redefinen en el bloque de tema oscuro, de modo que `getComputedStyle` devuelva los mismos valores tenga el freelancer el aparato como lo tenga (ver [D1 en research.md](../research.md)).

| Variable | Valor | Uso | Contraste |
|---|---|---|---|
| `--pdf-tinta` | `#16191d` | Texto del documento | 17,63:1 sobre blanco |
| `--pdf-tinta-suave` | `#5a626d` | Rótulos secundarios y pie | 6,17:1 sobre blanco |
| `--pdf-marca` | `#1d4ed8` | Fondo de la cabecera de la tabla y filete del título | 6,70:1 con texto blanco |
| `--pdf-linea` | `#d6dae0` | Filete sobre el total y separadores | Decorativo (exento) |

## Tipografía

Máximo **cinco** tamaños (SC-005). El estado actual del código usa ocho: reducirlos forma parte del trabajo.

| Variable | Valor | Uso |
|---|---|---|
| `--texto-titulo` | `1.5rem` (24 px) | Título de página (`h1`) |
| `--texto-destacado` | `1.375rem` (22 px) | Total a pagar (FR-025) |
| `--texto-seccion` | `1.125rem` (18 px) | Títulos de sección y de tarjeta (`h2`) |
| `--texto-base` | `1rem` (16 px) | Texto corriente, campos, botones |
| `--texto-menor` | `0.875rem` (14 px) | Etiquetas, metadatos, ayuda, distintivos |

**Nunca por debajo de 16 px en un campo de formulario**: iOS amplía la página al enfocarlo, lo que rompería el «sin desplazamiento horizontal» del SC-008.

| Variable | Valor | Uso |
|---|---|---|
| `--peso-normal` | `400` | Texto corriente |
| `--peso-medio` | `600` | Etiquetas, cabeceras de tabla, botón principal |
| `--peso-fuerte` | `700` | Títulos de página y total a pagar |
| `--familia` | Tipografías del sistema, sin serifa | Única familia de la aplicación (FR-020a) |

`--familia` mantiene la pila de sistema que ya usa la aplicación. **No se añade ningún archivo de fuente** (SC-005a).

## Espaciado, radios y zona pulsable

Escala de base 4 px. Ningún margen ni relleno se escribe con un valor suelto (FR-021).

| Variable | Valor |
|---|---|
| `--espacio-1` | `4px` |
| `--espacio-2` | `8px` |
| `--espacio-3` | `12px` |
| `--espacio-4` | `16px` |
| `--espacio-5` | `24px` |
| `--espacio-6` | `32px` |
| `--radio` | `8px` |
| `--radio-menor` | `4px` |
| `--toque` | `44px` |

`--toque` es el mínimo de alto de botones, enlaces de navegación y campos (SC-008). Se hereda de la spec 001 y no cambia.

## Movimiento

Añadido tras la decisión del 2026-08-09 (FR-021a, FR-029e). Antes de esta feature no había ni una sola transición en el proyecto.

| Variable | Valor | Uso |
|---|---|---|
| `--transicion` | `150ms ease` | Color de fondo, color de texto y contorno de foco en botones, enlaces y campos |
| `--aparicion` | `200ms ease-out` | Aparición del contenido al cambiar de sección |

Ningún valor de duración se escribe suelto, igual que ningún color (FR-018, FR-021a). El tope es **200 ms**: por encima, la interfaz se percibe lenta al pulsar.

**Qué se anima y qué no**:

- **Sí**: color de fondo y de texto al pasar por encima, aparición del contorno de foco, y la entrada del contenido de una sección.
- **No**: importes, recuentos ni ningún dato del presupuesto. Tampoco desplazamientos de maquetación, que provocarían saltos.

**Movimiento reducido** — regla obligatoria, no opcional:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

La supresión es **total**: ningún elemento conserva movimiento residual y toda la aplicación sigue siendo utilizable (FR-029e, SC-011c).

## Ancho y puntos de corte

Se conserva sin cambios lo que la aplicación ya tiene (FR-027a). **No se añade ningún punto de corte nuevo.**

| Elemento | Valor | Dónde está hoy |
|---|---|---|
| Ancho máximo del contenido | `880px`, centrado | `base.css` (dos reglas) |
| Punto de corte 1 | `min-width: 600px` | `pantallas.css` |
| Punto de corte 2 | `min-width: 720px` | `pantallas.css` |

Por encima de 880 px el espacio sobrante queda como margen a ambos lados: ningún bloque de texto se estira de borde a borde (SC-008a).

## Textos largos

Un texto que no quepa **se parte en varias líneas** y deja crecer el alto de su fila (FR-023a). Prohibidos en todo el proyecto: `text-overflow: ellipsis`, `-webkit-line-clamp`, `white-space: nowrap` sobre contenido del usuario y cualquier desplazamiento dentro de una celda. Ningún dato visible puede quedar oculto (SC-008b).

## Jerarquía visual exigible

Traducción de FR-022 a FR-025 en reglas comprobables a ojo:

| Elemento | Regla |
|---|---|
| Título de página | `--texto-titulo` + `--peso-fuerte` + `--tinta`. Uno por pantalla |
| Título de sección | `--texto-seccion` + `--peso-medio`. Siempre menor que el de página |
| Cabecera de tabla | `--peso-medio` + `--tinta-suave`, sobre fondo distinto al de las filas |
| Filas de tabla | Separadas por `--borde`; importes alineados a la derecha entre sí |
| Etiqueta de campo | `--texto-menor` + `--peso-medio` + `--tinta-suave`, encima de su campo |
| Filas de totales | `--texto-base` + `--peso-normal` |
| **Total a pagar** | `--texto-destacado` + `--peso-fuerte`, precedido de un filete. Es el importe más grande de la pantalla |
| Distintivo de situación | `--texto-menor` + `--peso-medio`, color de su situación **y siempre su texto** (SC-011) |

## Navegación

Barra superior, según FR-014a y FR-014b:

- El rótulo «PresupuestosPro» es el acceso a la página de inicio.
- A su lado, tres enlaces: `Presupuestos`, `Catálogo`, `Perfil`.
- La sección actual se marca con fondo `--marca` y texto blanco (FR-016).
- Los cuatro destinos mantienen `--toque` de alto y rótulo completo a 360 px. Si la fila se parte en dos, la barra sigue sin tapar contenido.
- **Prohibido**: menú desplegable tras un botón, y barra inferior fija.

## Foco visible

Todo elemento enfocable con teclado muestra un contorno de 2 px en `--marca`, con 1 px de separación. Se hereda de la spec 001 y se extiende a los enlaces de navegación y a los accesos de la página de inicio.
