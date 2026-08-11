import { describe, expect, it } from 'vitest';
import { faltantesParaPdf, validarLinea } from './validacion';
import { PERFIL_VACIO, type Perfil, type Presupuesto } from './tipos';

const perfilCompleto: Perfil = { ...PERFIL_VACIO, nombre: 'Ana Ruiz', nif: '12345678Z' };

function presupuesto(cambios: Partial<Presupuesto> = {}): Presupuesto {
  return {
    id: 'p1',
    numero: '2026-001',
    fechaEmision: '2026-08-05',
    cliente: { nombre: 'Estudio Norte S.L.', tipo: 'empresa', nif: 'B12345678', direccion: '' },
    lineas: [{ id: 'l1', descripcion: 'Diseño web', cantidad: 1, precioUnitarioCents: 150000 }],
    tipoIva: 21,
    irpfAplica: true,
    irpfTipo: 15,
    ...cambios,
  };
}

describe('faltantesParaPdf', () => {
  it('no falta nada cuando todo está relleno', () => {
    expect(faltantesParaPdf(perfilCompleto, presupuesto())).toEqual([]);
  });

  it('reclama el nombre y el NIF del freelancer', () => {
    expect(faltantesParaPdf(PERFIL_VACIO, presupuesto())).toEqual([
      'Falta tu nombre en el perfil',
      'Falta tu NIF en el perfil',
    ]);
  });

  it('reclama el nombre del cliente', () => {
    const sinNombre = presupuesto({
      cliente: { nombre: '  ', tipo: 'particular', nif: '', direccion: '' },
    });
    expect(faltantesParaPdf(perfilCompleto, sinNombre)).toContain('Falta el nombre del cliente');
  });

  it('exige el NIF del cliente cuando es empresa o autónomo', () => {
    const sinNif = presupuesto({
      cliente: { nombre: 'Estudio Norte S.L.', tipo: 'empresa', nif: '', direccion: '' },
    });
    expect(faltantesParaPdf(perfilCompleto, sinNif)).toContain('Falta el NIF del cliente');
  });

  it('no exige el NIF a un particular', () => {
    const particular = presupuesto({
      cliente: { nombre: 'Ana Pérez', tipo: 'particular', nif: '', direccion: '' },
    });
    expect(faltantesParaPdf(perfilCompleto, particular)).toEqual([]);
  });

  it('exige al menos una línea', () => {
    expect(faltantesParaPdf(perfilCompleto, presupuesto({ lineas: [] }))).toContain(
      'Añade al menos una línea al presupuesto',
    );
  });
});

describe('validarLinea', () => {
  it('acepta una línea correcta', () => {
    expect(validarLinea({ descripcion: 'Diseño', cantidad: 1.5, precioUnitarioCents: 6000 })).toBeNull();
  });

  it('acepta precio cero', () => {
    expect(validarLinea({ descripcion: 'Colaboración', cantidad: 1, precioUnitarioCents: 0 })).toBeNull();
  });

  it('rechaza la descripción vacía', () => {
    expect(validarLinea({ descripcion: '   ', cantidad: 1, precioUnitarioCents: 100 })).toBe(
      'La descripción no puede estar vacía',
    );
  });

  it('rechaza cantidades de cero o negativas', () => {
    expect(validarLinea({ descripcion: 'Diseño', cantidad: 0, precioUnitarioCents: 100 })).toBe(
      'La cantidad debe ser mayor que cero',
    );
    expect(validarLinea({ descripcion: 'Diseño', cantidad: -1, precioUnitarioCents: 100 })).toBe(
      'La cantidad debe ser mayor que cero',
    );
  });

  it('rechaza precios negativos', () => {
    expect(validarLinea({ descripcion: 'Diseño', cantidad: 1, precioUnitarioCents: -1 })).toBe(
      'El precio no puede ser negativo',
    );
  });
});
