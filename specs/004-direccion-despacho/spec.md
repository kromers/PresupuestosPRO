# Feature Specification: Dirección visual A «Despacho»

**Feature Branch**: `004-direccion-despacho`

**Created**: 2026-08-19

**Status**: Borrador listo para `/speckit-plan` — las cinco decisiones transversales ya están resueltas (ver «Clarifications»)

**Input**: User description: la pre-especificación [`specs/preespecificaciones/004-direccion-despacho.md`](../preespecificaciones/004-direccion-despacho.md), que recoge el encargo íntegro: sustituir el sistema visual de la spec 002 por la dirección A «Despacho» —serif editorial, papel crema y verde botella, con referencias en Mercury y HEY— sin cambiar ninguna función, ningún cálculo, ningún dato guardado ni el contenido informativo del PDF.

## Contexto

PresupuestosPro funciona: calcula, numera, guarda, genera el PDF y exporta. La spec 002 dejó
además su capa visual **correcta y medida** —contraste AA, 44 px de zona pulsable, paleta en
un único sitio, sin desplazamiento horizontal a 360 px—. Lo que no tiene es **carácter**: la
aplicación se lee hoy como una plantilla de framework sin decidir.

El diagnóstico del que parte esta feature, con sus siete puntos concretos, está en la
pre-especificación. En resumen: escala tipográfica sin saltos reales, un azul de framework
haciendo cinco trabajos distintos, tema oscuro sin elevación, espaciado que se agota en 32 px,
jerarquía invertida en la portada, un único radio para todo y estados que casi no existen.

**Restricción rectora** (heredada de la spec 002, vigente sin cambios): si un cambio altera un
importe, un número de presupuesto, un dato guardado o el conjunto de datos que aparece en el
PDF, queda fuera de esta feature.

**Esta feature es una de tres alternativas mutuamente excluyentes.** Las specs hermanas 005
«Terminal» y 006 «Rotulación» responden al mismo encargo con otra dirección, cada una en su
rama. Las tres se implementan enteras y **solo una se fusiona**. Eso convierte la
intercambiabilidad entre ramas en un requisito de esta spec, no en un detalle de proceso.

## Clarifications

### Session 2026-08-19

Resueltas sobre la pre-especificación, antes de escribir esta spec:

- **Q: ¿Cuánto hay que implementar en cada una de las tres ramas antes de elegir la ganadora?**
  → **A: Las tres completas.** Cada rama es un frontend independiente e intercambiable: las
  cinco pantallas y el PDF, con la funcionalidad y los datos guardados intactos.
- **Q: ¿Qué política de iconos se aplica, y se aplica igual en las tres direcciones?**
  → **A: Icono siempre acompañado de su rótulo**, con el mismo inventario cerrado y en los
  mismos sitios en las tres. Solo cambia el trazo con que se dibujan.
- **Q: ¿Con qué criterio se elige la ganadora?** → **A: Con el mismo presupuesto de ejemplo en
  las tres**, comparando primero los tres PDF y después las pantallas. Decide el propietario
  del producto.

Las otras dos decisiones de aquella sesión (incrustar Inter, ancho de 1120 px) afectan solo a
las specs 006 y 005 y no tienen efecto aquí.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - El cliente recibe un documento con autoridad (Priority: P1)

El freelancer termina un presupuesto y pulsa «Descargar PDF». El documento que adjunta al
correo no parece salido de una plantilla gratuita: los titulares y los importes van en serif,
el filete de la cabecera es verde botella y el conjunto se lee como algo redactado por un
profesional establecido. El cliente lo abre, y antes de leer una cifra ya ha recibido un
mensaje sobre con quién está tratando.

**Why this priority**: es la razón de ser de la feature. El destinatario real de una dirección
visual no es el freelancer que usa la herramienta, sino el cliente que recibe el documento, y
es además lo único que se puede comparar sin sesgo entre las tres direcciones candidatas.

**Independent Test**: se comprueba sola. Se descarga el PDF de un presupuesto de ejemplo y se
abre junto al PDF de referencia guardado antes de empezar: el aspecto ha cambiado y los datos
son exactamente los mismos.

