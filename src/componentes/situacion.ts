import { fechaCaducidad, hoyIso } from '../dominio/fechas';
import type { Presupuesto } from '../dominio/tipos';

/**
 * Situación de un presupuesto: Vigente o Caducado.
 *
 * NO es un dato guardado y nunca lo será (FR-026b): se deduce en el momento
 * comparando la fecha de caducidad —que el dominio ya calcula a 30 días de la
 * emisión— con la de hoy. Por eso vive aquí y no en `src/dominio/`: ese
 * directorio queda intacto en toda la feature, y su diff limpio es la prueba de
 * que el rediseño no ha tocado la lógica de negocio (decisión D2 de research.md).
 *
 * Las fechas se guardan como AAAA-MM-DD, texto que se ordena igual que la fecha
 * que representa, así que basta con compararlas como cadenas.
 */

export type Situacion = 'vigente' | 'caducado';

/** Rótulo que ve el freelancer. Siempre acompaña al color (FR-026, SC-011). */
export const ROTULO_SITUACION: Record<Situacion, string> = {
  vigente: 'Vigente',
  caducado: 'Caducado',
};

/**
 * Un presupuesto está vigente mientras su caducidad no haya pasado.
 *
 * La frontera del día es deliberada: si caduca hoy, sigue vigente; pasa a
 * caducado mañana (FR-026a). Es la lectura natural de «válido hasta el
 * DD/MM/AAAA» que ya imprime el PDF.
 */
export function situacionDe(presupuesto: Presupuesto, hoy: string = hoyIso()): Situacion {
  return fechaCaducidad(presupuesto.fechaEmision) >= hoy ? 'vigente' : 'caducado';
}

export interface ResumenActividad {
  total: number;
  vigentes: number;
  caducados: number;
}

/**
 * Recuentos del resumen de la página de inicio (FR-008a).
 *
 * Los tres se devuelven siempre, incluidos los que valgan cero: la portada los
 * muestra tal cual, sin ocultar ninguno (FR-009b). Por construcción,
 * vigentes + caducados es siempre el total (SC-003).
 */
export function resumenActividad(
  presupuestos: Presupuesto[],
  hoy: string = hoyIso(),
): ResumenActividad {
  const vigentes = presupuestos.filter((p) => situacionDe(p, hoy) === 'vigente').length;

  return {
    total: presupuestos.length,
    vigentes,
    caducados: presupuestos.length - vigentes,
  };
}
