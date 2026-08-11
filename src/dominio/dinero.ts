/**
 * Dinero en céntimos enteros.
 *
 * Trabajar con decimales haría que 0,1 + 0,2 acabara siendo 0,30000000000000004
 * dentro de un presupuesto. En céntimos ese problema no existe.
 */

// `useGrouping: true` es imprescindible: por defecto el español no separa los
// millares hasta las cinco cifras, y 2.120,00 € saldría como «2120,00 €».
const FORMATO_EUROS = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  useGrouping: true,
});

const FORMATO_CANTIDAD = new Intl.NumberFormat('es-ES', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/**
 * Redondea a entero con las mitades hacia arriba (alejándose del cero).
 * El `toFixed(9)` previo absorbe el ruido de la coma flotante: sin él,
 * 1,15 × 10000 puede llegar como 11499,999999999998 y redondear a la baja.
 */
export function redondearMitadArriba(valor: number): number {
  const corregido = Number(valor.toFixed(9));
  return corregido < 0 ? -Math.floor(-corregido + 0.5) : Math.floor(corregido + 0.5);
}

export function eurosACentimos(euros: number): number {
  return redondearMitadArriba(euros * 100);
}

export function centimosAEuros(centimos: number): number {
  return centimos / 100;
}

/**
 * Formatea en euros con formato español: 1.234,56 €
 *
 * `Intl` separa el importe del símbolo con un espacio duro; lo cambiamos por un
 * espacio normal para que el texto sea predecible tanto en pantalla como dentro
 * del PDF.
 */
export function formatearEuros(centimos: number): string {
  return FORMATO_EUROS.format(centimosAEuros(centimos)).replace(/\u00a0/g, ' ');
}

/** Cantidades sin decimales innecesarios: 1, 1,5, 2,25 */
export function formatearCantidad(cantidad: number): string {
  return FORMATO_CANTIDAD.format(cantidad);
}

/** Porcentajes con el formato del contrato del PDF: «21 %» */
export function formatearPorcentaje(porcentaje: number): string {
  return `${FORMATO_CANTIDAD.format(porcentaje)} %`;
}

/**
 * Interpreta lo que el freelancer escribe en un campo de importe.
 * Acepta «1500», «1500,50», «1.500,50» y «1500.50».
 * Devuelve null si no hay un número reconocible.
 */
export function parsearImporte(texto: string): number | null {
  const limpio = texto.replace(/[\s€]/g, '').trim();
  if (limpio === '') return null;

  let normalizado: string;
  if (limpio.includes(',')) {
    // Con coma presente, el punto solo puede ser separador de miles.
    normalizado = limpio.replace(/\./g, '').replace(',', '.');
  } else if (/^-?\d{1,3}(\.\d{3})+$/.test(limpio)) {
    // 1.500 o 1.234.567: puntos de millar.
    normalizado = limpio.replace(/\./g, '');
  } else {
    normalizado = limpio;
  }

  const numero = Number(normalizado);
  if (!Number.isFinite(numero)) return null;
  return eurosACentimos(numero);
}

/** Interpreta una cantidad de línea («1», «1,5», «2.25»). */
export function parsearCantidad(texto: string): number | null {
  const limpio = texto.replace(/\s/g, '').replace(',', '.');
  if (limpio === '') return null;
  const numero = Number(limpio);
  return Number.isFinite(numero) ? numero : null;
}
