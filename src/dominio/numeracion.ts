/**
 * Numeración AAAA-NNN, correlativa dentro de cada año natural.
 *
 * La fuente de verdad es el mapa de contadores, no la lista de presupuestos.
 * Por eso eliminar un presupuesto deja un hueco permanente: su número no se
 * reutiliza jamás.
 */

export interface ResultadoNumeracion {
  numero: string;
  contadores: Record<string, number>;
}

export function formatearNumero(anio: number, correlativo: number): string {
  return `${anio}-${String(correlativo).padStart(3, '0')}`;
}

export function siguienteNumero(
  contadores: Record<string, number>,
  anio: number,
): ResultadoNumeracion {
  const clave = String(anio);
  const correlativo = (contadores[clave] ?? 0) + 1;

  return {
    numero: formatearNumero(anio, correlativo),
    contadores: { ...contadores, [clave]: correlativo },
  };
}
