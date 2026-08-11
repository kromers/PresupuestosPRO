import { useId } from 'react';

interface Props {
  etiqueta: string;
  valor: string;
  onCambio: (valor: string) => void;
  tipo?: 'text' | 'email' | 'tel';
  multilinea?: boolean;
  obligatorio?: boolean;
  ayuda?: string;
  error?: string | null;
  autoComplete?: string;
}

/**
 * Campo de texto con su etiqueta, su ayuda y su error, siempre en la misma
 * disposición y con el mismo espaciado en todas las pantallas (FR-024).
 *
 * El error se asocia al campo con `aria-describedby` y `aria-invalid`, de modo
 * que un lector de pantalla lo lea al llegar a él y no solo como un bloque
 * suelto al principio de la página (FR-029d).
 */
export function CampoTexto({
  etiqueta,
  valor,
  onCambio,
  tipo = 'text',
  multilinea = false,
  obligatorio = false,
  ayuda,
  error,
  autoComplete,
}: Props) {
  const id = useId();
  const idAyuda = `${id}-ayuda`;
  const idError = `${id}-error`;

  const descrito = [ayuda && idAyuda, error && idError].filter(Boolean).join(' ') || undefined;

  const comunes = {
    id,
    className: `campo__control${error ? ' campo__control--error' : ''}`,
    value: valor,
    autoComplete,
    'aria-invalid': error ? (true as const) : undefined,
    'aria-describedby': descrito,
    onChange: (evento: { target: { value: string } }) => onCambio(evento.target.value),
  };

  return (
    <div className="campo">
      <label className="campo__etiqueta" htmlFor={id}>
        {etiqueta}
        {obligatorio && <span className="campo__obligatorio"> *</span>}
      </label>
      {multilinea ? <textarea {...comunes} rows={3} /> : <input {...comunes} type={tipo} />}
      {ayuda && (
        <p className="campo__ayuda" id={idAyuda}>
          {ayuda}
        </p>
      )}
      {error && (
        <p className="campo__error" id={idError}>
          {error}
        </p>
      )}
    </div>
  );
}
