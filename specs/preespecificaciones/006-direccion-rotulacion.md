# Pre-especificación 006 · Dirección C «Rotulación»

> **Qué es este documento**: la entrada para `/speckit.specify`. No es la spec: es el
> encargo completo del que la spec debe salir. Se pega tal cual como descripción de la
> feature.

- **Rama prevista**: `006-direccion-rotulacion`
- **Fecha**: 2026-08-19
- **Relación con las otras dos**: las pre-especificaciones 004, 005 y 006 son **tres
  respuestas mutuamente excluyentes al mismo encargo**. Se implementan en tres ramas
  paralelas partidas de `main` para poder verlas y compararlas en el navegador. **Solo una
  se fusiona**; las otras dos se conservan sin borrar, como las ramas de features anteriores.
- **Modifica**: la capa visual que estableció la [spec 002](../002-index-y-rediseno-visual/).
  No toca la 001 ni la 003.

---

## Clarifications

### Session 2026-08-19

- Q: ¿Cuánto hay que implementar en cada una de las tres ramas antes de elegir la ganadora?
  → A: **Las tres completas.** Cada rama es un frontend independiente e intercambiable: las
  cinco pantallas y el PDF, con la funcionalidad y los datos guardados intactos, de modo que
  cambiar de rama y recargar el navegador muestre exactamente los mismos presupuestos.
- Q: ¿Se incrusta la tipografía Inter o se renuncia a ella y se usa la del sistema?
  → A: **Se incrusta.** Inter variable, subset latino, servida desde el propio dominio.
  Enmienda el FR-020a **solo en esta rama** y obliga a vigilar el presupuesto de 150 KB. Si
  esta dirección no gana, la enmienda se va con ella. Comparar una dirección rebajada contra
  dos completas invalidaría la comparación.
- Q: ¿Qué política de iconos se aplica, y se aplica igual en las tres direcciones? → A:
  **Icono acompañado siempre de su rótulo, con el mismo inventario y en los mismos sitios en
  las tres.** Van dibujados en el marcado, sin archivo ni biblioteca externa. Lo único que
  cambia entre direcciones es el trazo con que se dibujan, para que lo que se compare siga
  siendo la dirección visual y no una decisión de producto distinta en cada rama.
