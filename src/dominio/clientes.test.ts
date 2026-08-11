import { describe, expect, it } from 'vitest';
import { sugerenciasCliente } from './clientes';
import type { Cliente, Presupuesto } from './tipos';

function conCliente(id: string, fechaEmision: string, cliente: Partial<Cliente>): Presupuesto {
  return {
    id,
    numero: `2026-${id}`,
    fechaEmision,
    cliente: { nombre: '', tipo: 'empresa', nif: '', direccion: '', ...cliente },
    lineas: [],
    tipoIva: 21,
    irpfAplica: false,
    irpfTipo: 15,
  };
}

const presupuestos = [
  conCliente('001', '2026-01-10', { nombre: 'Estudio Norte S.L.', nif: 'B1', direccion: 'Vieja 1' }),
  conCliente('002', '2026-05-02', { nombre: 'Estudio Norte S.L.', nif: 'B1', direccion: 'Nueva 2' }),
  conCliente('003', '2026-06-01', { nombre: 'Ana Pérez', tipo: 'particular' }),
  conCliente('004', '2026-06-02', { nombre: '' }),
];

describe('sugerenciasCliente', () => {
  it('no sugiere nada mientras no se ha escrito nada', () => {
    expect(sugerenciasCliente(presupuestos, '')).toEqual([]);
    expect(sugerenciasCliente(presupuestos, '   ')).toEqual([]);
  });

  it('encuentra por el principio y por el medio del nombre', () => {
    expect(sugerenciasCliente(presupuestos, 'Estu')).toHaveLength(1);
    expect(sugerenciasCliente(presupuestos, 'norte')).toHaveLength(1);
  });

  it('ignora mayúsculas y acentos', () => {
    expect(sugerenciasCliente(presupuestos, 'perez')[0].nombre).toBe('Ana Pérez');
  });

  it('devuelve los datos del presupuesto más reciente de ese cliente', () => {
    expect(sugerenciasCliente(presupuestos, 'Estudio')[0].direccion).toBe('Nueva 2');
  });

  it('no repite el mismo cliente ni sugiere clientes sin nombre', () => {
    expect(sugerenciasCliente(presupuestos, 'e')).toHaveLength(2);
  });

  it('conserva el tipo de cliente', () => {
    expect(sugerenciasCliente(presupuestos, 'Ana')[0].tipo).toBe('particular');
  });
});
