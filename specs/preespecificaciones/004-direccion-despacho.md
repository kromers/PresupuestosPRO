# Pre-especificación 004 · Dirección A «Despacho»

> **Qué es este documento**: la entrada para `/speckit.specify`. No es la spec: es el
> encargo completo del que la spec debe salir. Se pega tal cual como descripción de la
> feature.

- **Rama prevista**: `004-direccion-despacho`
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

Sustituir el sistema visual actual de PresupuestosPro por uno con voz propia, sin cambiar
ni una función, ni un cálculo, ni un dato guardado, ni el contenido informativo del PDF.

El problema que se resuelve no es de accesibilidad ni de usabilidad —eso la spec 002 ya lo
dejó cumplido y medido— sino de **composición y carácter**: hoy la aplicación se lee como
una plantilla de framework sin decidir. El diagnóstico concreto del que parte este encargo:

1. Tipografía enteramente del sistema, con una escala de 24/22/18/16/14 px cuyos dos
   primeros peldaños se diferencian en un 9%: no es una escala, es ruido.
2. El color de marca `#1d4ed8` es un valor por defecto de framework, y hace cinco trabajos
   distintos a la vez (rótulo, pestaña activa, botón principal, número de presupuesto y
   títulos de las tarjetas de acceso), así que ya no significa ninguno.
3. En tema oscuro, fondo `#14171a` y superficie `#1e2227` se separan por unos 4 puntos de
   luminancia: lo que dibuja cada tarjeta es un borde de 1 px. No hay elevación.
4. La escala de espaciado se agota en 32 px, de modo que el título de página, la entradilla,
   la acción principal y las tarjetas de la portada están todos a 16 px unos de otros, igual
   que una etiqueta de su campo. Cuando todo respira igual, nada respira.
5. La jerarquía está invertida: el «1» de «1 presupuesto» es, a 22 px y peso 700, el
   elemento tipográficamente más potente de la portada después del título.
6. Un único radio de 8 px para botón, tarjeta, campo y fila; cuatro botones seguidos del
   mismo tamaño y peso en la barra de la lista; distintivo «Vigente» como rectángulo de 4 px
   de radio; cero iconografía.
7. Los estados casi no existen: solo `:hover` y `:focus-visible`. «Exportar todo (.zip)» es
   visualmente idéntico antes, durante y después de comprimir. «Eliminar» va en rojo
   permanente, gastando en reposo la única señal de peligro del sistema.

**Restricción rectora** (heredada de la spec 002 y vigente aquí sin cambios): si un cambio
propuesto altera un importe, un número de presupuesto, un dato guardado o el conjunto de
datos que aparece en el PDF, queda fuera de esta feature.

## Usuarios

- **El freelancer español** que emite entre 2 y 20 presupuestos al año: diseñador,
  traductor, fotógrafo, consultor, formador. Trabaja en escritorio para redactar y consulta
  en el móvil. No tiene departamento de marca: la imagen que proyecta es exactamente la que
  le dé esta herramienta. Le importa parecer establecido, no parecer moderno.
- **El cliente que recibe el presupuesto**: no entra nunca en la aplicación. Solo ve el PDF,
  casi siempre adjunto en un correo y con frecuencia impreso o reenviado a quien aprueba el
  gasto. Es el destinatario real de la dirección visual.
- **Quien valida esta feature**: una persona no técnica, con el navegador y un móvil, sin
  leer código ni consola (Principio IV de la constitución).

## Dirección visual elegida (decisión de producto: dirección A «Despacho»)

**Referencias reales**: Mercury (banca) y HEY (Basecamp). Las dos comparten la misma
apuesta: el producto se comporta como un **documento**, no como un panel de control. Serif
con autoridad, densidad baja, color usado con avaricia.

**Principio rector**: PresupuestosPro no es una herramienta de productividad, es una
**papelería profesional**. La pantalla debe parecerse al documento que produce, y no al
revés. Todo lo que en la interfaz no sea el presupuesto pasa a segundo plano.

