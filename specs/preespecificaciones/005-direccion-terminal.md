# Pre-especificación 005 · Dirección B «Terminal»

> **Qué es este documento**: la entrada para `/speckit.specify`. No es la spec: es el
> encargo completo del que la spec debe salir. Se pega tal cual como descripción de la
> feature.

- **Rama prevista**: `005-direccion-terminal`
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
- Q: ¿La lista y el editor se ensanchan a 1120 px mientras las otras tres pantallas se quedan
  en 880 px, o todas mantienen un mismo ancho? → A: **1120 px en las cinco pantallas.** Un
  ancho único mantiene la barra de navegación y el contenido siempre alineados —dos anchos
  harían saltar el rótulo al cambiar de sección—, y en perfil y catálogo los formularios se
  limitan **por dentro** para que ningún campo quede de 1000 px de ancho.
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

- **El freelancer español técnico**: desarrollador, consultor de sistemas, analista, perfil
  de datos. Emite entre 10 y 60 presupuestos al año, muchos de ellos variaciones de otros
  anteriores, y trabaja casi siempre en escritorio con el aparato en modo oscuro. Duplica más
  de lo que crea desde cero, y revisa la lista más de lo que la lee.
- **El cliente que recibe el presupuesto**: no entra nunca en la aplicación. Solo ve el PDF,
  casi siempre adjunto en un correo y con frecuencia impreso o reenviado a quien aprueba el
  gasto. En esta dirección es, con mayor probabilidad, un responsable técnico o un jefe de
  producto, no un particular.
- **Quien valida esta feature**: una persona no técnica, con el navegador y un móvil, sin leer
  código ni consola (Principio IV de la constitución).

Esta dirección **elige explícitamente a un usuario y descarta a otro**: es la más potente para
el freelance técnico y la más hostil para el diseñador, el fotógrafo o el traductor.

## Dirección visual elegida (decisión de producto: dirección B «Terminal»)

**Referencias reales**: Linear y Raycast. Las dos comparten la misma apuesta: oscuro nativo
—no un tema alternativo—, monoespaciada para todo lo que sea un dato, densidad alta y la
elevación hecha con luz, no con bordes.

**Principio rector**: un presupuesto es un **registro con identificador**, no una carta. La
interfaz se comporta como una consola de trabajo: cada dato ocupa una columna fija, cada
identificador se lee como tal, y la pantalla cabe entera sin desplazar.

**Las tres decisiones que la definen**:

1. **Oscuro primero, y de verdad.** El tema oscuro deja de ser gris sobre gris: tres niveles
   de superficie separados por luminancia real, elevación por luz y bordes reducidos a
   estructura casi invisible. El tema claro se conserva íntegro (FR-028c) pero se diseña
   **después**, como conversión del oscuro.
2. **Monoespaciada para todo lo que sea dato.** Número de presupuesto, fechas, importes,
   cantidades, porcentajes de IVA y de retención y nombres de archivo van en mono tabular. El
   `2026-001` deja de ser texto y pasa a ser un identificador que se reconoce de un vistazo,
   igual que un hash o un ticket. Los titulares y el texto explicativo se quedan en sans.
3. **Densidad alta y lista tabular.** La fila de presupuesto se convierte en una fila de tabla
   con columnas alineadas —identificador, cliente, situación, importe, acciones— en lugar de
   una tarjeta con elementos flotando. Cabe el doble de presupuestos en la misma altura.

**Sensación que transmite al cliente que recibe el presupuesto**: rapidez y precisión de
ingeniero. Comunica «esto lo calcula un sistema, no un Excel». Es la dirección que mejor
transmite competencia técnica y la que peor transmite calidez.

**Encaje con el PDF**: jsPDF trae `courier` de serie, así que el documento puede llevar el
identificador, las fechas y los importes en la misma monoespaciada de la pantalla **sin
incrustar ningún archivo de fuente**. El cuerpo se queda en `helvetica`: un PDF entero en
Courier sería ilegible y no es lo que se pide.

## Alcance

- **Las cinco pantallas**: portada, lista de presupuestos, editor de presupuesto, catálogo y
  perfil. Ninguna se libra: una dirección visual aplicada a medias no es una dirección.
