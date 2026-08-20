import { useState } from 'react';
import { useAlmacen } from '../almacen/AlmacenContexto';
import { Aviso } from '../componentes/Aviso';
import { Boton } from '../componentes/Boton';
import { CampoTexto } from '../componentes/CampoTexto';
import { EstadoVacio } from '../componentes/EstadoVacio';
import { TIPOS_IRPF, type TipoIrpf } from '../dominio/tipos';
import { procesarLogo } from '../pdf/imagenLogo';

export function Perfil() {
  const { estado, logo, guardarPerfil, guardarLogo } = useAlmacen();
  const [errorLogo, setErrorLogo] = useState<string | null>(null);
  const perfil = estado.perfil;

  const cambiar = (cambios: Partial<typeof perfil>) => guardarPerfil({ ...perfil, ...cambios });

  const elegirLogo = async (archivo: File) => {
    setErrorLogo(null);
    const resultado = await procesarLogo(archivo);
    if (resultado.ok) guardarLogo(resultado.imagen);
    else setErrorLogo(resultado.error);
  };

  const sinEstrenar = !perfil.nombre.trim() && !perfil.nif.trim() && !logo;

  return (
    <>
      <h1>Mi perfil</h1>

      {sinEstrenar ? (
        <EstadoVacio
          titulo="Aún no has puesto tus datos"
          explicacion="Rellena esto una sola vez y todos tus presupuestos saldrán con tu marca. Hacen falta tu nombre y tu NIF para poder descargar un PDF; el resto es opcional. Se guarda solo según lo escribes, aquí en tu navegador."
        />
      ) : (
        <p className="textoSecundario">
          Estos datos salen en la cabecera de todos tus presupuestos. Se guardan solos según los
          escribes, aquí en tu navegador: no viajan a ningún sitio.
        </p>
      )}

      <div className="tarjeta formulario">
        <h2 className="tarjeta__titulo">Tus datos</h2>
        <div className="rejilla rejilla--dos">
          <CampoTexto
            etiqueta="Nombre o razón social"
            obligatorio
            valor={perfil.nombre}
            autoComplete="name"
            ayuda="Necesario para generar el PDF"
            onCambio={(nombre) => cambiar({ nombre })}
          />
          <CampoTexto
            etiqueta="NIF"
            obligatorio
            valor={perfil.nif}
            ayuda="Necesario para generar el PDF"
            onCambio={(nif) => cambiar({ nif })}
          />
          <CampoTexto
            etiqueta="Email"
            tipo="email"
            valor={perfil.email}
            autoComplete="email"
            onCambio={(email) => cambiar({ email })}
          />
          <CampoTexto
            etiqueta="Teléfono"
            tipo="tel"
            valor={perfil.telefono}
            autoComplete="tel"
            onCambio={(telefono) => cambiar({ telefono })}
          />
        </div>
        <CampoTexto
          etiqueta="Dirección"
          multilinea
          valor={perfil.direccion}
          onCambio={(direccion) => cambiar({ direccion })}
        />
      </div>

      <div className="tarjeta formulario">
        <h2 className="tarjeta__titulo">Tu logo</h2>
        {errorLogo && <Aviso mensajes={[errorLogo]} />}
        {logo ? (
          <>
            <img className="logoPrevio" src={logo} alt="Logo actual" />
            <Boton variante="peligro" onClick={() => guardarLogo('')}>
              Quitar logo
            </Boton>
          </>
        ) : (
          <p className="textoSecundario">
            Sin logo, el PDF se genera igualmente. Si lo añades, aparecerá arriba a la izquierda.
          </p>
        )}
        <label className="entradaArchivo">
          <span className="campo__etiqueta">
            {logo ? 'Sustituir el logo' : 'Elegir una imagen (PNG, JPG o WEBP)'}
          </span>
          <input
            type="file"
            accept="image/*"
            onChange={(evento) => {
              const archivo = evento.target.files?.[0];
              if (archivo) void elegirLogo(archivo);
              evento.target.value = '';
            }}
          />
        </label>
      </div>

      <div className="tarjeta formulario">
        <h2 className="tarjeta__titulo">Retención de IRPF</h2>
        <p className="textoSecundario">
          Lo que elijas aquí es lo que traerá cada presupuesto nuevo. Siempre puedes cambiarlo en un
          presupuesto concreto sin tocar esta configuración.
        </p>
        <div className="opciones">
          <label className="opcion">
            <input
              type="checkbox"
              checked={perfil.irpfAplica}
              onChange={(evento) => cambiar({ irpfAplica: evento.target.checked })}
            />
            Aplico retención de IRPF
          </label>
          <label className="opcion">
            <span className="campo__etiqueta" style={{ margin: 0 }}>
              Tipo
            </span>
            <select
              className="selector"
              aria-label="Tipo de retención por defecto"
              value={perfil.irpfTipo}
              disabled={!perfil.irpfAplica}
              onChange={(evento) => cambiar({ irpfTipo: Number(evento.target.value) as TipoIrpf })}
            >
              {TIPOS_IRPF.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo === 15 ? '15 % (general)' : '7 % (nuevos autónomos)'}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </>
  );
}