**Las tres decisiones que la definen**:

1. **Contraste serif/sans en lugar de contraste de tamaño.** Los titulares y todos los
   importes van en serif; la interfaz operativa —botones, campos, navegación, metadatos— en
   sans del sistema. La jerarquía la produce el cambio de familia, que se percibe al
   instante y sin comparar, no un salto de dos píxeles.
2. **Verde botella como marca, y solo donde marca algo.** El azul de framework desaparece.
   El verde queda reservado al rótulo del producto, a la sección activa y a la acción
   principal de cada pantalla. Los números de presupuesto y los títulos de las tarjetas de
   acceso dejan de ir en color: pasan a distinguirse por familia y peso.
3. **Papel cálido y medida de lectura corta.** El lienzo deja de ser gris azulado y pasa a
   crema; el texto corrido se limita a una medida de línea cómoda en lugar de estirarse
   hasta el ancho disponible.

**Sensación que transmite al cliente que recibe el presupuesto**: algo con peso jurídico.
Parece redactado por un profesional establecido que factura por encima de la media, no
generado por una herramienta gratuita. Vende seriedad y permanencia, no velocidad.

**Encaje con el PDF**: es el argumento más fuerte de esta dirección. jsPDF trae `times` de
serie entre sus catorce fuentes estándar, así que el documento puede adoptar la misma serif
de los titulares **sin incrustar ningún archivo de fuente** y sin romper el FR-020a. Pantalla
y documento quedan emparentados de verdad, no solo por color.

## Alcance

- **Las cinco pantallas**: portada, lista de presupuestos, editor de presupuesto, catálogo y
  perfil. Ninguna se libra: una dirección visual aplicada a medias no es una dirección.
- **La navegación común** y todos los componentes compartidos: botones, campos, avisos,
  distintivo, estado vacío, tarjeta, filas de la lista y bloque de totales.
- **El PDF**: tipografía, filetes, cabecera de tabla y bloque de totales. **Su contenido
  informativo no cambia en absoluto.**
- **Los tres archivos de estilo** (`tema.css`, `base.css`, `pantallas.css`) y `temaPdf.ts`.

**Esta rama es un frontend completo e intercambiable.** No es una maqueta ni una muestra
parcial: al terminar, la aplicación funciona entera con esta dirección puesta, y se puede
alternar con las ramas 005 y 006 sin más que cambiar de rama y recargar. La funcionalidad y
los datos guardados son los mismos en las tres: las claves de `localStorage`
(`presupuestospro.v1.datos` y `presupuestospro.v1.logo`) y el formato de lo que guardan **no
cambian**, así que los presupuestos creados con una dirección se ven y se editan con las otras
dos sin conversión ni pérdida.

## Reglas de diseño (tokens)

Todo lo que sigue vive en `src/estilos/tema.css` y en ningún otro sitio (FR-018 vigente).
Los nombres de token **no cambian**: cambian sus valores. Eso mantiene intacto el contrato
`contracts/sistema-visual.md` de la spec 002 y hace el cambio verificable de un vistazo.

### Color de pantalla — tema claro (12 tokens, el tope del FR-019)

| Token | Valor | Uso |
|---|---|---|
| `--fondo` | `#FAF8F4` | Lienzo cálido de toda la aplicación |
| `--papel` | `#FFFFFF` | Tarjetas, filas, campos, barra de navegación |
| `--tinta` | `#1A1815` | Texto corriente y titulares |
| `--tinta-suave` | `#6B655C` | Metadatos, etiquetas, ayuda, rótulos del resumen |
| `--marca` | `#1F4A3A` | Verde botella: rótulo, sección activa, acción principal |
| `--marca-oscura` | `#163527` | Estado pulsado y sobrevuelo de la acción principal |
| `--borde` | `#E3DED4` | Filetes y separadores (borde decorativo, exento del 3:1) |
| `--borde-campo` | `#8C857A` | Contorno de campos y botones (borde de control, ≥ 3:1) |
| `--peligro` | `#7A2E2E` | Burdeos: errores y confirmación de borrado |
| `--vigente` | `#2E6B4F` | Distintivo Vigente |
| `--caducado` | `#8A5A18` | Distintivo Caducado |
| `--sombra` | `rgb(26 24 21 / 10%)` | Color base de las dos elevaciones |

