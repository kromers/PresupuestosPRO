import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ProveedorAlmacen } from '../almacen/AlmacenContexto';
import { Estructura, Rutas } from '../App';

function abrirAplicacion() {
  const usuario = userEvent.setup();
  render(
    <ProveedorAlmacen>
      {/* La raíz es ahora la página de inicio, así que las pruebas de flujo
          entran directamente por la lista. Cambia el punto de partida, no lo
          que comprueban. */}
      <MemoryRouter initialEntries={['/presupuestos']}>
        <Estructura>
          <Rutas />
        </Estructura>
      </MemoryRouter>
    </ProveedorAlmacen>,
  );
  return usuario;
}

/** Monta el ejemplo de referencia de la especificación en el editor. */
async function crearPresupuestoDeReferencia(usuario: ReturnType<typeof userEvent.setup>) {
  await usuario.click(screen.getByRole('button', { name: /crear mi primer presupuesto/i }));

  await usuario.type(screen.getByLabelText(/^nombre/i), 'Estudio Norte S.L.');
  await usuario.type(screen.getByLabelText(/^nif/i), 'B12345678');

  await usuario.click(screen.getByRole('button', { name: /añadir concepto/i }));
  await usuario.type(screen.getAllByLabelText(/descripción/i)[0], 'Diseño de página web');
  await usuario.type(screen.getAllByLabelText(/precio unitario/i)[0], '1500');

  await usuario.click(screen.getByRole('button', { name: /añadir concepto/i }));
  await usuario.type(screen.getAllByLabelText(/descripción/i)[1], 'Sesión de fotos de producto');
  await usuario.type(screen.getAllByLabelText(/precio unitario/i)[1], '500');
}

function filaTotal(etiqueta: RegExp): HTMLElement {
  const celda = screen.getByText(etiqueta);
  return celda.parentElement as HTMLElement;
}

describe('crear un presupuesto y ver los totales', () => {
  it('el ejemplo de referencia da 2.120,00 € en pantalla', async () => {
    const usuario = abrirAplicacion();
    await crearPresupuestoDeReferencia(usuario);

    await usuario.click(screen.getByRole('checkbox', { name: /aplicar retención de irpf/i }));

    expect(filaTotal(/base imponible/i)).toHaveTextContent('2.000,00 €');
    expect(filaTotal(/^iva \(21 %\)$/i)).toHaveTextContent('420,00 €');
    expect(filaTotal(/retención irpf/i)).toHaveTextContent('-300,00 €');
    expect(filaTotal(/total a pagar/i)).toHaveTextContent('2.120,00 €');
  });

  it('recalcula solo al cambiar la retención y el tipo de cliente', async () => {
    const usuario = abrirAplicacion();
    await crearPresupuestoDeReferencia(usuario);
    await usuario.click(screen.getByRole('checkbox', { name: /aplicar retención de irpf/i }));

    await usuario.selectOptions(screen.getByLabelText(/tipo de retención/i), '7');
    expect(filaTotal(/total a pagar/i)).toHaveTextContent('2.280,00 €');

    await usuario.click(screen.getByRole('radio', { name: /particular/i }));
    expect(screen.queryByText(/retención irpf/i)).not.toBeInTheDocument();
    expect(filaTotal(/total a pagar/i)).toHaveTextContent('2.420,00 €');
  });

  it('anuncia la exención cuando el IVA es del 0 %', async () => {
    const usuario = abrirAplicacion();
    await crearPresupuestoDeReferencia(usuario);

    await usuario.selectOptions(screen.getByLabelText(/tipo de iva/i), '0');
    expect(screen.getByText('Operación exenta de IVA')).toBeInTheDocument();
  });

  it('actualiza los totales al borrar una línea', async () => {
    const usuario = abrirAplicacion();
    await crearPresupuestoDeReferencia(usuario);

    await usuario.click(screen.getByRole('button', { name: /eliminar sesión de fotos/i }));
    expect(filaTotal(/base imponible/i)).toHaveTextContent('1.500,00 €');
  });
});

describe('descarga del PDF bloqueada por datos incompletos', () => {
  it('avisa de lo que falta y no genera nada', async () => {
    const usuario = abrirAplicacion();
    await crearPresupuestoDeReferencia(usuario);

    await usuario.click(screen.getByRole('button', { name: /descargar pdf/i }));

    const aviso = screen.getByRole('alert');
    expect(within(aviso).getByText('Falta tu nombre en el perfil')).toBeInTheDocument();
    expect(within(aviso).getByText('Falta tu NIF en el perfil')).toBeInTheDocument();
  });

  it('reclama el NIF del cliente cuando es empresa o autónomo', async () => {
    const usuario = abrirAplicacion();
    await usuario.click(screen.getByRole('button', { name: /crear mi primer presupuesto/i }));
    await usuario.type(screen.getByLabelText(/^nombre/i), 'Estudio Norte S.L.');
    await usuario.click(screen.getByRole('button', { name: /añadir concepto/i }));
    await usuario.type(screen.getAllByLabelText(/descripción/i)[0], 'Diseño');

    await usuario.click(screen.getByRole('button', { name: /descargar pdf/i }));

    expect(within(screen.getByRole('alert')).getByText('Falta el NIF del cliente')).toBeInTheDocument();
  });
});

