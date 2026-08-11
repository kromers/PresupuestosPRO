# Contrato — Maquetación del PDF

**Feature**: [002-index-y-rediseno-visual](../spec.md) · **Archivo**: `src/pdf/generarPdf.ts`

## Qué NO cambia

El contrato de contenido sigue siendo [pdf-document.md de la spec 001](../../001-generador-presupuestos/contracts/pdf-document.md), **vigente y sin enmienda**. Este documento describe únicamente el aspecto.

Queda congelado (FR-003, FR-036):

- El conjunto de datos: número, fecha de emisión, fecha de caducidad, datos del freelancer, datos del cliente, tabla de líneas, base imponible, IVA, retención y total.
- Los rótulos, palabra por palabra: `PRESUPUESTO`, `Para:`, `NIF:`, `Tel.:`, `Fecha de emisión:`, `Válido hasta:`, `Descripción`, `Cantidad`, `Precio unitario`, `Importe`, `Base imponible`, `IVA (x %)`, `Retención IRPF (-x %)`, `TOTAL A PAGAR`, `Operación exenta de IVA`, `Página N de M`.
- Las reglas condicionales: la línea de retención solo aparece si se aplica; el texto de exención solo con IVA al 0 %; sin logo el documento se genera igual.
- El formato de importes y fechas, que sigue viniendo de `dominio/dinero.ts` y `dominio/fechas.ts`.
- El nombre del archivo descargado: `Presupuesto-AAAA-NNN.pdf`.
- **La codificación**: las fuentes estándar del PDF usan WinAnsi. Los importes siguen formateándose con espacio normal y guion ASCII, nunca con espacio duro ni signo menos tipográfico. Romper esto llena el documento de caracteres basura.

## Qué SÍ cambia

Colores, tipografía, tamaños, pesos, espaciado y posición. Nada más.

### Estructura de funciones: se conserva

`generarPdf.ts` mantiene sus seis funciones y su orden de llamada:

```text
dibujarCabecera → dibujarPartes → dibujarFechas → dibujarTabla → dibujarTotales → dibujarPie
```

El rediseño cambia lo que ocurre **dentro** de cada una. **No** mueve datos de una función a otra ni altera qué cadena se pinta. Es lo que hace el diff legible y permite ver de un vistazo si se ha perdido un dato (ver [D4 en research.md](../research.md)).

### Origen de los colores

Ninguna tripleta RGB se escribe a mano. `src/pdf/temaPdf.ts` lee las variables `--pdf-*` de `src/estilos/tema.css` y las convierte al formato de jsPDF (FR-031, SC-004). Incluye valores de reserva idénticos a los del archivo, para cuando las hojas de estilo no estén cargadas, y una prueba comprueba que reserva y archivo no se separen.

### Tamaños de texto

Cuatro, dentro del tope de cinco del SC-005:

| Tamaño | Uso |
|---|---|
| 20 pt, negrita | `PRESUPUESTO` |
| 12 pt | Número del presupuesto y `TOTAL A PAGAR` (este, en negrita) |
| 10 pt | Cuerpo: partes, fechas, tabla y desglose |
| 8 pt | Pie de página |

Una única familia en todo el documento: la que jsPDF trae de serie, sin serifa. **No se incrusta ningún archivo de fuente** (FR-020a).

### Bloques

Márgenes de 18 mm y A4, como hasta ahora.

| Bloque | Maquetación |
|---|---|
| **Cabecera** | Logo arriba a la izquierda (máx. 20 mm de alto, sin deformar, sin invadir el bloque del número). `PRESUPUESTO` y el número arriba a la derecha, con un filete en `--pdf-marca` bajo el título. Sin logo, el bloque de la derecha no se descuadra (FR-035) |
| **Partes** | Dos columnas: emisor a la izquierda, `Para:` y cliente a la derecha. Nombre de cada parte en negrita; el resto, normal. Fondo sutil o filete separador para que se lean como dos bloques (FR-032) |
| **Fechas** | Bajo las partes, en `--pdf-tinta-suave`, con la caducidad claramente legible |
| **Tabla** | Cabecera con fondo `--pdf-marca` y texto blanco. Filas separadas por `--pdf-linea`. Descripción a la izquierda; cantidad, precio e importe a la derecha, alineados entre sí. La cabecera se repite en cada página (FR-034) |
| **Totales** | Alineados a la derecha. Base, IVA y retención en 10 pt normal. Filete en `--pdf-linea` sobre el total. `TOTAL A PAGAR` en 12 pt negrita: el importe más destacado del documento (FR-033). La exención de IVA, si procede, debajo |
| **Pie** | `Página N de M` centrado, 8 pt, en `--pdf-tinta-suave`, en todas las páginas |

### Reglas de página

- Documento de varias páginas: mismo diseño en todas, sin recortar contenido (FR-034).
- Ningún bloque puede quedar partido a mitad de una fila de la tabla de forma que oculte datos.
- El pie se pinta al final, cuando ya se conoce el número total de páginas.

## Cómo se comprueba

El guion completo está en [quickstart.md](../quickstart.md). En resumen (FR-037 a FR-040):

1. **Antes de tocar nada**, generar y guardar el PDF de referencia de un presupuesto que ejercite todos los bloques: con logo, cliente empresa/autónomo, varias líneas, IVA distinto de cero y retención aplicada.
2. Al terminar, generar el PDF del mismo presupuesto y abrir los dos en paralelo.
3. Repasar la lista fija: número, ambas fechas, datos de ambas partes, cada línea con descripción, cantidad, precio unitario e importe, base imponible, IVA, retención y total.
4. Cualquier diferencia que no sea de color, tipografía, espaciado o posición es un fallo que impide dar la feature por terminada (FR-039).
