# Quickstart — arrancar, probar, publicar y validar

**Feature**: PresupuestosPro v0 | **Plan**: [plan.md](./plan.md) | **Spec**: [spec.md](./spec.md)

Esta guía sirve para dos públicos: quien desarrolla (primera mitad) y quien tiene que dar el visto bueno sin ser técnico (la **Validación manual** del final, que se hace solo con el navegador).

---

## Requisitos previos

- **Node.js 20 LTS** o superior y npm. Nada más: no hay base de datos que instalar, ni servidor que levantar, ni claves que configurar.
- Un navegador moderno. Para la prueba en móvil, el teléfono en la misma red wifi que el ordenador.

## Poner en marcha

```bash
npm install       # instalar dependencias
npm run dev       # servidor de desarrollo → http://localhost:5173
```

Para abrirlo desde el **móvil** durante el desarrollo (necesario para validar la Historia de usuario en su escenario real):

```bash
npm run dev -- --host    # muestra también una dirección de red, p. ej. http://192.168.1.40:5173
```

> **Por qué esto importa**: esa dirección va por HTTP plano, y el navegador considera "no seguro" todo lo que no sea HTTPS o `localhost`. Varias funciones modernas del navegador se desactivan ahí, entre ellas la de generar identificadores. Por eso los identificadores se crean en `src/dominio/id.ts` con una alternativa propia: sin ella, crear un presupuesto desde el móvil fallaría en desarrollo. En producción no aplica, porque el hosting estático sirve por HTTPS.

## Pruebas automáticas

```bash
npm test              # ejecuta todo una vez
npm run test:watch    # se queda observando cambios
```

Qué cubren, en orden de importancia:

| Archivo | Qué garantiza |
|---|---|
| `src/dominio/calculo.test.ts` | Los tres importes del ejemplo de referencia: **2.120,00 €**, **2.280,00 €** y **2.420,00 €**. Y que un cliente particular nunca lleva retención, aunque esté activada |
| `src/dominio/dinero.test.ts` | Céntimos, redondeo de mitades hacia arriba y formato `1.234,56 €` |
| `src/dominio/numeracion.test.ts` | `AAAA-NNN`, reinicio anual y que eliminar un presupuesto deja hueco sin reutilizarlo |
| `src/dominio/fechas.test.ts` | Caducidad a 30 días naturales y formato `DD/MM/AAAA` |
| `src/dominio/validacion.test.ts` | Qué falta para poder descargar el PDF, incluido el NIF del cliente empresa |
| `src/almacen/copia.test.ts` | Exportar e importar deja los datos idénticos, contador incluido; un archivo inválido no toca nada |
| `src/pantallas/flujos.test.tsx` | Tres flujos: crear presupuesto y ver totales, PDF bloqueado por datos incompletos, duplicar presupuesto |

Si alguna prueba de `calculo` falla, **no se sigue**: es el criterio SC-003 de la spec el que está roto.

## Construir y publicar

```bash
npm run build      # genera la carpeta dist/ con archivos estáticos
npm run preview    # sirve dist/ en local para revisarlo antes de subirlo
```

Publicar es subir el contenido de `dist/` a cualquier hosting de archivos estáticos (Netlify, Vercel, Cloudflare Pages, GitHub Pages). **No hace falta configurar nada más**: no hay variables de entorno, ni secretos, ni reglas de reescritura de rutas, porque la navegación usa direcciones con `#`.

---

## Validación manual

Guion para comprobar que el producto hace lo que la spec promete. **No requiere leer código, ni consola, ni registros.** Hazlo preferiblemente en el móvil: es el escenario real.

> Antes de empezar, usa una ventana de navegación privada o borra los datos del sitio, para partir de cero.

### V1 · Primer arranque (FR-039, FR-040, SC-011)

1. Abre la aplicación por primera vez.
2. **Esperado**: no te obliga a configurar nada. La lista de presupuestos está vacía y te explica qué es y cómo crear el primero.

### V2 · El ejemplo de referencia cuadra al céntimo (CA1, SC-003)

1. Crea un presupuesto. Cliente: `Estudio Norte S.L.`, tipo **empresa/autónomo**, NIF `B12345678`.
2. Añade la línea `Diseño de página web`, cantidad 1, precio `1500`.
3. Añade la línea `Sesión de fotos de producto`, cantidad 1, precio `500`.
4. Deja el IVA en 21 % y activa la retención de IRPF al 15 %.
5. **Esperado, exactamente**: Base 2.000,00 € · IVA (21 %) 420,00 € · Retención −300,00 € · **Total 2.120,00 €**.

