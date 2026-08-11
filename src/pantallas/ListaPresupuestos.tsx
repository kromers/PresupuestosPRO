import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAlmacen } from '../almacen/AlmacenContexto';
import { descargarCopia, leerCopia } from '../almacen/copia';
import { Aviso } from '../componentes/Aviso';
import { Boton } from '../componentes/Boton';
import { DistintivoSituacion } from '../componentes/DistintivoSituacion';
import { EstadoVacio } from '../componentes/EstadoVacio';
import { calcularTotales } from '../dominio/calculo';
import { formatearEuros } from '../dominio/dinero';
import { formatearFecha } from '../dominio/fechas';

export function ListaPresupuestos() {
  const { estado, logo, crearPresupuesto, eliminarPresupuesto, duplicarPresupuesto, reemplazarTodo } =
    useAlmacen();
  const navegar = useNavigate();
  const entradaArchivo = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [restaurado, setRestaurado] = useState(false);

  const nuevo = () => {
    const presupuesto = crearPresupuesto();
    navegar(`/presupuesto/${presupuesto.id}`);
  };

  const duplicar = (id: string) => {
    const copia = duplicarPresupuesto(id);
    if (copia) navegar(`/presupuesto/${copia.id}`);
  };

  const eliminar = (id: string, numero: string) => {
    const confirmado = window.confirm(
      `¿Eliminar el presupuesto ${numero}? Su número no se reutilizará.`,
    );
    if (confirmado) eliminarPresupuesto(id);
  };

  const importar = async (archivo: File) => {
    setError(null);
    setRestaurado(false);

    const resultado = await leerCopia(archivo);
    if (!resultado.ok) {
      setError(resultado.error);
      return;
    }

    const hayDatos =
      estado.presupuestos.length > 0 || estado.catalogo.length > 0 || estado.perfil.nombre !== '';
    if (hayDatos) {
      const confirmado = window.confirm(
        'Esta copia reemplazará tu perfil, tu catálogo y todos tus presupuestos actuales. ¿Continuar?',
      );
      if (!confirmado) return;
    }

    reemplazarTodo(resultado.estado, resultado.logo);
    setRestaurado(true);
  };

  // Los más recientes arriba: es lo que se busca al abrir la aplicación.
  const presupuestos = [...estado.presupuestos].reverse();

  return (
    <>
      <div className="barraAcciones">
        <Boton variante="principal" onClick={nuevo}>
          Nuevo presupuesto
        </Boton>
        <Boton onClick={() => descargarCopia(estado, logo)}>Exportar copia de seguridad</Boton>
        <Boton onClick={() => entradaArchivo.current?.click()}>Importar copia</Boton>
        <input
          ref={entradaArchivo}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={(evento) => {
            const archivo = evento.target.files?.[0];
            if (archivo) void importar(archivo);
            evento.target.value = '';
          }}
        />
      </div>

      {error && <Aviso mensajes={[error]} />}
      {restaurado && (
        <Aviso tono="informacion" mensajes={['Copia restaurada. Tus datos vuelven a estar aquí.']} />
      )}

      <h1>Mis presupuestos</h1>

      {presupuestos.length === 0 ? (
        <EstadoVacio
          titulo="Aún no tienes presupuestos"
          explicacion="Aquí aparecerán todos los presupuestos que crees, con su número, su cliente y su total. Crea el primero y añade los conceptos que vayas a presupuestar: los impuestos se calculan solos."
          accion={
            <Boton variante="principal" onClick={nuevo}>
              Crear mi primer presupuesto
            </Boton>
          }
        />
      ) : (
        <ul className="listaPresupuestos">
          {presupuestos.map((presupuesto) => {
            const totales = calcularTotales(presupuesto);
            return (
              <li className="presupuestoFila" key={presupuesto.id}>
                <div className="presupuestoFila__datos">
                  <span className="presupuestoFila__numero">{presupuesto.numero}</span>{' '}
                  <span className="presupuestoFila__cliente">
                    {presupuesto.cliente.nombre || 'Sin cliente todavía'}
                  </span>
                  <span className="presupuestoFila__meta">
                    {formatearFecha(presupuesto.fechaEmision)}
                  </span>
                </div>
                <DistintivoSituacion presupuesto={presupuesto} />
                <div className="presupuestoFila__total">{formatearEuros(totales.totalCents)}</div>
                <div className="presupuestoFila__acciones">
                  <Boton onClick={() => navegar(`/presupuesto/${presupuesto.id}`)}>Abrir</Boton>
                  <Boton onClick={() => duplicar(presupuesto.id)}>Duplicar</Boton>
                  <Boton
                    variante="peligro"
                    onClick={() => eliminar(presupuesto.id, presupuesto.numero)}
                  >
                    Eliminar
                  </Boton>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