- **La navegación común** y todos los componentes compartidos: botones, campos, avisos,
  distintivo, estado vacío, tarjeta, filas de la lista y bloque de totales.
- **El PDF**: tipografía de los datos, filetes, cabecera de tabla y bloque de totales. **Su
  contenido informativo no cambia en absoluto.**
- **Los tres archivos de estilo** (`tema.css`, `base.css`, `pantallas.css`) y `temaPdf.ts`.

**Esta rama es un frontend completo e intercambiable.** No es una maqueta ni una muestra
parcial: al terminar, la aplicación funciona entera con esta dirección puesta, y se puede
alternar con las ramas 004 y 006 sin más que cambiar de rama y recargar. La funcionalidad y
los datos guardados son los mismos en las tres: las claves de `localStorage`
(`presupuestospro.v1.datos` y `presupuestospro.v1.logo`) y el formato de lo que guardan **no
cambian**, así que los presupuestos creados con una dirección se ven y se editan con las otras
dos sin conversión ni pérdida.

## Reglas de diseño (tokens)

Todo lo que sigue vive en `src/estilos/tema.css` y en ningún otro sitio (FR-018 vigente). Los
nombres de token existentes **no cambian**: cambian sus valores. Esta dirección añade **un
token nuevo**, `--superficie-alta`, y eso obliga a enmendar el FR-019 (ver más abajo).

### Color de pantalla — tema oscuro, el principal (13 tokens)

| Token | Valor | Uso |
|---|---|---|
| `--fondo` | `#0B0C0E` | Lienzo, casi negro |
| `--papel` | `#141619` | Superficie base: filas, campos, barra de navegación |
| `--superficie-alta` | `#1C1F24` | **Nuevo.** Cabecera de tabla, fila sobrevolada, bloque de totales |
| `--tinta` | `#E6E8EB` | Texto corriente y titulares |
| `--tinta-suave` | `#8A9099` | Metadatos, etiquetas, ayuda, cabeceras de columna |
| `--marca` | `#5B8CFF` | Azul eléctrico: sección activa, acción principal, foco |
| `--marca-oscura` | `#8FB0FF` | Sobrevuelo de la acción principal |
| `--borde` | `#23262B` | Estructura de la tabla (borde decorativo, exento del 3:1) |
| `--borde-campo` | `#6C737D` | Contorno de campos y botones (borde de control, ≥ 3:1) |
| `--peligro` | `#E5484D` | Errores y confirmación de borrado |
| `--vigente` | `#3FB27F` | Distintivo Vigente |
| `--caducado` | `#E0A34A` | Distintivo Caducado |
| `--sombra` | `rgb(0 0 0 / 50%)` | Color base de las dos elevaciones |

### Color de pantalla — tema claro (los mismos 13 nombres)

| Token | Valor |
|---|---|
| `--fondo` | `#F7F8F9` |
| `--papel` | `#FFFFFF` |
| `--superficie-alta` | `#EDEFF2` |
| `--tinta` | `#0B0C0E` |
| `--tinta-suave` | `#5C636D` |
| `--marca` | `#2F5FE0` |
| `--marca-oscura` | `#1F44A8` |
| `--borde` | `#E1E4E8` |
| `--borde-campo` | `#767E88` |
| `--peligro` | `#C0322F` |
| `--vigente` | `#0A7C53` |
| `--caducado` | `#8A5A00` |
| `--sombra` | `rgb(11 12 14 / 10%)` |

### Color del PDF (4 tokens, fuera del tope; FR-019a y FR-030a vigentes)

| Token | Valor |
|---|---|
| `--pdf-tinta` | `#0B0C0E` |
| `--pdf-tinta-suave` | `#5C636D` |
| `--pdf-marca` | `#2F5FE0` |
| `--pdf-linea` | `#E1E4E8` |

El PDF sigue saliendo **siempre en claro**, esté como esté el aparato del freelancer. Es
importante subrayarlo en esta dirección: el documento **no** hereda el fondo oscuro.

### Tipografía

- `--familia-mono`: `ui-monospace, 'Cascadia Code', 'SF Mono', Consolas, 'Liberation Mono',
  monospace`. Presente ya en Windows, macOS e iOS; **no se incrusta ningún archivo**.