### V3 · Los impuestos se recalculan solos (CA2, CA8)

1. En ese mismo presupuesto, cambia la retención de 15 % a 7 %. → **Total 2.280,00 €**.
2. Desactívala. → **Total 2.420,00 €**.
3. Vuelve a activarla al 15 % y cambia el IVA a 10 %. → IVA 200,00 € y **Total 1.900,00 €**.
4. Deja de nuevo IVA 21 % y retención 15 %.
5. **Esperado**: en ningún momento has pulsado un botón de "recalcular".

### V4 · Manda el tipo de cliente (CA3, CL3)

1. Con la retención activada, cambia el cliente a **particular**.
2. **Esperado**: la retención desaparece del desglose y el **Total sube a 2.420,00 €**.
3. Devuélvelo a empresa/autónomo.

### V5 · Numeración (CA4)

1. Fíjate en el número del presupuesto actual (`AAAA-001` si es el primero del año).
2. Crea otro presupuesto cualquiera.
3. **Esperado**: recibe el número siguiente (`AAAA-002`).
4. Bórralo y crea uno nuevo. **Esperado**: el nuevo es el `AAAA-003`, no reaprovecha el 002.

### V6 · El PDF (CA5, FR-025, FR-026, FR-027)

1. Intenta descargar el PDF del presupuesto **sin haber rellenado el perfil**. → **Esperado**: te avisa de que faltan tu nombre y tu NIF.
2. Rellena el perfil (nombre, NIF y un logo) y vuelve a intentarlo.
3. **Esperado en el PDF descargado**: logo, tus datos, los del cliente, el número, la fecha de emisión, la fecha concreta de caducidad, la tabla de las dos líneas y el desglose completo terminando en **2.120,00 €**. Comprueba de paso que "Diseño" y el símbolo "€" se ven bien.
4. Cambia el cliente a particular y descarga otra vez. → **Esperado**: no aparece ninguna línea de retención.
5. Pon el IVA a 0 % y descarga. → **Esperado**: aparece el texto **"Operación exenta de IVA"**.

### V7 · Editar líneas y duplicar (CA6, CA12, CA13)

1. Borra una línea. → Los totales se actualizan al instante.
2. Vuelve a añadirla y descarga el PDF otra vez. → **Esperado**: mismo número de presupuesto, contenido actualizado.
3. Desde la lista, duplica el presupuesto. → **Esperado**: mismas líneas y mismo cliente, pero número nuevo y fecha de hoy. El original no ha cambiado.

### V8 · Todo sigue ahí (CA7, FR-028a)

1. Con un presupuesto a medio escribir y **sin pulsar ningún botón de guardar**, cierra la pestaña del navegador por completo.
2. Vuelve a abrir la aplicación.
3. **Esperado**: tu perfil, tu catálogo y todos tus presupuestos siguen ahí, incluido el que dejaste a medias.

### V9 · Copia de seguridad (SC-010, FR-037)

1. Exporta la copia de seguridad. Se descarga un archivo `presupuestospro-copia-AAAA-MM-DD.json`.
2. Borra los datos del sitio en el navegador (o abre otra ventana privada) y comprueba que la aplicación está vacía.
3. Importa el archivo descargado.
4. **Esperado**: vuelve todo, logo incluido. Crea un presupuesto nuevo y comprueba que **el número continúa donde lo dejaste**, sin repetir ninguno.
5. Intenta importar cualquier otro archivo que no sea una copia. → **Esperado**: te avisa y tus datos no se tocan.

### V10 · En el móvil (Principio de móvil primero)

1. Abre la aplicación en el teléfono y repite V2 y V6.
2. **Esperado**: los campos de importe abren el teclado numérico, se puede pulsar todo con el dedo sin ampliar, la página no se desplaza en horizontal y el PDF se descarga igual que en el ordenador.

---

## Prueba del objetivo de negocio (SC-001)

Con el perfil ya configurado y el catálogo con tres servicios, cronométrate: **desde abrir la aplicación hasta tener el PDF descargado deben pasar menos de 5 minutos**. Ese es el criterio que justifica el producto entero.
