/**
 * Los catorce iconos de la aplicación, dibujados aquí y en ningún otro sitio.
 *
 * Mismo motivo que `tema.css` con el color: catorce formas repetidas por cinco
 * pantallas sin un lugar común acaban divergiendo. Aquí están las catorce, y
 * añadir una decimoquinta exige modificar antes la spec (FR-024).
 *
 * Reglas que este componente hace imposible saltarse:
 *
 * - **Nunca sustituyen al texto.** El icono acompaña a su rótulo; quien lo use
 *   sin rótulo al lado está incumpliendo el FR-024, y por eso el componente
 *   sale siempre oculto al lector de pantalla.
 * - **`aria-hidden`**: el rótulo ya dice lo que hace la acción. Sin esto, el
 *   nombre accesible del enlace «Presupuestos» cambiaría y `flujos.test.tsx`
 *   dejaría de encontrarlo (D8 de research.md).
 * - **`currentColor`**: heredan el color del texto que acompañan, así que
 *   ningún icono necesita un token propio y la paleta sigue en doce.
 *
 * El trazo —1,25 px, remates rectos, formas dibujadas con regla— es lo único
 * propio de la dirección «Despacho»: las specs hermanas 005 y 006 dibujan este
 * mismo inventario con otro trazo.
 */

export type NombreIcono =
  | 'abrir'
  | 'duplicar'
  | 'eliminar'
  | 'nuevo-presupuesto'
  | 'descargar-pdf'
  | 'exportar-zip'
  | 'exportar-copia'
  | 'importar-copia'
  | 'anadir-linea'
  | 'presupuestos'
  | 'catalogo'
  | 'perfil'
  | 'aviso-error'
  | 'aviso-informacion';

/** Rutas sobre una rejilla de 24, que es la que mejor tolera el trazo fino. */
const FORMAS: Record<NombreIcono, string> = {
  abrir: 'M5 5h6M5 5v6M5 5l7 7M19 19h-6M19 19v-6M19 19l-7-7',
  duplicar: 'M9 9h10v10H9zM15 5H5v10',
  eliminar: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
  'nuevo-presupuesto': 'M12 5v14M5 12h14',
  'descargar-pdf': 'M12 4v11M7 11l5 5 5-5M5 20h14',
  'exportar-zip': 'M4 8h16v11H4zM4 8l2-3h12l2 3M12 11v5M10 13l2 2 2-2',
  'exportar-copia': 'M12 15V4M8 8l4-4 4 4M5 15v5h14v-5',
  'importar-copia': 'M12 4v11M8 11l4 4 4-4M5 15v5h14v-5',
  'anadir-linea': 'M12 7v10M7 12h10M4 4h16v16H4z',
  presupuestos: 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7',
  catalogo: 'M4 5h16v14H4zM4 10h16M9 5v14',
  perfil: 'M12 12a4 4 0 100-8 4 4 0 000 8M5 20c0-3.5 3-6 7-6s7 2.5 7 6',
  'aviso-error': 'M12 4v10M12 18v.5M3 21h18L12 3z',
  'aviso-informacion': 'M12 11v6M12 7v.5M3 12a9 9 0 1018 0 9 9 0 10-18 0',
};

interface Props {
  nombre: NombreIcono;
  /** 16 px junto a texto corriente; 20 px en las tarjetas de acceso. */
  tamano?: 16 | 20;
}

export function Icono({ nombre, tamano = 16 }: Props) {
  return (
    <svg
      className="icono"
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <path d={FORMAS[nombre]} />
    </svg>
  );
}
