# Fase 1 — Modelo de datos

**Feature**: [005-direccion-terminal](./spec.md) · **Fecha**: 2026-08-19

## Datos de negocio: ninguno cambia

Esta feature **no crea, no modifica y no elimina ninguna entidad**. `src/dominio/tipos.ts` se
queda exactamente como está.

| Entidad | Qué le pasa en esta feature |
|---|---|
| `Presupuesto` | Nada. Ni un campo nuevo, ni uno renombrado, ni uno con otro significado |
| `LineaPresupuesto` | Nada |
| `Perfil` | Nada |
| `ServicioCatalogo` | Nada |
| Logo | Nada. Sigue en su clave aparte |

**Situación (Vigente / Caducado)**: se sigue deduciendo al vuelo en
`src/componentes/situacion.ts`. **No se guarda.** Esta feature cambia cómo se dibuja el
distintivo, no cómo se calcula.

## Persistencia: congelada a propósito

| Aspecto | Valor | Por qué no se toca |
|---|---|---|
| Clave de datos | `presupuestospro.v1.datos` | El FR-027 exige que un presupuesto creado aquí se abra sin conversión en las ramas 004 y 006 |
| Clave del logo | `presupuestospro.v1.logo` | Igual |
| Formato guardado | Sin cambios | Igual |
| Agrupación de escrituras | 300 ms | No hay motivo para tocarlo |
| Formato de la copia `.json` | Sin cambios | Una copia exportada antes debe seguir importándose después |

**Consecuencia práctica**: el presupuesto de ejemplo y el `referencia.pdf` de la comparación son
**los mismos que se usaron con la rama 004**. Se crean una vez y sirven para las tres.

## Lo que esta feature sí modela: los tokens visuales

Vive en `src/estilos/tema.css`. Definición completa con valores y contrastes medidos en
[contracts/sistema-visual.md](./contracts/sistema-visual.md).

| Grupo | Cardinalidad | Regla |
|---|---|---|
| Color de pantalla | **13** por tema | Un color más que el tope de la spec 002, y el añadido es exactamente `--superficie-alta` (FR-003) |
| Color del PDF | **4** | Fuera del tope, y **nunca** redefinidos en el bloque oscuro |
| Niveles de superficie | **3** por tema | En oscuro, separados ≥ 1,15:1 entre contiguos y ≥ 1,35:1 entre extremos (FR-004) |
| Familias tipográficas | **2** | Una monoespaciada y una sans, ambas del aparato (FR-006) |
| Tamaños de texto | **5** | Tope heredado de la spec 002 (FR-007) |
| Grosores | **3** | 400 / 500 / 700; el 500 sustituye al 600 |
| Espaciado | **8** pasos | Los cuatro primeros al interior; los cuatro últimos, entre secciones (FR-018) |
| Anchos | **2** | Contenido (único en las cinco pantallas) y columna de formulario (FR-016, FR-017) |
| Radios | **2** | Y las filas de la lista sin radio (FR-014) |
| Elevaciones | **2** | Sobre `--sombra`, sin color catorce (FR-005) |
| Duraciones | **2** | La corriente baja a 100 ms |

**Invariante**: buscar `#`, `rgb(` o `hsl(` en `base.css` y `pantallas.css` da cero resultados.
La única excepción es el mapa `RESERVA` de `src/pdf/temaPdf.ts`, vigilada por su propia prueba,
que compara el texto **carácter a carácter**: los valores van en minúsculas en los dos sitios.

## Columnas de la lista

La lista pasa a leerse como una tabla, pero **el marcado sigue siendo una lista**
([D3](./research.md)): `ul`/`li` con rejilla de columnas y una fila de cabecera aparte que
desaparece en móvil, igual que hace hoy `.lineas__cabecera` en el editor.

| Columna | Contenido | Familia | Alineación |
|---|---|---|---|
| Identificador | Número `AAAA-NNN` | Mono tabular | Izquierda |
| Cliente | Nombre, y fecha debajo | Sans (nombre) / mono (fecha) | Izquierda |
| Situación | Punto de color + rótulo | Sans | Izquierda |
| Importe | Total del presupuesto | Mono tabular | Derecha |
| Acciones | Abrir · Duplicar · Eliminar | Sans + icono | Derecha |

Por debajo del punto de corte de 720 px, la cabecera se oculta y las filas se apilan.

## Inventario de iconos

Catorce formas, **las mismas catorce que en las ramas 004 y 006** (FR-025). No son datos ni se
guardan: son rutas SVG en `src/componentes/Icono.tsx`, seleccionadas por nombre.

`abrir` · `duplicar` · `eliminar` · `nuevo-presupuesto` · `descargar-pdf` · `exportar-zip` ·
`exportar-copia` · `importar-copia` · `anadir-linea` · `presupuestos` · `catalogo` · `perfil` ·
`aviso-error` · `aviso-informacion`

Lo único propio de esta dirección es el trazo: **geométrico de 1,5 px, esquinas vivas, sin
curvas de adorno**. Añadir un decimoquinto icono exige modificar antes la spec y además rompería
la comparación con las otras dos direcciones.
