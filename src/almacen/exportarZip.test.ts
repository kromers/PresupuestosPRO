import { unzipSync } from 'fflate';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { construirZip, SinPresupuestos } from './exportarZip';
import { validarCopia } from './copia';
import { CLIENTE_VACIO, PERFIL_VACIO, type EstadoApp, type Presupuesto } from '../dominio/tipos';

// Se hace fallar el PDF de un presupuesto concreto sin tocar el dibujo: el
// resto de la prueba sigue usando el generador de verdad, que en jsdom
// produce un PDF real (decisión D7).
const { numerosQueFallan } = vi.hoisted(() => ({ numerosQueFallan: new Set<string>() }));

vi.mock('../pdf/generarPdf', async (importarReal) => {
  const real = await importarReal<typeof import('../pdf/generarPdf')>();
  return {
    ...real,
    bytesPdf: vi.fn((entrada: Parameters<typeof real.bytesPdf>[0]) => {
      if (numerosQueFallan.has(entrada.presupuesto.numero)) {
        throw new Error('jsPDF se ha atragantado con este presupuesto');
      }
      return real.bytesPdf(entrada);
    }),
  };
});

const presupuesto = (numero: string, nombreCliente: string, extra: Partial<Presupuesto> = {}) => ({
  id: `id-${numero}`,
  numero,
  fechaEmision: '2026-03-01',
  cliente: { ...CLIENTE_VACIO, nombre: nombreCliente },
  lineas: [
    { id: `l-${numero}`, descripcion: 'Diseño web', cantidad: 1, precioUnitarioCents: 150000 },
  ],
  tipoIva: 21 as const,
  irpfAplica: true,
  irpfTipo: 15 as const,
  ...extra,
});

const estadoBase = (): EstadoApp => ({
  perfil: { ...PERFIL_VACIO, nombre: 'Ana Ruiz', nif: '12345678Z' },
  catalogo: [{ id: 's1', nombre: 'Diseño de página web', precioCents: 150000 }],
  presupuestos: [
    presupuesto('2026-001', 'Estudio García'),
    presupuesto('2026-002', 'Panadería Luis'),
    presupuesto('2026-003', 'Diseño/Web S.L.'),
  ],
  contadores: { '2026': 3 },
});

const logo = 'data:image/png;base64,AAAA';

const nombresDe = (bytes: Uint8Array) => Object.keys(unzipSync(bytes)).sort();

beforeEach(() => {
  numerosQueFallan.clear();
  // La fecha se congela a las 23:59:59 a propósito: el zip y el .json de
  // dentro no pueden acabar con fechas distintas por cruzar la medianoche.
  vi.useFakeTimers({ shouldAdvanceTime: true });
  vi.setSystemTime(new Date(2026, 2, 15, 23, 59, 59));
});

afterEach(() => {
  vi.useRealTimers();
});

describe('el paquete que se lleva el freelancer', () => {
  it('mete un PDF por presupuesto y un único archivo de datos, y nada más', async () => {
    const resultado = await construirZip({ estado: estadoBase(), logo });

    expect(resultado.nombreArchivo).toBe('presupuestospro-copia-2026-03-15.zip');
    expect(resultado.fallidos).toEqual([]);
    expect(nombresDe(resultado.bytes)).toEqual([
      '2026-001 - Estudio García.pdf',
      '2026-002 - Panadería Luis.pdf',
      '2026-003 - Diseño-Web S.L.pdf',
      'presupuestospro-copia-2026-03-15.json',
    ]);
  });

  it('los PDF del zip son PDF de verdad', async () => {
    const { bytes } = await construirZip({ estado: estadoBase(), logo });
    const entradas = unzipSync(bytes);
    const pdf = entradas['2026-001 - Estudio García.pdf'];

    expect(new TextDecoder().decode(pdf.slice(0, 5))).toBe('%PDF-');
    expect(pdf.length).toBeGreaterThan(500);
  });

  it('el zip es plano: ninguna entrada crea carpetas', async () => {
    const { bytes } = await construirZip({ estado: estadoBase(), logo });

    for (const nombre of Object.keys(unzipSync(bytes))) {
      expect(nombre).not.toMatch(/[/\\]/);
    }
  });
});

describe('el archivo de datos que va dentro', () => {
  it('es una copia restaurable, indistinguible de la que se descarga suelta', async () => {
    const estado = estadoBase();
    const { bytes } = await construirZip({ estado, logo });
    const json = unzipSync(bytes)['presupuestospro-copia-2026-03-15.json'];

    const resultado = validarCopia(JSON.parse(new TextDecoder().decode(json)));

    expect(resultado.ok).toBe(true);
    if (!resultado.ok) return;
    expect(resultado.estado).toEqual(estado);
    expect(resultado.logo).toBe(logo);
  });

  it('lleva la misma fecha que el nombre del zip, también a las 23:59:59', async () => {
    const { bytes, nombreArchivo } = await construirZip({ estado: estadoBase(), logo });
    const json = unzipSync(bytes)['presupuestospro-copia-2026-03-15.json'];
    const copia = JSON.parse(new TextDecoder().decode(json));

    expect(nombreArchivo).toBe('presupuestospro-copia-2026-03-15.zip');
    expect(copia.exportadoEl).toBe('2026-03-15');
  });
});