### Color de pantalla — tema oscuro (los mismos 12 nombres)

| Token | Valor |
|---|---|
| `--fondo` | `#171613` |
| `--papel` | `#1F1D19` |
| `--tinta` | `#F2EFE9` |
| `--tinta-suave` | `#A9A296` |
| `--marca` | `#7FBFA3` |
| `--marca-oscura` | `#A5D6BF` |
| `--borde` | `#34312B` |
| `--borde-campo` | `#857E72` |
| `--peligro` | `#E8A79E` |
| `--vigente` | `#7FBFA3` |
| `--caducado` | `#D9AE6A` |
| `--sombra` | `rgb(0 0 0 / 40%)` |

### Color del PDF (4 tokens, fuera del tope; FR-019a y FR-030a vigentes)

| Token | Valor |
|---|---|
| `--pdf-tinta` | `#1A1815` |
| `--pdf-tinta-suave` | `#6B655C` |
| `--pdf-marca` | `#1F4A3A` |
| `--pdf-linea` | `#E3DED4` |

El PDF sigue saliendo **siempre en claro**, esté como esté el aparato del freelancer.

### Tipografía

- `--familia-titulo`: `Charter, 'Iowan Old Style', 'Palatino Linotype', Georgia, serif`.
  Serif ya presente en Windows, macOS e iOS; **no se incrusta ningún archivo**.
- `--familia`: `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif` (sin cambios).
- **Cinco tamaños**: `--texto-titulo` 32 px · `--texto-destacado` 22 px ·
  `--texto-seccion` 18 px · `--texto-base` 16 px · `--texto-menor` 14 px.
- **Tres grosores**: 400 / 600 / 700. La serif solo usa 400 y 700 —Georgia y Charter no
  traen semibold y el navegador lo falsearía—; el 600 es exclusivo de la sans.
- **Tracking**: −0.01em en `--texto-titulo` y `--texto-destacado`; 0 en el resto.
- **Medida de lectura**: el texto corrido no supera los **68 caracteres** por línea.
- **Reparto**: serif en título de página, títulos de sección, número de presupuesto, importe
  total y cifras del resumen de actividad. Sans en todo lo demás.
- **PDF**: `times` para titulares, número, cabecera de tabla e importes; `helvetica` para el
  cuerpo, los datos de las partes y el pie.

### Espaciado, radios y elevación

- **Escala de ocho pasos**: 4 · 8 · 12 · 16 · 24 · 32 · **48** · **64** px. Los dos últimos
  son nuevos y existen para separar bloques mayores, no para rellenar.
- **Ritmo obligado**: entre bloques de una pantalla, mínimo 32 px; entre el título de página
  y lo que le sigue, 48 px; el borde superior e inferior del contenido, 48 px. Los pasos de
  4 a 16 px quedan reservados a **el interior** de un componente.
- **Dos radios**: `--radio` 6 px para tarjetas, filas, botones y campos; `--radio-menor`
  3 px para el distintivo, único elemento con esquina más cerrada.
- **Dos elevaciones**, ambas construidas sobre `--sombra`, sin añadir un decimotercer color:
  `--elevacion-1` = `0 1px 2px var(--sombra)` para filas y tarjetas en reposo;
  `--elevacion-2` = `0 2px 4px var(--sombra), 0 8px 16px var(--sombra)` para el elemento
  sobrevolado y para la barra de navegación fija.
