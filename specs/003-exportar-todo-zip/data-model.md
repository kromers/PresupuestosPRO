# Data Model: Exportar todos mis presupuestos en un .zip

**Spec**: [spec.md](./spec.md) · **Plan**: [plan.md](./plan.md)

Esta feature **no crea ni modifica ninguna entidad persistida**. No añade claves a
`localStorage`, no cambia el esquema de `EstadoApp` y no toca el formato de `ArchivoCopia`
(FR-003, FR-020). Todo lo que aparece aquí vive en memoria durante los segundos que dura la
exportación y desaparece al terminar.

Las entidades del producto —`Presupuesto`, `Cliente`, `Linea`, `Perfil`, `Servicio`— están
definidas en [src/dominio/tipos.ts](../../src/dominio/tipos.ts) y en el
[data-model de la spec 001](../001-generador-presupuestos/data-model.md). No se repiten.

---

## Entidades efímeras

### `EntradaZip`

Un archivo a punto de entrar en el paquete.

| Campo | Tipo | Descripción |
|---|---|---|
| `nombre` | `string` | Nombre dentro del zip, ya saneado. Sin barras: el zip es plano (FR-014) |
| `contenido` | `Uint8Array` | Bytes del archivo |
| `comprimir` | `boolean` | `false` para los PDF, `true` para el archivo de datos ([D3](./research.md)) |

**Reglas**:

- `nombre` es único dentro de una misma exportación (FR-019).
- `nombre` nunca contiene `/`, `\`, `:`, `*`, `?`, `"`, `<`, `>` ni `|` (FR-017).

---

### `ResultadoExportacion`

Lo que la orquestación devuelve a la pantalla cuando termina.

| Campo | Tipo | Descripción |
|---|---|---|
| `nombreArchivo` | `string` | `presupuestospro-copia-AAAA-MM-DD.zip` (FR-015) |
| `bytes` | `Uint8Array` | El zip completo, listo para descargar |
| `fallidos` | `string[]` | Números de los presupuestos cuyo PDF no se pudo generar (FR-022b). Vacío en el caso normal |

**Reglas**:

- `fallidos` contiene **números de presupuesto** (`2026-007`), no identificadores internos:
  es lo que el freelancer ve en pantalla y lo que el aviso debe nombrar.
- Que `fallidos` tenga elementos **no** impide la descarga (FR-022). El zip se entrega igual.

---

### `Avance`

El estado que alimenta el contador de FR-026. Vive en la pantalla, no en el almacén.

| Campo | Tipo | Descripción |
|---|---|---|
| `hechos` | `number` | Presupuestos procesados hasta el momento |
| `total` | `number` | Presupuestos a procesar, conocido antes de empezar |

**Reglas**:

- Se renderiza como `Preparando la copia… {hechos} de {total}`.
- `total` se calcula una sola vez al arrancar: la exportación es una foto y no reacciona a
  cambios a mitad.

---

## Reglas de nombrado

Son el corazón de la feature en cuanto a comportamiento observable, y viven en
`src/dominio/nombresArchivo.ts` como funciones puras.

### Saneado de un fragmento de nombre (FR-017, FR-017a)

| Entra | Sale |
|---|---|
| `/`, `\`, `:`, `*`, `?`, `"`, `<`, `>`, `\|` | `-` |
| `ñ`, `Ñ`, `á é í ó ú`, `ü`, espacios, `.`, `,`, `&`, `(`, `)` | Se conservan tal cual |
| Espacios sobrantes al principio o al final | Se recortan |

Ejemplos de referencia, comprobados en pruebas:

| Nombre del cliente | Fragmento saneado |
|---|---|
| `Estudio García` | `Estudio García` |
| `Diseño/Web S.L.` | `Diseño-Web S.L.` |
| `Panadería Luis` | `Panadería Luis` |
| `A: B * C?` | `A- B - C-` |
| `` (vacío) | `Sin cliente todavía` ([D8](./research.md)) |

### Composición de los tres nombres

| Qué | Patrón | Ejemplo | Requisito |
|---|---|---|---|
| El paquete | `presupuestospro-copia-{AAAA-MM-DD}.zip` | `presupuestospro-copia-2026-03-15.zip` | FR-015 |
| Cada PDF | `{número} - {cliente saneado}.pdf` | `2026-001 - Estudio García.pdf` | FR-016, FR-018 |
| El archivo de datos | `presupuestospro-copia-{AAAA-MM-DD}.json` | `presupuestospro-copia-2026-03-15.json` | FR-013a |

**Sobre la unicidad (FR-019)**: se cumple sin esfuerzo porque el número de presupuesto va
delante y es único e inmutable por diseño de la spec 001 —se asigna al crear y no cambia
nunca, y los números de los presupuestos eliminados no se reutilizan—. Dos clientes con el
mismo nombre producen archivos distintos; el mismo cliente con dos presupuestos, también.

**Sobre la fecha**: las tres fechas de una misma exportación son la misma, tomada una sola
vez con `hoyIso()` de [src/dominio/fechas.ts](../../src/dominio/fechas.ts). Exportar a las
23:59:59 no puede producir un zip con una fecha y un JSON con otra.

---

## Flujo de datos

```text
localStorage ──(solo lectura)──> EstadoApp + logo
                                     │
                    ┌────────────────┴────────────────┐
                    │                                 │
            por cada Presupuesto              construirCopia(estado, logo)
                    │                                 │
        construirDocumento() → bytes            JSON.stringify
                    │                                 │
              EntradaZip (sin comprimir)      EntradaZip (comprimida)
                    │                                 │
                    └────────────┬────────────────────┘
                                 │
                            zipSync(fflate)
                                 │
                       ResultadoExportacion
                                 │
                      descarga vía Blob + <a download>
```

Ninguna flecha vuelve hacia `localStorage`: es lo que hace de FR-020 una propiedad del
diseño y no una precaución.
