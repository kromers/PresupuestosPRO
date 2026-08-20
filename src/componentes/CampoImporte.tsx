import { useEffect, useId, useState } from 'react';
import {
  centimosAEuros,
  formatearCantidad,
  parsearCantidad,
  parsearImporte,
} from '../dominio/dinero';

interface PropsImporte {
  etiqueta: string;
  valorCents: number;
  onCambio: (centimos: number) => void;
}

/**
 * Entrada de dinero en euros.
 *
 * `inputmode="decimal"` es lo que hace que el móvil abra el teclado numérico:
 * sin ello, teclear precios con el teclado alfabético es una tortura.
 * El texto se mantiene aparte del valor para poder escribir «1500,» sin que el
 * campo salte mientras se teclea.
 */
export function CampoImporte({ etiqueta, valorCents, onCambio }: PropsImporte) {
  const id = useId();
  const [texto, setTexto] = useState(() => textoDesdeCentimos(valorCents));
  const [enfocado, setEnfocado] = useState(false);

  useEffect(() => {
    if (!enfocado) setTexto(textoDesdeCentimos(valorCents));
  }, [valorCents, enfocado]);

  return (
    <div className="campo">
      <label className="campo__etiqueta" htmlFor={id}>
        {etiqueta}
      </label>
      <div className="campo__conUnidad">
        <input
          id={id}
          className="campo__control campo__control--numero"
          type="text"
          inputMode="decimal"
          value={texto}
          onFocus={() => setEnfocado(true)}
          onBlur={() => {
            setEnfocado(false);
            setTexto(textoDesdeCentimos(valorCents));
          }}
          onChange={(evento) => {
            const nuevoTexto = evento.target.value;
            setTexto(nuevoTexto);
            const centimos = parsearImporte(nuevoTexto);
            onCambio(centimos ?? 0);
          }}
        />
        <span className="campo__unidad" aria-hidden="true">
          €
        </span>
      </div>
    </div>
  );
}

interface PropsCantidad {
  etiqueta: string;
  valor: number;
  onCambio: (cantidad: number) => void;
  error?: string | null;
}

/**
 * Cantidad de una línea. Admite decimales (1,5 horas).
 *
 * Como el resto de campos, su error queda asociado al propio campo para que un
 * lector de pantalla lo lea al llegar a él (FR-029d).
 */
export function CampoCantidad({ etiqueta, valor, onCambio, error }: PropsCantidad) {
  const id = useId();
  const idError = `${id}-error`;
  const [texto, setTexto] = useState(() => formatearCantidad(valor));
  const [enfocado, setEnfocado] = useState(false);

  useEffect(() => {
    if (!enfocado) setTexto(formatearCantidad(valor));
  }, [valor, enfocado]);

  return (
    <div className="campo">
      <label className="campo__etiqueta" htmlFor={id}>
        {etiqueta}
      </label>
      <input
        id={id}
        className={`campo__control campo__control--numero${error ? ' campo__control--error' : ''}`}
        type="text"
        inputMode="decimal"
        value={texto}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? idError : undefined}
        onFocus={() => setEnfocado(true)}
        onBlur={() => {
          setEnfocado(false);
          setTexto(formatearCantidad(valor));
        }}
        onChange={(evento) => {
          setTexto(evento.target.value);
          const cantidad = parsearCantidad(evento.target.value);
          onCambio(cantidad ?? 0);
        }}
      />
      {error && (
        <p className="campo__error" id={idError}>
          {error}
        </p>
      )}
    </div>
  );
}

function textoDesdeCentimos(centimos: number): string {
  return centimos === 0 ? '' : formatearCantidad(centimosAEuros(centimos));
}