- `--familia`: `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif` (sin cambios).
- **Cinco tamaños**: `--texto-titulo` 28 px · `--texto-destacado` 20 px ·
  `--texto-seccion` 18 px · `--texto-base` 16 px · `--texto-menor` 13 px.
- **Tres grosores**: 400 / 500 / 700. El 500 sustituye al 600 actual: con densidad alta, el
  600 emborrona la mono en pantallas sin escalado.
- **Los campos de formulario van siempre a 16 px**, aunque sean mono. Por debajo de esa cifra
  iOS amplía la página al enfocarlos y se rompe el «sin desplazamiento horizontal» del FR-027.
  El tamaño de 13 px queda para metadatos y cabeceras de columna, **nunca para un campo**.
- **Tracking**: −0.02em en `--texto-titulo`; 0 en el resto. La mono no lleva tracking.
- **Reparto**: mono en número de presupuesto, fechas, importes, cantidades, porcentajes y
  nombres de archivo, siempre con cifras tabulares. Sans en titulares, rótulos de botón,
  etiquetas de campo y texto explicativo.
- **PDF**: `courier` para número, fechas e importes; `helvetica` para el resto.

### Espaciado, radios y elevación

- **Escala de ocho pasos**: 4 · 8 · 12 · 16 · 24 · 32 · **40** · **56** px. Los dos últimos
  son nuevos. Esta dirección los usa con moderación: separan secciones enteras, no bloques.
- **Ritmo obligado**: entre secciones de una pantalla, 40 px; entre filas de una tabla, 0 px
  —las separa un filete de 1 px, no un hueco—; dentro de una fila, 12 px.
- **Dos radios**: `--radio` 6 px para tarjetas, campos y botones; `--radio-menor` 4 px para el
  distintivo. **Las filas de la lista pierden el radio por completo**: son filas de tabla, no
  tarjetas.
- **Dos elevaciones**, ambas construidas sobre `--sombra`, sin añadir un decimocuarto color:
  `--elevacion-1` = `0 1px 2px var(--sombra)`; `--elevacion-2` = `0 4px 12px var(--sombra)`.
  En tema oscuro, la elevación real la produce el salto a `--superficie-alta`, no la sombra.
- **Ancho único de 1120 px** en las cinco pantallas y en la barra de navegación, de modo que
  el rótulo «PresupuestosPro» y el borde izquierdo del contenido caigan siempre en la misma
  vertical al cambiar de sección. Dentro de ese ancho, **los formularios se limitan por
  dentro**: la columna de campos del perfil, del catálogo y de la cabecera del editor no pasa
  de **560 px**, y el espacio restante queda a su derecha. Un campo de texto de 1000 px de
  ancho es incómodo de leer y de rellenar, por mucho ancho que haya disponible.
- **Zona pulsable**: 44 px de alto mínimo, sin cambios. La densidad se gana estrechando los
  huecos entre filas, **nunca** encogiendo los objetivos táctiles.

### Movimiento

Sin cambios respecto de la spec 002: `--transicion` 150 ms, `--aparicion` 200 ms, tope de
200 ms, y supresión total con `prefers-reduced-motion`. Esta dirección **baja** la transición
a 100 ms: la sensación de instantaneidad forma parte del carácter.

### Componentes: cambios exigidos

- **Jerarquía de botones en tres niveles**: principal (relleno azul), secundario (contorno) y
  terciario (solo texto). En la barra de la lista, «Nuevo presupuesto» es principal;
  «Exportar todo (.zip)» es secundario; «Exportar copia de seguridad» e «Importar copia» son
  terciarios.
- **«Eliminar» deja de ir en rojo en reposo**: terciario en `--tinta-suave`, adopta
  `--peligro` solo al sobrevolarlo o enfocarlo.
- **Estado de trabajo**: todo botón que dispare una tarea larga queda deshabilitado mientras
  trabaja y **cambia su propio rótulo** («Exportando… 3 de 12»). El contador deja de vivir en
  un párrafo aparte.
- **Estado pulsado**: `:active` en todo control. Hoy no existe.
- **Lista de presupuestos como tabla**: cabecera de columna en `--superficie-alta` con
  rótulos de 13 px en `--tinta-suave`; filas separadas por filete de 1 px; la fila sobrevolada
  sube a `--superficie-alta`. En móvil la tabla se repliega a la disposición apilada que ya
  existe.
