import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { aRgb, RESERVA } from './temaPdf';

// El propio archivo de tema, como texto: es contra lo que se compara. La ruta
// es relativa a la raíz del proyecto, que es desde donde se ejecuta `npm test`.
const tema = readFileSync('src/estilos/tema.css', 'utf8');

/**
 * La razón de ser de esta prueba.
 *
 * `temaPdf.ts` lleva valores de reserva para cuando no hay hojas de estilo
 * cargadas. Son una copia de los de `tema.css`, y una copia puede separarse de
 * su original sin que nadie se entere: exactamente el problema que esta feature
 * viene a arreglar. Aquí se leen los dos y se comparan, de modo que separarlos
 * rompa la batería en lugar de llegar callado al PDF del cliente.
 */

/** Valor declarado para una variable en tema.css. */
function declarado(variable: string): string | undefined {
  return new RegExp(`${variable}\\s*:\\s*([^;]+);`).exec(tema)?.[1].trim();
}

describe('los colores de reserva del PDF no se separan de tema.css', () => {
  const parejas: [keyof typeof RESERVA, string][] = [
    ['tinta', '--pdf-tinta'],
    ['tintaSuave', '--pdf-tinta-suave'],
    ['marca', '--pdf-marca'],
    ['linea', '--pdf-linea'],
  ];

  it.each(parejas)('%s coincide con %s', (clave, variable) => {
    expect(declarado(variable)).toBe(RESERVA[clave]);
  });

  it('tema.css declara las cuatro variables del PDF', () => {
    for (const [, variable] of parejas) {
      expect(declarado(variable), `falta ${variable} en tema.css`).toBeDefined();
    }
  });

  it('los tokens del PDF quedan fuera del bloque de tema oscuro', () => {
    // Si se colaran dentro, el documento saldría oscuro en un aparato en modo
    // oscuro y dejaría de ser imprimible (FR-030a).
    const bloqueOscuro = /prefers-color-scheme:\s*dark\s*\)\s*\{([\s\S]*?)\n\}/.exec(tema)?.[1] ?? '';
    expect(bloqueOscuro).not.toMatch(/--pdf-/);
  });
});

describe('conversión a las tripletas de jsPDF', () => {
  it('traduce un color de seis dígitos', () => {
    expect(aRgb('#1d4ed8')).toEqual([29, 78, 216]);
  });

  it('traduce la forma abreviada de tres dígitos', () => {
    expect(aRgb('#fff')).toEqual([255, 255, 255]);
  });

  it('tolera espacios alrededor, que es como los devuelve getComputedStyle', () => {
    expect(aRgb('  #16191d ')).toEqual([22, 25, 29]);
  });
});
