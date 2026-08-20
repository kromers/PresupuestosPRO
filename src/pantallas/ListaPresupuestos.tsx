import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAlmacen } from '../almacen/AlmacenContexto';
import { descargarCopia, leerCopia } from '../almacen/copia';
import { Aviso } from '../componentes/Aviso';
import { Boton } from '../componentes/Boton';
import { DistintivoSituacion } from '../componentes/DistintivoSituacion';
import { EstadoVacio } from '../componentes/EstadoVacio';
import { Icono } from '../componentes/Icono';
import { calcularTotales } from '../dominio/calculo';
import { formatearEuros } from '../dominio/dinero';
import { formatearFecha } from '../dominio/fechas';

export function ListaPresupuestos() {
  const {
    estado,
    logo,
    crearPresupuesto,
    eliminarPresupuesto,
    duplicarPresupuesto,
    reemplazarTodo,
  } = useAlmacen();
  const navegar = useNavigate();
  const entradaArchivo = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [restaurado, setRestaurado] = useState(false);
  const [exportando, setExportando] = useState(false);
  const [fallidos, setFallidos] = useState<string[]>([]);
  const [sinPresupuestos, setSinPresupuestos] = useState(false);
  const [avance, setAvance] = useState<{ hechos: number; total: number } | null>(null);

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

  /**
   * Empaqueta todos los presupuestos en un zip y lo descarga.
   *
   * El módulo entra por importación dinámica porque arrastra jsPDF y fflate,
   * que juntos pesan más que la aplicación: con un import estático los
   * cargaría todo el mundo al abrir la lista, exporte o no.
   */
  const exportarTodo = async () => {
    setError(null);
    setRestaurado(false);
    setFallidos([]);
    setSinPresupuestos(false);
    setExportando(true);

    try {
      const { construirZip, descargarZip, SinPresupuestos } =
        await import('../almacen/exportarZip');

      try {
        const resultado = await construirZip({
          estado,
          logo,
          onProgreso: (hechos, total) => setAvance({ hechos, total }),
        });
        descargarZip(resultado);
        setFallidos(resultado.fallidos);
      } catch (fallo) {
        // No tener presupuestos no es una avería: no se pinta como un error.
        if (fallo instanceof SinPresupuestos) {
          setSinPresupuestos(true);
        } else {
          throw fallo;
        }
      }
    } catch {
      // Lo que haya fallado por dentro no le sirve de nada al freelancer.
      setError('No se ha podido preparar la copia. Vuelve a intentarlo dentro de un momento.');
    } finally {
      // Pase lo que pase, el botón vuelve y el contador se retira: la pantalla
      // no puede quedarse bloqueada por un error (FR-026a).
      setExportando(false);
      setAvance(null);
    }
  };

  // Los más recientes arriba: es lo que se busca al abrir la aplicación.
  const presupuestos = [...estado.presupuestos].reverse();

  return (
    <>
      <div className="barraAcciones">
        {/* Las cuatro acciones repartidas entre los tres niveles (FR-020). */}
        <Boton variante="principal" onClick={nuevo}>
          <Icono nombre="nuevo-presupuesto" />
          Nuevo presupuesto
        </Boton>
        <Boton
          onClick={() => void exportarTodo()}
          disabled={exportando}
          trabajando={avance && `Preparando la copia… ${avance.hechos} de ${avance.total}`}
        >
          <Icono nombre="exportar-zip" />
          Exportar todo (.zip)
        </Boton>
        <Boton onClick={() => entradaArchivo.current?.click()}>
          <Icono nombre="importar-copia" />
          Importar copia
        </Boton>
        <Boton variante="terciario" onClick={() => descargarCopia(estado, logo)}>
          <Icono nombre="exportar-copia" />
          Exportar copia de seguridad
        </Boton>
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
      {sinPresupuestos && (
        <Aviso
          tono="informacion"
          mensajes={[
            'Todavía no tienes presupuestos que exportar. Crea el primero y vuelve a pulsar el botón.',
          ]}
        />
      )}
      {fallidos.length > 0 && (
        <Aviso
          titulo="Tu copia está incompleta"
          mensajes={[
            `No se han podido incluir estos presupuestos: ${fallidos.join(', ')}. Sus datos sí están en el archivo de copia, pero su PDF no.`,
          ]}
        />
      )}
      {restaurado && (
        <Aviso
          tono="informacion"
          mensajes={['Copia restaurada. Tus datos vuelven a estar aquí.']}
        />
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
          {/* Cabecera de columnas: se distingue de las filas por su fondo, no
              solo por el peso (FR-015). Es decorativa —cada fila ya se explica
              sola— así que no la lee el lector de pantalla. En móvil no se
              muestra: las filas se apilan. */}
          <li className="listaPresupuestos__cabecera" aria-hidden="true">
            <span>Número</span>
            <span>Cliente</span>
            <span>Situación</span>
            <span>Total</span>
            <span />
          </li>
          {presupuestos.map((presupuesto) => {
            const totales = calcularTotales(presupuesto);
            return (
              /* Cinco hijos directos, uno por columna de la rejilla. */
              <li className="presupuestoFila" key={presupuesto.id}>
                <span className="presupuestoFila__numero">{presupuesto.numero}</span>
                <div className="presupuestoFila__datos">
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
                  <Boton onClick={() => navegar(`/presupuesto/${presupuesto.id}`)}>
                    <Icono nombre="abrir" />
                    Abrir
                  </Boton>
                  <Boton variante="terciario" onClick={() => duplicar(presupuesto.id)}>
                    <Icono nombre="duplicar" />
                    Duplicar
                  </Boton>
                  <Boton
                    variante="peligro"
                    onClick={() => eliminar(presupuesto.id, presupuesto.numero)}
                  >
                    <Icono nombre="eliminar" />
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
