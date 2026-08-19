import type { ButtonHTMLAttributes } from 'react';

/**
 * Tres niveles de importancia, no dos (FR-018).
 *
 * `principal` es la acción de la pantalla; `secundario` —el valor por defecto—
 * las acciones normales; `terciario` las que existen pero no compiten. Cuatro
 * botones seguidos con el mismo tratamiento obligan a leer las cuatro etiquetas
 * para saber cuál es cuál.
 *
 * `peligro` no es un cuarto nivel: es un terciario que solo se tiñe de rojo al
 * sobrevolarlo o enfocarlo (FR-019).
 */
type Variante = 'principal' | 'secundario' | 'terciario' | 'peligro' | 'plano';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
  /**
   * Texto de avance de una tarea larga. Cuando llega, el botón se deshabilita
   * y **sustituye su propio rótulo** por él (FR-021).
   *
   * El avance vive aquí y no en un párrafo aparte porque el sitio donde el
   * freelancer mira después de pulsar es el botón que ha pulsado.
   */
  trabajando?: string | null;
}

export function Boton({
  variante = 'secundario',
  type = 'button',
  className,
  trabajando,
  disabled,
  children,
  ...resto
}: Props) {
  const enMarcha = Boolean(trabajando);

  return (
    <button
      type={type}
      className={`boton boton--${variante} ${className ?? ''}`}
      disabled={disabled ?? enMarcha}
      // El lector de pantalla anuncia el avance sin que el foco tenga que
      // moverse a ningún sitio.
      aria-live={enMarcha ? 'polite' : undefined}
      {...resto}
    >
      {trabajando ?? children}
    </button>
  );
}