- **Distintivo**: pierde el contorno completo y pasa a **un punto de color de 6 px seguido del
  rótulo** en `--tinta-suave`. En una tabla densa, doce contornos de colores son ruido.
- **Resumen de actividad**: las cifras van en mono a 20 px y **pierden el color** cuando valen
  cero. Un cero nunca se pinta de color de alerta.

### Iconografía (política común a las tres direcciones)

Decidida el 2026-08-19 y **idéntica en las ramas 004, 005 y 006**, para que lo que se compare
entre ellas sea la dirección visual y no una decisión de producto distinta en cada una:

- **Todo icono va acompañado de su rótulo de texto**; nunca lo sustituye. Ni en la lista, ni
  en la barra de acciones, ni en móvil.
- **Dibujados en línea en el marcado** (SVG), heredando el color del texto. Sin archivo, sin
  biblioteca y sin fuente de iconos: la regla de cero recursos externos no se toca.
- **Ocultos al lector de pantalla** (`aria-hidden`), porque el rótulo ya dice lo que hacen y
  leerlo dos veces estorba.
- **Tamaño**: 16 px junto a texto de 14 a 16 px; 20 px en las tarjetas de acceso de la portada.
- **Inventario cerrado de catorce, ni uno más**: Abrir, Duplicar, Eliminar, Nuevo presupuesto,
  Descargar PDF, Exportar todo (.zip), Exportar copia de seguridad, Importar copia, Añadir
  línea, Presupuestos, Catálogo, Perfil, aviso de error y aviso de información.
- **Cada dirección los dibuja con su propio trazo**, y ahí sí se diferencian. En esta:
  **trazo geométrico de 1,5 px, esquinas vivas y rejilla de 16 px sin curvas de adorno**, a
  juego con la monoespaciada.

## Enmiendas a la spec 002

Esta feature **enmienda** los siguientes requisitos. La spec debe recogerlo expresamente:

| Requisito | Hoy | Queda |
|---|---|---|
| FR-019 | Como máximo **12** colores por tema | Como máximo **13**: se añade `--superficie-alta`, imprescindible porque en un tema oscuro nativo la elevación se hace con luminancia y no con bordes. El resto del requisito —sin degradados, sin color decorativo— no cambia |
| FR-020 | Una única familia tipográfica | **Dos familias**: una monoespaciada y una sans, ambas presentes en el aparato. Los topes de cinco tamaños y tres grosores **no cambian** |
| FR-020a | Una familia por soporte, sin incrustar nada | Sigue sin incrustarse **ningún archivo**; el PDF pasa a usar dos de las fuentes que su generador ya trae (`helvetica` y `courier`) |
| FR-021 | Escala de espaciado usada hasta 32 px | Escala de **ocho pasos hasta 56 px** |
| FR-021a | Transiciones de hasta 200 ms | Sin cambio de tope; la duración corriente baja a **100 ms** |
| FR-027a | Ancho máximo de **880 px** | Ancho máximo de **1120 px en las cinco pantallas y en la barra de navegación**, sin excepciones: la densidad es el argumento de esta dirección y un ancho único evita que la barra salte al cambiar de sección. Los formularios se limitan por dentro (ver reglas de diseño). **No se añade ningún punto de corte nuevo**: los dos existentes (600 px y 720 px) siguen siendo los únicos |

**No se enmiendan** y siguen vigentes tal cual: FR-018 (definición única), FR-019a (4 colores
de PDF), FR-022 (jerarquía por tamaño y grosor), FR-023 y FR-023a (tablas y texto que no se
recorta), FR-024 (formularios), FR-025 (totales), FR-026 a FR-026d (distintivo), FR-027
(móvil primero, 360 px, 44 px), FR-028 a FR-028c (contraste AA y tema oscuro), FR-029 a
FR-029e (idioma y accesibilidad), FR-030a (PDF siempre claro) y FR-031.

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
- **CA-02** · `tema.css` declara **exactamente 13** colores en tema oscuro y **los mismos 13
  nombres** en claro, más 4 de PDF fuera del bloque oscuro. (archivo)