**Acceptance Scenarios**:

1. **Given** un presupuesto con logo, cliente, tres líneas, IVA y retención, **When** el
   freelancer pulsa «Descargar PDF», **Then** el documento muestra su titular, su número y sus
   importes en serif, y el resto del texto en la sans del documento.
2. **Given** ese mismo presupuesto, **When** se compara el PDF nuevo con el de referencia,
   **Then** coinciden los doce datos: número, fecha de emisión, fecha de caducidad, datos del
   freelancer, datos del cliente, cada línea con su cantidad y su precio, base imponible, IVA,
   retención y total.
3. **Given** el aparato del freelancer en tema oscuro, **When** descarga el PDF, **Then** el
   documento sale con fondo claro y tinta oscura, idéntico al que saldría en tema claro.

---

### User Story 2 - El freelancer entra y sabe dónde mirar (Priority: P2)

El freelancer abre la aplicación. La portada ya no le presenta cinco elementos compitiendo por
su atención con el mismo peso: hay un título, hay aire alrededor, hay una acción principal
evidente y el resumen de actividad está por debajo, no por encima. En la lista, cada
presupuesto se lee como un objeto con un dato dominante —su importe— en lugar de como una
línea de hoja de cálculo.

**Why this priority**: es la mitad del encargo. Sin esto, la dirección visual solo existiría en
el PDF y la herramienta seguiría siendo la de antes.

**Independent Test**: se recorren las cinco pantallas en escritorio y en un móvil real. No hace
falta descargar nada ni crear datos nuevos.

**Acceptance Scenarios**:

1. **Given** la portada abierta, **When** el freelancer la mira sin desplazarse, **Then** el
   título de página es claramente el elemento tipográfico dominante y la acción «Nuevo
   presupuesto» se distingue del resto de acciones por relleno y por peso.
2. **Given** la lista con varios presupuestos, **When** el freelancer la recorre, **Then** en
   cada fila el importe es el único elemento con el grosor más fuerte, y el número de
   presupuesto se distingue por familia tipográfica en lugar de por color.
3. **Given** cualquiera de las cinco pantallas, **When** se mira el color de marca, **Then**
   aparece únicamente en el rótulo del producto, en la sección activa de la navegación y en la
   acción principal, y en ningún otro sitio.
4. **Given** un aparato de 360 px de ancho, **When** se recorren las cinco pantallas,
   **Then** ninguna se desplaza en horizontal y toda zona pulsable mide 44 px o más de alto.

---

### User Story 3 - La interfaz responde a lo que el freelancer hace (Priority: P3)

El freelancer sobrevuela una fila y la fila entera reacciona. Pulsa un botón y el botón acusa
la pulsación. Lanza la exportación de doce presupuestos y el propio botón le dice por dónde va.
Y el botón de eliminar no le grita en rojo hasta que se acerca a él.

**Why this priority**: es el punto 7 del diagnóstico y el más barato de arreglar, pero es el
que separa una interfaz que parece viva de una que parece una maqueta. Va por detrás de la
jerarquía porque, sin la jerarquía puesta, los estados no tienen dónde apoyarse.

**Independent Test**: se comprueba con el ratón y con el tabulador en la lista de presupuestos,
sin tocar ninguna otra pantalla.

**Acceptance Scenarios**:

1. **Given** la lista con un presupuesto, **When** el freelancer sobrevuela su fila, **Then**
   la fila entera se despega del fondo.
2. **Given** cualquier botón, enlace o campo, **When** se pulsa, **Then** cambia visiblemente
   durante la pulsación, y no solo al sobrevolarlo.
3. **Given** dos o más presupuestos guardados, **When** el freelancer pulsa «Exportar todo
   (.zip)», **Then** ese botón queda deshabilitado y su propio rótulo indica el avance
   («Preparando la copia… 3 de 12») hasta que termina.
4. **Given** la lista en reposo, **When** el freelancer la mira, **Then** «Eliminar» no se ve
   en rojo; **When** lo sobrevuela o lo alcanza con el tabulador, **Then** sí.
