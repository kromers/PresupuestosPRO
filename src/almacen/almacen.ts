import { ESTADO_INICIAL, PERFIL_VACIO, type EstadoApp } from '../dominio/tipos';

/**
 * Persistencia en el navegador.
 *
 * Dos claves separadas a propósito: si el logo viviera dentro del objeto
 * principal, cada tecla pulsada reescribiría la imagen entera en disco.
 */
export const CLAVE_DATOS = 'presupuestospro.v1.datos';
export const CLAVE_LOGO = 'presupuestospro.v1.logo';

/** Los cambios se agrupan para no escribir en disco en cada pulsación. */
const RETARDO_GUARDADO_MS = 300;

let temporizador: ReturnType<typeof setTimeout> | null = null;
let pendiente: EstadoApp | null = null;

function almacenDisponible(): Storage | null {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    // Algunos navegadores lanzan al leer localStorage con las cookies bloqueadas.
    return null;
  }
}

export function cargarEstado(): EstadoApp {
  const almacen = almacenDisponible();
  if (!almacen) return ESTADO_INICIAL;

  const crudo = almacen.getItem(CLAVE_DATOS);
  if (!crudo) return ESTADO_INICIAL;

  try {
    return normalizarEstado(JSON.parse(crudo));
  } catch {
    // Datos ilegibles: preferimos arrancar vacíos antes que romper la aplicación.
    return ESTADO_INICIAL;
  }
}

export function cargarLogo(): string {
  return almacenDisponible()?.getItem(CLAVE_LOGO) ?? '';
}

/** Guarda ya, sin esperar. */
export function guardarEstado(estado: EstadoApp): void {
  almacenDisponible()?.setItem(CLAVE_DATOS, JSON.stringify(estado));
}

/** Guarda agrupando los cambios seguidos (autoguardado, FR-028a). */
export function guardarEstadoDiferido(estado: EstadoApp): void {
  pendiente = estado;
  if (temporizador !== null) clearTimeout(temporizador);
  temporizador = setTimeout(forzarGuardado, RETARDO_GUARDADO_MS);
}

/**
 * Vuelca lo que quede pendiente. El proveedor lo llama al ocultarse la página:
 * sin esto, cerrar la pestaña justo después de teclear perdería lo último.
 */
export function forzarGuardado(): void {
  if (temporizador !== null) {
    clearTimeout(temporizador);
    temporizador = null;
  }
  if (pendiente !== null) {
    guardarEstado(pendiente);
    pendiente = null;
  }
}

export function guardarLogo(logo: string): void {
  const almacen = almacenDisponible();
  if (!almacen) return;
  if (logo) almacen.setItem(CLAVE_LOGO, logo);
  else almacen.removeItem(CLAVE_LOGO);
}

export function vaciarAlmacen(): void {
  const almacen = almacenDisponible();
  almacen?.removeItem(CLAVE_DATOS);
  almacen?.removeItem(CLAVE_LOGO);
  pendiente = null;
}

/**
 * Rellena lo que falte de un objeto guardado por una versión anterior o
 * manipulado a mano, para que la aplicación nunca arranque en un estado a medias.
 */
export function normalizarEstado(datos: unknown): EstadoApp {
  const entrada = (datos ?? {}) as Partial<EstadoApp>;
  return {
    perfil: { ...PERFIL_VACIO, ...(entrada.perfil ?? {}) },
    catalogo: Array.isArray(entrada.catalogo) ? entrada.catalogo : [],
    presupuestos: Array.isArray(entrada.presupuestos) ? entrada.presupuestos : [],
    contadores:
      entrada.contadores && typeof entrada.contadores === 'object' ? entrada.contadores : {},
  };
}
