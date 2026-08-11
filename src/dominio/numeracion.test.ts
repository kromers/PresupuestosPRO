import { describe, expect, it } from 'vitest';
import { formatearNumero, siguienteNumero } from './numeracion';

describe('formatearNumero', () => {
  it('usa el formato AAAA-NNN con tres dígitos', () => {
    expect(formatearNumero(2026, 1)).toBe('2026-001');
    expect(formatearNumero(2026, 14)).toBe('2026-014');
    expect(formatearNumero(2026, 137)).toBe('2026-137');
  });

  it('crece a cuatro dígitos si se superan los 999 al año', () => {
    expect(formatearNumero(2026, 1000)).toBe('2026-1000');
  });
});

describe('siguienteNumero', () => {
  it('empieza en 001 cuando el año no tiene ningún presupuesto', () => {
    const resultado = siguienteNumero({}, 2026);
    expect(resultado.numero).toBe('2026-001');
    expect(resultado.contadores).toEqual({ '2026': 1 });
  });

  it('continúa la serie dentro del mismo año', () => {
    const resultado = siguienteNumero({ '2026': 1 }, 2026);
    expect(resultado.numero).toBe('2026-002');
    expect(resultado.contadores).toEqual({ '2026': 2 });
  });

  it('reinicia el contador en un año nuevo sin tocar el anterior', () => {
    const resultado = siguienteNumero({ '2026': 14 }, 2027);
    expect(resultado.numero).toBe('2027-001');
    expect(resultado.contadores).toEqual({ '2026': 14, '2027': 1 });
  });

  it('no reutiliza el número de un presupuesto eliminado', () => {
    // Se crean el 001 y el 002, se elimina el 002 (el contador NO baja)
    // y el siguiente presupuesto debe ser el 003.
    let contadores: Record<string, number> = {};
    contadores = siguienteNumero(contadores, 2026).contadores;
    contadores = siguienteNumero(contadores, 2026).contadores;

    expect(siguienteNumero(contadores, 2026).numero).toBe('2026-003');
  });

  it('no modifica el objeto de contadores que recibe', () => {
    const originales = { '2026': 3 };
    siguienteNumero(originales, 2026);
    expect(originales).toEqual({ '2026': 3 });
  });
});
