/**
 * Colores del PDF, leídos del mismo sitio que los de la aplicación.
 *
 * Antes de esta feature la paleta estaba duplicada: `base.css` la declaraba y
 * `generarPdf.ts` llevaba el azul escrito a mano. Dos fuentes que podían
 * separarse en silencio. Ahora `src/estilos/tema.css` es la única (FR-031,
 * SC-004) y este módulo la traduce a las tripletas RGB que jsPDF entiende.
 *
 * Los tokens `--pdf-*` viven FUERA del bloque de tema oscuro de tema.css, así
 * que `getComputedStyle` devuelve siempre los valores claros por más que el
 * aparato del freelancer esté en modo oscuro (FR-030a): el documento se imprime
 * y se envía, no tiene tema.
 */

export type ColorPdf = [number, number, number];

/**
 * Valores de reserva, para cuando no hay hojas de estilo cargadas —dentro de
 * una prueba, por ejemplo—. Son copia literal de los de `tema.css`, y
 * `temaPdf.test.ts` comprueba que no puedan separarse en silencio.
 */
export const RESERVA: Record<keyof TemaPdf, string> = {
  tinta: '#16191d',
  tintaSuave: '#5a626d',
  marca: '#1d4ed8',
  linea: '#d6dae0',
};

const VARIABLES: Record<keyof TemaPdf, string> = {
  tinta: '--pdf-tinta',
  tintaSuave: '--pdf-tinta-suave',
  marca: '--pdf-marca',
  linea: '--pdf-linea',
};

export interface TemaPdf {
  tinta: ColorPdf;
  tintaSuave: ColorPdf;
  marca: ColorPdf;
  linea: ColorPdf;
}

/** Lee la paleta del documento en el momento de generar el PDF. */
export function temaPdf(): TemaPdf {
  const declarados = leerVariables();

  return {
    tinta: aRgb(declarados.tinta),
    tintaSuave: aRgb(declarados.tintaSuave),
    marca: aRgb(declarados.marca),
    linea: aRgb(declarados.linea),
  };
}

function leerVariables(): Record<keyof TemaPdf, string> {
  const claves = Object.keys(VARIABLES) as (keyof TemaPdf)[];

  // Sin navegador (o sin estilos cargados) se usa la reserva íntegra.
  if (typeof document === 'undefined') return { ...RESERVA };

  const estilos = getComputedStyle(document.documentElement);
  const leidos = {} as Record<keyof TemaPdf, string>;

  for (const clave of claves) {
    const valor = estilos.getPropertyValue(VARIABLES[clave]).trim();
    leidos[clave] = valor || RESERVA[clave];
  }

  return leidos;
}

/** `#rrggbb` (o `#rgb`) → `[r, g, b]`, que es lo que jsPDF espera. */
export function aRgb(hex: string): ColorPdf {
  const limpio = hex.trim().replace('#', '');

  const completo =
    limpio.length === 3
      ? limpio
          .split('')
          .map((c) => c + c)
          .join('')
      : limpio;

  return [
    Number.parseInt(completo.slice(0, 2), 16),
    Number.parseInt(completo.slice(2, 4), 16),
    Number.parseInt(completo.slice(4, 6), 16),
  ];
}
