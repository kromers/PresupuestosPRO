import { describe, expect, it } from 'vitest';
import { anioDe, fechaCaducidad, formatearFecha, hoyIso, sumarDias } from './fechas';

describe('fechaCaducidad', () => {
  it('suma 30 días naturales', () => {
    expect(fechaCaducidad('2026-08-05')).toBe('2026-09-04');
  });

  it('cruza el cambio de mes', () => {
    expect(fechaCaducidad('2026-01-15')).toBe('2026-02-14');
  });

  it('cruza el cambio de año', () => {
    expect(fechaCaducidad('2026-12-20')).toBe('2027-01-19');
  });

  it('respeta el 29 de febrero de los años bisiestos', () => {
    expect(fechaCaducidad('2028-02-01')).toBe('2028-03-02');
    expect(fechaCaducidad('2027-02-01')).toBe('2027-03-03');
  });
});

describe('sumarDias', () => {
  it('también resta cuando el número es negativo', () => {
    expect(sumarDias('2026-03-01', -1)).toBe('2026-02-28');
  });
});

describe('formatearFecha', () => {
  it('muestra DD/MM/AAAA', () => {
    expect(formatearFecha('2026-09-04')).toBe('04/09/2026');
    expect(formatearFecha('2026-01-01')).toBe('01/01/2026');
  });
});

describe('hoyIso', () => {
  it('devuelve una fecha con el formato guardable', () => {
    expect(hoyIso()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe('anioDe', () => {
  it('extrae el año natural', () => {
    expect(anioDe('2026-08-05')).toBe(2026);
  });
});