5. **Given** el aparato con la preferencia de movimiento reducido activada, **When** se recorre
   la aplicación, **Then** no queda ninguna transición ni aparición, y todo sigue siendo
   utilizable.

---

### User Story 4 - Las tres direcciones se pueden comparar sin perder datos (Priority: P4)

El propietario del producto tiene las tres ramas terminadas. Crea un presupuesto de ejemplo una
sola vez, y luego alterna entre las tres direcciones cambiando de rama, reconstruyendo y
recargando. Sus datos siguen ahí en las tres. Descarga el PDF en cada una y los compara.

**Why this priority**: sin esto, la comparación exigiría recrear los datos tres veces y ya no
sería una comparación de diseño. Va la última porque no aporta valor al freelancer usuario:
aporta valor a la decisión.

**Independent Test**: se comprueba en cuanto exista una segunda rama terminada; hasta entonces,
basta con verificar que las claves y el formato de lo guardado no han cambiado respecto de
`main`.

**Acceptance Scenarios**:

1. **Given** un presupuesto creado en esta rama, **When** se cambia a otra de las tres
   direcciones, se reconstruye y se recarga el navegador, **Then** el presupuesto sigue ahí con
   su número, su cliente y sus importes intactos.
2. **Given** un presupuesto creado en otra de las tres direcciones, **When** se vuelve a esta,
   **Then** ocurre lo mismo, sin conversión ni aviso de migración.
3. **Given** el catálogo de servicios y los datos de perfil con logo, **When** se alterna entre
   ramas, **Then** también se conservan.

---

### Edge Cases

- **El aparato no tiene ninguna de las serif preferidas** (habitual en Linux y en algunos
  Android): la cadena tipográfica cae en la serif genérica del sistema. La dirección pierde
  finura pero **no** se rompe: la jerarquía sigue distinguiéndose por familia y por peso.
- **Nombre de cliente o descripción de línea muy largos**: se parten en tantas líneas como
  hagan falta y la fila crece. No se recortan con puntos suspensivos ni se ocultan.
- **Cero presupuestos**: la portada muestra ceros y explica cuál es el primer paso. Los ceros
  **no** se pintan con color de estado.
- **Cero presupuestos caducados con presupuestos vigentes**: el «0» de caducados no se ve en
  ámbar; un cero nunca lleva color de alerta.
- **Un presupuesto que caduca hoy**: sigue contando como vigente, sin cambio respecto de la
  spec 002.
- **Exportación de muchos presupuestos**: el botón permanece en estado de trabajo hasta el
  final, y si algún PDF falla, el aviso se muestra con el mismo tratamiento visual que
  cualquier otro aviso de error.
- **Aparato en tema oscuro**: la aplicación se adapta; el PDF descargado **no**.
- **Estilos antiguos en caché tras un despliegue**: si el navegador conserva la hoja de
  estilos anterior, el freelancer vería la maquetación nueva con los colores viejos. Queda
  identificado como riesgo a cubrir en el plan, no como comportamiento a diseñar.

## Requirements _(mandatory)_

