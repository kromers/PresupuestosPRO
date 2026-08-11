# PresupuestosPro

Crea presupuestos profesionales con tu marca y descárgalos en PDF. Pensado para
freelancers en España: calcula solo la base imponible, el IVA y la retención de IRPF.

**Tus datos no salen de tu navegador.** No hay servidor, no hay base de datos y no hay
cuentas de usuario. Todo vive en el dispositivo donde abres la aplicación.

> ⚠️ **Exporta tu copia de seguridad de vez en cuando.** Si borras los datos del
> navegador, pierdes tus presupuestos. Desde la pantalla principal, «Exportar copia de
> seguridad» te descarga un archivo con todo; «Importar copia» lo devuelve.

## Qué hace

- Perfil con tu nombre, NIF, contacto y logo, que sale en la cabecera de cada PDF
- Catálogo de tus servicios habituales con su precio de referencia
- Presupuestos con conceptos del catálogo o escritos a mano
- Cálculo automático de base imponible, IVA (21 / 10 / 4 / 0 % exento), retención de
  IRPF (15 % o 7 %) y total
- Numeración automática `AAAA-NNN`, que reinicia cada año
- Fecha de emisión y validez de 30 días
- Descarga en PDF con tu marca
- Lista de presupuestos con abrir, editar, duplicar y eliminar
- Copia de seguridad exportable e importable

Lo que **no** hace en esta versión: no es una factura (nada de facturación electrónica
ni VeriFactu), no envía emails, no tiene cuentas de usuario ni nube, y solo trabaja en
euros y en español.

## Poner en marcha

Necesitas [Node.js 20](https://nodejs.org) o superior. Nada más: ni base de datos, ni
claves, ni configuración.

```bash
npm install
npm run dev          # http://localhost:5173
```

Para abrirlo desde el móvil, en la misma red wifi:

```bash
npm run dev -- --host
```

## Pruebas

```bash
npm test             # todo una vez
npm run test:watch   # pendiente de los cambios
```

Las pruebas se concentran donde está el riesgo: el cálculo de impuestos, el redondeo, la
numeración, las fechas, la validación y la copia de seguridad. Los tres importes del
ejemplo de referencia (2.120,00 €, 2.280,00 € y 2.420,00 €) son pruebas automáticas: si
alguien rompe el cálculo, fallan.

## Publicar

```bash
npm run build        # genera dist/
npm run preview      # revisarlo en local antes de subirlo
```

Sube el contenido de `dist/` a cualquier hosting de archivos estáticos (Netlify, Vercel,
Cloudflare Pages, GitHub Pages). **No hay que configurar nada más**: sin variables de
entorno, sin secretos y sin reglas de reescritura, porque la navegación usa direcciones
con `#`.

## Cómo está organizado

```text
src/
├── dominio/      Lógica pura sin interfaz: dinero, cálculo, numeración, fechas
├── almacen/      Guardado en el navegador y copia de seguridad
├── pdf/          Generación del PDF y preparación del logo
├── componentes/  Piezas de interfaz reutilizables
└── pantallas/    Presupuestos, editor, catálogo y perfil
```

La frontera que importa es `src/dominio/`: ahí vive todo lo que tiene que ver con dinero
e impuestos, como funciones puras y con cobertura de pruebas. El resto es interfaz que
consume ese núcleo.

Dos decisiones que conviene conocer antes de tocar el código:

1. **El dinero se maneja siempre en céntimos enteros**, nunca en decimales. Es lo que
   garantiza que los totales cuadren al céntimo.
2. **No hay botón de guardar.** Todo se persiste solo según se escribe, y se vuelca al
   cerrar la pestaña.

La especificación completa, el plan y las decisiones técnicas con sus alternativas están
en [`specs/001-generador-presupuestos/`](specs/001-generador-presupuestos/).