- **CA-03** · `tema.css` declara **exactamente 5** tamaños de texto y **3** grosores. (archivo)
- **CA-04** · En la lista, el número de presupuesto, la fecha y el importe se ven en
  monoespaciada; el rótulo de los botones y el nombre del cliente, en sans. Se distingue a
  simple vista.
- **CA-05** · En la lista con tres o más presupuestos, los importes quedan **alineados en
  columna** por su unidad, y las cifras de igual longitud ocupan el mismo ancho.
- **CA-06** · Con el aparato en modo oscuro, las filas se distinguen del fondo **al taparse
  sus bordes con el dedo o con una regla en pantalla**: la diferencia no depende del borde.
- **CA-07** · Abierto el PDF junto al de referencia guardado antes de empezar, **los doce datos
  coinciden**: número, fecha de emisión, fecha de caducidad, datos del freelancer, datos del
  cliente, cada línea con cantidad y precio, base imponible, IVA, retención y total.
- **CA-08** · El PDF descargado con el aparato en modo oscuro sale **con fondo blanco y texto
  oscuro**, idéntico al descargado en modo claro.
- **CA-09** · En el PDF, el número y los importes se ven en monoespaciada y el cuerpo no.
- **CA-10** · Con **cero presupuestos caducados**, el «0» del resumen **no** se ve en ámbar.
- **CA-11** · Al sobrevolar una fila de la lista, la fila entera cambia de fondo.
- **CA-12** · «Eliminar» **no** se ve rojo hasta que se sobrevuela o se enfoca con el teclado.
- **CA-13** · Al pulsar «Exportar todo (.zip)» con dos o más presupuestos, el propio botón
  queda deshabilitado y su rótulo cambia a «Exportando… N de M» hasta que acaba.
- **CA-14** · Todo botón, enlace y campo cambia visiblemente al **pulsarlo** (no solo al
  sobrevolarlo), y muestra contorno de foco al llegar con el tabulador.
- **CA-15** · Pegados en un comprobador de contraste gratuito, alcanzan al menos 4,5:1 en
  ambos temas: `--tinta`/`--fondo`, `--tinta`/`--papel`, `--tinta`/`--superficie-alta`,
  `--tinta-suave`/`--papel`, `--tinta-suave`/`--superficie-alta`, `--marca`/`--fondo`,
  `--peligro`/`--papel`, `--vigente`/`--papel` y `--caducado`/`--papel`. Y al menos 3:1
  `--borde-campo`/`--papel`.
- **CA-16** · En un iPhone real, tocar cualquier campo de formulario **no** amplía la página.
- **CA-17** · A 360 px de ancho, ninguna de las cinco pantallas se desplaza en horizontal y
  toda zona pulsable sigue midiendo 44 px o más de alto.
- **CA-18** · En una ventana de 1440 px, las cinco pantallas ocupan como mucho 1120 px de
  ancho, y el rótulo «PresupuestosPro» **no se mueve ni un píxel** al pasar de una sección a
  otra.
- **CA-18a** · En esa misma ventana, ningún campo de formulario del perfil, del catálogo ni de
  la cabecera del editor supera los 560 px de ancho.
- **CA-19** · Con diez presupuestos guardados, la lista **cabe entera** en una ventana de
  escritorio de 900 px de alto sin desplazar.
- **CA-20** · Con el movimiento reducido activado en el sistema, no queda ninguna transición
  ni aparición, y la aplicación sigue siendo enteramente utilizable.
- **CA-21** · Con la pestaña de Red del navegador abierta y filtrando por fuentes, la carga de
  la aplicación **no** solicita ningún archivo de tipografía.
- **CA-22** · `npm run build` deja el paquete inicial en **150 KB comprimidos o menos**.
- **CA-23** · `npm test` pasa entero y `src/pantallas/flujos.test.tsx` **no ha sido modificado**
  por esta feature. (archivo)
- **CA-24** · Creado un presupuesto en esta rama, al cambiar a `004-direccion-despacho` o a
  `006-direccion-rotulacion`, reconstruir y recargar el navegador, **el presupuesto sigue ahí**
  con su número, su cliente y sus importes intactos. Y al volver, también.