- Q: Cuando las tres ramas estén terminadas, ¿con qué criterio se elige la ganadora? → A:
  **Con el mismo presupuesto de ejemplo en las tres**, comparando primero los tres PDF uno al
  lado del otro y después las portadas y las listas con esos mismos datos. Decide el
  propietario del producto. El protocolo completo está en
  [README.md](./README.md#cómo-se-elige-la-ganadora), y funciona porque las tres ramas
  comparten claves de `localStorage` y formato de lo guardado.

---

## Objetivo

Sustituir el sistema visual actual de PresupuestosPro por uno con voz propia, sin cambiar ni
una función, ni un cálculo, ni un dato guardado, ni el contenido informativo del PDF.

El problema que se resuelve no es de accesibilidad ni de usabilidad —eso la spec 002 ya lo
dejó cumplido y medido— sino de **composición y carácter**: hoy la aplicación se lee como una
plantilla de framework sin decidir. El diagnóstico concreto del que parte este encargo:

1. Tipografía enteramente del sistema, con una escala de 24/22/18/16/14 px cuyos dos primeros
   peldaños se diferencian en un 9%: no es una escala, es ruido.
2. El color de marca `#1d4ed8` es un valor por defecto de framework, y hace cinco trabajos
   distintos a la vez (rótulo, pestaña activa, botón principal, número de presupuesto y
   títulos de las tarjetas de acceso), así que ya no significa ninguno.
3. En tema oscuro, fondo `#14171a` y superficie `#1e2227` se separan por unos 4 puntos de
   luminancia: lo que dibuja cada tarjeta es un borde de 1 px. No hay elevación.
4. La escala de espaciado se agota en 32 px, de modo que el título de página, la entradilla,
   la acción principal y las tarjetas de la portada están todos a 16 px unos de otros, igual
   que una etiqueta de su campo. Cuando todo respira igual, nada respira.
5. La jerarquía está invertida: el «1» de «1 presupuesto» es, a 22 px y peso 700, el elemento
   tipográficamente más potente de la portada después del título.
6. Un único radio de 8 px para botón, tarjeta, campo y fila; cuatro botones seguidos del mismo
   tamaño y peso en la barra de la lista; distintivo «Vigente» como rectángulo de 4 px de
   radio; cero iconografía.
7. Los estados casi no existen: solo `:hover` y `:focus-visible`. «Exportar todo (.zip)» es
   visualmente idéntico antes, durante y después de comprimir. «Eliminar» va en rojo
   permanente, gastando en reposo la única señal de peligro del sistema.

**Restricción rectora** (heredada de la spec 002 y vigente aquí sin cambios): si un cambio
propuesto altera un importe, un número de presupuesto, un dato guardado o el conjunto de datos
que aparece en el PDF, queda fuera de esta feature.

## Usuarios

- **El freelancer español que vende imagen**: diseñador, ilustrador, fotógrafo, agencia de
  una persona, consultor de marca. Emite entre 5 y 30 presupuestos al año y compite en un
  mercado donde el aspecto del documento forma parte de la propuesta. Su cliente juzga el
  presupuesto antes de leerlo.
- **El cliente que recibe el presupuesto**: no entra nunca en la aplicación. Solo ve el PDF,
  casi siempre adjunto en un correo y con frecuencia impreso o reenviado a quien aprueba el
  gasto. En esta dirección es, con mayor probabilidad, un responsable de marketing, un
  pequeño empresario o un particular.
- **Quien valida esta feature**: una persona no técnica, con el navegador y un móvil, sin leer
  código ni consola (Principio IV de la constitución).

## Dirección visual elegida (decisión de producto: dirección C «Rotulación»)

**Referencias reales**: Stripe Dashboard y Notion Calendar (antes Cron). Las dos comparten la
misma apuesta: claro, mucho aire, **un solo acento saturado** y tarjetas que flotan de verdad
sobre el lienzo gracias a sombras de dos capas, no a bordes de 1 px.

**Principio rector**: la interfaz debe parecer un **producto**, no una utilidad. Es el
registro visual reconocible de una herramienta de 2026, y la que un cliente asociará
inmediatamente con software bien hecho.

**Las tres decisiones que la definen**:

1. **Escala tipográfica con saltos reales.** Los peldaños se separan por un factor cercano a
   1,4 en vez del 9% actual: 36 / 24 / 20 / 16 / 13 px. La jerarquía la hacen el tamaño y el
   aire, no el color, y se percibe sin comparar dos elementos.
2. **Un solo acento saturado, el violeta, con un único trabajo.** El violeta marca **la acción
   principal y la sección activa, y nada más**. Los números de presupuesto y los títulos de
   las tarjetas de acceso dejan de ir en color y pasan a distinguirse por peso. Un acento que
   marca cinco cosas no marca ninguna.
3. **Elevación de verdad.** Las tarjetas y las filas dejan de dibujarse con un borde de 1 px y
   pasan a sostenerse sobre una sombra de dos capas —una de contacto y una difusa—, con un
   segundo nivel para el elemento sobrevolado.

**Sensación que transmite al cliente que recibe el presupuesto**: producto contemporáneo y
bien financiado. Transmite solvencia y buen gusto neutro; el riesgo, asumido de forma
consciente, es parecerse a otras cuarenta herramientas del mismo año.

**Encaje con el PDF**: el documento se queda en `helvetica` —la que jsPDF ya usa— y hereda de
la pantalla el violeta del filete de cabecera, el gris de los metadatos y el ritmo de espaciado.
Es la dirección cuyo PDF cambia menos de las tres, y a propósito: aquí el trabajo de carácter
está en la pantalla.

## Alcance

- **Las cinco pantallas**: portada, lista de presupuestos, editor de presupuesto, catálogo y
  perfil. Ninguna se libra: una dirección visual aplicada a medias no es una dirección.
- **La navegación común** y todos los componentes compartidos: botones, campos, avisos,
  distintivo, estado vacío, tarjeta, filas de la lista y bloque de totales.
- **El PDF**: color del filete, jerarquía de la cabecera y ritmo del bloque de totales. **Su
  contenido informativo no cambia en absoluto.**
- **Los tres archivos de estilo** (`tema.css`, `base.css`, `pantallas.css`) y `temaPdf.ts`.

**Esta rama es un frontend completo e intercambiable.** No es una maqueta ni una muestra
parcial: al terminar, la aplicación funciona entera con esta dirección puesta, y se puede
alternar con las ramas 004 y 005 sin más que cambiar de rama y recargar. La funcionalidad y
los datos guardados son los mismos en las tres: las claves de `localStorage`
(`presupuestospro.v1.datos` y `presupuestospro.v1.logo`) y el formato de lo que guardan **no
cambian**, así que los presupuestos creados con una dirección se ven y se editan con las otras
dos sin conversión ni pérdida.

## Reglas de diseño (tokens)

Todo lo que sigue vive en `src/estilos/tema.css` y en ningún otro sitio (FR-018 vigente). Los
nombres de token **no cambian**: cambian sus valores. Eso mantiene intacto el contrato
`contracts/sistema-visual.md` de la spec 002 y hace el cambio verificable de un vistazo.

### Color de pantalla — tema claro, el principal (12 tokens, el tope del FR-019)

| Token | Valor | Uso |
|---|---|---|
| `--fondo` | `#F2F4F7` | Lienzo sobre el que flotan las tarjetas |
| `--papel` | `#FFFFFF` | Tarjetas, filas, campos, barra de navegación |
| `--tinta` | `#101828` | Texto corriente y titulares |
| `--tinta-suave` | `#667085` | Metadatos, etiquetas, ayuda, rótulos del resumen |
| `--marca` | `#6541F2` | Violeta: acción principal y sección activa, nada más |
| `--marca-oscura` | `#4B22D6` | Sobrevuelo y estado pulsado de la acción principal |
| `--borde` | `#EAECF0` | Filetes y separadores (borde decorativo, exento del 3:1) |
| `--borde-campo` | `#7A8496` | Contorno de campos (borde de control, ≥ 3:1) |
| `--peligro` | `#B42318` | Errores y confirmación de borrado |
| `--vigente` | `#067647` | Distintivo Vigente |
| `--caducado` | `#B54708` | Distintivo Caducado |
| `--sombra` | `rgb(16 24 40 / 8%)` | Color base de las dos elevaciones |

### Color de pantalla — tema oscuro (los mismos 12 nombres)

| Token | Valor |
|---|---|
| `--fondo` | `#0F1117` |
| `--papel` | `#171A21` |
| `--tinta` | `#ECEEF3` |
| `--tinta-suave` | `#9AA3B2` |
| `--marca` | `#A78BFA` |
| `--marca-oscura` | `#C4B5FD` |
| `--borde` | `#262A33` |
| `--borde-campo` | `#7C8595` |
| `--peligro` | `#FF9A92` |
| `--vigente` | `#4ADE9B` |
| `--caducado` | `#F5B851` |
| `--sombra` | `rgb(0 0 0 / 45%)` |

### Color del PDF (4 tokens, fuera del tope; FR-019a y FR-030a vigentes)

| Token | Valor |
|---|---|
| `--pdf-tinta` | `#101828` |
| `--pdf-tinta-suave` | `#667085` |
| `--pdf-marca` | `#6541F2` |
| `--pdf-linea` | `#EAECF0` |

El PDF sigue saliendo **siempre en claro**, esté como esté el aparato del freelancer.

### Tipografía

- `--familia`: `Inter, 'Segoe UI Variable Display', 'Segoe UI', system-ui, -apple-system,
  sans-serif`. **Una sola familia**, y esta vez **sí se incrusta**: es la única de las tres
  direcciones que lo hace, y la decisión está tomada a conciencia (ver Clarifications).
  Condiciones de la incrustación, todas obligatorias:
  - **Inter variable**, un solo archivo `.woff2`, con el eje de peso cubriendo 400–650.
  - **Subset latino** (`latin` y `latin-ext`): el producto es solo para España, así que el
    cirílico, el griego y el vietnamita sobran.
  - **Servida desde el propio dominio**, nunca desde un CDN ni desde Google Fonts. La regla
    de «cero recursos externos» sigue intacta: no se contacta con ningún tercero.
  - **`font-display: swap`** y la cadena de reserva del sistema declarada, para que la
    primera pintura no espere a la fuente.
  - **Tope de 40 KB** para el archivo, y el presupuesto global de 150 KB comprimidos sigue
    siendo el mismo: si no cabe, se recorta el subset, no el presupuesto.
- **Cinco tamaños**: `--texto-titulo` 36 px · `--texto-destacado` 24 px ·
  `--texto-seccion` 20 px · `--texto-base` 16 px · `--texto-menor` 13 px. La progresión
  ronda el factor 1,4: cada peldaño se distingue del anterior sin ponerlos uno al lado del otro.
- **Tres grosores**: 400 / 500 / 650. El 650 sustituye al 700 actual: con titulares de 36 px,
  el negro puro pesa demasiado.
- **Los campos de formulario van siempre a 16 px.** El tamaño de 13 px queda para metadatos y
  etiquetas, **nunca para un campo**: por debajo de 16 px iOS amplía la página al enfocarlo y
  se rompe el «sin desplazamiento horizontal» del FR-027.
- **Tracking**: −0.02em en `--texto-titulo`, −0.01em en `--texto-destacado`, 0 en el resto.
- **Cifras tabulares** en todos los importes y en las cifras del resumen de actividad.

### Espaciado, radios y elevación

- **Escala de ocho pasos**: 4 · 8 · 12 · 16 · 24 · 32 · **48** · **64** px. Los dos últimos
  son nuevos y esta dirección los usa mucho: el aire es la mitad de su carácter.
- **Ritmo obligado**: 64 px por encima y por debajo del contenido de la página; 48 px entre
  bloques mayores; 32 px entre tarjetas; 24 px de relleno interior de tarjeta; los pasos de 4
  a 16 px, solo dentro de un componente.
- **Dos radios**: `--radio` 12 px para tarjetas, filas y botones; `--radio-menor` 999 px para
  el distintivo, que pasa a ser una **píldora**. El salto entre los dos es intencionado y es
  parte del lenguaje.
- **Dos elevaciones**, ambas construidas sobre `--sombra`, sin añadir un decimotercer color:
  `--elevacion-1` = `0 1px 2px var(--sombra), 0 1px 3px var(--sombra)` para tarjetas y filas
  en reposo; `--elevacion-2` = `0 4px 8px var(--sombra), 0 12px 28px var(--sombra)` para el
  elemento sobrevolado y la barra de navegación fija. **Las tarjetas pierden el borde de
  1 px**: quien las dibuja es la sombra.
- **Zona pulsable**: 44 px de alto mínimo, sin cambios. Los botones principales suben a 48 px.

### Movimiento

`--transicion` 150 ms y `--aparicion` 200 ms, con el tope de 200 ms y la supresión total con
`prefers-reduced-motion`, todo sin cambios. Esta dirección añade una sola cosa: el elemento
sobrevolado **sube 1 px** al pasar de `--elevacion-1` a `--elevacion-2`. Es el único
desplazamiento admitido en toda la aplicación, y nunca afecta a un importe ni a un recuento.

### Componentes: cambios exigidos

- **Jerarquía de botones en tres niveles**: principal (relleno violeta, 48 px de alto),
  secundario (contorno) y terciario (solo texto). En la barra de la lista, «Nuevo presupuesto»
  es principal; «Exportar todo (.zip)» es secundario; «Exportar copia de seguridad» e
  «Importar copia» son terciarios.
- **«Eliminar» deja de ir en rojo en reposo**: terciario en `--tinta-suave`, adopta
  `--peligro` solo al sobrevolarlo o enfocarlo.
- **Estado de trabajo**: todo botón que dispare una tarea larga queda deshabilitado mientras
  trabaja y **cambia su propio rótulo** («Exportando… 3 de 12»). El contador deja de vivir en
  un párrafo aparte.
- **Estado pulsado**: `:active` en todo control, resuelto bajando a `--elevacion-1` y a
  `--marca-oscura`. Hoy no existe.
- **Fila de presupuesto**: sube a `--elevacion-2` al sobrevolarla; el número pierde el violeta
  y queda en `--tinta` a peso 650; el importe es el único elemento de la fila a 20 px.
- **Distintivo como píldora** con fondo tenue de su propio color y texto del color pleno, en
  vez de contorno. Debe cumplir el listón de contraste igual que ahora (FR-028b).
- **Tarjetas de acceso de la portada**: dejan de ser tres bloques de texto plano. Cada una
  lleva su icono y una jerarquía interna de título y descripción con el aire de la nueva escala.
- **Resumen de actividad**: las cifras suben a 24 px y **pierden el color** cuando valen cero.
  Un cero nunca se pinta de color de alerta.

### Iconografía (política común a las tres direcciones)

Decidida el 2026-08-19 y **idéntica en las ramas 004, 005 y 006**, para que lo que se compare
entre ellas sea la dirección visual y no una decisión de producto distinta en cada una:

- **Todo icono va acompañado de su rótulo de texto**; nunca lo sustituye. Ni en la lista, ni
  en la barra de acciones, ni en móvil.
- **Dibujados en línea en el marcado** (SVG), heredando el color del texto. Sin archivo, sin
  biblioteca y sin fuente de iconos: la regla de cero recursos externos no se toca. Tampoco
  vale resolverlos con la tipografía incrustada.
- **Ocultos al lector de pantalla** (`aria-hidden`), porque el rótulo ya dice lo que hacen y
  leerlo dos veces estorba.
- **Tamaño**: 16 px junto a texto de 14 a 16 px; 20 px en las tarjetas de acceso de la portada.
- **Inventario cerrado de catorce, ni uno más**: Abrir, Duplicar, Eliminar, Nuevo presupuesto,
  Descargar PDF, Exportar todo (.zip), Exportar copia de seguridad, Importar copia, Añadir
  línea, Presupuestos, Catálogo, Perfil, aviso de error y aviso de información.
- **Cada dirección los dibuja con su propio trazo**, y ahí sí se diferencian. En esta:
  **trazo redondeado de 1,75 px con remates y uniones redondos**, a juego con el radio de
  12 px y la píldora del distintivo.

## Enmiendas a la spec 002

Esta feature **enmienda** los siguientes requisitos. La spec debe recogerlo expresamente:

| Requisito | Hoy | Queda |
|---|---|---|
| FR-020a | «El sistema MUST NOT incorporar ningún archivo de tipografía al proyecto» | **Se incorpora uno y solo uno**: Inter variable, subset latino, ≤ 40 KB, servida desde el propio dominio y con reserva del sistema declarada. Sigue sin contactarse con ningún tercero y el presupuesto de 150 KB no se toca. La enmienda es **exclusiva de esta rama**: si esta dirección no se fusiona, decae con ella |
| FR-021 | Escala de espaciado usada hasta 32 px | Escala de **ocho pasos hasta 64 px**, con ritmo mínimo entre bloques |
| FR-021a | Ninguna animación de desplazamiento | Se admite **un único** desplazamiento de 1 px al sobrevolar una tarjeta o una fila. Sigue sin animarse ningún importe ni recuento, y `prefers-reduced-motion` lo suprime |
| FR-027a | Ancho máximo de **880 px** | Ancho máximo de **960 px**, para que el aire nuevo no se coma el ancho útil. **No se añade ningún punto de corte**: los dos existentes (600 px y 720 px) siguen siendo los únicos |

**No se enmiendan** y siguen vigentes tal cual: FR-018 (definición única), FR-019 y FR-019a
(topes de 12 y 4 colores), FR-020 (**una sola familia**, cinco tamaños y tres grosores),
FR-022 (jerarquía por tamaño y grosor), FR-023 y FR-023a, FR-024, FR-025, FR-026 a FR-026d,
FR-027, FR-028 a FR-028c, FR-029 a FR-029e, FR-030a y FR-031.

Con la incrustación de Inter resuelta, esta dirección enmienda **cuatro** requisitos: más que
la 004 (tres) y bastante menos que la 005 (seis). La enmienda al FR-020a es la única de las
tres pre-especificaciones que toca la regla de «cero recursos propios», y por eso queda
acotada por escrito a esta rama.

## Invariantes que no se tocan

- Cálculos, numeración `AAAA-NNN`, caducidad a 30 días, persistencia en `localStorage`,
  claves de almacenamiento y formato de la copia `.json`.
- El conjunto de datos del PDF: número, fechas, partes, líneas, base, IVA, retención y total.
- Los dos puntos de corte de 600 px y 720 px: **no se añade ninguno**.
- Cero peticiones de red tras la carga inicial, cero fuentes y recursos externos, cero
  dependencias nuevas.
- `src/pantallas/flujos.test.tsx` **pasa sin modificarse**: es la red de seguridad de que esto
  ha sido un cambio de presentación y nada más.

## Criterios de aceptación verificables (sí/no)

Todos comprobables con el navegador, un móvil y el PDF descargado; ninguno exige leer código
salvo los marcados con «(archivo)», que se resuelven con una búsqueda de texto.

- **CA-01** · Buscar `#`, `rgb(` o `hsl(` en `base.css`, `pantallas.css` y `src/pdf/*.ts` da
  **cero** resultados. (archivo)
- **CA-02** · `tema.css` declara **exactamente 12** colores en tema claro y **los mismos 12
  nombres** en oscuro, más 4 de PDF fuera del bloque oscuro. (archivo)
- **CA-03** · `tema.css` declara **exactamente 5** tamaños de texto, **una sola familia** y
  **3** grosores. (archivo)
- **CA-04** · El violeta aparece **solo** en la acción principal y en la sección activa de la
  navegación. Recorridas las cinco pantallas, no hay ningún otro elemento violeta.
- **CA-05** · En la portada, el título de página se distingue del título de tarjeta y este del
  texto corriente **sin ponerlos uno al lado del otro**.
- **CA-06** · Tapando los bordes de una tarjeta, la tarjeta sigue distinguiéndose del lienzo:
  quien la dibuja es la sombra, no el borde.
- **CA-07** · Al sobrevolar una fila de la lista, la fila sube y su sombra crece.
- **CA-08** · El distintivo de situación se ve como una **píldora** de esquinas completamente
  redondeadas, con fondo tenue y su rótulo siempre escrito.
- **CA-09** · Con **cero presupuestos caducados**, el «0» del resumen **no** se ve en ámbar.
- **CA-10** · «Eliminar» **no** se ve rojo hasta que se sobrevuela o se enfoca con el teclado.
- **CA-11** · Al pulsar «Exportar todo (.zip)» con dos o más presupuestos, el propio botón
  queda deshabilitado y su rótulo cambia a «Exportando… N de M» hasta que acaba.
- **CA-12** · Todo botón, enlace y campo cambia visiblemente al **pulsarlo** (no solo al
  sobrevolarlo), y muestra contorno de foco al llegar con el tabulador.
- **CA-13** · Recorridas las cinco pantallas, **ningún icono aparece sin su rótulo de texto al
  lado**, tampoco a 360 px de ancho. Las tres tarjetas de acceso de la portada llevan el suyo.
- **CA-13a** · Los iconos usados son los **catorce** del inventario y ninguno más, y son los
  mismos catorce que en las ramas 004 y 005.
- **CA-14** · Abierto el PDF junto al de referencia guardado antes de empezar, **los doce datos
  coinciden**: número, fecha de emisión, fecha de caducidad, datos del freelancer, datos del
  cliente, cada línea con cantidad y precio, base imponible, IVA, retención y total.
- **CA-15** · Pegados en un comprobador de contraste gratuito, alcanzan al menos 4,5:1 en
  ambos temas: `--tinta`/`--fondo`, `--tinta`/`--papel`, `--tinta-suave`/`--papel`,
  `--marca`/`--papel`, el blanco sobre `--marca`, `--peligro`/`--papel`, `--vigente`/`--papel`
  y `--caducado`/`--papel`, **incluido el texto de la píldora sobre su fondo tenue**. Y al
  menos 3:1 `--borde-campo`/`--papel`.
- **CA-16** · En un iPhone real, tocar cualquier campo de formulario **no** amplía la página.
- **CA-17** · A 360 px de ancho, ninguna de las cinco pantallas se desplaza en horizontal y
  toda zona pulsable sigue midiendo 44 px o más de alto.
- **CA-18** · En una ventana de 1440 px, el contenido ocupa como mucho 960 px de ancho.
- **CA-19** · Con el movimiento reducido activado en el sistema, no queda ninguna transición,
  ninguna aparición **y ningún desplazamiento al sobrevolar**.
- **CA-20** · Con la pestaña de Red del navegador abierta y filtrando por fuentes, la carga de
  la aplicación solicita **exactamente un** archivo `.woff2`, **servido desde el mismo dominio
  que la aplicación** y de **40 KB o menos**. No hay ninguna petición a Google Fonts ni a
  ningún otro tercero, ni durante la carga ni después.
- **CA-20a** · Con la red cortada a mitad de carga —o antes de que llegue la fuente—, el texto
  se ve igualmente con la tipografía del sistema: la página nunca se queda en blanco esperando.
- **CA-21** · `npm run build` deja el paquete inicial en **150 KB comprimidos o menos**,
  **contando el `.woff2`**.
- **CA-22** · `npm test` pasa entero y `src/pantallas/flujos.test.tsx` **no ha sido modificado**
  por esta feature. (archivo)
- **CA-23** · Creado un presupuesto en esta rama, al cambiar a `004-direccion-despacho` o a
  `005-direccion-terminal`, reconstruir y recargar el navegador, **el presupuesto sigue ahí**
  con su número, su cliente y sus importes intactos. Y al volver, también.
- **CA-24** · Las cinco pantallas están rediseñadas y son utilizables: portada, lista, editor,
  catálogo y perfil. Ninguna se ha quedado con el aspecto anterior.

## Fuera de alcance

- Cualquier cambio en cálculos, numeración, caducidad, validación, persistencia o formato de
  la copia `.json`.
- Añadir, quitar o reordenar **datos** del PDF. El documento cambia de aspecto, no de
  contenido.
- Los estados Borrador, Enviado, Aceptado y Rechazado, y cualquier campo de estado guardado:
  la spec 001 (FR-032) los excluyó y esta feature no lo enmienda.
- La sección «Clientes»: excluida en la spec 001 (FR-008), sigue excluida.
- **Cualquier archivo de tipografía que no sea el único `.woff2` de Inter** autorizado en las
  reglas de diseño: ni una segunda familia, ni pesos estáticos sueltos, ni fuentes de iconos,
  ni subsets adicionales de alfabetos que el producto no usa.
- **Servir la fuente desde un tercero** (Google Fonts, CDN o similar), aunque sea más cómodo.
- **Incrustar tipografías en el PDF**: el documento se queda con las que jsPDF trae de serie.
- Iconos como archivo o biblioteca externa, ilustraciones, degradados, imágenes decorativas y
  cualquier recurso servido desde fuera. Los iconos permitidos van dibujados en el marcado.
- Selector de tema claro/oscuro dentro de la aplicación (FR-028c).
- Nuevos puntos de corte responsivos.
- Librería de componentes, framework de CSS, CSS-in-JS o cualquier dependencia nueva.
- Rediseñar el flujo, mover funciones de sitio o añadir pantallas.
- Modo de impresión de la pantalla, animaciones de entrada por elemento y modo de alto
  contraste propio.

## Decisiones abiertas para `/speckit.clarify`

1. ~~**La tipografía**: ¿se incrusta Inter o se renuncia a ella?~~ **Resuelta el 2026-08-19:
   se incrusta**, con las cinco condiciones que fijan las reglas de diseño. Ver Clarifications.
2. **Ancho de 960 px** frente a los 880 px de hoy: es una enmienda pequeña pero real al
   FR-027a. ¿Se acepta o el aire nuevo se compensa recortando el relleno interior?
3. **Radio de 12 px en botones de 48 px**: puede leerse como blando en el editor, donde hay
   muchos controles pequeños seguidos. ¿Los controles de línea del editor bajan a 8 px, o el
   radio es único de verdad?
4. **Violeta como acento**: es el color más asociado a producto de software actual y por eso
   mismo el menos distintivo. ¿Se mantiene, o se busca un acento con más personalidad
   asumiendo que se aleja de las referencias?

## Riesgos y contrapartidas

- **Es la dirección con más riesgo de parecerse a todo lo demás.** Cumple el encargo de
  «parecer de 2026» de la forma más literal y por eso mismo es la más sustituible: dentro de
  tres años será reconocible como «diseño de 2026», mientras que la dirección A envejecerá
  mucho más despacio.
- **Es la única que mete un recurso propio en el proyecto.** Incrustar Inter resuelve su punto
  débil de calidad, pero abre tres frentes que las otras dos no tienen: el presupuesto de
  150 KB pasa a estar ajustado, hay que vigilar que nadie añada un segundo archivo más
  adelante, y aparece por primera vez un activo que mantener (subset, versión, licencia SIL
  OFL). Si esta dirección se fusiona, la enmienda al FR-020a deja de ser temporal y pasa a ser
  la nueva regla del proyecto.
- **Y si la fuente tarda, la primera pintura no es la definitiva**: con `font-display: swap`
  el texto salta de la tipografía del sistema a Inter al llegar el archivo. Es preferible a la
  página en blanco, pero es un salto visible que las direcciones A y B no tienen.
- **El aire cuesta pantalla**: con 64 px de margen y 32 px entre tarjetas, en un portátil de
  768 px de alto la portada deja de caber entera. Es una contrapartida asumida, no un defecto
  a corregir después.
- **El PDF cambia poco.** Si lo que se busca es impresionar al cliente que recibe el
  documento —y no al freelancer que usa la herramienta—, esta dirección invierte el esfuerzo
  en el sitio equivocado. La A hace justo lo contrario.
