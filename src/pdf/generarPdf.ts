import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { calcularTotales, importeLineaCents } from '../dominio/calculo';
import { formatearCantidad, formatearEuros, formatearPorcentaje } from '../dominio/dinero';
import { fechaCaducidad, formatearFecha } from '../dominio/fechas';
import type { Perfil, Presupuesto } from '../dominio/tipos';
import { temaPdf } from './temaPdf';

/**
 * Documento PDF del presupuesto.
 *
 * El contenido sigue siendo el de contracts/pdf-document.md de la spec 001, sin
 * enmienda: los mismos datos, los mismos rótulos palabra por palabra y las
 * mismas reglas condicionales. Esta feature cambia solo el aspecto —color,
 * tipografía, tamaños, espaciado y posición— según
 * contracts/pdf-maquetacion.md (FR-003, FR-030).
 *
 * Se conservan a propósito las seis funciones y su orden de llamada, y ningún
 * dato se mueve de una a otra: es lo que hace el diff legible y permite ver de
 * un vistazo si se ha perdido algo (decisión D4 de research.md).
 *
 * Este módulo se carga bajo demanda: jsPDF pesa más que el resto de la
 * aplicación junta y solo hace falta al pulsar «Descargar PDF».
 *
 * Sobre los caracteres: las fuentes estándar del PDF usan codificación WinAnsi,
 * que incluye «€», las vocales acentuadas y la «ñ». Por eso los importes se
 * formatean con espacio normal y guion ASCII, nunca con espacio duro ni con el
 * signo menos tipográfico, que no existen en esa codificación.
 */

const MARGEN = 18;
const ANCHO_PAGINA = 210;
const ALTO_PAGINA = 297;
const DERECHA = ANCHO_PAGINA - MARGEN;
const ALTO_MAXIMO_LOGO = 20;
const ALTURA_LINEA = 5;

interface Entrada {
  presupuesto: Presupuesto;
  perfil: Perfil;
  logo: string;
}

/**
 * Único constructor del documento: todo el dibujo vive aquí.
 *
 * Descargarlo y empaquetarlo en un zip son dos maneras de sacar el resultado,
 * no dos maneras de dibujarlo. Por eso el PDF que el freelancer encuentra
 * dentro de la copia de seguridad cuadra al céntimo con el que descarga desde
 * la pantalla del presupuesto: no hay un segundo sitio donde puedan divergir
 * (decisión D2 de la spec 003).
 */
function construirDocumento({ presupuesto, perfil, logo }: Entrada): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  doc.setFont('helvetica');

  // Una sola lectura de la paleta por documento: los colores no cambian a
  // mitad de la generación.
  const tema = temaPdf();

  let y = dibujarCabecera(doc, presupuesto, logo, tema);
  y = dibujarPartes(doc, perfil, presupuesto, y, tema);
  y = dibujarFechas(doc, presupuesto, y, tema);
  y = dibujarTabla(doc, presupuesto, y, tema);
  dibujarTotales(doc, presupuesto, y, tema);
  dibujarPie(doc, tema);

  return doc;
}

/** Descarga el PDF de un presupuesto. */
export async function generarPdf(entrada: Entrada): Promise<void> {
  construirDocumento(entrada).save(`Presupuesto-${entrada.presupuesto.numero}.pdf`);
}

/** Devuelve los bytes del mismo documento, sin descargar nada. */
export async function bytesPdf(entrada: Entrada): Promise<Uint8Array> {
  return new Uint8Array(construirDocumento(entrada).output('arraybuffer'));
}

type Tema = ReturnType<typeof temaPdf>;