- **CA-25** · Las cinco pantallas están rediseñadas y son utilizables: portada, lista, editor,
  catálogo y perfil. Ninguna se ha quedado con el aspecto anterior.
- **CA-26** · Recorridas las cinco pantallas, **ningún icono aparece sin su rótulo de texto al
  lado**, tampoco a 360 px de ancho.
- **CA-27** · Los iconos usados son los **catorce** del inventario y ninguno más, y son los
  mismos catorce que en las ramas 004 y 006.

## Fuera de alcance

- Cualquier cambio en cálculos, numeración, caducidad, validación, persistencia o formato de
  la copia `.json`.
- Añadir, quitar o reordenar **datos** del PDF. El documento cambia de aspecto, no de
  contenido.
- Los estados Borrador, Enviado, Aceptado y Rechazado, y cualquier campo de estado guardado:
  la spec 001 (FR-032) los excluyó y esta feature no lo enmienda.
- La sección «Clientes»: excluida en la spec 001 (FR-008), sigue excluida.
- **Atajos de teclado, paleta de comandos y navegación con `j`/`k`**: son parte del lenguaje de
  Linear y Raycast, pero son **funcionalidad nueva**, no presentación. Quedan fuera por la
  restricción rectora y por el Principio III. Si se quieren, van en una spec propia.
- Incrustar archivos de tipografía, iconos como archivo externo o cualquier recurso servido
  desde fuera. Los iconos permitidos van dibujados en el marcado.
- Selector de tema claro/oscuro dentro de la aplicación (FR-028c). El tema claro sigue
  saliendo de la preferencia del aparato, aunque esta dirección se diseñe en oscuro.
- Nuevos puntos de corte responsivos.
- Librería de componentes, framework de CSS, CSS-in-JS o cualquier dependencia nueva.
- Rediseñar el flujo, mover funciones de sitio o añadir pantallas.
- Modo de impresión de la pantalla y modo de alto contraste propio.

## Decisiones abiertas para `/speckit.clarify`

1. ~~**Ancho de 1120 px en dos pantallas y 880 px en las otras tres.**~~ **Resuelta el
   2026-08-19: 1120 px en las cinco**, con los formularios limitados por dentro a 560 px. Ver
   Clarifications.
2. **Monoespaciada en el nombre del cliente**: hoy queda en sans, lo que rompe la alineación
   de la columna. ¿Se acepta la columna desalineada o el nombre pasa también a mono?
3. **Cifras del resumen de actividad en mono a 20 px**: en la portada, mono grande puede
   leerse como código y no como cifra de negocio. ¿Se mantiene o el resumen se queda en sans?
4. **Courier en el PDF**: es la única monoespaciada que jsPDF trae de serie y es
   tipográficamente pobre —trazo fino, muy ancha—. ¿Compensa el parentesco con la pantalla, o
   el PDF se queda entero en `helvetica` y el vínculo se hace solo con el color?
5. **El tema claro de esta dirección** es una conversión, no un diseño propio. ¿Se acepta que
   sea claramente el modo secundario, o debe quedar tan resuelto como el oscuro?

## Riesgos y contrapartidas

- **Descarta a una parte del público objetivo.** Un fotógrafo o un traductor que envíe un
  presupuesto salido de esta interfaz proyecta una imagen que no es la suya. Es la dirección
  con mayor riesgo de desalineación entre herramienta y usuario.
- **La densidad tiene un suelo**: los 44 px de zona pulsable del FR-027 impiden llegar a la
  densidad real de Linear. El resultado será una tabla densa **en apariencia**, con filas más
  altas de lo que su lenguaje visual sugiere.
- **Trece colores en lugar de doce** abre la puerta a que la siguiente feature pida el
  decimocuarto. La enmienda al FR-019 debe redactarse como tope nuevo y cerrado, no como
  excepción.
- **El PDF no puede seguir a la pantalla hasta el final**: sale siempre en claro, así que la
  dirección que el freelancer ve y la que su cliente recibe se parecen menos aquí que en las
  otras dos. El vínculo queda en la mono de los datos y en el azul.
- **La mono del sistema varía mucho** entre Windows (Cascadia o Consolas), macOS (SF Mono) y
  Android. El carácter de la dirección se sostiene, pero el detalle fino no es el mismo en
  todas partes.
