import { describe, expect, it } from 'vitest';
import { nombreArchivoZip, nombrePdfPresupuesto, sanearNombre } from './nombresArchivo';
import { CLIENTE_VACIO, type Presupuesto } from './tipos';

const presupuesto = (numero: string, nombreCliente: string): Presupuesto => ({
  id: 'p1',
  numero,
  fechaEmision: '2026-03-15',
  cliente: { ...CLIENTE_VACIO, nombre: nombreCliente },
  lineas: [],
  tipoIva: 21,
  irpfAplica: false,
  irpfTipo: 15,
});

describe('saneado de nombres de archivo', () => {
  // Los nueve caracteres que impiden crear un archivo en Windows, macOS o
  // Linux, o que crearían carpetas dentro del zip (FR-017).
  it.each([
    ['barra', 'Diseño/Web', 'Diseño-Web'],
    ['barra invertida', 'Diseño\\Web', 'Diseño-Web'],
    ['dos puntos', 'Diseño:Web', 'Diseño-Web'],
    ['asterisco', 'Diseño*Web', 'Diseño-Web'],
    ['interrogación', 'Diseño?Web', 'Diseño-Web'],
    ['comillas', 'Diseño"Web', 'Diseño-Web'],
    ['menor que', 'Diseño<Web', 'Diseño-Web'],
    ['mayor que', 'Diseño>Web', 'Diseño-Web'],
    ['barra vertical', 'Diseño|Web', 'Diseño-Web'],
  ])('sustituye %s por un guion', (_caso, entra, sale) => {
    expect(sanearNombre(entra)).toBe(sale);
  });

  it('conserva tildes, «ñ», espacios, puntos y signos corrientes', () => {
    expect(sanearNombre('Estudio García')).toBe('Estudio García');
    expect(sanearNombre('Panadería Luis')).toBe('Panadería Luis');
    expect(sanearNombre('Muñoz & Asociados (Madrid), S.L.')).toBe(
      'Muñoz & Asociados (Madrid), S.L.',
    );
    expect(sanearNombre('áéíóú ü Ñ')).toBe('áéíóú ü Ñ');
  });

  it('recorta los espacios de los extremos y respeta los interiores', () => {
    expect(sanearNombre('  Espacios  ')).toBe('Espacios');
    expect(sanearNombre('Dos  espacios  dentro')).toBe('Dos  espacios  dentro');
  });

  it('devuelve cadena vacía cuando no entra nada', () => {
    expect(sanearNombre('')).toBe('');
    expect(sanearNombre('   ')).toBe('');
  });

  it('sanea el ejemplo de la spec y el caso con varios conflictos seguidos', () => {
    expect(sanearNombre('Diseño/Web S.L.')).toBe('Diseño-Web S.L.');
    expect(sanearNombre('A: B * C?')).toBe('A- B - C-');
  });
});

describe('nombre del PDF de un presupuesto', () => {
  it('pone el número delante y el cliente detrás', () => {
    expect(nombrePdfPresupuesto(presupuesto('2026-001', 'Estudio García'))).toBe(
      '2026-001 - Estudio García.pdf',
    );
  });

  it('sanea el nombre del cliente sin tocar el número', () => {
    expect(nombrePdfPresupuesto(presupuesto('2026-003', 'Diseño/Web S.L.'))).toBe(
      '2026-003 - Diseño-Web S.L.pdf',
    );
  });

  // El punto de «S.L.» y el de «.pdf» no se suman: quedaría «S.L..pdf», que
  // parece una errata y que Windows no admite al final de un nombre. Los
  // puntos interiores sí se conservan (FR-017a).
  it('no encadena el punto final del cliente con el de la extensión', () => {
    expect(nombrePdfPresupuesto(presupuesto('2026-007', 'Muñoz S.A.'))).toBe(
      '2026-007 - Muñoz S.A.pdf',
    );
    expect(nombrePdfPresupuesto(presupuesto('2026-008', 'A.B.C. Consultores'))).toBe(
      '2026-008 - A.B.C. Consultores.pdf',
    );
  });

  // Ningún presupuesto se queda fuera de la copia por no tener cliente
  // todavía (FR-018). El texto es el que ya muestra la lista en pantalla.
  it('usa «Sin cliente todavía» cuando el cliente está en blanco', () => {
    expect(nombrePdfPresupuesto(presupuesto('2026-004', ''))).toBe(
      '2026-004 - Sin cliente todavía.pdf',
    );
    expect(nombrePdfPresupuesto(presupuesto('2026-005', '   '))).toBe(
      '2026-005 - Sin cliente todavía.pdf',
    );
  });

  it('nunca deja un carácter que crearía carpetas dentro del zip', () => {
    const nombre = nombrePdfPresupuesto(presupuesto('2026-006', 'a/b\\c:d*e?f"g<h>i|j'));
    expect(nombre).toBe('2026-006 - a-b-c-d-e-f-g-h-i-j.pdf');
    expect(nombre).not.toMatch(/[/\\:*?"<>|]/);
  });

  it('dos presupuestos del mismo cliente no comparten nombre', () => {
    const uno = nombrePdfPresupuesto(presupuesto('2026-001', 'Estudio García'));
    const otro = nombrePdfPresupuesto(presupuesto('2026-002', 'Estudio García'));
    expect(uno).not.toBe(otro);
  });
});

describe('nombre del archivo zip', () => {
  it('lleva la fecha de la exportación', () => {
    expect(nombreArchivoZip('2026-03-15')).toBe('presupuestospro-copia-2026-03-15.zip');
  });

  it('sin fecha explícita usa la de hoy, en formato AAAA-MM-DD', () => {
    expect(nombreArchivoZip()).toMatch(/^presupuestospro-copia-\d{4}-\d{2}-\d{2}\.zip$/);
  });
});
