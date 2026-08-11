import type { ButtonHTMLAttributes } from 'react';

type Variante = 'principal' | 'secundario' | 'peligro' | 'plano';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
}

export function Boton({ variante = 'secundario', type = 'button', className, ...resto }: Props) {
  return <button type={type} className={`boton boton--${variante} ${className ?? ''}`} {...resto} />;
}