Los valores concretos —códigos de color, tamaños en píxeles, cadenas tipográficas y las dos
elevaciones— están fijados uno a uno en la
[pre-especificación](../preespecificaciones/004-direccion-despacho.md#reglas-de-diseño-tokens)
y se trasladarán al contrato del sistema visual durante `/speckit-plan`. Aquí se recogen las
reglas que deben cumplirse, no la tabla de valores.

### Functional Requirements

**Sistema visual y su definición única**

- **FR-001**: Toda la paleta, la escala tipográfica, la escala de espaciado, los radios, las
  elevaciones y las duraciones MUST estar definidos en un **único lugar**, y ninguna pantalla
  ni el generador del PDF MUST escribir un valor suelto por su cuenta.
- **FR-002**: Los **nombres** de los tokens existentes MUST conservarse: esta feature cambia
  sus valores, no su vocabulario. El contrato del sistema visual de la spec 002 sigue siendo
  el contrato.
- **FR-003**: La paleta de pantalla MUST seguir siendo de **como máximo doce** colores por
  tema, con los mismos nombres declarados en el claro y en el oscuro, y la del PDF de **como
  máximo cuatro**, fuera de ese tope.
- **FR-004**: Las **dos elevaciones** que esta feature introduce MUST construirse sobre el
  color de sombra ya existente, sin añadir un decimotercer color.

**Tipografía**

- **FR-005**: El sistema MUST usar **dos familias tipográficas**: una serif para los titulares
  y los importes, y una sans para la interfaz operativa. Ambas MUST estar ya presentes en el
  aparato del usuario; el sistema MUST NOT incorporar ningún archivo de tipografía al proyecto.
- **FR-006**: Los topes de la spec 002 se mantienen: **cinco tamaños de texto y tres grosores**,
  ni uno más.
- **FR-007**: La serif MUST usarse en el título de página, los títulos de sección, el número de
  presupuesto, el importe total y las cifras del resumen de actividad. Todo lo demás va en sans.
- **FR-008**: La escala tipográfica MUST tener saltos perceptibles: el título de página, el
  título de sección y el texto corriente MUST distinguirse **sin ponerlos uno al lado del otro**.
- **FR-009**: El texto corrido MUST limitarse a una **medida de lectura** que no supere los 68
  caracteres por línea, por ancha que sea la ventana.
- **FR-010**: En el PDF, el titular, el número, la cabecera de la tabla y los importes MUST ir
  en la serif que el generador ya trae de serie; el cuerpo, los datos de las partes y el pie,
  en la sans. El sistema MUST NOT incrustar tipografías en el documento.

**Color**

- **FR-011**: El color de marca MUST aparecer **solo** en el rótulo del producto, en la sección
  activa de la navegación y en la acción principal de cada pantalla. El número de presupuesto y
  los títulos de las tarjetas de acceso MUST dejar de ir en color y distinguirse por familia y
  peso.
- **FR-012**: El azul que la aplicación usa hoy como color de marca MUST desaparecer de todas
  las pantallas.
- **FR-013**: Un recuento cuyo valor sea **cero** MUST NOT mostrarse con color de estado.

**Espaciado, ritmo y forma**

- **FR-014**: La escala de espaciado MUST ampliarse con dos pasos mayores que los actuales, y
  MUST aplicarse con un ritmo declarado: los pasos pequeños quedan reservados al **interior** de
  un componente y los mayores a la separación **entre** bloques.
- **FR-015**: Entre el título de página y lo que le sigue MUST haber visiblemente más aire que
  entre la etiqueta de un campo y su campo.
- **FR-016**: El sistema MUST tener **dos radios**: uno para tarjetas, filas, botones y campos,
  y otro más cerrado para el distintivo de situación.
- **FR-017**: Las tarjetas y las filas MUST distinguirse del lienzo por **elevación**, de modo
  que sigan distinguiéndose aunque se tape su borde.

**Componentes y estados**

- **FR-018**: Los botones MUST organizarse en **tres niveles** —principal, secundario y
  terciario—, y las cuatro acciones de la barra de la lista MUST repartirse entre ellos en
  lugar de presentarse las cuatro con el mismo peso.
- **FR-019**: La acción de eliminar MUST NOT mostrarse con el color de peligro **en reposo**;
  MUST adoptarlo al sobrevolarla o al recibir el foco.
- **FR-020**: Todo control MUST tener estado **pulsado** además de sobrevuelo y foco.
- **FR-021**: Todo botón que dispare una tarea larga MUST quedar deshabilitado mientras trabaja
  y MUST indicar el avance **en su propio rótulo**. El contador MUST dejar de vivir en un
  párrafo aparte.
- **FR-022**: La fila de presupuesto MUST reaccionar **entera** al sobrevuelo, y su importe MUST
  ser el único elemento de la fila con el grosor más fuerte.
- **FR-023**: El distintivo de situación MUST distinguirse por un punto de color acompañado de
  su rótulo, en lugar de por un contorno completo del color del estado. MUST seguir apareciendo
  en la lista y en la ficha, y MUST NOT aparecer en el PDF.
- **FR-024**: La iconografía MUST seguir la política común a las tres direcciones: todo icono
  **acompañado de su rótulo de texto** y nunca en su lugar, dibujado en el propio marcado sin
  archivo ni biblioteca externa, oculto al lector de pantalla, y limitado a un **inventario
  cerrado de catorce** iconos idéntico al de las specs 005 y 006. Lo único propio de esta
  dirección es su trazo.

**Alcance de la aplicación y compatibilidad entre ramas**

- **FR-025**: La dirección MUST aplicarse a las **cinco pantallas** —portada, lista, editor,
  catálogo y perfil— y al PDF. Ninguna pantalla MUST quedarse con el aspecto anterior.
- **FR-026**: Las claves de almacenamiento y el formato de lo guardado MUST permanecer
  idénticos a los de `main`, de modo que un presupuesto creado en esta rama se vea y se edite
  sin conversión en las ramas de las specs 005 y 006, y al revés.
- **FR-027**: El sistema MUST NOT incorporar ninguna dependencia nueva, ningún recurso servido
  por terceros y ninguna llamada de red posterior a la carga inicial.

**Lo que se conserva**

- **FR-028**: El contraste MUST seguir alcanzando 4,5:1 en texto corriente y 3:1 en texto
  grande, iconos y bordes de control, por igual en tema claro, tema oscuro y PDF.
- **FR-029**: El enfoque móvil primero, el ancho máximo de contenido y los dos únicos puntos de
  corte MUST conservarse sin añadir ninguno nuevo.
- **FR-030**: El foco visible, el recorrido completo por teclado, el anuncio del distintivo y de
  la sección actual, la asociación de cada error a su campo y la supresión total del movimiento
  bajo la preferencia correspondiente MUST conservarse tal como los dejó la spec 002.
- **FR-031**: Todos los textos MUST permanecer en español de España, con importes en euros con
  formato español y fechas en `DD/MM/AAAA`.
- **FR-032**: El PDF MUST seguir saliendo siempre en claro, con independencia del tema del
  aparato.

### Requisitos que esta feature enmienda

De la spec 002, esta feature enmienda tres y **solo** tres:

| Requisito de la 002 | Qué decía                                                     | Qué pasa a decir                                                                |
| ------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| FR-020              | Una única familia tipográfica                                 | Dos: una serif y una sans, ambas del aparato (FR-005)                           |
| FR-020a             | Una familia por soporte, ambas sin serifa, sin incrustar nada | Sigue sin incrustarse nada; deja de exigir que sean sin serifa (FR-005, FR-010) |
| FR-021              | Escala de espaciado aplicada hasta su paso mayor actual       | Escala ampliada con dos pasos mayores y ritmo declarado (FR-014)                |

Todo lo demás de la spec 002 sigue vigente sin enmienda, y en particular sus decisiones de
alcance heredadas de la spec 001: sin sección «Clientes» (FR-008 de la 001) y sin estados de
presupuesto guardados (FR-032 de la 001).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Abiertos uno al lado del otro el PDF nuevo y el de referencia guardado antes de
  empezar, **los doce datos coinciden** y el aspecto ha cambiado.
- **SC-002**: En el PDF, el titular, el número y los importes se ven en serif, y el cuerpo no.
  Se distingue a simple vista, sin ampliar.
- **SC-003**: El PDF descargado con el aparato en tema oscuro es idéntico al descargado en tema
  claro.
- **SC-004**: Recorridas las cinco pantallas, el color de marca aparece en **tres sitios y solo
  tres**: rótulo del producto, sección activa y acción principal.
- **SC-005**: El azul que la aplicación usa hoy **no aparece** en ninguna pantalla.
- **SC-006**: En la portada, el aire entre el título de página y la entradilla es mayor que el
  que separa la etiqueta de un campo de su campo, y se aprecia **sin medir**.
- **SC-007**: Con cero presupuestos caducados, el «0» del resumen **no** se ve en ámbar.
- **SC-008**: Tapando el borde de una tarjeta o de una fila, sigue distinguiéndose del lienzo.
- **SC-009**: Al sobrevolar una fila de la lista, **la fila entera** reacciona.
- **SC-010**: «Eliminar» no se ve rojo hasta que se sobrevuela o se enfoca con el teclado.
- **SC-011**: Al exportar dos o más presupuestos, el propio botón queda deshabilitado y su
  rótulo indica el avance hasta terminar.
- **SC-012**: Todo botón, enlace y campo cambia visiblemente **al pulsarlo**, y muestra contorno
  de foco al alcanzarlo con el tabulador.
- **SC-013**: Ningún icono aparece sin su rótulo al lado, tampoco a 360 px de ancho, y los
  iconos usados son los catorce del inventario común.
- **SC-014**: En una ventana de 1440 px, ningún párrafo de texto corrido supera los 68
  caracteres por línea.
- **SC-015**: A 360 px de ancho, ninguna de las cinco pantallas se desplaza en horizontal y toda
  zona pulsable mide 44 px o más de alto.
- **SC-016**: Pegados en un comprobador de contraste gratuito, los pares críticos de la paleta
  alcanzan 4,5:1 en texto corriente y 3:1 en bordes de control, en los dos temas.
- **SC-017**: Con la preferencia de movimiento reducido activada, no queda ninguna transición ni
  aparición y la aplicación sigue siendo enteramente utilizable.
- **SC-018**: Al cargar la aplicación no se solicita **ningún** archivo de tipografía ni ningún
  recurso a un tercero, ni durante la carga ni después.
- **SC-019**: Creado un presupuesto en esta rama, al cambiar a otra de las tres direcciones,
  reconstruir y recargar, el presupuesto sigue ahí con sus mismos importes. Y al volver, también.
- **SC-020**: Las cinco pantallas están rediseñadas y son utilizables; ninguna conserva el
  aspecto anterior.
- **SC-021**: La aplicación sigue estando lista para usarse en **menos de 2 segundos** en una
  conexión 4G, con el mismo presupuesto de peso que hoy.
- **SC-022**: Buscar un código de color en cualquier archivo de estilo o del generador del
  documento distinto del que declara el sistema visual da **cero** resultados, y ese archivo
  declara doce colores de pantalla por tema, con los mismos nombres en ambos, más cuatro del
  documento.
- **SC-023**: En la barra de acciones de la lista, las cuatro acciones se ven en **tres
  tratamientos distintos** —una rellena, otra con contorno y otra solo texto—, y no las cuatro
  iguales como hoy.
- **SC-024**: El distintivo de situación se ve como un punto de color seguido de su rótulo
  escrito, aparece en la lista y en la ficha, y **no** aparece en el PDF.

## Assumptions

- **El presupuesto de ejemplo de la comparación se crea una sola vez** y sirve para las tres
  direcciones, porque el FR-026 garantiza que los datos son compatibles entre ramas.
- **La serif se resuelve con lo que haya en el aparato.** Se asume que en Windows la cadena
  caerá casi siempre en Georgia y en Apple en Charter o Iowan Old Style, y que el resultado en
  Windows será algo más blando. Se acepta como precio de no incrustar nada.
- **La densidad baja es una decisión, no un defecto.** Esta dirección apuesta por el freelancer
  que emite pocos presupuestos al año; con listas largas exigirá más desplazamiento que hoy.
- **Ninguna prueba automática existente cambia.** En particular, el recorrido de flujos de
  pantalla debe seguir pasando **sin modificarse**: es la red de seguridad de que esto ha sido
  un cambio de presentación y nada más. Si hubiera que tocarlo, es señal de que la feature se ha
  salido de su alcance.
- **El PDF de referencia se guarda antes de tocar nada.** Sin esa captura previa, el SC-001 no
  se puede comprobar.
- **La validación la hace una persona con un navegador y un móvil real**, sin leer código ni
  consola, salvo dos comprobaciones de definición única (FR-001) que se resuelven con una
  búsqueda de texto.
