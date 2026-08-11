import type { ReactNode } from 'react';
import { HashRouter, NavLink, Route, Routes } from 'react-router-dom';
import { ProveedorAlmacen } from './almacen/AlmacenContexto';
import { Catalogo } from './pantallas/Catalogo';
import { EditorPresupuesto } from './pantallas/EditorPresupuesto';
import { Inicio } from './pantallas/Inicio';
import { ListaPresupuestos } from './pantallas/ListaPresupuestos';
import { Perfil } from './pantallas/Perfil';
// tema.css va primero: declara las variables que los otros dos consumen.
import './estilos/tema.css';
import './estilos/base.css';
import './estilos/pantallas.css';

/**
 * Navegación siempre visible. Sin ella, el perfil y el catálogo existirían como
 * direcciones pero serían inalcanzables desde el teléfono.
 *
 * Los tres destinos van a la vista, sin menú desplegable ni barra inferior
 * (FR-014b): así llegar a cualquier sección sigue costando una sola pulsación.
 * El orden es el del recorrido de trabajo: primero donde se trabaja a diario,
 * después lo que se consulta de vez en cuando.
 */
function Navegacion() {
  const clase = ({ isActive }: { isActive: boolean }) =>
    `navegacion__enlace${isActive ? ' navegacion__enlace--activo' : ''}`;

  // aria-current lo pone NavLink solo, y es lo que hace que un lector de
  // pantalla anuncie la sección actual sin depender del color (FR-029c).
  return (
    <nav className="navegacion" aria-label="Secciones">
      <NavLink to="/presupuestos" className={clase}>
        Presupuestos
      </NavLink>
      <NavLink to="/catalogo" className={clase}>
        Catálogo
      </NavLink>
      <NavLink to="/perfil" className={clase}>
        Perfil
      </NavLink>
    </nav>
  );
}

export function Estructura({ children }: { children: ReactNode }) {
  return (
    <div className="app">
      <header className="cabecera">
        <div className="cabecera__interior">
          <NavLink to="/" className="cabecera__marca">
            PresupuestosPro
          </NavLink>
          <Navegacion />
        </div>
      </header>
      <main className="app__contenido">{children}</main>
    </div>
  );
}

/**
 * La raíz es la página de inicio (FR-006) y la lista se muda a /presupuestos
 * (FR-011). Las demás direcciones que ya funcionaban no cambian: un enlace
 * guardado a un presupuesto concreto sigue llevando a su pantalla (FR-012).
 *
 * El comodín lleva al inicio, en silencio y sin pantalla de «no encontrado»
 * (FR-013, FR-013a, FR-013b).
 */
export function Rutas() {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/presupuestos" element={<ListaPresupuestos />} />
      <Route path="/presupuesto/:id" element={<EditorPresupuesto />} />
      <Route path="/catalogo" element={<Catalogo />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="*" element={<Inicio />} />
    </Routes>
  );
}

/**
 * Rutas con almohadilla (#/perfil): así la aplicación funciona en cualquier
 * hosting estático sin configurar reescrituras en el servidor.
 */
export function App() {
  return (
    <ProveedorAlmacen>
      <HashRouter>
        <Estructura>
          <Rutas />
        </Estructura>
      </HashRouter>
    </ProveedorAlmacen>
  );
}
