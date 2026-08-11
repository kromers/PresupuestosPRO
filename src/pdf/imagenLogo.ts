/**
 * Preparación del logo antes de guardarlo.
 *
 * Una foto de móvil puede ocupar varios megas y llenar por sí sola el
 * almacenamiento del navegador, dejando al freelancer sin poder guardar
 * presupuestos. Se reescala aquí, de forma transparente para él.
 */
export const ANCHO_MAXIMO = 600;
export const TAMANO_MAXIMO_BYTES = 500 * 1024;

export type ResultadoLogo = { ok: true; imagen: string } | { ok: false; error: string };

export async function procesarLogo(archivo: File): Promise<ResultadoLogo> {
  if (!archivo.type.startsWith('image/')) {
    return { ok: false, error: 'El logo tiene que ser una imagen (PNG, JPG o WEBP).' };
  }

  let original: string;
  try {
    original = await leerComoDataUrl(archivo);
  } catch {
    return { ok: false, error: 'No se ha podido leer la imagen.' };
  }

  let imagen: string;
  try {
    imagen = await reescalar(original, archivo.type);
  } catch {
    return { ok: false, error: 'No se ha podido preparar la imagen.' };
  }

  if (bytesAproximados(imagen) > TAMANO_MAXIMO_BYTES) {
    return {
      ok: false,
      error: 'La imagen sigue siendo demasiado grande. Prueba con un logo más sencillo o recortado.',
    };
  }

  return { ok: true, imagen };
}

/** Tamaño real que ocupará: el texto base64 abulta un tercio más que los datos. */
export function bytesAproximados(dataUrl: string): number {
  const base64 = dataUrl.slice(dataUrl.indexOf(',') + 1);
  return Math.ceil((base64.length * 3) / 4);
}

function leerComoDataUrl(archivo: File): Promise<string> {
  return new Promise((resolver, rechazar) => {
    const lector = new FileReader();
    lector.onload = () => resolver(String(lector.result));
    lector.onerror = () => rechazar(lector.error);
    lector.readAsDataURL(archivo);
  });
}

function reescalar(dataUrl: string, tipo: string): Promise<string> {
  return new Promise((resolver, rechazar) => {
    const imagen = new Image();
    imagen.onload = () => {
      const escala = Math.min(1, ANCHO_MAXIMO / imagen.width);
      if (escala === 1 && bytesAproximados(dataUrl) <= TAMANO_MAXIMO_BYTES) {
        resolver(dataUrl);
        return;
      }

      const lienzo = document.createElement('canvas');
      lienzo.width = Math.round(imagen.width * escala);
      lienzo.height = Math.round(imagen.height * escala);

      const contexto = lienzo.getContext('2d');
      if (!contexto) {
        rechazar(new Error('sin contexto de dibujo'));
        return;
      }
      contexto.drawImage(imagen, 0, 0, lienzo.width, lienzo.height);

      // PNG y WEBP conservan la transparencia, importante en un logo.
      const conservarTransparencia = tipo === 'image/png' || tipo === 'image/webp';
      resolver(
        conservarTransparencia
          ? lienzo.toDataURL('image/png')
          : lienzo.toDataURL('image/jpeg', 0.9),
      );
    };
    imagen.onerror = () => rechazar(new Error('imagen ilegible'));
    imagen.src = dataUrl;
  });
}
