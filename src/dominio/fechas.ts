/**
 * Fechas del presupuesto.
 *
 * Se guardan como AAAA-MM-DD (texto ordenable) y se muestran como DD/MM/AAAA.
 * La aritmética se hace en UTC para que un cambio de horario de verano no
 * desplace nunca un día la fecha de caducidad.
 */

/** Días naturales de validez de un presupuesto desde su emisión. */
export const DIAS_VALIDEZ = 30;

/** Fecha de hoy según el reloj del freelancer, en AAAA-MM-DD. */
export function hoyIso(): string {
  const ahora = new Date();
  return aIso(ahora.getFullYear(), ahora.getMonth() + 1, ahora.getDate());
}

/** Año natural de una fecha AAAA-MM-DD. */
export function anioDe(iso: string): number {
  return Number(iso.slice(0, 4));
}

export function sumarDias(iso: string, dias: number): string {
  const [anio, mes, dia] = iso.split('-').map(Number);
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  fecha.setUTCDate(fecha.getUTCDate() + dias);
  return aIso(fecha.getUTCFullYear(), fecha.getUTCMonth() + 1, fecha.getUTCDate());
}

/** 30 días naturales después de la emisión. */
export function fechaCaducidad(fechaEmision: string): string {
  return sumarDias(fechaEmision, DIAS_VALIDEZ);
}

/** AAAA-MM-DD → DD/MM/AAAA */
export function formatearFecha(iso: string): string {
  const [anio, mes, dia] = iso.split('-');
  return `${dia}/${mes}/${anio}`;
}

function aIso(anio: number, mes: number, dia: number): string {
  return `${String(anio).padStart(4, '0')}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
}
