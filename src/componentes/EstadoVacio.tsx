import type { ReactNode } from 'react';

interface Props {
  titulo: string;
  explicacion: string;
  accion?: ReactNode;
}

/**
 * Lo que se ve la primera vez que se abre una pantalla, en lugar de un hueco
 * en blanco: qué es esto y cuál es el siguiente paso (FR-040).
 */
export function EstadoVacio({ titulo, explicacion, accion }: Props) {
  return (
    <div className="estadoVacio">
      <h2 className="estadoVacio__titulo">{titulo}</h2>
      <p className="estadoVacio__explicacion">{explicacion}</p>
      {accion && <div className="estadoVacio__accion">{accion}</div>}
    </div>
  );
}
