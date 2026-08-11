import { describe, expect, it } from 'vitest';
import { construirCopia, nombreArchivoCopia, validarCopia } from './copia';
import { siguienteNumero } from '../dominio/numeracion';
import { PERFIL_VACIO, type EstadoApp } from '../dominio/tipos';

const estado: EstadoApp = {
  perfil: { ...PERFIL_VACIO, nombre: 'Ana Ruiz', nif: '12345678Z', irpfAplica: true, irpfTipo: 7 },
  catalogo: [{ id: 's1', nombre: 'Diseño de página web', precioCents: 150000 }],
  presupuestos: [
    {
      id: 'p1',
      numero: '2026-014',
      fechaEmision: '2026-08-05',
      cliente: { nombre: 'Estudio Norte S.L.', tipo: 'empresa', nif: 'B1', direccion: '' },
      lineas: [{ id: 'l1', descripcion: 'Diseño web', cantidad: 1, precioUnitarioCents: 150000 }],
      tipoIva: 21,
      irpfAplica: true,
      irpfTipo: 15,
    },
  ],
  contadores: { '2026': 14 },
};

const logo = 'data:image/png;base64,AAAA';

describe('ida y vuelta de la copia de seguridad', () => {
  it('restaura exactamente los mismos datos', () => {
    const copia = JSON.parse(JSON.stringify(construirCopia(estado, logo)));
    const resultado = validarCopia(copia);

    expect(resultado.ok).toBe(true);
    if (!resultado.ok) return;
    expect(resultado.estado).toEqual(estado);
    expect(resultado.logo).toBe(logo);
  });

  it('conserva la numeración: el siguiente presupuesto continúa donde se dejó', () => {
    const resultado = validarCopia(JSON.parse(JSON.stringify(construirCopia(estado, logo))));
    expect(resultado.ok).toBe(true);
    if (!resultado.ok) return;

    expect(siguienteNumero(resultado.estado.contadores, 2026).numero).toBe('2026-015');
  });

  it('funciona sin logo', () => {
    const resultado = validarCopia(JSON.parse(JSON.stringify(construirCopia(estado, ''))));
    expect(resultado.ok).toBe(true);
    if (!resultado.ok) return;
    expect(resultado.logo).toBe('');
  });
});

describe('archivos que no valen', () => {
  it('rechaza un archivo de otra aplicación', () => {
    const resultado = validarCopia({ algo: 'otra cosa' });
    expect(resultado).toEqual({
      ok: false,
      error: 'Este archivo no es una copia de PresupuestosPro.',
    });
  });

  it('rechaza una copia de una versión futura', () => {
    const resultado = validarCopia({ ...construirCopia(estado, ''), version: 99 });
    expect(resultado.ok).toBe(false);
  });

  it('rechaza una copia incompleta', () => {
    const copia = construirCopia(estado, '');
    const resultado = validarCopia({ ...copia, datos: { perfil: PERFIL_VACIO } });
    expect(resultado).toEqual({
      ok: false,
      error: 'Esta copia está incompleta y no se puede restaurar.',
    });
  });

  it('rechaza cualquier cosa que no sea un objeto', () => {
    expect(validarCopia(null).ok).toBe(false);
    expect(validarCopia('texto').ok).toBe(false);
  });
});

describe('nombre del archivo', () => {
  it('lleva la fecha de la exportación', () => {
    expect(nombreArchivoCopia('2026-08-05')).toBe('presupuestospro-copia-2026-08-05.json');
  });
});
