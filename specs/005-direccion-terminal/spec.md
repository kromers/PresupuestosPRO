# Feature Specification: Dirección visual B «Terminal»

**Feature Branch**: `005-direccion-terminal`

**Created**: 2026-08-19

**Status**: Borrador listo para `/speckit-plan` — las cinco decisiones transversales ya están resueltas (ver «Clarifications»)

**Input**: User description: la pre-especificación [`specs/preespecificaciones/005-direccion-terminal.md`](../preespecificaciones/005-direccion-terminal.md), que recoge el encargo íntegro: sustituir el sistema visual de la spec 002 por la dirección B «Terminal» —oscuro nativo, monoespaciada para todo lo que sea un dato y densidad alta, con referencias en Linear y Raycast— sin cambiar ninguna función, ningún cálculo, ningún dato guardado ni el contenido informativo del PDF.

## Contexto

PresupuestosPro funciona: calcula, numera, guarda, genera el PDF y exporta. La spec 002 dejó
además su capa visual **correcta y medida** —contraste AA, 44 px de zona pulsable, paleta en un
único sitio, sin desplazamiento horizontal a 360 px—. Lo que no tiene es **carácter**.

El diagnóstico completo, con sus siete puntos, está en la pre-especificación. En resumen: escala
tipográfica sin saltos reales, un azul de framework haciendo cinco trabajos distintos, tema
oscuro sin elevación, espaciado que se agota en 32 px, jerarquía invertida en la portada, un
único radio para todo y estados que casi no existen.

**Restricción rectora** (heredada de la spec 002, vigente sin cambios): si un cambio altera un
importe, un número de presupuesto, un dato guardado o el conjunto de datos que aparece en el
PDF, queda fuera de esta feature.

**Esta feature es una de tres alternativas mutuamente excluyentes.** Las specs hermanas 004
«Despacho» y 006 «Rotulación» responden al mismo encargo con otra dirección, cada una en su
rama, todas partidas de `main`. Las tres se implementan enteras y **solo una se fusiona**. Eso
convierte la intercambiabilidad entre ramas en un requisito de esta spec, no en un detalle de
proceso.

### Lo que ya se aprendió implementando la 004

La rama hermana 004 se implementó primero y dejó dos lecciones que esta spec incorpora de
salida, en lugar de tropezar con ellas:

1. **La separación entre superficies en tema oscuro hay que medirla, no suponerla.** En la 004,
   los valores propuestos separaban superficie y lienzo **1,08:1** —menos que el diseño que se
   quería sustituir— y, al haber quitado el borde de 1 px, las tarjetas dejaban de dibujarse.
   Esta dirección apuesta justamente por **tres** niveles de superficie, así que el riesgo es
   mayor: por eso el FR-004 lo cuantifica en lugar de pedir «luminancia real».
2. **Formatear el repositorio entero rompe el alcance.** El script `format` del proyecto pasa
   Prettier por todos los archivos, incluidos `src/dominio/`, `src/almacen/` y
   `flujos.test.tsx`, que esta feature no puede tocar. Se formatea solo lo modificado.

## Clarifications

### Session 2026-08-19

Resueltas sobre la pre-especificación, antes de escribir esta spec:

- **Q: ¿Cuánto hay que implementar en cada una de las tres ramas antes de elegir la ganadora?**
  → **A: Las tres completas.** Cada rama es un frontend independiente e intercambiable: las
  cinco pantallas y el PDF, con la funcionalidad y los datos guardados intactos.
- **Q: ¿La lista y el editor se ensanchan a 1120 px y las otras tres se quedan en 880 px, o
  todas mantienen un mismo ancho?** → **A: 1120 px en las cinco pantallas**, con los
  formularios limitados por dentro a 560 px. Dos anchos harían saltar el rótulo de la barra al
  cambiar de sección.
- **Q: ¿Qué política de iconos se aplica, y se aplica igual en las tres direcciones?**
  → **A: Icono siempre acompañado de su rótulo**, con el mismo inventario cerrado de catorce y
  en los mismos sitios en las tres. Solo cambia el trazo.
- **Q: ¿Con qué criterio se elige la ganadora?** → **A: Con el mismo presupuesto de ejemplo en
  las tres**, comparando primero los tres PDF y después las pantallas.

La quinta decisión de aquella sesión (incrustar Inter) afecta solo a la spec 006.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - El freelancer técnico lee su lista como un registro (Priority: P1)

