# Contrato: interfaz de los módulos nuevos

**Spec**: [spec.md](../spec.md) · **Plan**: [plan.md](../plan.md)

Contrato interno entre las tres piezas de código. Fija qué expone cada módulo y, sobre todo,
**qué no debe cambiar** en el que ya existe.

---

## 1 · `src/pdf/generarPdf.ts` — el cambio delicado

Es el archivo de más riesgo de la feature: produce el documento que el freelancer manda a sus
clientes. El cambio es un corte, no una reescritura.

### Antes

```ts
export async function generarPdf({ presupuesto, perfil, logo }: Entrada): Promise<void>
```

Construye el documento y termina en `doc.save(...)`.

### Después

```ts
/** Construye el documento en memoria. Todo el dibujo vive aquí. */
function construirDocumento({ presupuesto, perfil, logo }: Entrada): jsPDF

/** Sin cambios para quien la llama: descarga el PDF de un presupuesto. */
export async function generarPdf(entrada: Entrada): Promise<void>

/** Devuelve los bytes sin descargar nada. Lo usa la exportación en zip. */
export async function bytesPdf(entrada: Entrada): Promise<Uint8Array>
```

### Invariantes de este cambio

Son la red de seguridad de FR-001, FR-002 y FR-011:

1. **Ni una línea de dibujo se mueve de sitio.** Las seis funciones internas
   (`dibujarCabecera`, `dibujarPartes`, `dibujarFechas`, `dibujarTabla`, `dibujarTotales`,
   `dibujarPie`) conservan su cuerpo, su orden de llamada y su firma. El corte se hace
   únicamente en la última línea, separando el `doc.save()` del resto.
2. **La firma pública de `generarPdf` no cambia**, ni su comportamiento observable: sigue
   descargando `Presupuesto-{número}.pdf`. La llamada de
   [EditorPresupuesto.tsx](../../../src/pantallas/EditorPresupuesto.tsx) no se toca.
3. **`bytesPdf` y `generarPdf` comparten constructor.** Ninguna de las dos puede dibujar por
   su cuenta. Es lo que hace que FR-011 se cumpla por construcción.
4. **`src/pdf/temaPdf.ts` no se toca.** La paleta se sigue leyendo una vez por documento.
5. **`flujos.test.tsx` debe seguir pasando sin modificarse.** Si hay que retocarlo, el corte
   se hizo mal.

---

## 2 · `src/dominio/nombresArchivo.ts` — funciones puras

Sin entrada/salida, sin DOM, sin fechas implícitas. Cobertura exhaustiva, como el resto de
`src/dominio/`.

```ts
/** Sustituye por «-» los caracteres prohibidos en un nombre de archivo (FR-017). */
export function sanearNombre(texto: string): string

/** «2026-001 - Estudio García.pdf» (FR-016, FR-018). */
export function nombrePdfPresupuesto(presupuesto: Presupuesto): string

/** «presupuestospro-copia-2026-03-15.zip» (FR-015). */
export function nombreArchivoZip(fecha?: string): string
```

**Contrato de `sanearNombre`**:

| Entrada | Salida |
|---|---|
| `Estudio García` | `Estudio García` |
| `Diseño/Web S.L.` | `Diseño-Web S.L.` |
| `A: B * C?` | `A- B - C-` |
| `  Espacios  ` | `Espacios` |
| `` | `` |

Los nueve caracteres sustituidos son `/ \ : * ? " < > |`. Las tildes, la «ñ», los espacios
interiores y los puntos se conservan.

**Contrato de `nombrePdfPresupuesto`**: cuando `presupuesto.cliente.nombre` está vacío o solo
tiene espacios, usa `Sin cliente todavía` — el mismo texto que ya muestra la lista
([D8](../research.md)).

**Nota**: `nombreArchivoCopia()` ya existe en
[copia.ts](../../../src/almacen/copia.ts) y **se reutiliza tal cual** para el `.json`. No se
duplica aquí.

---

## 3 · `src/almacen/exportarZip.ts` — la orquestación

```ts
export interface OpcionesExportacion {
  estado: EstadoApp;
  logo: string;
  /** Se llama tras cada presupuesto para que la pantalla repinte el contador. */
  onProgreso?: (hechos: number, total: number) => void;
}

export interface ResultadoExportacion {
  nombreArchivo: string;
  bytes: Uint8Array;
  /** Números de los presupuestos cuyo PDF falló. Vacío en el caso normal. */
  fallidos: string[];
}

/** Construye el zip en memoria. No descarga nada y no escribe en localStorage. */
export async function construirZip(opciones: OpcionesExportacion): Promise<ResultadoExportacion>

/** Dispara la descarga de un resultado ya construido. */
export function descargarZip(resultado: ResultadoExportacion): void
```

### Por qué están separadas

`construirZip` es comprobable en Vitest —devuelve bytes que la prueba reabre con
`unzipSync`—, mientras que `descargarZip` toca `URL.createObjectURL`, que no existe en jsdom.
Es el mismo reparto que ya practica `copia.ts`, donde `construirCopia` está cubierta por
pruebas y `descargarCopia` se valida a mano ([D7](../research.md)).

### Comportamiento exigido a `construirZip`

1. **Cero presupuestos**: lanza un error identificable, o devuelve un resultado que la
   pantalla reconoce como «nada que exportar». En ningún caso produce bytes de un zip sin
   PDF (FR-021).
2. **Solo lectura**: no escribe en `localStorage` ni muta `estado` (FR-020).
3. **Fecha única**: se toma una vez al empezar y se usa en los tres nombres.
4. **Fallo aislado**: si `bytesPdf` lanza para un presupuesto, se apunta su `numero` en
   `fallidos` y el bucle sigue (FR-022).
5. **El JSON entra siempre completo**, con todos los presupuestos, hayan fallado o no sus
   PDF (FR-022a).
6. **Cede el hilo entre presupuestos**, o el contador no llegará a pintarse
   ([D4](../research.md)).
7. **`onProgreso` se llama con `hechos` de 1 a `total`**, incluidos los que fallan: el
   freelancer ve avance aunque algo vaya mal.

---

## 4 · `src/pantallas/ListaPresupuestos.tsx` — lo que se añade

Solo presentación. Un botón, dos estados y un aviso.

| Elemento | Comportamiento |
|---|---|
| Botón `Exportar todo (.zip)` | En la `barraAcciones` ya existente, junto a los actuales (FR-006) |
| Estado `exportando` | Deshabilita el botón mientras dura (FR-008, FR-026a) |
| Texto de avance | `Preparando la copia… {hechos} de {total}` (FR-026) |
| Aviso sin presupuestos | Componente `Aviso` ya existente: no hay nada que exportar (FR-021) |
| Aviso de PDF fallidos | Componente `Aviso`, nombrando los números que faltan (FR-022b) |

**No se toca** ninguna acción existente de esta pantalla: ni «Exportar copia de seguridad»,
ni «Importar copia», ni sus rótulos (FR-005, Principio III). El riesgo de que los dos
rótulos de exportación se confundan entre sí está anotado al final de
[research.md](../research.md).