- **Zona pulsable**: 44 px de alto mínimo, sin cambios.

### Movimiento

Sin cambios respecto de la spec 002: `--transicion` 150 ms, `--aparicion` 200 ms, tope de
200 ms, y supresión total con `prefers-reduced-motion`. **No se añade ninguna animación
nueva**: los estados que faltan se resuelven con color y elevación, no con movimiento.

### Componentes: cambios exigidos

- **Jerarquía de botones en tres niveles**, no en dos: principal (relleno verde), secundario
  (contorno) y **terciario (solo texto)**. En la barra de la lista, «Nuevo presupuesto» es
  principal; «Exportar todo (.zip)» e «Importar copia» son secundarios; «Exportar copia de
  seguridad» es terciario.
- **«Eliminar» deja de ir en rojo en reposo**: se presenta como terciario en `--tinta-suave`
  y solo adopta `--peligro` al sobrevolarlo o enfocarlo.
- **Estado de trabajo**: todo botón que dispare una tarea larga —«Exportar todo (.zip)»,
  «Descargar PDF»— queda deshabilitado mientras trabaja y **cambia su propio rótulo**
  («Exportando… 3 de 12»). El contador deja de vivir en un párrafo aparte.
- **Estado pulsado**: `:active` en todo control, resuelto bajando a `--marca-oscura` o
  reduciendo la elevación. Hoy no existe.
- **Fila de presupuesto**: la fila entera responde al sobrevuelo subiendo a `--elevacion-2`;
  el número pasa a serif y deja el color; el importe queda como único elemento de peso 700
  de su fila.
- **Distintivo**: rectángulo de esquina cerrada con **un punto de color de 6 px** a la
  izquierda del rótulo, en lugar de contorno completo del color de estado.
- **Resumen de actividad**: las cifras pasan a serif de 22 px y **pierden el color** cuando
  valen cero. Un cero nunca se pinta de color de alerta.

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
  **trazo fino de 1,25 px, remates rectos y formas dibujadas con regla**, a juego con la serif.

## Enmiendas a la spec 002

Esta feature **enmienda** los siguientes requisitos. La spec debe recogerlo expresamente:

| Requisito | Hoy | Queda |
|---|---|---|
| FR-020 | Una única familia tipográfica | **Dos familias**: una serif y una sans, ambas presentes en el aparato. Los topes de cinco tamaños y tres grosores **no cambian** |
| FR-021 | Escala de espaciado usada hasta 32 px | Escala de **ocho pasos hasta 64 px**, con ritmo mínimo entre bloques |
| FR-020a | Una familia por soporte, ambas sin serifa, sin incrustar nada | Sigue sin incrustarse **ningún archivo**, pero deja de exigir que sean sin serifa |

**No se enmiendan** y siguen vigentes tal cual: FR-018 (definición única), FR-019 y FR-019a
(topes de 12 y 4 colores), FR-022 (jerarquía por tamaño y grosor), FR-023 y FR-023a (tablas
y texto que no se recorta), FR-024 (formularios), FR-025 (totales), FR-026 a FR-026d
(distintivo), FR-027 y FR-027a (móvil primero, 360 px, 44 px, 880 px y dos puntos de corte),
FR-028 a FR-028c (contraste AA y tema oscuro), FR-029 a FR-029e (idioma y accesibilidad),
FR-030a (PDF siempre claro) y FR-031 (el PDF bebe de la misma definición).

## Invariantes que no se tocan

- Cálculos, numeración `AAAA-NNN`, caducidad a 30 días, persistencia en `localStorage`,
  claves de almacenamiento y formato de la copia `.json`.
- El conjunto de datos del PDF: número, fechas, partes, líneas, base, IVA, retención y total.
- El ancho máximo de 880 px y los dos puntos de corte de 600 px y 720 px.
- Cero peticiones de red tras la carga inicial, cero fuentes y recursos externos, cero
  dependencias nuevas.