El freelancer abre la lista con quince presupuestos. No ve quince tarjetas flotando: ve una
tabla. Cada identificador ocupa la misma columna y la misma anchura de carácter, los importes
se alinean por su unidad, y la vista entera cabe en la pantalla sin desplazar. Reconoce el
`2026-014` que buscaba de un vistazo, sin leer.

**Why this priority**: es la apuesta central de la dirección y lo que la distingue de las otras
dos. Si la lista no gana densidad y alineación, esta dirección no tiene razón de ser.

**Independent Test**: se comprueba sola en la pantalla de lista, con diez o más presupuestos
guardados. No hace falta descargar nada ni tocar otra pantalla.

**Acceptance Scenarios**:

1. **Given** diez presupuestos guardados, **When** el freelancer abre la lista en una ventana
   de escritorio de 900 px de alto, **Then** los diez caben sin desplazar.
2. **Given** esa lista, **When** la recorre, **Then** los números de presupuesto, las fechas y
   los importes se ven en monoespaciada y quedan alineados en columna; los importes de igual
   longitud ocupan exactamente el mismo ancho.
3. **Given** la lista, **When** compara una fila con la siguiente, **Then** las separa un filete
   de 1 px y no un hueco, y la fila sobrevolada cambia de fondo entera.
4. **Given** un aparato de 360 px de ancho, **When** abre la lista, **Then** la tabla se repliega
   a la disposición apilada existente, sin desplazamiento horizontal y con 44 px de zona
   pulsable.

---

### User Story 2 - El tema oscuro deja de ser gris sobre gris (Priority: P2)

El freelancer trabaja con el aparato en modo oscuro. Las superficies se distinguen entre sí por
su propia luminosidad: el lienzo, las filas y las cabeceras de tabla son tres planos
reconocibles aunque se tape cualquier borde. La interfaz tiene profundidad, no solo líneas.

**Why this priority**: es la otra mitad de la dirección, y el punto 3 del diagnóstico. Va por
detrás de la densidad porque la densidad es lo que la hace distinta; esto es lo que la hace
buena.

**Independent Test**: se comprueba poniendo el aparato en modo oscuro y tapando los bordes de
una fila y de una cabecera con una regla en pantalla o con el dedo.

**Acceptance Scenarios**:

1. **Given** el aparato en modo oscuro, **When** se tapan los bordes de una fila de la lista,
   **Then** la fila sigue distinguiéndose del lienzo.
2. **Given** la misma pantalla, **When** se compara la cabecera de la tabla con las filas,
   **Then** se distinguen por su fondo, no solo por el peso del texto.
3. **Given** el aparato en modo claro, **When** se recorre la aplicación, **Then** sigue siendo
   plenamente utilizable y cumple los mismos listones de contraste.

---

### User Story 3 - El cliente recibe un documento que parece calculado (Priority: P3)

El freelancer descarga el PDF. El identificador, las fechas y los importes van en monoespaciada;
el resto del texto, en la de siempre. El documento transmite precisión de sistema, no de
plantilla. Y sale en claro, con fondo blanco, por más que el freelancer tenga el aparato en
oscuro.

**Why this priority**: el documento importa —es lo que ve el cliente—, pero en esta dirección el
peso del carácter está en la pantalla. El PDF acompaña; no es donde se gana.

**Independent Test**: descargar el PDF del presupuesto de ejemplo y abrirlo junto al de
referencia guardado antes de empezar.

**Acceptance Scenarios**:

1. **Given** el presupuesto de ejemplo, **When** el freelancer descarga su PDF, **Then**
   coinciden los doce datos con el de referencia: número, fecha de emisión, fecha de caducidad,
   datos del freelancer, datos del cliente, cada línea con su cantidad y su precio, base
   imponible, IVA, retención y total.
2. **Given** ese PDF, **When** se mira el número y los importes, **Then** están en
   monoespaciada, y el cuerpo del documento no.
3. **Given** el aparato en modo oscuro, **When** descarga el PDF, **Then** sale con fondo claro
   y tinta oscura, idéntico al que saldría en modo claro.

---

### User Story 4 - La interfaz responde a lo que el freelancer hace (Priority: P4)

Sobrevuela una fila y la fila reacciona. Pulsa y el control acusa la pulsación. Lanza una
exportación larga y el propio botón le dice por dónde va. Y «Eliminar» no le grita en rojo hasta
que se acerca.