function dibujarCabecera(doc: jsPDF, presupuesto: Presupuesto, logo: string, tema: Tema): number {
  let yIzquierda = MARGEN;

  if (logo) {
    try {
      const propiedades = doc.getImageProperties(logo);
      const escala = Math.min(
        ALTO_MAXIMO_LOGO / propiedades.height,
        60 / propiedades.width, // que no invada el bloque del número
      );
      const ancho = propiedades.width * escala;
      const alto = propiedades.height * escala;
      doc.addImage(logo, MARGEN, MARGEN, ancho, alto);
      yIzquierda = MARGEN + alto;
    } catch {
      // Un logo ilegible no debe impedir emitir el presupuesto.
    }
  }

  doc.setTextColor(...tema.tinta);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('PRESUPUESTO', DERECHA, MARGEN + 7, { align: 'right' });

  // El número en monoespaciada: deja de ser texto y pasa a leerse como un
  // identificador, igual que en pantalla. `courier` es una de las catorce
  // fuentes estándar del PDF, así que no se incrusta nada y la codificación
  // WinAnsi no cambia (FR-010, D5 de research.md).
  //
  // El titular `PRESUPUESTO` se queda en `helvetica` a propósito: es una
  // palabra, no un dato, y Courier a 20 puntos es demasiado pobre para
  // encabezar el documento.
  doc.setTextColor(...tema.tintaSuave);
  doc.setFontSize(12);
  doc.setFont('courier', 'bold');
  doc.text(presupuesto.numero, DERECHA, MARGEN + 14, { align: 'right' });

  // Filete de marca bajo el título: es lo que ata visualmente el documento con
  // la aplicación sin poder compartir tipografía con ella (SC-009).
  const yFilete = Math.max(yIzquierda, MARGEN + 18) + 3;
  doc.setDrawColor(...tema.marca);
  doc.setLineWidth(0.8);
  doc.line(MARGEN, yFilete, DERECHA, yFilete);
  doc.setLineWidth(0.2);

  doc.setTextColor(...tema.tinta);
  return yFilete + 10;
}

function dibujarPartes(
  doc: jsPDF,
  perfil: Perfil,
  presupuesto: Presupuesto,
  y: number,
  tema: Tema,
): number {
  const emisor = [
    perfil.nombre,
    `NIF: ${perfil.nif}`,
    ...partirLineas(perfil.direccion),
    perfil.telefono && `Tel.: ${perfil.telefono}`,
    perfil.email,
  ].filter(Boolean) as string[];

  const cliente = presupuesto.cliente;
  const receptor = [
    'Para:',
    cliente.nombre,
    cliente.nif && `NIF: ${cliente.nif}`,
    ...partirLineas(cliente.direccion),
  ].filter(Boolean) as string[];

  const columnaDerecha = MARGEN + 95;
  const filas = Math.max(emisor.length, receptor.length);

  // Filete vertical entre las dos partes: se leen como dos bloques distintos
  // sin necesidad de un recuadro que ensucie la página (FR-032).
  doc.setDrawColor(...tema.linea);
  doc.line(columnaDerecha - 6, y - 4, columnaDerecha - 6, y + filas * ALTURA_LINEA - 2);

  doc.setFontSize(10);

  emisor.forEach((texto, indice) => {
    doc.setTextColor(...(indice === 0 ? tema.tinta : tema.tintaSuave));
    doc.setFont('helvetica', indice === 0 ? 'bold' : 'normal');
    doc.text(texto, MARGEN, y + indice * ALTURA_LINEA, { maxWidth: 85 });
  });

  receptor.forEach((texto, indice) => {
    doc.setTextColor(...(indice <= 1 ? tema.tinta : tema.tintaSuave));
    doc.setFont('helvetica', indice <= 1 ? 'bold' : 'normal');
    doc.text(texto, columnaDerecha, y + indice * ALTURA_LINEA, { maxWidth: 80 });
  });

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...tema.tinta);
  return y + filas * ALTURA_LINEA + 10;
}

function dibujarFechas(doc: jsPDF, presupuesto: Presupuesto, y: number, tema: Tema): number {
  const emision = formatearFecha(presupuesto.fechaEmision);
  const caducidad = formatearFecha(fechaCaducidad(presupuesto.fechaEmision));

  // Rótulo en sans y fechas en monoespaciada, como en pantalla: la fecha es un
  // dato comparable entre presupuestos.
  doc.setFontSize(10);
  doc.setTextColor(...tema.tintaSuave);
  // Se avanza midiendo cada trozo en lugar de con posiciones fijas: con
  // posiciones fijas, una fecha más ancha o un cambio de rótulo se solaparían.
  let x = MARGEN;
  const escribir = (texto: string, fuente: 'helvetica' | 'courier') => {
    doc.setFont(fuente, 'normal');
    doc.text(texto, x, y);
    x += doc.getTextWidth(texto);
  };

  escribir('Fecha de emisión: ', 'helvetica');
  escribir(emision, 'courier');
  escribir('   Válido hasta: ', 'helvetica');
  escribir(caducidad, 'courier');
  doc.setFont('helvetica', 'normal');

  doc.setTextColor(...tema.tinta);
  return y + 8;
}

