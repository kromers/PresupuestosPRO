import type { Perfil, Presupuesto } from './tipos';

/**
 * Qué falta para poder emitir el PDF (FR-027).
 *
 * Devuelve mensajes en lenguaje llano, listos para enseñar. La interfaz muestra
 * esta lista; no decide nada por su cuenta.
 */
export function faltantesParaPdf(perfil: Perfil, presupuesto: Presupuesto): string[] {
  const faltan: string[] = [];

  if (!perfil.nombre.trim()) faltan.push('Falta tu nombre en el perfil');
  if (!perfil.nif.trim()) faltan.push('Falta tu NIF en el perfil');
  if (!presupuesto.cliente.nombre.trim()) faltan.push('Falta el nombre del cliente');
  if (presupuesto.cliente.tipo === 'empresa' && !presupuesto.cliente.nif.trim()) {
    faltan.push('Falta el NIF del cliente');
  }
  if (presupuesto.lineas.length === 0) faltan.push('Añade al menos una línea al presupuesto');

  return faltan;
}

interface LineaAValidar {
  descripcion: string;
  cantidad: number;
  precioUnitarioCents: number;
}

/** Motivo por el que una línea no se acepta, o null si es válida (FR-012). */
export function validarLinea(linea: LineaAValidar): string | null {
  if (!linea.descripcion.trim()) return 'La descripción no puede estar vacía';
  if (!(linea.cantidad > 0)) return 'La cantidad debe ser mayor que cero';
  if (linea.precioUnitarioCents < 0) return 'El precio no puede ser negativo';
  return null;
}
