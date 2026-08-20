# Contrato — Maquetación del PDF «Terminal»

**Feature**: [005-direccion-terminal](../spec.md) · **Archivo**: `src/pdf/generarPdf.ts`

## Qué NO cambia

El contrato de contenido sigue siendo
[pdf-document.md de la spec 001](../../001-generador-presupuestos/contracts/pdf-document.md),
**vigente y sin enmienda**. Este documento describe únicamente el aspecto.

Queda congelado:

- **El conjunto de datos**: número, fecha de emisión, fecha de caducidad, datos del freelancer,
  datos del cliente, tabla de líneas, base imponible, IVA, retención y total.
- **Los rótulos, palabra por palabra**: `PRESUPUESTO`, `Para:`, `NIF:`, `Tel.:`,
  `Fecha de emisión:`, `Válido hasta:`, `Descripción`, `Cantidad`, `Precio unitario`,
  `Importe`, `Base imponible`, `IVA (x %)`, `Retención IRPF (-x %)`, `TOTAL A PAGAR`,
  `Operación exenta de IVA`, `Página N de M`.
- **Las reglas condicionales**: la retención solo si se aplica; el texto de exención solo con
  IVA al 0 %; sin logo el documento se genera igual.
- **El formato de importes y fechas**, que sigue viniendo de `dominio/dinero.ts` y
  `dominio/fechas.ts`.
- **El nombre del archivo**: `Presupuesto-AAAA-NNN.pdf`.
- **La codificación**: las fuentes estándar del PDF usan WinAnsi. **Courier usa la misma que
  Helvetica**, así que el cambio de fuente de esta feature no altera nada: los importes se
  siguen formateando con espacio normal y guion ASCII, nunca con espacio duro ni signo menos
  tipográfico ([D5](../research.md)).
- **El distintivo de situación sigue sin aparecer** en el documento.
- **El documento sale siempre en claro**, con independencia del tema del aparato. En esta
  dirección hay que subrayarlo: la pantalla es oscura, el PDF no.

## Qué SÍ cambia

Tipografía de los datos, color y filetes. Nada más.

### Estructura de funciones: se conserva

```text
construirDocumento
  └─ dibujarCabecera → dibujarPartes → dibujarFechas → dibujarTabla → dibujarTotales → dibujarPie
```

El rediseño cambia lo que ocurre **dentro** de cada una. **No** mueve datos de una función a
otra ni altera qué cadena se pinta.

`bytesPdf()` y `generarPdf()` siguen colgando del mismo constructor, de modo que el PDF de la
exportación `.zip` y el descargado desde la pantalla siguen siendo el mismo documento por
construcción (spec 003).

### Origen de los colores

Ninguna tripleta RGB se escribe a mano. `src/pdf/temaPdf.ts` lee las variables `--pdf-*` de
`src/estilos/tema.css`. Esta feature **solo** cambia los cuatro valores del mapa `RESERVA`, que
deben quedar en minúsculas y ser copia literal de los del archivo.

### Tipografía

Dos fuentes, ambas de las catorce estándar que jsPDF trae de serie. **No se incrusta nada**
(FR-010).

| Elemento | Fuente | Tamaño | Peso |
|---|---|---|---|
| `PRESUPUESTO` (titular) | `helvetica` | 20 | bold |
| **Número `AAAA-NNN`** | **`courier`** | 12 | bold |
| Datos de las partes | `helvetica` | 10 | normal, rótulos en bold |
| **Fechas de emisión y caducidad** | **`courier`** | 10 | normal |
| Cabecera de la tabla | `helvetica` | 10 | bold |
| Descripción de las líneas | `helvetica` | 10 | normal |
| **Cantidad, precio unitario e importe** | **`courier`** | 10 | normal |
| **Base, IVA y retención** | **`courier`** | 10 | normal |
| `TOTAL A PAGAR` (rótulo) | `helvetica` | 12 | bold |
| **Importe del total** | **`courier`** | 12 | bold |
| Pie | `helvetica` | 8 | normal |

Cuatro tamaños (20, 12, 10, 8), dentro del tope de cinco. **El reparto es el mismo que en
pantalla**: monoespaciada para lo que es un dato comparable, sans para el resto. El titular se
queda en `helvetica` a propósito: `PRESUPUESTO` es una palabra, no un dato, y Courier a 20 px es
demasiado pobre para encabezar el documento.

### Filetes y color

| Elemento | Tratamiento |
|---|---|
| Filete bajo el titular | `--pdf-marca`, 0,8 mm, del margen izquierdo al derecho |
| Cabecera de la tabla | Fondo `--pdf-marca` con texto blanco (5,48:1) |
| Separadores de fila | `--pdf-linea`, 0,1 mm |
| Filete sobre el total | `--pdf-linea` |
| Texto secundario y pie | `--pdf-tinta-suave` |
| Todo lo demás | `--pdf-tinta` |

### Lo que hay que comprobar a mano

El PDF no tiene prueba automática de contenido, y no se le añade ninguna. La comprobación es la
del [quickstart](../quickstart.md): abrir el documento nuevo junto al de referencia guardado
antes de tocar nada y repasar los doce datos. **Es el mismo `referencia.pdf` que se usó para la
rama 004**: se genera una vez desde `main` y sirve para las tres direcciones.
