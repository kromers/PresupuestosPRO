import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ProveedorAlmacen } from '../almacen/AlmacenContexto';
import { CLIENTE_VACIO, PERFIL_VACIO, type EstadoApp } from '../dominio/tipos';
import { ListaPresupuestos } from './ListaPresupuestos';

const { construirZip, descargarZip } = vi.hoisted(() => ({
  construirZip: vi.fn(),
  descargarZip: vi.fn(),
}));

vi.mock('../almacen/exportarZip', async (importarReal) => {
  const real = await importarReal<typeof import('../almacen/exportarZip')>();
  return { ...real, construirZip, descargarZip };
});

const conPresupuestos: EstadoApp = {
  perfil: { ...PERFIL_VACIO, nombre: 'Ana Ruiz', nif: '12345678Z' },
  catalogo: [],
  presupuestos: [
    {
      id: 'p1',
      numero: '2026-001',
      fechaEmision: '2026-03-01',
      cliente: { ...CLIENTE_VACIO, nombre: 'Estudio García' },
      lineas: [{ id: 'l1', descripcion: 'Diseño web', cantidad: 1, precioUnitarioCents: 150000 }],
      tipoIva: 21,
      irpfAplica: true,
      irpfTipo: 15,
    },
  ],
  contadores: { '2026': 1 },
};

function abrirLista(estado?: EstadoApp) {
  if (estado) localStorage.setItem('presupuestospro.v1.datos', JSON.stringify(estado));

  const usuario = userEvent.setup();
  render(
    <ProveedorAlmacen>
      <MemoryRouter>
        <ListaPresupuestos />
      </MemoryRouter>
    </ProveedorAlmacen>,
  );
  return usuario;
}

const botonExportar = () => screen.getByRole('button', { name: /exportar todo/i });

beforeEach(() => {
  construirZip.mockReset();
  descargarZip.mockReset();
});

describe('mientras prepara la copia', () => {
  it('enseña el contador avanzando con el total', async () => {
    let avisar: ((hechos: number, total: number) => void) | undefined;
    construirZip.mockImplementation(
      ({ onProgreso }: { onProgreso?: (hechos: number, total: number) => void }) => {
        avisar = onProgreso;
        return new Promise(() => {});
      },
    );
    const usuario = abrirLista(conPresupuestos);

    await usuario.click(botonExportar());
    // El módulo entra por importación dinámica: hasta que no resuelve, la
    // pantalla todavía no ha entregado su onProgreso.
    await waitFor(() => expect(construirZip).toHaveBeenCalled());

    act(() => avisar?.(1, 50));
    expect(await screen.findByText(/preparando la copia… 1 de 50/i)).toBeInTheDocument();

    act(() => avisar?.(12, 50));
    expect(await screen.findByText(/preparando la copia… 12 de 50/i)).toBeInTheDocument();
  });

  it('no admite una segunda exportación: el botón queda deshabilitado', async () => {
    construirZip.mockImplementation(() => new Promise(() => {}));
    const usuario = abrirLista(conPresupuestos);

    await usuario.click(botonExportar());

    expect(botonExportar()).toBeDisabled();
    await waitFor(() => expect(construirZip).toHaveBeenCalled());

    await usuario.click(botonExportar());
    expect(construirZip).toHaveBeenCalledTimes(1);
    expect(descargarZip).not.toHaveBeenCalled();
  });

  it('el contador desaparece y el botón vuelve cuando termina', async () => {
    construirZip.mockResolvedValue({
      nombreArchivo: 'presupuestospro-copia-2026-03-15.zip',
      bytes: new Uint8Array([1, 2, 3]),
      fallidos: [],
    });
    const usuario = abrirLista(conPresupuestos);

    await usuario.click(botonExportar());

    expect(screen.queryByText(/preparando la copia/i)).not.toBeInTheDocument();
    expect(botonExportar()).toBeEnabled();
    expect(descargarZip).toHaveBeenCalledTimes(1);
  });
});

describe('cuando todavía no hay nada que guardar', () => {
  // Una copia vacía es peor que no tener copia: da una falsa sensación de
  // seguridad. Aquí lo que importa es que la carpeta de descargas siga igual.
  it('avisa en pantalla y no descarga ningún archivo', async () => {
    const { SinPresupuestos } = await import('../almacen/exportarZip');
    construirZip.mockRejectedValue(new SinPresupuestos());
    const usuario = abrirLista();

    await usuario.click(botonExportar());

    const aviso = await screen.findByRole('alert');
    expect(aviso).toHaveTextContent(/todavía no tienes presupuestos que exportar/i);
    expect(descargarZip).not.toHaveBeenCalled();
  });

  it('no lo confunde con una avería: no habla de reintentar', async () => {
    const { SinPresupuestos } = await import('../almacen/exportarZip');
    construirZip.mockRejectedValue(new SinPresupuestos());
    const usuario = abrirLista();

    await usuario.click(botonExportar());

    expect(await screen.findByRole('alert')).not.toHaveTextContent(
      /no se ha podido preparar la copia/i,
    );
  });

  it('el aviso desaparece en cuanto se vuelve a exportar con presupuestos', async () => {
    const { SinPresupuestos } = await import('../almacen/exportarZip');
    construirZip.mockRejectedValue(new SinPresupuestos());
    const usuario = abrirLista(conPresupuestos);

    await usuario.click(botonExportar());
    expect(await screen.findByRole('alert')).toBeInTheDocument();

    construirZip.mockResolvedValue({
      nombreArchivo: 'presupuestospro-copia-2026-03-15.zip',
      bytes: new Uint8Array([1, 2, 3]),
      fallidos: [],
    });
    await usuario.click(botonExportar());

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(descargarZip).toHaveBeenCalledTimes(1);
  });
});

describe('cuando la exportación se rompe del todo', () => {
  it('lo explica en español, no descarga nada y devuelve el botón a su sitio', async () => {
    construirZip.mockRejectedValue(new Error('zipSync: RangeError at offset 0x1f'));
    const usuario = abrirLista(conPresupuestos);

    await usuario.click(botonExportar());

    const aviso = await screen.findByRole('alert');
    expect(aviso).toHaveTextContent(/no se ha podido preparar la copia/i);
    // Nada de jerga: el freelancer no tiene por qué leer el error de fflate.
    expect(aviso).not.toHaveTextContent(/RangeError|zipSync|0x1f/);

    expect(descargarZip).not.toHaveBeenCalled();
    expect(botonExportar()).toBeEnabled();
  });

  it('deja los presupuestos como estaban', async () => {
    construirZip.mockRejectedValue(new Error('algo ha ido mal'));
    const usuario = abrirLista(conPresupuestos);

    await usuario.click(botonExportar());
    await screen.findByRole('alert');

    expect(screen.getByText('2026-001')).toBeInTheDocument();
    expect(screen.getByText('Estudio García')).toBeInTheDocument();
  });
});
