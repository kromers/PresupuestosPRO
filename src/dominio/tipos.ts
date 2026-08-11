/**
 * Tipos compartidos de PresupuestosPro.
 *
 * Convención que atraviesa todo el modelo: el dinero se representa SIEMPRE en
 * céntimos enteros (150000 = 1.500,00 €). La conversión a euros ocurre solo al
 * mostrar o al imprimir.
 */

/** Determina si se aplica retención de IRPF: nunca se aplica a particulares. */
export type TipoCliente = 'empresa' | 'particular';

/** Tipos de IVA disponibles. El 0 % es «operación exenta». */
export type TipoIva = 21 | 10 | 4 | 0;

/** 15 % general, 7 % nuevos autónomos. */
export type TipoIrpf = 15 | 7;

export interface Perfil {
  nombre: string;
  nif: string;
  email: string;
  telefono: string;
  direccion: string;
  /** Valor por defecto que hereda cada presupuesto nuevo. */
  irpfAplica: boolean;
  irpfTipo: TipoIrpf;
}

export interface Servicio {
  id: string;
  nombre: string;
  precioCents: number;
}

export interface Cliente {
  nombre: string;
  tipo: TipoCliente;
  nif: string;
  direccion: string;
}

export interface Linea {
  id: string;
  descripcion: string;
  /** Admite decimales (p. ej. 1,5 horas). Siempre mayor que cero. */
  cantidad: number;
  precioUnitarioCents: number;
}

export interface Presupuesto {
  id: string;
  /** Formato AAAA-NNN. Se asigna al crear y no cambia nunca. */
  numero: string;
  /** AAAA-MM-DD. La caducidad no se guarda: se calcula a 30 días. */
  fechaEmision: string;
  cliente: Cliente;
  lineas: Linea[];
  tipoIva: TipoIva;
  irpfAplica: boolean;
  irpfTipo: TipoIrpf;
}

export interface EstadoApp {
  perfil: Perfil;
  catalogo: Servicio[];
  presupuestos: Presupuesto[];
  /** Último número consumido por año natural. Eliminar no lo decrementa. */
  contadores: Record<string, number>;
}

export const PERFIL_VACIO: Perfil = {
  nombre: '',
  nif: '',
  email: '',
  telefono: '',
  direccion: '',
  irpfAplica: false,
  irpfTipo: 15,
};

export const CLIENTE_VACIO: Cliente = {
  nombre: '',
  tipo: 'empresa',
  nif: '',
  direccion: '',
};

export const ESTADO_INICIAL: EstadoApp = {
  perfil: PERFIL_VACIO,
  catalogo: [],
  presupuestos: [],
  contadores: {},
};

export const TIPOS_IVA: TipoIva[] = [21, 10, 4, 0];
export const TIPOS_IRPF: TipoIrpf[] = [15, 7];
