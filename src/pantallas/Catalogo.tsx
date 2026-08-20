import { useState } from 'react';
import { useAlmacen } from '../almacen/AlmacenContexto';
import { Boton } from '../componentes/Boton';
import { CampoImporte } from '../componentes/CampoImporte';
import { CampoTexto } from '../componentes/CampoTexto';
import { EstadoVacio } from '../componentes/EstadoVacio';
import { formatearEuros } from '../dominio/dinero';

export function Catalogo() {
  const { estado, crearServicio, actualizarServicio, eliminarServicio } = useAlmacen();
  const [nombre, setNombre] = useState('');
  const [precioCents, setPrecioCents] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [editando, setEditando] = useState<string | null>(null);

  const anadir = () => {
    if (!nombre.trim()) {
      setError('Ponle un nombre al servicio');
      return;
    }
    crearServicio(nombre.trim(), precioCents);
    setNombre('');
    setPrecioCents(0);
    setError(null);
  };

  const borrar = (id: string, nombreServicio: string) => {
    const confirmado = window.confirm(
      `¿Eliminar "${nombreServicio}" del catálogo? Los presupuestos que ya lo usan no cambian.`,
    );
    if (confirmado) eliminarServicio(id);
  };

  return (
    <>
      <h1>Mi catálogo</h1>
      <p className="textoSecundario">
        Los servicios que vendes habitualmente, con su precio de referencia. Al montar un
        presupuesto los añades de un toque en vez de reescribirlos.
      </p>

      <div className="tarjeta formulario">
        <h2 className="tarjeta__titulo">Añadir un servicio</h2>
        <div className="rejilla rejilla--dos">
          {/* El error va pegado a su campo, no como bloque suelto arriba: así
              un lector de pantalla lo lee al llegar al campo (FR-029d). */}
          <CampoTexto
            etiqueta="Nombre del servicio"
            valor={nombre}
            error={error}
            onCambio={(nuevoNombre) => {
              setNombre(nuevoNombre);
              if (error) setError(null);
            }}
          />
          <CampoImporte
            etiqueta="Precio por defecto"
            valorCents={precioCents}
            onCambio={setPrecioCents}
          />
        </div>
        <Boton variante="principal" onClick={anadir}>
          Añadir al catálogo
        </Boton>
      </div>

      {estado.catalogo.length === 0 ? (
        <EstadoVacio
          titulo="Tu catálogo está vacío"
          explicacion="Guarda aquí los servicios que ofreces con su precio habitual. No es obligatorio: en un presupuesto siempre puedes escribir conceptos a mano."
        />
      ) : (
        <ul className="servicios">
          {estado.catalogo.map((servicio) =>
            editando === servicio.id ? (
              <li className="servicio" key={servicio.id}>
                <div style={{ flex: '1 1 100%' }}>
                  {/* Etiquetas distintas a las del formulario de alta: dos campos
                      con el mismo nombre en pantalla confunden, y más aún con un
                      lector de pantalla. */}
                  <div className="rejilla rejilla--dos">
                    <CampoTexto
                      etiqueta="Nombre (editando)"
                      valor={servicio.nombre}
                      onCambio={(nuevoNombre) =>
                        actualizarServicio(servicio.id, { nombre: nuevoNombre })
                      }
                    />
                    <CampoImporte
                      etiqueta="Precio (editando)"
                      valorCents={servicio.precioCents}
                      onCambio={(precio) =>
                        actualizarServicio(servicio.id, { precioCents: precio })
                      }
                    />
                  </div>
                  <Boton variante="principal" onClick={() => setEditando(null)}>
                    Listo
                  </Boton>
                </div>
              </li>
            ) : (
              <li className="servicio" key={servicio.id}>
                <span className="servicio__nombre">{servicio.nombre}</span>
                <span className="servicio__precio">{formatearEuros(servicio.precioCents)}</span>
                <Boton onClick={() => setEditando(servicio.id)}>Editar</Boton>
                <Boton variante="peligro" onClick={() => borrar(servicio.id, servicio.nombre)}>
                  Eliminar
                </Boton>
              </li>
            ),
          )}
        </ul>
      )}
    </>
  );
}
