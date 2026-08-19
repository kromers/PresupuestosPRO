import { Link, useNavigate } from 'react-router-dom';
import { useAlmacen } from '../almacen/AlmacenContexto';
import { Boton } from '../componentes/Boton';
import { EstadoVacio } from '../componentes/EstadoVacio';
import { Icono, type NombreIcono } from '../componentes/Icono';
import { resumenActividad } from '../componentes/situacion';

/**
 * Página de inicio: lo primero que ve el freelancer al abrir la aplicación.
 *
 * Orienta, no trabaja. Es un vistazo —qué tengo y por dónde sigo—, nunca una
 * segunda lista de presupuestos ni un cuadro de mando.
 *
 * Lo que deliberadamente NO hace: avisar de que el perfil está incompleto
 * (FR-008b). Esa condición se sigue comunicando donde importa, al intentar
 * descargar el PDF. Meterla aquí sería funcionalidad nueva en una feature que
 * es solo de presentación.
 */
export function Inicio() {
  const { estado, crearPresupuesto } = useAlmacen();
  const navegar = useNavigate();

  const resumen = resumenActividad(estado.presupuestos);
  const sinPresupuestos = resumen.total === 0;

  // Exactamente la misma creación que la de la lista, sin variante propia
  // (FR-007c): mismo número siguiente, misma fecha, mismo destino.
  const nuevo = () => {
    const presupuesto = crearPresupuesto();
    navegar(`/presupuesto/${presupuesto.id}`);
  };

  return (
    <>
      <h1>PresupuestosPro</h1>
      <p className="textoSecundario inicio__entradilla medida">
        Tus presupuestos, tu catálogo y tus datos, en este mismo navegador.
      </p>

      <div className="inicio__accion">
        <Boton variante="principal" onClick={nuevo}>
          <Icono nombre="nuevo-presupuesto" />
          Nuevo presupuesto
        </Boton>
      </div>

      {sinPresupuestos ? (
        <EstadoVacio
          titulo="Empieza por tu primer presupuesto"
          explicacion="Pulsa «Nuevo presupuesto» y añade los conceptos que vayas a presupuestar: los impuestos se calculan solos. Si antes quieres poner tu nombre y tu NIF, pasa por Perfil: hacen falta para descargar el PDF."
        />
      ) : (
        <section className="tarjeta resumen" aria-labelledby="resumen-titulo">
          <h2 className="tarjeta__titulo" id="resumen-titulo">
            Tu actividad
          </h2>
          <ul className="resumen__lista">
            <Recuento cantidad={resumen.total} singular="presupuesto" plural="presupuestos" />
            <Recuento
              cantidad={resumen.vigentes}
              singular="vigente"
              plural="vigentes"
              tono="vigente"
            />
            <Recuento
              cantidad={resumen.caducados}
              singular="caducado"
              plural="caducados"
              tono="caducado"
            />
          </ul>
        </section>
      )}

      <nav className="inicio__accesos" aria-label="Secciones de la aplicación">
        <Acceso
          a="/presupuestos"
          icono="presupuestos"
          titulo="Presupuestos"
          descripcion="Crear, abrir, duplicar y descargar en PDF."
        />
        <Acceso
          a="/catalogo"
          icono="catalogo"
          titulo="Catálogo"
          descripcion="Tus servicios habituales con su precio de referencia."
        />
        <Acceso
          a="/perfil"
          icono="perfil"
          titulo="Perfil"
          descripcion="Tus datos y tu logo, los que salen en cada PDF."
        />
      </nav>
    </>
  );
}

/**
 * Un recuento del resumen.
 *
 * Se muestra SIEMPRE, también cuando vale cero (FR-009b): con todo caducado se
 * lee «0 vigentes», no un hueco. Y concuerda en número, para que con un solo
 * presupuesto no se lea «1 presupuestos» (FR-009a).
 */
function Recuento({
  cantidad,
  singular,
  plural,
  tono,
}: {
  cantidad: number;
  singular: string;
  plural: string;
  tono?: 'vigente' | 'caducado';
}) {
  // Un cero no lleva color de estado: pintado de ámbar llama tanto como un
  // dato real, y no lo es (FR-013).
  const clase = [
    'resumen__cifra',
    tono && `resumen__cifra--${tono}`,
    tono && cantidad === 0 && 'resumen__cifra--cero',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className="resumen__dato">
      <span className={clase}>{cantidad}</span>
      <span className="resumen__rotulo">{cantidad === 1 ? singular : plural}</span>
    </li>
  );
}

function Acceso({
  a,
  icono,
  titulo,
  descripcion,
}: {
  a: string;
  icono: NombreIcono;
  titulo: string;
  descripcion: string;
}) {
  return (
    <Link to={a} className="acceso">
      {/* El icono acompaña al título, nunca lo sustituye (FR-024). */}
      <span className="acceso__icono">
        <Icono nombre={icono} tamano={20} />
      </span>
      <span className="acceso__titulo">{titulo}</span>
      <span className="acceso__descripcion">{descripcion}</span>
    </Link>
  );
}
