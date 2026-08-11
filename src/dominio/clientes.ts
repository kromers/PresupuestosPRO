import type { Cliente, Presupuesto } from './tipos';

/** Cuántas sugerencias se ofrecen como mucho, para no tapar el formulario. */
const MAXIMO_SUGERENCIAS = 5;

/**
 * Clientes de presupuestos anteriores que encajan con lo tecleado (FR-009).
 *
 * No hay agenda de clientes: esta lista se calcula al vuelo recorriendo los
 * presupuestos, quedándose con los datos del más reciente de cada nombre.
 */
export function sugerenciasCliente(presupuestos: Presupuesto[], texto: string): Cliente[] {
  const buscado = normalizar(texto);
  if (buscado === '') return [];

  const porNombre = new Map<string, { fecha: string; cliente: Cliente }>();

  for (const presupuesto of presupuestos) {
    const cliente = presupuesto.cliente;
    if (!cliente.nombre.trim()) continue;

    const clave = normalizar(cliente.nombre);
    const previo = porNombre.get(clave);
    if (!previo || presupuesto.fechaEmision >= previo.fecha) {
      porNombre.set(clave, { fecha: presupuesto.fechaEmision, cliente });
    }
  }

  return [...porNombre.entries()]
    .filter(([clave]) => clave.includes(buscado))
    .map(([, valor]) => valor.cliente)
    .slice(0, MAXIMO_SUGERENCIAS);
}

/** Sin mayúsculas ni acentos: «Pérez» debe encontrarse tecleando «perez». */
function normalizar(texto: string): string {
  return texto
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}
