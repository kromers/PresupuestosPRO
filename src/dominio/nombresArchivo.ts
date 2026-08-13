import { hoyIso } from './fechas';
import type { Presupuesto } from './tipos';

/**
 * Nombres de los archivos que el freelancer se lleva en la copia.
 *
 * Son funciones puras de texto, sin entrada/salida ni DOM, porque lo que
 * producen lo va a leer un sistema de archivos ajeno: un carácter de más y el
 * zip se abre mal, o crea carpetas que nadie pidió.
 *
 * El criterio del saneado es de mercado, no técnico: se sustituye lo que
 * impide crear el archivo y se conserva todo lo demás. Las tildes y la «ñ»
 * forman parte del nombre real de los clientes españoles y los tres sistemas
 * operativos las admiten sin problema (FR-017a).
 */

/** Los únicos caracteres que un nombre de archivo no puede llevar. */
const CONFLICTIVOS = /[/\\:*?"<>|]/g;

/** Lo que ya muestra la lista cuando el presupuesto aún no tiene cliente. */
const SIN_CLIENTE = 'Sin cliente todavía';

/** Sustituye por «-» los caracteres prohibidos en un nombre de archivo (FR-017). */
export function sanearNombre(texto: string): string {
  return texto.replace(CONFLICTIVOS, '-').trim();
}

/**
 * «2026-001 - Estudio García.pdf» (FR-016, FR-018).
 *
 * El número va delante y es único e inmutable, así que dos archivos del mismo
 * zip no pueden coincidir aunque el cliente se repita (FR-019).
 */
export function nombrePdfPresupuesto(presupuesto: Presupuesto): string {
  const cliente = sanearNombre(presupuesto.cliente.nombre) || SIN_CLIENTE;

  // «Diseño-Web S.L.» + «.pdf» daría dos puntos seguidos, que parecen una
  // errata. Se recorta el punto final justo en la unión con la extensión —no
  // en sanearNombre, donde el punto se conserva— para que el archivo se llame
  // «2026-003 - Diseño-Web S.L.pdf», que es lo que exige SC-005. Windows, de
  // hecho, tampoco admite nombres terminados en punto.
  return `${presupuesto.numero} - ${cliente.replace(/[. ]+$/, '')}.pdf`;
}

/** «presupuestospro-copia-2026-03-15.zip» (FR-015). */
export function nombreArchivoZip(fecha = hoyIso()): string {
  return `presupuestospro-copia-${fecha}.zip`;
}