**Why this priority**: es el punto 7 del diagnóstico, común a las tres direcciones. Va el último
porque sin la densidad y las superficies puestas, los estados no tienen sobre qué apoyarse.

**Independent Test**: con el ratón y el tabulador sobre la lista, sin tocar otra pantalla.

**Acceptance Scenarios**:

1. **Given** cualquier botón, enlace o campo, **When** se pulsa, **Then** cambia visiblemente
   durante la pulsación, y no solo al sobrevolarlo.
2. **Given** dos o más presupuestos, **When** se pulsa «Exportar todo (.zip)», **Then** ese
   botón queda deshabilitado y su propio rótulo indica el avance hasta que termina.
3. **Given** la lista en reposo, **When** se mira «Eliminar», **Then** no se ve en rojo; al
   sobrevolarlo o alcanzarlo con el tabulador, sí.

---

### User Story 5 - Las tres direcciones se pueden comparar sin perder datos (Priority: P5)

El propietario del producto alterna entre las tres ramas con el mismo presupuesto de ejemplo,
sin recrear nada.

**Why this priority**: no aporta valor al freelancer usuario; aporta valor a la decisión. Pero
sin esto la comparación exigiría recrear los datos tres veces y dejaría de ser una comparación
de diseño.

**Independent Test**: importar la copia `.json` guardada antes de empezar y comprobar que todo
vuelve intacto.

**Acceptance Scenarios**:

1. **Given** un presupuesto creado en esta rama, **When** se cambia a otra de las tres
   direcciones, se reconstruye y se recarga, **Then** el presupuesto sigue ahí con su número,
   su cliente y sus importes.
2. **Given** el catálogo y el perfil con logo, **When** se alterna entre ramas, **Then** también
   se conservan, sin conversión ni aviso de migración.

---

### Edge Cases

- **El aparato no tiene ninguna de las monoespaciadas preferidas**: la cadena cae en la
  `monospace` genérica del sistema. La alineación en columna se conserva —es lo que define a una
  monoespaciada—, aunque el dibujo sea peor.
- **Nombre de cliente o descripción de línea muy largos**: se parten en tantas líneas como
  necesiten y la fila crece. No se recortan ni se ocultan, aunque eso rompa momentáneamente la
  altura uniforme de la tabla.
- **Un solo presupuesto**: la tabla se muestra igual, con su cabecera de columnas. No se
  degrada a tarjeta.
- **Cero presupuestos**: estado vacío existente, con los recuentos a cero y **sin** color de
  estado en los ceros.
- **Ventana estrecha en escritorio** (entre 720 px y 1120 px): el contenido ocupa el ancho
  disponible; el ancho máximo es un tope, no una anchura fija.
- **Aparato en modo claro**: la aplicación se adapta; el PDF sale siempre en claro en cualquier
  caso.
- **Movimiento reducido**: se suprimen todas las transiciones, incluida la más corta de esta
  dirección.
- **Estilos antiguos en caché tras un despliegue**: riesgo conocido a cubrir en el plan, no
  comportamiento a diseñar.

## Requirements *(mandatory)*

