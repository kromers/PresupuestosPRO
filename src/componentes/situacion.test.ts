import { describe, expect, it } from 'vitest';
import { resumenActividad, situacionDe } from './situacion';
import { sumarDias } from '../dominio/fechas';
import { CLIENTE_VACIO, type Presupuesto } from '../dominio/tipos';

const HOY = '2026-06-15';

/** Presupuesto mínimo: solo importa su fecha de emisión. */
function presupuestoEmitidoEl(fechaEmision: string): Presupuesto {
  return {
    id: `p-${fechaEmision}`,
    numero: '2026-001',
    fechaEmision,
    cliente: CLIENTE_VACIO,
    lineas: [],
    tipoIva: 21,
    irpfAplica: false,
    irpfTipo: 15,
  };
}

/** Emitido de forma que caduque exactamente el día indicado. */
function caducaEl(fecha: string): Presupuesto {
  return presupuestoEmitidoEl(sumarDias(fecha, -30));
}

describe('situación de un presupuesto', () => {
  it('está vigente si su caducidad aún no ha llegado', () => {
    expect(situacionDe(caducaEl('2026-07-01'), HOY)).toBe('vigente');
  });

  it('está caducado si su caducidad ya pasó', () => {
    expect(situacionDe(caducaEl('2026-06-14'), HOY)).toBe('caducado');
  });

  it('sigue vigente el mismo día en que caduca', () => {
    // La frontera del día del FR-026a: «válido hasta» incluye ese día.
    expect(situacionDe(caducaEl(HOY), HOY)).toBe('vigente');
  });

  it('pasa a caducado al día siguiente de su caducidad', () => {
    const presupuesto = caducaEl(HOY);
    expect(situacionDe(presupuesto, HOY)).toBe('vigente');
    expect(situacionDe(presupuesto, sumarDias(HOY, 1))).toBe('caducado');
  });
});

describe('resumen de actividad', () => {
  it('reparte los presupuestos entre vigentes y caducados', () => {
    const presupuestos = [
      caducaEl('2026-07-01'),
      caducaEl('2026-06-20'),
      caducaEl('2026-06-14'),
      caducaEl('2026-05-01'),
      caducaEl('2026-06-30'),
    ];

    expect(resumenActividad(presupuestos, HOY)).toEqual({
      total: 5,
      vigentes: 3,
      caducados: 2,
    });
  });

  it('vigentes y caducados suman siempre el total', () => {
    const presupuestos = [
      caducaEl('2026-07-01'),
      caducaEl('2026-06-14'),
      caducaEl(HOY),
      caducaEl('2020-01-01'),
    ];

    const resumen = resumenActividad(presupuestos, HOY);
    expect(resumen.vigentes + resumen.caducados).toBe(resumen.total);
  });

  it('devuelve los tres recuentos a cero sin presupuestos, sin fallar', () => {
    expect(resumenActividad([], HOY)).toEqual({ total: 0, vigentes: 0, caducados: 0 });
  });

  it('devuelve cero vigentes cuando todos han caducado, sin omitir el recuento', () => {
    // FR-009b: la portada muestra «0 vigentes», no un hueco.
    const resumen = resumenActividad([caducaEl('2026-06-01'), caducaEl('2026-05-01')], HOY);
    expect(resumen).toEqual({ total: 2, vigentes: 0, caducados: 2 });
  });

  it('devuelve cero caducados cuando ninguno lo está', () => {
    const resumen = resumenActividad([caducaEl('2026-07-01'), caducaEl(HOY)], HOY);
    expect(resumen).toEqual({ total: 2, vigentes: 2, caducados: 0 });
  });
});
