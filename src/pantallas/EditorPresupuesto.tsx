import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAlmacen } from '../almacen/AlmacenContexto';
import { Aviso } from '../componentes/Aviso';
import { Boton } from '../componentes/Boton';
import { Icono } from '../componentes/Icono';
import { DistintivoSituacion } from '../componentes/DistintivoSituacion';
import { CampoCantidad, CampoImporte } from '../componentes/CampoImporte';
import { CampoTexto } from '../componentes/CampoTexto';
import { calcularTotales, importeLineaCents } from '../dominio/calculo';
import { sugerenciasCliente } from '../dominio/clientes';
import { formatearEuros, formatearPorcentaje } from '../dominio/dinero';
import { fechaCaducidad, formatearFecha } from '../dominio/fechas';
import { nuevoId } from '../dominio/id';
import {
  TIPOS_IRPF,
  TIPOS_IVA,
  type Cliente,
  type Linea,
  type Presupuesto,
  type TipoIrpf,
  type TipoIva,
} from '../dominio/tipos';
import { faltantesParaPdf, validarLinea } from '../dominio/validacion';

export function EditorPresupuesto() {
  const { id } = useParams();
  const { estado, logo, actualizarPresupuesto } = useAlmacen();
  // Se guarda de QUÉ línea es el error, no solo el texto: es lo que permite
  // pintarlo bajo su campo en lugar de como un bloque suelto (FR-029d).
  const [errorLinea, setErrorLinea] = useState<{ id: string; mensaje: string } | null>(null);
  const [faltantes, setFaltantes] = useState<string[]>([]);
  const [generando, setGenerando] = useState(false);

  const presupuesto = estado.presupuestos.find((p) => p.id === id);

  const totales = useMemo(() => (presupuesto ? calcularTotales(presupuesto) : null), [presupuesto]);

  if (!presupuesto || !totales) {
    return (
      <div className="tarjeta">
        <h1>Presupuesto no encontrado</h1>
        <p className="textoSecundario medida">Puede que lo hayas eliminado.</p>
        <Link to="/presupuestos">Volver a mis presupuestos</Link>
      </div>
    );
  }

  const cambiarCliente = (cambios: Partial<Cliente>) =>
    actualizarPresupuesto(presupuesto.id, { cliente: { ...presupuesto.cliente, ...cambios } });

  const cambiarLineas = (lineas: Linea[]) => actualizarPresupuesto(presupuesto.id, { lineas });

  const anadirLinea = (linea?: Partial<Linea>) => {
    cambiarLineas([
      ...presupuesto.lineas,
      {
        id: nuevoId(),
        descripcion: '',
        cantidad: 1,
        precioUnitarioCents: 0,
        ...linea,
      },
    ]);
    setErrorLinea(null);
  };

  const cambiarLinea = (idLinea: string, cambios: Partial<Linea>) => {
    const actualizadas = presupuesto.lineas.map((linea) =>
      linea.id === idLinea ? { ...linea, ...cambios } : linea,
    );
    cambiarLineas(actualizadas);

    const tocada = actualizadas.find((linea) => linea.id === idLinea);
    const mensaje = tocada ? validarLinea(tocada) : null;
    setErrorLinea(mensaje ? { id: idLinea, mensaje } : null);
  };

  const eliminarLinea = (idLinea: string) => {
    cambiarLineas(presupuesto.lineas.filter((linea) => linea.id !== idLinea));
    setErrorLinea(null);
  };

  const descargarPdf = async () => {
    const pendientes = faltantesParaPdf(estado.perfil, presupuesto);
    setFaltantes(pendientes);
    if (pendientes.length > 0) return;

    setGenerando(true);
    try {
      // Carga diferida: la librería del PDF pesa más que el resto de la
      // aplicación y solo hace falta en este momento.
      const { generarPdf } = await import('../pdf/generarPdf');
      await generarPdf({ presupuesto, perfil: estado.perfil, logo });
    } finally {
      setGenerando(false);
    }
  };

  return (
    <>
      <div className="barraAcciones">
        <Link to="/presupuestos" className="boton boton--plano">
          ← Mis presupuestos
        </Link>
      </div>

      <div className="tarjeta">
        <div className="fichaPresupuesto__titulo">
          <h1>Presupuesto {presupuesto.numero}</h1>
          <DistintivoSituacion presupuesto={presupuesto} />
        </div>
        <p className="textoSecundario medida">
          Fecha de emisión: {formatearFecha(presupuesto.fechaEmision)} · Válido hasta:{' '}
          {formatearFecha(fechaCaducidad(presupuesto.fechaEmision))}
        </p>
      </div>

      <DatosCliente
        cliente={presupuesto.cliente}
        presupuestos={estado.presupuestos}
        idActual={presupuesto.id}
        onCambio={cambiarCliente}
      />

      <div className="tarjeta">
        <h2 className="tarjeta__titulo">Conceptos</h2>

        {presupuesto.lineas.length === 0 ? (
          <p className="textoSecundario medida">
            Todavía no hay ningún concepto. Añade el primero para ver los totales.
          </p>
        ) : (
          <>
            <div className="lineas__cabecera" aria-hidden="true">
              <span>Descripción</span>
              <span>Cantidad</span>
              <span>Precio</span>
              <span>Importe</span>
              <span />
            </div>
            <div className="lineas">
              {presupuesto.lineas.map((linea) => {
                // El error de una línea se pinta bajo el campo que lo provoca:
                // la descripción si falta, la cantidad si no es válida.
                const error = errorLinea?.id === linea.id ? errorLinea.mensaje : null;
                const esDeCantidad = error?.startsWith('La cantidad') ?? false;

                return (
                  <div className="linea" key={linea.id}>
                    <CampoTexto
                      etiqueta="Descripción"
                      valor={linea.descripcion}
                      error={esDeCantidad ? null : error}
                      onCambio={(descripcion) => cambiarLinea(linea.id, { descripcion })}
                    />
                    <CampoCantidad
                      etiqueta="Cantidad"
                      valor={linea.cantidad}
                      error={esDeCantidad ? error : null}
                      onCambio={(cantidad) => cambiarLinea(linea.id, { cantidad })}
                    />
                    <CampoImporte
                      etiqueta="Precio unitario"
                      valorCents={linea.precioUnitarioCents}
                      onCambio={(precioUnitarioCents) =>
                        cambiarLinea(linea.id, { precioUnitarioCents })
                      }
                    />
                    <div className="linea__importe">{formatearEuros(importeLineaCents(linea))}</div>
                    <div className="linea__acciones">
                      <Boton
                        variante="peligro"
                        onClick={() => eliminarLinea(linea.id)}
                        aria-label={`Eliminar ${linea.descripcion || 'la línea'}`}
                      >
                        <Icono nombre="eliminar" />
                        Borrar
                      </Boton>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        <div className="barraAcciones" style={{ marginTop: 'var(--espacio-4)' }}>
          <Boton onClick={() => anadirLinea()}>
            <Icono nombre="anadir-linea" />
            Añadir concepto
          </Boton>
          {estado.catalogo.length > 0 && (
            <AnadirDesdeCatalogo
              catalogo={estado.catalogo}
              onElegir={(servicio) =>
                anadirLinea({
                  descripcion: servicio.nombre,
                  precioUnitarioCents: servicio.precioCents,
                })
              }
            />
          )}
        </div>
      </div>

      <Impuestos
        presupuesto={presupuesto}
        onCambio={(cambios) => actualizarPresupuesto(presupuesto.id, cambios)}
      />

      <div className="tarjeta">
        <h2 className="tarjeta__titulo">Totales</h2>
        <div className="totales">
          <div className="totales__fila">
            <span>Base imponible</span>
            <span>{formatearEuros(totales.baseCents)}</span>
          </div>
          <div className="totales__fila">
            <span>IVA ({formatearPorcentaje(presupuesto.tipoIva)})</span>
            <span>{formatearEuros(totales.ivaCents)}</span>
          </div>
          {totales.aplicaIrpf && (
            <div className="totales__fila">
              <span>Retención IRPF (-{formatearPorcentaje(presupuesto.irpfTipo)})</span>
              <span>{formatearEuros(-totales.irpfCents)}</span>
            </div>
          )}
          <div className="totales__fila totales__fila--total">
            <span>TOTAL A PAGAR</span>
            <span>{formatearEuros(totales.totalCents)}</span>
          </div>
          {presupuesto.tipoIva === 0 && <p className="totales__exento">Operación exenta de IVA</p>}
        </div>
      </div>

      {faltantes.length > 0 && (
        <Aviso titulo="No se puede generar el PDF todavía:" mensajes={faltantes} />
      )}

      <div className="barraAcciones barraAcciones--fin">
        <Boton
          variante="principal"
          onClick={descargarPdf}
          trabajando={generando ? 'Generando…' : null}
        >
          <Icono nombre="descargar-pdf" />
          Descargar PDF
        </Boton>
      </div>
    </>
  );
}

function DatosCliente({
  cliente,
  presupuestos,
  idActual,
  onCambio,
}: {
  cliente: Cliente;
  presupuestos: Presupuesto[];
  idActual: string;
  onCambio: (cambios: Partial<Cliente>) => void;
}) {
  const [sugerenciasVisibles, setSugerenciasVisibles] = useState(false);

  const anteriores = useMemo(
    () => presupuestos.filter((p) => p.id !== idActual),
    [presupuestos, idActual],
  );

  const sugerencias = useMemo(
    () => (sugerenciasVisibles ? sugerenciasCliente(anteriores, cliente.nombre) : []),
    [anteriores, cliente.nombre, sugerenciasVisibles],
  );

  return (
    <div className="tarjeta">
      <h2 className="tarjeta__titulo">Cliente</h2>

      <div className="sugerencias">
        <CampoTexto
          etiqueta="Nombre"
          obligatorio
          valor={cliente.nombre}
          onCambio={(nombre) => {
            onCambio({ nombre });
            setSugerenciasVisibles(true);
          }}
        />
        {sugerencias.length > 0 && (
          <ul className="sugerencias__lista">
            {sugerencias.map((sugerido) => (
              <li key={sugerido.nombre}>
                <button
                  type="button"
                  className="sugerencias__opcion"
                  onClick={() => {
                    onCambio({ ...sugerido });
                    setSugerenciasVisibles(false);
                  }}
                >
                  {sugerido.nombre}
                  {sugerido.nif && <span className="textoSecundario"> · {sugerido.nif}</span>}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <fieldset className="campo" style={{ border: 0, padding: 0, margin: '0 0 12px' }}>
        <legend className="campo__etiqueta">Tipo de cliente</legend>
        <div className="opciones">
          <label className="opcion">
            <input
              type="radio"
              name="tipoCliente"
              checked={cliente.tipo === 'empresa'}
              onChange={() => onCambio({ tipo: 'empresa' })}
            />
            Empresa o autónomo
          </label>
          <label className="opcion">
            <input
              type="radio"
              name="tipoCliente"
              checked={cliente.tipo === 'particular'}
              onChange={() => onCambio({ tipo: 'particular' })}
            />
            Particular
          </label>
        </div>
      </fieldset>

      <div className="rejilla rejilla--dos">
        <CampoTexto
          etiqueta="NIF"
          valor={cliente.nif}
          obligatorio={cliente.tipo === 'empresa'}
          ayuda={
            cliente.tipo === 'particular'
              ? 'Opcional para particulares'
              : 'Necesario para generar el PDF'
          }
          onCambio={(nif) => onCambio({ nif })}
        />
        <CampoTexto
          etiqueta="Dirección"
          valor={cliente.direccion}
          multilinea
          onCambio={(direccion) => onCambio({ direccion })}
        />
      </div>
    </div>
  );
}

function Impuestos({
  presupuesto,
  onCambio,
}: {
  presupuesto: Presupuesto;
  onCambio: (cambios: Partial<Presupuesto>) => void;
}) {
  const esParticular = presupuesto.cliente.tipo === 'particular';

  return (
    <div className="tarjeta">
      <h2 className="tarjeta__titulo">Impuestos</h2>
      <div className="opciones">
        <label className="opcion">
          <span className="campo__etiqueta" style={{ margin: 0 }}>
            Tipo de IVA
          </span>
          <select
            className="selector"
            value={presupuesto.tipoIva}
            aria-label="Tipo de IVA"
            onChange={(evento) => onCambio({ tipoIva: Number(evento.target.value) as TipoIva })}
          >
            {TIPOS_IVA.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo === 0 ? '0 % (exento)' : `${tipo} %`}
              </option>
            ))}
          </select>
        </label>

        <label className="opcion">
          <input
            type="checkbox"
            checked={presupuesto.irpfAplica}
            disabled={esParticular}
            onChange={(evento) => onCambio({ irpfAplica: evento.target.checked })}
          />
          Aplicar retención de IRPF
        </label>

        <label className="opcion">
          <span className="campo__etiqueta" style={{ margin: 0 }}>
            Tipo de retención
          </span>
          <select
            className="selector"
            value={presupuesto.irpfTipo}
            aria-label="Tipo de retención"
            disabled={esParticular || !presupuesto.irpfAplica}
            onChange={(evento) => onCambio({ irpfTipo: Number(evento.target.value) as TipoIrpf })}
          >
            {TIPOS_IRPF.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo} %
              </option>
            ))}
          </select>
        </label>
      </div>

      {esParticular && (
        <p className="textoSecundario medida">
          A un cliente particular no se le aplica retención de IRPF, así que este presupuesto no la
          lleva.
        </p>
      )}
    </div>
  );
}

function AnadirDesdeCatalogo({
  catalogo,
  onElegir,
}: {
  catalogo: { id: string; nombre: string; precioCents: number }[];
  onElegir: (servicio: { id: string; nombre: string; precioCents: number }) => void;
}) {
  return (
    <select
      className="selector"
      value=""
      aria-label="Añadir desde el catálogo"
      onChange={(evento) => {
        const servicio = catalogo.find((s) => s.id === evento.target.value);
        if (servicio) onElegir(servicio);
      }}
    >
      <option value="">Añadir desde el catálogo…</option>
      {catalogo.map((servicio) => (
        <option key={servicio.id} value={servicio.id}>
          {servicio.nombre} · {formatearEuros(servicio.precioCents)}
        </option>
      ))}
    </select>
  );
}