- `src/pantallas/flujos.test.tsx` **pasa sin modificarse**: es la red de seguridad de que
  esto ha sido un cambio de presentación y nada más.

## Criterios de aceptación verificables (sí/no)

Todos comprobables con el navegador, un móvil y el PDF descargado; ninguno exige leer código
salvo los marcados con «(archivo)», que se resuelven con una búsqueda de texto.

- **CA-01** · Buscar `#`, `rgb(` o `hsl(` en `base.css`, `pantallas.css` y `src/pdf/*.ts` da
  **cero** resultados. (archivo)
- **CA-02** · `tema.css` declara **exactamente 12** colores en tema claro y **los mismos 12
  nombres** en oscuro, más 4 de PDF fuera del bloque oscuro. (archivo)
- **CA-03** · `tema.css` declara **exactamente 5** tamaños de texto y **3** grosores. (archivo)
- **CA-04** · Los titulares de las cinco pantallas y todos los importes se ven en serif; los
  botones, campos y la navegación en sans. Se distingue a simple vista, sin ampliar.
- **CA-05** · El PDF descargado muestra su titular, su número y sus importes en serif.
- **CA-06** · Abierto el PDF junto al de referencia guardado antes de empezar, **los doce
  datos coinciden**: número, fecha de emisión, fecha de caducidad, datos del freelancer,
  datos del cliente, cada línea con cantidad y precio, base imponible, IVA, retención y total.
- **CA-07** · El azul `#1d4ed8` / `#7aa5ff` no aparece en ninguna pantalla.
- **CA-08** · En la portada, entre el título «PresupuestosPro» y la entradilla hay más aire
  que entre la etiqueta de un campo y su campo, y se aprecia sin medir.
- **CA-09** · Con **cero presupuestos caducados**, el «0» del resumen **no** se ve en ámbar.
- **CA-10** · Al sobrevolar una fila de la lista, la fila entera se despega del fondo.
- **CA-11** · «Eliminar» **no** se ve rojo hasta que se sobrevuela o se enfoca con el teclado.
- **CA-12** · Al pulsar «Exportar todo (.zip)» con dos o más presupuestos, el propio botón
  queda deshabilitado y su rótulo cambia a «Exportando… N de M» hasta que acaba.
- **CA-13** · Todo botón, enlace y campo cambia visiblemente al **pulsarlo** (no solo al
  sobrevolarlo), y muestra contorno de foco al llegar con el tabulador.
- **CA-14** · Pegados en un comprobador de contraste gratuito, alcanzan al menos 4,5:1 en
  ambos temas: `--tinta`/`--fondo`, `--tinta`/`--papel`, `--tinta-suave`/`--papel`,
  `--marca`/`--papel`, `--peligro`/`--papel`, `--vigente`/`--papel`, `--caducado`/`--papel`
  y el texto de la sección activa contra `--marca`. Y al menos 3:1 `--borde-campo`/`--papel`.
- **CA-15** · A 360 px de ancho, ninguna de las cinco pantallas se desplaza en horizontal y
  toda zona pulsable sigue midiendo 44 px o más de alto.
- **CA-16** · Con el movimiento reducido activado en el sistema, no queda ninguna transición
  ni aparición, y la aplicación sigue siendo enteramente utilizable.
- **CA-17** · En una ventana de 1440 px, ningún párrafo de texto corrido supera los 68
  caracteres por línea.
- **CA-18** · Con la pestaña de Red del navegador abierta y filtrando por fuentes, la carga de
  la aplicación **no** solicita ningún archivo de tipografía.
- **CA-19** · `npm run build` deja el paquete inicial en **150 KB comprimidos o menos**.
- **CA-20** · `npm test` pasa entero y `src/pantallas/flujos.test.tsx` **no ha sido
  modificado** por esta feature. (archivo)
