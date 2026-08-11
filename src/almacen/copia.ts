import { hoyIso } from '../dominio/fechas';
import type { EstadoApp } from '../dominio/tipos';
import { normalizarEstado } from './almacen';

/**
 * Archivo de copia de seguridad.
 *
 * Es el mismo objeto que vive en el navegador con una cabecera de identificación
 * y versión delante: exportar e importar son leer y escribir, sin conversiones
 * que puedan perder información por el camino.
 */
export const FORMATO_COPIA = 'presupuestospro-copia';
export const VERSION_COPIA = 1;

export interface ArchivoCopia {
  formato: string;
  version: number;
  exportadoEl: string;
  datos: EstadoApp;
  logo?: string;
}

export type ResultadoLectura =
  | { ok: true; estado: EstadoApp; logo: string }
  | { ok: false; error: string };

export function construirCopia(estado: EstadoApp, logo: string): ArchivoCopia {
  return {
    formato: FORMATO_COPIA,
    version: VERSION_COPIA,
    exportadoEl: hoyIso(),
    datos: estado,
    ...(logo ? { logo } : {}),
  };
}

export function nombreArchivoCopia(fecha = hoyIso()): string {
  return `presupuestospro-copia-${fecha}.json`;
}

/**
 * Comprueba el archivo antes de tocar nada (FR-037): si algo falla, el usuario
 * conserva intactos los datos que ya tenía.
 */
export function validarCopia(contenido: unknown): ResultadoLectura {
  if (!contenido || typeof contenido !== 'object') {
    return { ok: false, error: 'Este archivo no es una copia de PresupuestosPro.' };
  }

  const copia = contenido as Partial<ArchivoCopia>;

  if (copia.formato !== FORMATO_COPIA) {
    return { ok: false, error: 'Este archivo no es una copia de PresupuestosPro.' };
  }

  if (typeof copia.version !== 'number' || copia.version > VERSION_COPIA) {
    return {
      ok: false,
      error: 'Esta copia se hizo con una versión más reciente de la aplicación.',
    };
  }

  const datos = copia.datos as Partial<EstadoApp> | undefined;
  const completo =
    datos &&
    typeof datos === 'object' &&
    datos.perfil !== undefined &&
    Array.isArray(datos.catalogo) &&
    Array.isArray(datos.presupuestos) &&
    datos.contadores !== undefined;

  if (!completo) {
    return { ok: false, error: 'Esta copia está incompleta y no se puede restaurar.' };
  }

  return { ok: true, estado: normalizarEstado(datos), logo: copia.logo ?? '' };
}

/** Lee el archivo que el usuario ha elegido y lo valida. */
export async function leerCopia(archivo: File): Promise<ResultadoLectura> {
  let texto: string;
  try {
    texto = await archivo.text();
  } catch {
    return { ok: false, error: 'No se ha podido leer el archivo.' };
  }

  try {
    return validarCopia(JSON.parse(texto));
  } catch {
    return {
      ok: false,
      error: 'Este archivo no se puede leer. ¿Seguro que es una copia de PresupuestosPro?',
    };
  }
}

/** Descarga la copia como archivo JSON. */
export function descargarCopia(estado: EstadoApp, logo: string): void {
  const contenido = JSON.stringify(construirCopia(estado, logo), null, 2);
  const enlace = document.createElement('a');
  const url = URL.createObjectURL(new Blob([contenido], { type: 'application/json' }));

  enlace.href = url;
  enlace.download = nombreArchivoCopia();
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);
  URL.revokeObjectURL(url);
}
