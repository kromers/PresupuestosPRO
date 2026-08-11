interface Props {
  tono?: 'error' | 'informacion';
  titulo?: string;
  mensajes: string[];
}

/** Mensajes de error y advertencias, en lenguaje llano. */
export function Aviso({ tono = 'error', titulo, mensajes }: Props) {
  if (mensajes.length === 0) return null;

  return (
    <div className={`aviso aviso--${tono}`} role="alert">
      {titulo && <p className="aviso__titulo">{titulo}</p>}
      <ul className="aviso__lista">
        {mensajes.map((mensaje) => (
          <li key={mensaje}>{mensaje}</li>
        ))}
      </ul>
    </div>
  );
}
