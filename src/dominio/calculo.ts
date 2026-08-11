import { redondearMitadArriba } from './dinero';
import type { Linea, Presupuesto } from './tipos';

export interface Totales {
  baseCents: number;
  ivaCents: number;
  /** 0 cuando no se aplica retención. */
  irpfCents: number;
  totalCents: number;
  /** Si la retención se aplica de verdad; el PDF solo la imprime en ese caso. */
  aplicaIrpf: boolean;
}

/** Importe de una línea, ya redondeado a céntimos. */
export function importeLineaCents(linea: Linea): number {
  return redondearMitadArriba(linea.cantidad * linea.precioUnitarioCents);
}

/**
 * Base imponible, IVA, retención y total de un presupuesto.
 *
 * Se redondea el importe de CADA línea y después se suman: hacerlo al revés
 * produce diferencias de un céntimo respecto a lo que ve el cliente en el PDF.
 *
 * La condición de la retención vive aquí y no en la interfaz precisamente para
 * que no se pueda saltar: aunque el presupuesto la tenga activada, un cliente
 * particular nunca lleva retención.
 */
export function calcularTotales(presupuesto: Presupuesto): Totales {
  const baseCents = presupuesto.lineas.reduce((suma, linea) => suma + importeLineaCents(linea), 0);

  const ivaCents = redondearMitadArriba((baseCents * presupuesto.tipoIva) / 100);

  const aplicaIrpf = presupuesto.irpfAplica && presupuesto.cliente.tipo === 'empresa';
  const irpfCents = aplicaIrpf
    ? redondearMitadArriba((baseCents * presupuesto.irpfTipo) / 100)
    : 0;

  return {
    baseCents,
    ivaCents,
    irpfCents,
    totalCents: baseCents + ivaCents - irpfCents,
    aplicaIrpf,
  };
}
