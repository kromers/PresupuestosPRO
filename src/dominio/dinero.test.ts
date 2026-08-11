import { describe, expect, it } from 'vitest';
import {
  eurosACentimos,
  formatearCantidad,
  formatearEuros,
  formatearPorcentaje,
  parsearCantidad,
  parsearImporte,
  redondearMitadArriba,
} from './dinero';

describe('redondearMitadArriba', () => {
  it('redondea las mitades hacia arriba, no al par', () => {
    expect(redondearMitadArriba(0.5)).toBe(1);
    expect(redondearMitadArriba(1.5)).toBe(2);
    expect(redondearMitadArriba(2.5)).toBe(3);
    expect(redondearMitadArriba(2.4999)).toBe(2);
  });

  it('aleja del cero los importes negativos', () => {
    expect(redondearMitadArriba(-0.5)).toBe(-1);
    expect(redondearMitadArriba(-2.5)).toBe(-3);
  });

  it('absorbe el ruido de la coma flotante', () => {
    // 1,15 × 10000 llega como 11499,999999999998
    expect(redondearMitadArriba(1.15 * 10000)).toBe(11500);
    expect(redondearMitadArriba(0.1 * 3 * 100)).toBe(30);
  });
});

describe('eurosACentimos', () => {
  it('convierte sin perder céntimos', () => {
    expect(eurosACentimos(1500)).toBe(150000);
    expect(eurosACentimos(0.1)).toBe(10);
    expect(eurosACentimos(2000.005)).toBe(200001);
  });
});

describe('formatearEuros', () => {
  it('usa el formato español con dos decimales', () => {
    expect(formatearEuros(123456)).toBe('1.234,56 €');
    expect(formatearEuros(200000)).toBe('2.000,00 €');
    expect(formatearEuros(0)).toBe('0,00 €');
  });

  it('coloca el signo menos delante en los importes negativos', () => {
    expect(formatearEuros(-30000)).toBe('-300,00 €');
  });

  it('no deja espacios duros que rompan el PDF', () => {
    expect(formatearEuros(212000)).not.toMatch(/\u00a0/);
  });
});

describe('formatearCantidad y formatearPorcentaje', () => {
  it('omite los decimales innecesarios', () => {
    expect(formatearCantidad(1)).toBe('1');
    expect(formatearCantidad(1.5)).toBe('1,5');
    expect(formatearCantidad(2.25)).toBe('2,25');
  });

  it('escribe los porcentajes como en el contrato del PDF', () => {
    expect(formatearPorcentaje(21)).toBe('21 %');
    expect(formatearPorcentaje(0)).toBe('0 %');
  });
});

describe('parsearImporte', () => {
  it('acepta las formas que teclea una persona en España', () => {
    expect(parsearImporte('1500')).toBe(150000);
    expect(parsearImporte('1500,50')).toBe(150050);
    expect(parsearImporte('1.500,50')).toBe(150050);
    expect(parsearImporte('1.500')).toBe(150000);
    expect(parsearImporte('1500.50')).toBe(150050);
    expect(parsearImporte('1.234.567,89')).toBe(123456789);
    expect(parsearImporte(' 500 € ')).toBe(50000);
  });

  it('devuelve null cuando no hay número', () => {
    expect(parsearImporte('')).toBeNull();
    expect(parsearImporte('abc')).toBeNull();
  });
});

describe('parsearCantidad', () => {
  it('acepta coma y punto decimales', () => {
    expect(parsearCantidad('1')).toBe(1);
    expect(parsearCantidad('1,5')).toBe(1.5);
    expect(parsearCantidad('2.25')).toBe(2.25);
  });

  it('devuelve null cuando no hay número', () => {
    expect(parsearCantidad('')).toBeNull();
    expect(parsearCantidad('dos')).toBeNull();
  });
});
