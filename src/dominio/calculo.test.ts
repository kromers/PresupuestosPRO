import { describe, expect, it } from 'vitest';
import { calcularTotales, importeLineaCents } from './calculo';
import { formatearEuros } from './dinero';
import type { Presupuesto } from './tipos';

/** El ejemplo de referencia de la especificación: 1.500,00 € + 500,00 €. */
function presupuestoDeReferencia(cambios: Partial<Presupuesto> = {}): Presupuesto {
  return {
    id: 'p1',
    numero: '2026-001',
    fechaEmision: '2026-08-05',
    cliente: { nombre: 'Estudio Norte S.L.', tipo: 'empresa', nif: 'B12345678', direccion: '' },
    lineas: [
      { id: 'l1', descripcion: 'Diseño de página web', cantidad: 1, precioUnitarioCents: 150000 },
      {
        id: 'l2',
        descripcion: 'Sesión de fotos de producto',
        cantidad: 1,
        precioUnitarioCents: 50000,
      },
    ],
    tipoIva: 21,
    irpfAplica: true,
    irpfTipo: 15,
    ...cambios,
  };
}

describe('el ejemplo de referencia debe cuadrar al céntimo', () => {
  it('con retención del 15 % el total es 2.120,00 €', () => {
    const totales = calcularTotales(presupuestoDeReferencia());

    expect(totales.baseCents).toBe(200000);
    expect(totales.ivaCents).toBe(42000);
    expect(totales.irpfCents).toBe(30000);
    expect(totales.totalCents).toBe(212000);
    expect(formatearEuros(totales.totalCents)).toBe('2.120,00 €');
  });

  it('con retención del 7 % el total es 2.280,00 €', () => {
    const totales = calcularTotales(presupuestoDeReferencia({ irpfTipo: 7 }));

    expect(totales.irpfCents).toBe(14000);
    expect(formatearEuros(totales.totalCents)).toBe('2.280,00 €');
  });

  it('sin retención el total es 2.420,00 €', () => {
    const totales = calcularTotales(presupuestoDeReferencia({ irpfAplica: false }));

    expect(totales.irpfCents).toBe(0);
    expect(formatearEuros(totales.totalCents)).toBe('2.420,00 €');
  });
});

describe('manda el tipo de cliente', () => {
  it('no aplica retención a un particular aunque el presupuesto la tenga activada', () => {
    const totales = calcularTotales(
      presupuestoDeReferencia({
        cliente: { nombre: 'Ana Pérez', tipo: 'particular', nif: '', direccion: '' },
        irpfAplica: true,
        irpfTipo: 15,
      }),
    );

    expect(totales.aplicaIrpf).toBe(false);
    expect(totales.irpfCents).toBe(0);
    expect(formatearEuros(totales.totalCents)).toBe('2.420,00 €');
  });
});

describe('tipos de IVA', () => {
  it('calcula el 10 %', () => {
    const totales = calcularTotales(presupuestoDeReferencia({ tipoIva: 10 }));
    expect(totales.ivaCents).toBe(20000);
    expect(formatearEuros(totales.totalCents)).toBe('1.900,00 €');
  });

  it('calcula el 4 %', () => {
    const totales = calcularTotales(presupuestoDeReferencia({ tipoIva: 4 }));
    expect(totales.ivaCents).toBe(8000);
    expect(formatearEuros(totales.totalCents)).toBe('1.780,00 €');
  });

  it('deja el IVA a cero cuando la operación está exenta', () => {
    const totales = calcularTotales(presupuestoDeReferencia({ tipoIva: 0 }));
    expect(totales.ivaCents).toBe(0);
    expect(formatearEuros(totales.totalCents)).toBe('1.700,00 €');
  });
});

describe('importe de línea', () => {
  it('admite cantidades decimales', () => {
    expect(importeLineaCents({ id: 'l', descripcion: 'h', cantidad: 1.5, precioUnitarioCents: 6000 })).toBe(
      9000,
    );
  });

  it('redondea cada línea antes de sumar, no al final', () => {
    // 0,1 × 33,33 € = 3,333 € → 3,33 € por línea. Tres líneas suman 9,99 €.
    // Sumando sin redondear serían 9,999 € → 10,00 €, que es lo que NO queremos.
    const presupuesto = presupuestoDeReferencia({
      lineas: [1, 2, 3].map((n) => ({
        id: `l${n}`,
        descripcion: 'Consultoría',
        cantidad: 0.1,
        precioUnitarioCents: 3333,
      })),
      tipoIva: 0,
      irpfAplica: false,
    });

    expect(calcularTotales(presupuesto).baseCents).toBe(999);
  });
});

describe('casos límite', () => {
  it('un presupuesto sin líneas da todo a cero', () => {
    const totales = calcularTotales(presupuestoDeReferencia({ lineas: [] }));
    expect(totales).toMatchObject({ baseCents: 0, ivaCents: 0, irpfCents: 0, totalCents: 0 });
  });

  it('todas las líneas a 0,00 € dan un presupuesto válido de 0,00 €', () => {
    const presupuesto = presupuestoDeReferencia({
      lineas: [{ id: 'l1', descripcion: 'Colaboración', cantidad: 2, precioUnitarioCents: 0 }],
    });
    expect(formatearEuros(calcularTotales(presupuesto).totalCents)).toBe('0,00 €');
  });
});
