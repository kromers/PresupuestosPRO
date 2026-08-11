/**
 * Identificadores internos. Nunca se enseñan al usuario.
 *
 * `crypto.randomUUID()` solo existe en contextos seguros (HTTPS o localhost).
 * Al probar en el móvil se sirve la aplicación por HTTP plano en la red local,
 * y allí la función no está disponible: sin esta reserva, crear un presupuesto
 * desde el teléfono fallaría en desarrollo.
 */
export function nuevoId(): string {
  const cripto = globalThis.crypto as Crypto | undefined;

  if (cripto && typeof cripto.randomUUID === 'function') {
    return cripto.randomUUID();
  }

  if (cripto && typeof cripto.getRandomValues === 'function') {
    const bytes = cripto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  // Último recurso: no necesitamos calidad criptográfica, solo unicidad local.
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}