- **CA-21** · Creado un presupuesto en esta rama, al cambiar a `005-direccion-terminal` o a
  `006-direccion-rotulacion`, reconstruir y recargar el navegador, **el presupuesto sigue ahí**
  con su número, su cliente y sus importes intactos. Y al volver, también.
- **CA-22** · Las cinco pantallas están rediseñadas y son utilizables: portada, lista, editor,
  catálogo y perfil. Ninguna se ha quedado con el aspecto anterior.
- **CA-23** · Recorridas las cinco pantallas, **ningún icono aparece sin su rótulo de texto al
  lado**, tampoco a 360 px de ancho.
- **CA-24** · Los iconos usados son los **catorce** del inventario y ninguno más, y son los
  mismos catorce que en las ramas 005 y 006.

## Fuera de alcance

- Cualquier cambio en cálculos, numeración, caducidad, validación, persistencia o formato de
  la copia `.json`.
- Añadir, quitar o reordenar **datos** del PDF. El documento cambia de aspecto, no de
  contenido.
- Los estados Borrador, Enviado, Aceptado y Rechazado, y cualquier campo de estado guardado:
  la spec 001 (FR-032) los excluyó y esta feature no lo enmienda.
- La sección «Clientes»: excluida en la spec 001 (FR-008), sigue excluida.
- Incrustar archivos de tipografía, iconos como archivo externo, imágenes decorativas,
  ilustraciones o cualquier recurso servido desde fuera.
- Selector de tema claro/oscuro dentro de la aplicación (FR-028c).
- Nuevos puntos de corte responsivos o ampliar el ancho máximo de 880 px.
- Librería de componentes, framework de CSS, CSS-in-JS o cualquier dependencia nueva.
- Rediseñar el flujo, mover funciones de sitio o añadir pantallas: esto es una capa de
  presentación sobre la navegación que ya existe.
- Modo de impresión de la pantalla, animaciones de entrada por elemento y modo de alto
  contraste propio.

## Decisiones abiertas para `/speckit.clarify`

1. ~~**Iconografía**: ¿se admiten iconos o el texto se queda solo?~~ **Resuelta el 2026-08-19:
   icono más rótulo, con política común a las tres direcciones.** Ver Clarifications y las
   reglas de diseño.
2. **Serif en el importe total de la pantalla**: refuerza el parentesco con el PDF, pero las
   cifras tabulares de Charter y Georgia son menos legibles a 22 px que las de la sans. ¿Se
   acepta, o los importes se quedan en sans y la serif se limita a los titulares?
3. **Medida de 68 caracteres**: aplicada al texto corrido es clara; en las **descripciones de
   línea del editor**, que hoy ocupan todo el ancho de la celda, obligaría a estrechar la
   tabla. ¿Se aplica también ahí?
4. **Verde botella y daltonismo**: `--vigente` y `--marca` son ambos verdes en tema claro. El
   distintivo lleva siempre su rótulo escrito (FR-026), así que no se pierde información,
   pero conviene confirmar que no molesta que marca y estado compartan familia de color.

## Riesgos y contrapartidas

- **La serif envejece mal si se elige mal.** Charter e Iowan Old Style existen en Apple; en
  Windows la cadena cae casi siempre en Georgia, que es correcta pero más blanda. Los
  freelancers en Windows verán una versión ligeramente menos afilada de esta dirección. Es el
  precio de no incrustar nada, y se asume.
- **La densidad baja tiene coste real**: con 48 px entre bloques, una lista de 20
  presupuestos exige más desplazamiento que hoy. Esta dirección apuesta por el freelancer que
  emite pocos presupuestos, y se equivoca con el que emite muchos.
- **El verde botella sobre crema es la apuesta más difícil de deshacer**: si no convence, no
  se arregla cambiando un token, porque toda la dirección descansa en esa temperatura.
- **Es la dirección menos «2026» de las tres a primera vista**, y a propósito: apunta a
  parecer permanente, no actual. Si lo que se busca es que la herramienta parezca nueva, esta
  no es.
