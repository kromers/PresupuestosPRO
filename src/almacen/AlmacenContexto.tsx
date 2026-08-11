import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { anioDe, hoyIso } from '../dominio/fechas';
import { nuevoId } from '../dominio/id';
import { siguienteNumero } from '../dominio/numeracion';
import {
  CLIENTE_VACIO,
  type EstadoApp,
  type Perfil,
  type Presupuesto,
  type Servicio,
} from '../dominio/tipos';
import {
  cargarEstado,
  cargarLogo,
  forzarGuardado,
  guardarEstadoDiferido,
  guardarLogo as persistirLogo,
} from './almacen';

interface Almacen {
  estado: EstadoApp;
  logo: string;
  guardarPerfil: (perfil: Perfil) => void;
  guardarLogo: (logo: string) => void;
  crearServicio: (nombre: string, precioCents: number) => void;
  actualizarServicio: (id: string, cambios: Partial<Omit<Servicio, 'id'>>) => void;
  eliminarServicio: (id: string) => void;
  crearPresupuesto: () => Presupuesto;
  actualizarPresupuesto: (id: string, cambios: Partial<Omit<Presupuesto, 'id' | 'numero'>>) => void;
  eliminarPresupuesto: (id: string) => void;
  duplicarPresupuesto: (id: string) => Presupuesto | null;
  reemplazarTodo: (estado: EstadoApp, logo: string) => void;
}

const ContextoAlmacen = createContext<Almacen | null>(null);

export function ProveedorAlmacen({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<EstadoApp>(() => cargarEstado());
  const [logo, setLogo] = useState<string>(() => cargarLogo());

  // Autoguardado: no hay botón «Guardar» (FR-028a).
  useEffect(() => {
    guardarEstadoDiferido(estado);
  }, [estado]);

  // Cerrar la pestaña justo después de teclear no debe perder lo último escrito.
  useEffect(() => {
    const alOcultar = () => forzarGuardado();
    window.addEventListener('pagehide', alOcultar);
    document.addEventListener('visibilitychange', alOcultar);
    return () => {
      window.removeEventListener('pagehide', alOcultar);
      document.removeEventListener('visibilitychange', alOcultar);
      forzarGuardado();
    };
  }, []);

  const guardarPerfil = useCallback((perfil: Perfil) => {
    setEstado((anterior) => ({ ...anterior, perfil }));
  }, []);

  const guardarLogo = useCallback((nuevoLogo: string) => {
    setLogo(nuevoLogo);
    persistirLogo(nuevoLogo);
  }, []);

  const crearServicio = useCallback((nombre: string, precioCents: number) => {
    setEstado((anterior) => ({
      ...anterior,
      catalogo: [...anterior.catalogo, { id: nuevoId(), nombre, precioCents }],
    }));
  }, []);

  const actualizarServicio = useCallback((id: string, cambios: Partial<Omit<Servicio, 'id'>>) => {
    setEstado((anterior) => ({
      ...anterior,
      catalogo: anterior.catalogo.map((s) => (s.id === id ? { ...s, ...cambios } : s)),
    }));
  }, []);

  const eliminarServicio = useCallback((id: string) => {
    setEstado((anterior) => ({
      ...anterior,
      catalogo: anterior.catalogo.filter((s) => s.id !== id),
    }));
  }, []);

  /**
   * Crea el presupuesto consumiendo un número del contador del año en curso y
   * heredando del perfil la configuración de retención (FR-015, FR-020).
   */
  const crearPresupuesto = useCallback((): Presupuesto => {
    // El presupuesto se construye aquí, con el estado actual, y no dentro del
    // actualizador de React: ese se ejecuta durante el renderizado, así que
    // leer su resultado justo después devolvería null.
    const fechaEmision = hoyIso();
    const { numero, contadores } = siguienteNumero(estado.contadores, anioDe(fechaEmision));

    const creado: Presupuesto = {
      id: nuevoId(),
      numero,
      fechaEmision,
      cliente: { ...CLIENTE_VACIO },
      lineas: [],
      tipoIva: 21,
      irpfAplica: estado.perfil.irpfAplica,
      irpfTipo: estado.perfil.irpfTipo,
    };

    setEstado({ ...estado, contadores, presupuestos: [...estado.presupuestos, creado] });
    return creado;
  }, [estado]);

  const actualizarPresupuesto = useCallback(
    (id: string, cambios: Partial<Omit<Presupuesto, 'id' | 'numero'>>) => {
      setEstado((anterior) => ({
        ...anterior,
        presupuestos: anterior.presupuestos.map((p) => (p.id === id ? { ...p, ...cambios } : p)),
      }));
    },
    [],
  );

  /** Eliminar NO toca los contadores: el número queda como hueco (FR-022). */
  const eliminarPresupuesto = useCallback((id: string) => {
    setEstado((anterior) => ({
      ...anterior,
      presupuestos: anterior.presupuestos.filter((p) => p.id !== id),
    }));
  }, []);

  const duplicarPresupuesto = useCallback(
    (id: string): Presupuesto | null => {
      const original = estado.presupuestos.find((p) => p.id === id);
      if (!original) return null;

      const fechaEmision = hoyIso();
      const { numero, contadores } = siguienteNumero(estado.contadores, anioDe(fechaEmision));

      const copia: Presupuesto = {
        ...original,
        id: nuevoId(),
        numero,
        fechaEmision,
        cliente: { ...original.cliente },
        lineas: original.lineas.map((linea) => ({ ...linea, id: nuevoId() })),
      };

      setEstado({ ...estado, contadores, presupuestos: [...estado.presupuestos, copia] });
      return copia;
    },
    [estado],
  );

  /** Restaurar una copia de seguridad: reemplazo completo, nunca fusión. */
  const reemplazarTodo = useCallback((nuevoEstado: EstadoApp, nuevoLogo: string) => {
    setEstado(nuevoEstado);
    setLogo(nuevoLogo);
    persistirLogo(nuevoLogo);
  }, []);

  const valor = useMemo<Almacen>(
    () => ({
      estado,
      logo,
      guardarPerfil,
      guardarLogo,
      crearServicio,
      actualizarServicio,
      eliminarServicio,
      crearPresupuesto,
      actualizarPresupuesto,
      eliminarPresupuesto,
      duplicarPresupuesto,
      reemplazarTodo,
    }),
    [
      estado,
      logo,
      guardarPerfil,
      guardarLogo,
      crearServicio,
      actualizarServicio,
      eliminarServicio,
      crearPresupuesto,
      actualizarPresupuesto,
      eliminarPresupuesto,
      duplicarPresupuesto,
      reemplazarTodo,
    ],
  );

  return <ContextoAlmacen.Provider value={valor}>{children}</ContextoAlmacen.Provider>;
}

export function useAlmacen(): Almacen {
  const almacen = useContext(ContextoAlmacen);
  if (!almacen) throw new Error('useAlmacen debe usarse dentro de ProveedorAlmacen');
  return almacen;
}
