# Fase 1 — Modelo de datos

**Feature**: [004-direccion-despacho](./spec.md) · **Fecha**: 2026-08-19

## Datos de negocio: ninguno cambia

Esta feature **no crea, no modifica y no elimina ninguna entidad**. `src/dominio/tipos.ts` se
queda exactamente como está.

| Entidad            | Qué le pasa en esta feature                                                |
| ------------------ | -------------------------------------------------------------------------- |
| `Presupuesto`      | Nada. Ni un campo nuevo, ni uno renombrado, ni uno con otro significado    |
| `LineaPresupuesto` | Nada                                                                       |
| `Perfil`           | Nada                                                                       |
| `ServicioCatalogo` | Nada                                                                       |
| Logo               | Nada. Sigue en su clave aparte, para no reescribir la imagen en cada tecla |

**Situación (Vigente / Caducado)**: se sigue deduciendo al vuelo comparando la fecha de
caducidad con la fecha actual, en `src/componentes/situacion.ts`. **No se guarda**, igual que
decidió la spec 002. Esta feature cambia cómo se dibuja el distintivo (punto de color en lugar
de contorno), no cómo se calcula.

## Persistencia: congelada a propósito

| Aspecto                     | Valor                      | Por qué no se toca                                                                                                |
| --------------------------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Clave de datos              | `presupuestospro.v1.datos` | El FR-026 exige que un presupuesto creado en esta rama se abra sin conversión en las ramas de las specs 005 y 006 |
| Clave del logo              | `presupuestospro.v1.logo`  | Igual                                                                                                             |
| Formato guardado            | Sin cambios                | Igual                                                                                                             |
| Agrupación de escrituras    | 300 ms                     | No hay motivo para tocarlo                                                                                        |
| Formato de la copia `.json` | Sin cambios                | Una copia exportada antes de esta feature debe seguir importándose después                                        |

**Consecuencia práctica**: el presupuesto de ejemplo con el que se comparan las tres direcciones
se crea **una sola vez** y sirve para las tres. Es lo que hace viable el protocolo de elección.

## Lo que esta feature sí modela: los tokens visuales

El único «modelo» que introduce es el vocabulario del sistema visual, y vive en
`src/estilos/tema.css`. Su definición completa, con valores y contrastes medidos, está en
[contracts/sistema-visual.md](./contracts/sistema-visual.md). Resumen de su forma:

| Grupo                 | Cardinalidad    | Regla                                                                            |
| --------------------- | --------------- | -------------------------------------------------------------------------------- |
| Color de pantalla     | **12** por tema | Mismos doce nombres en claro y en oscuro (FR-003)                                |
| Color del PDF         | **4**           | Fuera del tope, y **nunca** redefinidos en el bloque oscuro                      |
| Familias tipográficas | **2**           | Una serif y una sans, ambas del aparato (FR-005)                                 |
| Tamaños de texto      | **5**           | Tope heredado de la spec 002 (FR-006)                                            |
| Grosores              | **3**           | El intermedio, solo para la sans                                                 |
| Espaciado             | **8** pasos     | Los cuatro primeros para el interior; los cuatro últimos, entre bloques (FR-014) |
| Radios                | **2**           | Uno general y uno más cerrado para el distintivo (FR-016)                        |
| Elevaciones           | **2**           | Construidas sobre `--sombra`, sin color trece (FR-004, FR-017)                   |
| Duraciones            | **2**           | Sin cambios respecto de la spec 002                                              |
| Medida de lectura     | **1**           | 68 caracteres, solo para texto corrido (FR-009)                                  |

**Invariante que debe seguir cumpliéndose**: buscar `#`, `rgb(` o `hsl(` en `base.css` y
`pantallas.css` da cero resultados. La única excepción admitida es el mapa `RESERVA` de
`src/pdf/temaPdf.ts`, vigilada por su propia prueba.

## Inventario de iconos

Catorce formas, idénticas en las tres ramas candidatas (FR-024). No son datos ni se guardan:
son rutas SVG en `src/componentes/Icono.tsx`, seleccionadas por nombre.

`abrir` · `duplicar` · `eliminar` · `nuevo-presupuesto` · `descargar-pdf` · `exportar-zip` ·
`exportar-copia` · `importar-copia` · `anadir-linea` · `presupuestos` · `catalogo` · `perfil` ·
`aviso-error` · `aviso-informacion`

Añadir un decimoquinto exige modificar antes la spec, y además rompería la comparación con las
otras dos direcciones.
