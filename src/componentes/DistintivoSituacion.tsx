import { ROTULO_SITUACION, situacionDe } from './situacion';
import type { Presupuesto } from '../dominio/tipos';

/**
 * Distintivo de situación de un presupuesto: «Vigente» o «Caducado».
 *
 * El color diferencia; el texto explica. El rótulo va SIEMPRE escrito, nunca
 * solo el color (FR-026, SC-011): así se entiende en blanco y negro, con una
 * pantalla al sol o con daltonismo.
 *
 * No aparece en el PDF (FR-026d) ni cambia lo que se puede hacer con un
 * presupuesto: uno caducado se sigue editando, duplicando y descargando
 * exactamente igual (FR-026c).
 */
export function DistintivoSituacion({ presupuesto }: { presupuesto: Presupuesto }) {
  const situacion = situacionDe(presupuesto);
  const rotulo = ROTULO_SITUACION[situacion];

  return (
    <span className={`distintivo distintivo--${situacion}`}>
      {/* Punto de color en vez de contorno del color del estado: en una tabla
          densa, doce contornos de colores son ruido (FR-024). El punto es
          decorativo —quien informa es el rótulo—, así que no lo lee nadie. */}
      <span className="distintivo__punto" aria-hidden="true" />
      {/* El nombre accesible dice de qué es la situación, no solo cuál es:
          un lector de pantalla lee «Situación: Caducado» y se entiende sin
          ver el color ni la posición (FR-029c). */}
      <span className="visualmenteOculto">Situación: </span>
      {rotulo}
    </span>
  );
}