function dibujarTabla(doc: jsPDF, presupuesto: Presupuesto, y: number, tema: Tema): number {
  autoTable(doc, {
    startY: y,
    margin: { left: MARGEN, right: MARGEN },
    head: [['Descripción', 'Cantidad', 'Precio unitario', 'Importe']],
    body: presupuesto.lineas.map((linea) => [
      linea.descripcion,
      formatearCantidad(linea.cantidad),
      formatearEuros(linea.precioUnitarioCents),
      formatearEuros(importeLineaCents(linea)),
    ]),
    styles: {
      font: 'helvetica',
      fontSize: 10,
      cellPadding: 2.5,
      textColor: tema.tinta,
      lineColor: tema.linea,
      lineWidth: { bottom: 0.1 },
    },
    headStyles: {
      fillColor: tema.marca,
      // Blanco sobre el azul de marca: 6,70:1, muy por encima del listón.
      textColor: 255,
      halign: 'left',
      fontStyle: 'bold',
    },
    // Descripción en sans; cantidad, precio e importe en monoespaciada, que es
    // lo que hace que las columnas se lean alineadas de verdad (FR-010).
    columnStyles: {
      0: { cellWidth: 'auto' },
      1: { cellWidth: 24, halign: 'right', font: 'courier' },
      2: { cellWidth: 34, halign: 'right', font: 'courier' },
      3: { cellWidth: 34, halign: 'right', font: 'courier' },
    },
    // La cabecera se repite en cada página cuando la tabla se desborda.
    showHead: 'everyPage',
  });

  return (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 10;
}

function dibujarTotales(doc: jsPDF, presupuesto: Presupuesto, yInicial: number, tema: Tema): void {
  const totales = calcularTotales(presupuesto);
  const etiquetaX = DERECHA - 55;
  let y = yInicial;

  // Rótulo en sans, importe en monoespaciada: los cuatro importes del bloque
  // quedan alineados por su unidad, igual que en la lista de pantalla.
  const fila = (etiqueta: string, importe: string, destacada = false) => {
    doc.setFontSize(destacada ? 12 : 10);
    doc.setFont('helvetica', destacada ? 'bold' : 'normal');
    doc.setTextColor(...(destacada ? tema.tinta : tema.tintaSuave));
    doc.text(etiqueta, etiquetaX, y, { align: 'right' });
    doc.setFont('courier', destacada ? 'bold' : 'normal');
    doc.setTextColor(...tema.tinta);
    doc.text(importe, DERECHA, y, { align: 'right' });
    y += destacada ? 8 : 6;
  };

  fila('Base imponible', formatearEuros(totales.baseCents));
  fila(`IVA (${formatearPorcentaje(presupuesto.tipoIva)})`, formatearEuros(totales.ivaCents));

  // Solo aparece si la retención se aplica de verdad.
  if (totales.aplicaIrpf) {
    fila(
      `Retención IRPF (-${formatearPorcentaje(presupuesto.irpfTipo)})`,
      formatearEuros(-totales.irpfCents),
    );
  }

  // Filete que separa el total de los importes que lo preceden (FR-025).
  doc.setDrawColor(...tema.linea);
  doc.line(etiquetaX - 25, y - 3, DERECHA, y - 3);
  y += 3;

  // TOTAL A PAGAR: mayor tamaño y único en negrita del desglose, a la vez.
  // Es el importe más destacado del documento (FR-033).
  fila('TOTAL A PAGAR', formatearEuros(totales.totalCents), true);

  if (presupuesto.tipoIva === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...tema.tintaSuave);
    doc.text('Operación exenta de IVA', DERECHA, y, { align: 'right' });
    doc.setTextColor(...tema.tinta);
  }
}

function dibujarPie(doc: jsPDF, tema: Tema): void {
  const total = doc.getNumberOfPages();
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...tema.tintaSuave);

  for (let pagina = 1; pagina <= total; pagina += 1) {
    doc.setPage(pagina);
    doc.text(`Página ${pagina} de ${total}`, ANCHO_PAGINA / 2, ALTO_PAGINA - 10, {
      align: 'center',
    });
  }
}

function partirLineas(texto: string): string[] {
  return texto
    .split('\n')
    .map((linea) => linea.trim())
    .filter(Boolean);
}