describe('gestión de presupuestos', () => {
  it('duplicar conserva las líneas y consume un número nuevo', async () => {
    const usuario = abrirAplicacion();
    await crearPresupuestoDeReferencia(usuario);

    await usuario.click(screen.getByRole('link', { name: /mis presupuestos/i }));
    const numeroOriginal = screen.getByText(/^\d{4}-001$/).textContent;

    await usuario.click(screen.getByRole('button', { name: /duplicar/i }));

    expect(screen.getAllByLabelText(/descripción/i)).toHaveLength(2);
    expect(filaTotal(/base imponible/i)).toHaveTextContent('2.000,00 €');

    await usuario.click(screen.getByRole('link', { name: /mis presupuestos/i }));
    expect(screen.getByText(/^\d{4}-002$/)).toBeInTheDocument();
    expect(screen.getByText(numeroOriginal!)).toBeInTheDocument();
  });

  it('eliminar un presupuesto no reutiliza su número', async () => {
    const usuario = abrirAplicacion();
    vi.spyOn(window, 'confirm').mockReturnValue(true);

    await usuario.click(screen.getByRole('button', { name: /crear mi primer presupuesto/i }));
    await usuario.click(screen.getByRole('link', { name: /mis presupuestos/i }));
    await usuario.click(screen.getByRole('button', { name: /nuevo presupuesto/i }));
    await usuario.click(screen.getByRole('link', { name: /mis presupuestos/i }));

    await usuario.click(screen.getAllByRole('button', { name: /eliminar/i })[0]);
    await usuario.click(screen.getByRole('button', { name: /nuevo presupuesto/i }));
    await usuario.click(screen.getByRole('link', { name: /mis presupuestos/i }));

    expect(screen.getByText(/^\d{4}-003$/)).toBeInTheDocument();
    expect(screen.queryByText(/^\d{4}-002$/)).not.toBeInTheDocument();
  });
});

describe('el catálogo no ata a los presupuestos ya creados', () => {
  it('cambiar el precio de un servicio no altera un presupuesto existente', async () => {
    const usuario = abrirAplicacion();

    await usuario.click(screen.getByRole('link', { name: /catálogo/i }));
    await usuario.type(screen.getByLabelText(/nombre del servicio/i), 'Diseño de página web');
    await usuario.type(screen.getByLabelText(/precio por defecto/i), '1500');
    await usuario.click(screen.getByRole('button', { name: /añadir al catálogo/i }));

    await usuario.click(screen.getByRole('link', { name: 'Presupuestos' }));
    await usuario.click(screen.getByRole('button', { name: /crear mi primer presupuesto/i }));
    await usuario.selectOptions(screen.getByLabelText(/añadir desde el catálogo/i), [
      screen.getByRole('option', { name: /diseño de página web/i }),
    ]);

    expect(filaTotal(/base imponible/i)).toHaveTextContent('1.500,00 €');

    // Se sube el precio del catálogo: el presupuesto ya creado no se entera.
    await usuario.click(screen.getByRole('link', { name: /catálogo/i }));
    await usuario.click(screen.getByRole('button', { name: /editar/i }));
    const precio = screen.getByLabelText(/precio \(editando\)/i);
    await usuario.clear(precio);
    await usuario.type(precio, '9000');
    await usuario.click(screen.getByRole('button', { name: /listo/i }));

    await usuario.click(screen.getByRole('link', { name: 'Presupuestos' }));
    await usuario.click(screen.getByRole('button', { name: /abrir/i }));
    expect(filaTotal(/base imponible/i)).toHaveTextContent('1.500,00 €');
  });
});

describe('autocompletado de clientes', () => {
  it('ofrece un cliente anterior y rellena sus datos', async () => {
    const usuario = abrirAplicacion();
    await crearPresupuestoDeReferencia(usuario);

    await usuario.click(screen.getByRole('link', { name: /mis presupuestos/i }));
    await usuario.click(screen.getByRole('button', { name: /nuevo presupuesto/i }));

    await usuario.type(screen.getByLabelText(/^nombre/i), 'Estu');
    await usuario.click(screen.getByRole('button', { name: /estudio norte/i }));

    expect(screen.getByLabelText(/^nombre/i)).toHaveValue('Estudio Norte S.L.');
    expect(screen.getByLabelText(/^nif/i)).toHaveValue('B12345678');
  });
});

describe('persistencia', () => {
  it('lo escrito sobrevive sin pulsar ningún botón de guardar', async () => {
    const usuario = abrirAplicacion();
    await crearPresupuestoDeReferencia(usuario);

    // Se cierra la pestaña sin pulsar ningún botón de guardar: es el evento que
    // vuelca al disco lo que quedara pendiente del autoguardado.
    window.dispatchEvent(new Event('pagehide'));
    const guardado = JSON.parse(localStorage.getItem('presupuestospro.v1.datos') ?? '{}');

    expect(guardado.presupuestos).toHaveLength(1);
    expect(guardado.presupuestos[0].lineas).toHaveLength(2);
    expect(guardado.presupuestos[0].cliente.nombre).toBe('Estudio Norte S.L.');
  });
});