describe('exportar no cambia nada', () => {
  it('deja el estado y el almacén exactamente como estaban', async () => {
    const estado = estadoBase();
    const antes = JSON.parse(JSON.stringify(estado));
    localStorage.setItem('presupuestospro.v1.datos', JSON.stringify(estado));
    const almacenAntes = JSON.stringify(localStorage);

    await construirZip({ estado, logo });

    expect(estado).toEqual(antes);
    expect(JSON.stringify(localStorage)).toBe(almacenAntes);
  });
});

describe('cuando el PDF de un presupuesto falla', () => {
  it('entrega el zip con el resto y avisa por número, no por identificador', async () => {
    numerosQueFallan.add('2026-002');

    const resultado = await construirZip({ estado: estadoBase(), logo });

    expect(resultado.fallidos).toEqual(['2026-002']);
    expect(nombresDe(resultado.bytes)).toEqual([
      '2026-001 - Estudio García.pdf',
      '2026-003 - Diseño-Web S.L.pdf',
      'presupuestospro-copia-2026-03-15.json',
    ]);
  });

  it('el archivo de datos sigue completo: un PDF que falta no es un dato perdido', async () => {
    numerosQueFallan.add('2026-002');

    const { bytes } = await construirZip({ estado: estadoBase(), logo });
    const json = unzipSync(bytes)['presupuestospro-copia-2026-03-15.json'];
    const resultado = validarCopia(JSON.parse(new TextDecoder().decode(json)));

    expect(resultado.ok).toBe(true);
    if (!resultado.ok) return;
    expect(resultado.estado.presupuestos.map((p) => p.numero)).toEqual([
      '2026-001',
      '2026-002',
      '2026-003',
    ]);
  });
});

describe('cuando no hay nada que guardar', () => {
  // Un zip con solo el .json le haría creer al freelancer que tiene una copia
  // de sus presupuestos. Es el peor fallo posible de esta funcionalidad.
  it('no produce ningún archivo: rechaza con SinPresupuestos', async () => {
    const estado = { ...estadoBase(), presupuestos: [] };

    await expect(construirZip({ estado, logo })).rejects.toBeInstanceOf(SinPresupuestos);
  });
});

describe('el aviso de que está trabajando', () => {
  it('cuenta de 1 a N, una vez por presupuesto', async () => {
    const avances: [number, number][] = [];

    await construirZip({
      estado: estadoBase(),
      logo,
      onProgreso: (hechos, total) => avances.push([hechos, total]),
    });

    expect(avances).toEqual([
      [1, 3],
      [2, 3],
      [3, 3],
    ]);
  });

  // Si el contador se saltara los que fallan, el freelancer vería el número
  // detenerse y pensaría que la aplicación se ha colgado.
  it('sigue contando los presupuestos cuyo PDF falla', async () => {
    numerosQueFallan.add('2026-002');
    const avances: number[] = [];

    await construirZip({
      estado: estadoBase(),
      logo,
      onProgreso: (hechos) => avances.push(hechos),
    });

    expect(avances).toEqual([1, 2, 3]);
  });

  it('cede el hilo entre presupuestos, o el contador no llegaría a pintarse', async () => {
    const cesiones: number[] = [];
    const setTimeoutReal = globalThis.setTimeout;
    const espia = vi.spyOn(globalThis, 'setTimeout').mockImplementation(((
      fn: () => void,
      ms?: number,
    ) => {
      cesiones.push(ms ?? 0);
      return setTimeoutReal(fn, 0);
    }) as typeof setTimeout);

    await construirZip({ estado: estadoBase(), logo });
    espia.mockRestore();

    // Una cesión por presupuesto, y de duración cero: no se trata de esperar,
    // sino de darle al navegador el hueco para repintar (decisión D4).
    expect(cesiones.filter((ms) => ms === 0).length).toBeGreaterThanOrEqual(3);
  });
});

describe('la copia recoge lo que hay, no solo lo que está terminado', () => {
  it('incluye el presupuesto sin líneas, el caducado y los dos del mismo cliente', async () => {
    const estado: EstadoApp = {
      ...estadoBase(),
      presupuestos: [
        presupuesto('2026-001', 'Estudio García', { lineas: [] }),
        presupuesto('2026-002', 'Panadería Luis', { fechaEmision: '2024-01-10' }),
        presupuesto('2026-003', 'Estudio García'),
        presupuesto('2026-004', ''),
      ],
    };

    const { bytes, fallidos } = await construirZip({ estado, logo });

    expect(fallidos).toEqual([]);
    expect(nombresDe(bytes)).toEqual([
      '2026-001 - Estudio García.pdf',
      '2026-002 - Panadería Luis.pdf',
      '2026-003 - Estudio García.pdf',
      '2026-004 - Sin cliente todavía.pdf',
      'presupuestospro-copia-2026-03-15.json',
    ]);
  });
});
