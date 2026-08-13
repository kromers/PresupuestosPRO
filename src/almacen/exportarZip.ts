import { hoyIso } from '../dominio/fechas';
import { nombreArchivoZip, nombrePdfPresupuesto } from '../dominio/nombresArchivo';
import type { EstadoApp } from '../dominio/tipos';
import { construirCopia, nombreArchivoCopia } from './copia';

/**
 * La copia completa: un PDF por presupuesto y el archivo de datos
 * restaurable, en un solo `.zip`.
 *
 * Vive junto a `copia.ts` porque es la misma idea —llevarse los datos— y se
 * apoya en ella: el `.json` que va dentro del zip lo construye `construirCopia`,
 * el mismo que produce la descarga suelta. Así, un archivo sacado del zip sirve
 * para restaurar sin ninguna adaptación.
 *
 * Todo ocurre en el ordenador del freelancer y en solo lectura: esta función
 * no escribe en `localStorage` ni muta el estado que recibe.
 */

/** No hay nada que exportar. Se distingue de un fallo real del empaquetado. */
export class SinPresupuestos extends Error {
  constructor() {
    super('No hay presupuestos que exportar.');
    this.name = 'SinPresupuestos';
  }
}

export interface OpcionesExportacion {
  estado: EstadoApp;
  logo: string;
  /** Se llama tras cada presupuesto para que la pantalla repinte el contador. */
  onProgreso?: (hechos: number, total: number) => void;
}

export interface ResultadoExportacion {
  nombreArchivo: string;
  /** Respaldado por un ArrayBuffer normal, para poder ir directo a un Blob. */
  bytes: Uint8Array<ArrayBuffer>;
  /** Números de los presupuestos cuyo PDF falló. Vacío en el caso normal. */
  fallidos: string[];
}

/** Construye el zip en memoria. No descarga nada y no escribe en localStorage. */
export async function construirZip({
  estado,
  logo,
  onProgreso,
}: OpcionesExportacion): Promise<ResultadoExportacion> {
  // Antes de cargar nada y antes de dibujar ningún PDF: un zip con solo el
  // archivo de datos le haría creer al freelancer que tiene una copia de sus
  // presupuestos, que es peor que no tener copia (FR-021).
  if (estado.presupuestos.length === 0) throw new SinPresupuestos();

  // Una sola lectura del reloj: exportar a las 23:59:59 no puede producir un
  // zip con una fecha y un archivo de datos con otra.
  const fecha = hoyIso();

  // Ambas librerías pesan más que la aplicación entera y solo hacen falta al
  // pulsar el botón. Con un import estático acabarían en el paquete inicial.
  const [{ bytesPdf }, { zipSync }] = await Promise.all([
    import('../pdf/generarPdf'),
    import('fflate'),
  ]);

  const entradas: Record<string, [Uint8Array, { level: 0 | 6 }]> = {};
  const fallidos: string[] = [];
  const total = estado.presupuestos.length;

  for (const [indice, presupuesto] of estado.presupuestos.entries()) {
    try {
      const bytes = await bytesPdf({ presupuesto, perfil: estado.perfil, logo });
      // Un PDF ya viene comprimido por dentro: volver a pasarlo por deflate
      // gasta segundos y no ahorra espacio (decisión D3).
      entradas[nombrePdfPresupuesto(presupuesto)] = [bytes, { level: 0 }];
    } catch {
      // Un presupuesto que no se deja dibujar no puede llevarse por delante
      // la copia entera. Se apunta y se sigue (FR-022).
      fallidos.push(presupuesto.numero);
    }

    onProgreso?.(indice + 1, total);

    // Sin esto el navegador no repinta hasta que termina el bucle y el
    // contador se queda clavado en «1 de 50» (decisión D4).
    await cederElHilo();
  }

  // El archivo de datos se construye desde el estado completo, no desde los
  // PDF que han salido: un PDF que falta nunca es un dato perdido (FR-022a).
  const copia = JSON.stringify(construirCopia(estado, logo), null, 2);
  entradas[nombreArchivoCopia(fecha)] = [new TextEncoder().encode(copia), { level: 6 }];

  // fflate reserva un ArrayBuffer normal y exacto; el tipo por defecto de
  // Uint8Array admite además SharedArrayBuffer, que un Blob no acepta.
  const bytes = zipSync(entradas) as Uint8Array<ArrayBuffer>;

  return { nombreArchivo: nombreArchivoZip(fecha), bytes, fallidos };
}

/** Dispara la descarga de un resultado ya construido. */
export function descargarZip({ nombreArchivo, bytes }: ResultadoExportacion): void {
  const enlace = document.createElement('a');
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/zip' }));

  enlace.href = url;
  enlace.download = nombreArchivo;
  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);
  URL.revokeObjectURL(url);
}

function cederElHilo(): Promise<void> {
  return new Promise((seguir) => setTimeout(seguir, 0));
}