Los valores concretos —códigos de color, tamaños, cadenas tipográficas— están fijados en la
[pre-especificación](../preespecificaciones/005-direccion-terminal.md#reglas-de-diseño-tokens) y
se trasladarán al contrato del sistema visual durante `/speckit-plan`. Aquí van las reglas.

### Functional Requirements

**Sistema visual y su definición única**

- **FR-001**: Toda la paleta, la escala tipográfica, la escala de espaciado, los radios, las
  elevaciones y las duraciones MUST estar definidos en un **único lugar**, y ninguna pantalla ni
  el generador del PDF MUST escribir un valor suelto por su cuenta.
- **FR-002**: Los nombres de los tokens existentes MUST conservarse: esta feature cambia sus
  valores, no su vocabulario.
- **FR-003**: La paleta de pantalla MUST ser de **como máximo trece** colores por tema —uno más
  que el tope de la spec 002, y el añadido es exactamente el tercer nivel de superficie—, con
  los mismos nombres declarados en el tema claro y en el oscuro. La del PDF, de **como máximo
  cuatro**, fuera de ese tope.
- **FR-004**: Los **tres niveles de superficie** del tema oscuro MUST separarse entre sí por
  luminosidad de forma medible: **al menos 1,15:1 entre niveles contiguos** y **al menos 1,35:1
  entre el lienzo y el nivel más alto**. Es el requisito que sostiene la dirección: si no se
  cumple, el tema oscuro vuelve a ser gris sobre gris y esta feature no aporta nada.
- **FR-005**: Las dos elevaciones MUST construirse sobre el color de sombra ya existente, sin
  añadir un decimocuarto color. En tema oscuro, la elevación percibida MUST proceder del salto
  de superficie, no de la sombra.

**Tipografía**

- **FR-006**: El sistema MUST usar **dos familias**: una monoespaciada para los datos y una sans
  para el resto. Ambas MUST estar ya presentes en el aparato; el sistema MUST NOT incorporar
  ningún archivo de tipografía.
- **FR-007**: Se conservan los topes: **cinco tamaños de texto y tres grosores**.
- **FR-008**: La monoespaciada MUST usarse en el número de presupuesto, las fechas, los
  importes, las cantidades, los porcentajes y los nombres de archivo, **siempre con cifras
  tabulares**. La sans, en titulares, rótulos de botón, etiquetas de campo y texto explicativo.
- **FR-009**: Los campos de formulario MUST mostrarse a **16 px como mínimo**, sean o no
  monoespaciados. Por debajo de esa cifra, los navegadores de iOS amplían la página al enfocar
  un campo y rompen el FR-023.
- **FR-010**: En el PDF, el número, las fechas y los importes MUST ir en la monoespaciada que el
  generador ya trae de serie, y el resto en la sans. El sistema MUST NOT incrustar tipografías
  en el documento.

**Color**

- **FR-011**: El color de marca MUST aparecer **solo** en la sección activa de la navegación, en
  la acción principal y en el indicador de foco. El número de presupuesto MUST dejar de ir en
  color y distinguirse por familia tipográfica.
- **FR-012**: Un recuento cuyo valor sea **cero** MUST NOT mostrarse con color de estado.

**Densidad y disposición**

- **FR-013**: La lista de presupuestos MUST presentarse como una **tabla con columnas
  alineadas** —identificador, cliente, situación, importe y acciones— en lugar de como tarjetas
  con elementos flotando. En móvil MUST replegarse a la disposición apilada que ya existe.
- **FR-014**: Las filas de la tabla MUST separarse por un **filete**, no por un hueco, y MUST
  perder el radio de esquina: son filas, no tarjetas.
- **FR-015**: La cabecera de columnas MUST distinguirse de las filas **por su fondo**, además de
  por peso y color.
- **FR-016**: El ancho máximo de contenido MUST ser **el mismo en las cinco pantallas y en la
  barra de navegación**, de modo que el rótulo del producto no se desplace al cambiar de
  sección.
- **FR-017**: Dentro de ese ancho, las **columnas de formulario** MUST limitarse por dentro, de
  modo que ningún campo de texto se estire a todo el ancho disponible.
- **FR-018**: La escala de espaciado MUST ampliarse con dos pasos mayores que los actuales y
  aplicarse con un ritmo declarado: los pasos pequeños al interior de un componente, los mayores
  a la separación entre secciones.
- **FR-019**: La densidad MUST ganarse estrechando los huecos entre filas y **nunca** encogiendo
  las zonas pulsables por debajo de 44 px.

**Componentes y estados**

- **FR-020**: Los botones MUST organizarse en **tres niveles** —principal, secundario y
  terciario—, y las cuatro acciones de la barra de la lista MUST repartirse entre ellos.
- **FR-021**: La acción de eliminar MUST NOT mostrarse con el color de peligro **en reposo**;
  MUST adoptarlo al sobrevolarla o al recibir el foco.
- **FR-022**: Todo control MUST tener estado **pulsado** además de sobrevuelo y foco.
- **FR-023**: Todo botón que dispare una tarea larga MUST quedar deshabilitado mientras trabaja
  e indicar el avance **en su propio rótulo**, sin párrafo aparte.
- **FR-024**: El distintivo de situación MUST distinguirse por un punto de color acompañado de
  su rótulo, MUST seguir apareciendo en la lista y en la ficha, y MUST NOT aparecer en el PDF.
- **FR-025**: La iconografía MUST seguir la política común a las tres direcciones: icono
  **acompañado siempre de su rótulo** y nunca en su lugar, dibujado en el propio marcado sin
  archivo ni biblioteca externa, oculto al lector de pantalla, y limitado a un **inventario
  cerrado de catorce** idéntico al de las specs 004 y 006. Lo propio de esta dirección es su
  trazo.

**Alcance y compatibilidad entre ramas**

- **FR-026**: La dirección MUST aplicarse a las **cinco pantallas** y al PDF. Ninguna pantalla
  MUST quedarse con el aspecto anterior.
- **FR-027**: Las claves de almacenamiento y el formato de lo guardado MUST permanecer idénticos
  a los de `main`, de modo que un presupuesto creado aquí se abra sin conversión en las ramas de
  las specs 004 y 006, y al revés.
- **FR-028**: El sistema MUST NOT incorporar ninguna dependencia nueva, ningún recurso servido
  por terceros y ninguna llamada de red posterior a la carga inicial.

**Lo que se conserva**

- **FR-029**: El contraste MUST seguir alcanzando 4,5:1 en texto corriente y 3:1 en texto
  grande, iconos y bordes de control, por igual en tema claro, tema oscuro y PDF.
- **FR-030**: El enfoque móvil primero MUST conservarse: desde **360 px** ninguna pantalla MUST
  provocar desplazamiento horizontal y toda zona pulsable MUST medir al menos **44 px** de alto.
  Los **dos únicos puntos de corte existentes** MUST conservarse sin añadir ninguno nuevo.
- **FR-031**: El foco visible, el recorrido completo por teclado, el anuncio del distintivo y de
  la sección actual, la asociación de cada error a su campo y la supresión total del movimiento
  bajo la preferencia correspondiente MUST conservarse tal como los dejó la spec 002.
- **FR-032**: El sistema MUST conservar la adaptación al tema claro y oscuro del aparato, sin
  ofrecer un selector propio. El tema claro MUST seguir siendo plenamente utilizable aunque esta
  dirección se diseñe en oscuro.
- **FR-033**: Todos los textos MUST permanecer en español de España, con importes en euros con
  formato español y fechas en `DD/MM/AAAA`.
- **FR-034**: El PDF MUST seguir saliendo siempre en claro, con independencia del tema del
  aparato.

### Requisitos que esta feature enmienda

De la spec 002, esta feature enmienda seis. Es la que más enmienda de las tres, y conviene
tenerlo presente al comparar.

| Requisito de la 002 | Qué decía | Qué pasa a decir |
|---|---|---|
| FR-019 | Como máximo doce colores por tema | Como máximo **trece** (FR-003): el añadido es el tercer nivel de superficie, imprescindible porque en oscuro nativo la elevación se hace con luminosidad y no con bordes |
| FR-020 | Una única familia tipográfica | **Dos**: una monoespaciada y una sans, ambas del aparato (FR-006) |
| FR-020a | Una familia por soporte, sin incrustar nada | Sigue sin incrustarse nada; el PDF pasa a usar **dos** de las que su generador ya trae (FR-010) |
| FR-021 | Escala de espaciado aplicada hasta su paso mayor actual | Ampliada con dos pasos mayores y ritmo declarado (FR-018) |
| FR-021a | Transiciones de hasta 200 ms | Sin cambio de tope; la duración corriente baja, porque la sensación de instantaneidad es parte del carácter |
| FR-027a | Ancho máximo de 880 px | Ancho mayor y **único** en las cinco pantallas (FR-016), con los formularios limitados por dentro (FR-017). **No se añade ningún punto de corte** |

Todo lo demás de la spec 002 sigue vigente, y en particular sus decisiones de alcance heredadas
de la spec 001: sin sección «Clientes» y sin estados de presupuesto guardados.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Con **diez** presupuestos guardados, la lista cabe entera en una ventana de
  escritorio de 900 px de alto sin desplazar.
- **SC-002**: En la lista, los importes quedan alineados en columna por su unidad, y dos
  importes de igual longitud ocupan exactamente el mismo ancho.
- **SC-003**: El número de presupuesto, las fechas y los importes se ven en monoespaciada; los
  rótulos de botón y el nombre del cliente, no. Se distingue a simple vista.
- **SC-004**: En modo oscuro, tapando los bordes de una fila y de una cabecera de tabla, ambas
  siguen distinguiéndose del lienzo y entre sí.
- **SC-005**: Medidos con un comprobador de contraste gratuito, los tres niveles de superficie
  del tema oscuro se separan **al menos 1,15:1 entre contiguos** y **al menos 1,35:1 entre el
  lienzo y el más alto**.
- **SC-006**: Los pares críticos de la paleta alcanzan 4,5:1 en texto corriente y 3:1 en bordes
  de control, en los dos temas.
- **SC-007**: Recorridas las cinco pantallas, el color de marca aparece solo en la sección
  activa, en la acción principal y en el indicador de foco.
- **SC-008**: Con cero presupuestos caducados, el «0» del resumen no se ve con color de estado.
- **SC-009**: En una ventana de 1440 px, las cinco pantallas ocupan el mismo ancho máximo y el
  rótulo «PresupuestosPro» **no se mueve ni un píxel** al cambiar de sección.
- **SC-010**: En esa misma ventana, ningún campo de formulario se estira más allá de su columna
  limitada.
- **SC-011**: En un iPhone real, tocar cualquier campo de formulario **no** amplía la página.
- **SC-012**: A 360 px de ancho, ninguna de las cinco pantallas se desplaza en horizontal y toda
  zona pulsable mide 44 px o más de alto.
- **SC-013**: Al sobrevolar una fila, la fila entera cambia de fondo.
- **SC-014**: «Eliminar» no se ve rojo hasta que se sobrevuela o se enfoca con el teclado.
- **SC-015**: Al exportar dos o más presupuestos, el propio botón queda deshabilitado y su
  rótulo indica el avance hasta terminar.
- **SC-016**: Todo botón, enlace y campo cambia visiblemente al pulsarlo, y muestra contorno de
  foco al alcanzarlo con el tabulador.
- **SC-017**: Ningún icono aparece sin su rótulo al lado, tampoco a 360 px, y los iconos usados
  son los catorce del inventario común.
- **SC-018**: Abierto el PDF junto al de referencia, coinciden los doce datos.
- **SC-019**: En el PDF, el número y los importes se ven en monoespaciada y el cuerpo no.
- **SC-020**: El PDF descargado con el aparato en modo oscuro es idéntico al descargado en modo
  claro.
- **SC-021**: Con la preferencia de movimiento reducido activada, no queda ninguna transición ni
  aparición, y la aplicación sigue siendo utilizable.
- **SC-022**: Al cargar la aplicación no se solicita ningún archivo de tipografía ni ningún
  recurso a un tercero, ni durante la carga ni después.
- **SC-023**: Buscar un código de color en cualquier archivo de estilo o del generador del
  documento distinto del que declara el sistema visual da **cero** resultados, y ese archivo
  declara trece colores de pantalla por tema, con los mismos nombres en ambos, más cuatro del
  documento.
- **SC-024**: En la barra de acciones de la lista, las cuatro acciones se ven en **tres
  tratamientos distintos**, no las cuatro iguales.
- **SC-025**: Creado un presupuesto en esta rama, al cambiar a otra de las tres direcciones,
  reconstruir y recargar, el presupuesto sigue ahí con sus mismos importes. Y al volver, también.
- **SC-026**: Las cinco pantallas están rediseñadas y son utilizables; ninguna conserva el
  aspecto anterior.
- **SC-027**: La aplicación sigue estando lista para usarse en menos de 2 segundos en una
  conexión 4G, con el mismo presupuesto de peso que hoy.

## Assumptions

- **El tema claro es una conversión, no un diseño propio.** Esta dirección se diseña en oscuro y
  el claro se deriva de él. Debe cumplir los mismos listones de contraste y ser plenamente
  utilizable, pero no se le exige el mismo grado de acabado.
- **La densidad tiene un suelo.** Los 44 px de zona pulsable impiden llegar a la densidad real
  de las referencias. El resultado será una tabla densa en apariencia, con filas más altas de lo
  que su lenguaje visual sugiere. Se asume.
- **La monoespaciada del sistema varía mucho** entre Windows, macOS, Linux y Android. El
  carácter se sostiene porque lo que importa es la anchura fija; el dibujo fino no será el mismo
  en todas partes.
- **El vínculo entre pantalla y documento es más débil aquí** que en la dirección 004: el PDF
  sale siempre en claro, así que lo que comparten es la monoespaciada de los datos y el color.
- **Ninguna prueba automática existente cambia.** El recorrido de flujos de pantalla debe seguir
  pasando **sin modificarse**. Si hubiera que tocarlo, la feature se ha salido de su alcance.
- **El presupuesto de ejemplo y el PDF de referencia** son los mismos que se usaron con la
  dirección 004: se crean una vez y sirven para las tres.
- **La validación la hace una persona con un navegador y un móvil real**, sin leer código, salvo
  la comprobación de definición única (SC-023), que se resuelve con una búsqueda de texto.
