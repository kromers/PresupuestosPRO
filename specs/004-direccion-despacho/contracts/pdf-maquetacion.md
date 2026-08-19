# Contrato — Maquetación del PDF «Despacho»

**Feature**: [004-direccion-despacho](../spec.md) · **Archivo**: `src/pdf/generarPdf.ts`

## Qué NO cambia

El contrato de contenido sigue siendo
[pdf-document.md de la spec 001](../../001-generador-presupuestos/contracts/pdf-document.md),
**vigente y sin enmienda**. Este documento describe únicamente el aspecto.

Queda congelado, igual que lo dejó la spec 002:

- **El conjunto de datos**: número, fecha de emisión, fecha de caducidad, datos del freelancer,
  datos del cliente, tabla de líneas, base imponible, IVA, retención y total.
- **Los rótulos, palabra por palabra**: `PRESUPUESTO`, `Para:`, `NIF:`, `Tel.:`,
  `Fecha de emisión:`, `Válido hasta:`, `Descripción`, `Cantidad`, `Precio unitario`,
  `Importe`, `Base imponible`, `IVA (x %)`, `Retención IRPF (-x %)`, `TOTAL A PAGAR`,
  `Operación exenta de IVA`, `Página N de M`.
- **Las reglas condicionales**: la retención solo aparece si se aplica; el texto de exención
  solo con IVA al 0 %; sin logo el documento se genera igual.
- **El formato de importes y fechas**, que sigue viniendo de `dominio/dinero.ts` y
  `dominio/fechas.ts`.
- **El nombre del archivo**: `Presupuesto-AAAA-NNN.pdf`.
- **La codificación**: las fuentes estándar del PDF usan WinAnsi. Los importes se siguen
  formateando con espacio normal y guion ASCII, nunca con espacio duro ni signo menos
  tipográfico. **Times usa la misma codificación que Helvetica**, así que el cambio de fuente de
  esta feature no altera esto en nada ([D4](../research.md)).
- **El distintivo de situación sigue sin aparecer** en el documento.

## Qué SÍ cambia

Tipografía, color, filetes y pesos. Nada más.

### Estructura de funciones: se conserva

`generarPdf.ts` mantiene su constructor único y sus seis funciones de dibujo, con el mismo
orden de llamada que dejó la spec 003:

```text
construirDocumento
  └─ dibujarCabecera → dibujarPartes → dibujarFechas → dibujarTabla → dibujarTotales → dibujarPie
```

El rediseño cambia lo que ocurre **dentro** de cada una. **No** mueve datos de una función a
otra ni altera qué cadena se pinta. Es lo que hace el diff legible y permite ver de un vistazo
si se ha perdido un dato.

`bytesPdf()` y `generarPdf()` siguen colgando del mismo constructor, de modo que **el PDF de la
exportación `.zip` y el descargado desde la pantalla siguen siendo el mismo documento por
construcción**, sin necesidad de vigilarlo (spec 003).

### Origen de los colores

Ninguna tripleta RGB se escribe a mano. `src/pdf/temaPdf.ts` lee las variables `--pdf-*` de
`src/estilos/tema.css`. Esta feature **solo** cambia los cuatro valores del mapa `RESERVA` para
que sigan siendo copia literal de los nuevos, y `temaPdf.test.ts` sigue comprobando que no se
separen.

### Tipografía

Dos fuentes, ambas de las catorce estándar que jsPDF trae de serie. **No se incrusta nada**
(FR-010).

| Elemento                       | Fuente      | Tamaño | Peso                    |
| ------------------------------ | ----------- | ------ | ----------------------- |
| `PRESUPUESTO` (titular)        | `times`     | 20     | bold                    |
| Número `AAAA-NNN`              | `times`     | 12     | bold                    |
| Datos de las partes            | `helvetica` | 10     | normal, rótulos en bold |
| Fechas                         | `helvetica` | 10     | normal                  |
| Cabecera de la tabla           | `times`     | 10     | bold                    |
| Celdas de la tabla             | `helvetica` | 10     | normal                  |
| Importes de la tabla           | `helvetica` | 10     | normal                  |
| Base imponible, IVA, retención | `helvetica` | 10     | normal                  |
| `TOTAL A PAGAR` y su importe   | `times`     | 12     | bold                    |
| Pie                            | `helvetica` | 8      | normal                  |

Cuatro tamaños (20, 12, 10, 8), dentro del tope de cinco. **El reparto es el mismo que en
pantalla**: serif para el titular, el identificador y el total; sans para el cuerpo y para las
columnas de importes.

### Filetes y color

| Elemento               | Tratamiento                                          |
| ---------------------- | ---------------------------------------------------- |
| Filete bajo el titular | `--pdf-marca`, 1 pt, del margen izquierdo al derecho |
| Cabecera de la tabla   | Fondo `--pdf-marca` con texto blanco                 |
| Separadores de fila    | `--pdf-linea`, 0,3 pt                                |
| Filete sobre el total  | `--pdf-linea`, 0,5 pt                                |
| Texto secundario y pie | `--pdf-tinta-suave`                                  |
| Todo lo demás          | `--pdf-tinta`                                        |

### Lo que hay que comprobar a mano

El PDF no tiene prueba automática de contenido, y no se le añade ninguna. La comprobación es la
del [quickstart](../quickstart.md): abrir el documento nuevo junto al de referencia guardado
**antes** de tocar nada y repasar los doce datos. Sin esa captura previa, el SC-001 no se puede
verificar.
