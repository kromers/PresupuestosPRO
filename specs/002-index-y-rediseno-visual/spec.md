# Feature Specification: Página de inicio y rediseño visual de PresupuestosPro

**Feature Branch**: `002-index-y-rediseno-visual` *(nombre del directorio de la feature; el proyecto no tiene repositorio git inicializado, por lo que no se ha creado rama)*

**Created**: 2026-08-07

**Status**: Publicada — aclaraciones de alcance resueltas (ver «Clarifications»)

**Input**: User description: "Mejorar la presentación de PresupuestosPro (aplicación ya implementada en la spec 001) con dos cambios, sin alterar ninguna funcionalidad ni dato existente. Primero: añadir una página de inicio (index) que sea el punto de entrada de la aplicación al acceder a la raíz del servidor, con navegación clara hacia las cuatro secciones existentes (Presupuestos, Clientes, Catálogo y Perfil) y un pequeño resumen de actividad (por ejemplo, número de presupuestos por estado). Además, todas las páginas deben compartir una navegación común visible para moverse entre secciones sin usar el botón atrás. Segundo: rediseñar la apariencia visual de toda la aplicación para que resulte profesional y sobria: tipografía consistente, paleta de colores limitada definida en un único lugar, espaciado uniforme, jerarquía visual clara entre títulos, tablas, formularios y totales, y estados visuales distinguibles para los presupuestos (Borrador, Enviado, Aceptado, Rechazado, Caducado). El rediseño debe aplicarse también a la plantilla del PDF para que el documento que recibe el cliente transmita la misma imagen profesional. Debe mantenerse el enfoque mobile-first ya existente y todos los textos en español de España. La lógica de negocio, los cálculos, la API y el esquema de datos no deben cambiar en absoluto."

## Contexto

PresupuestosPro ya está implementado (spec 001) y funciona: calcula impuestos, numera presupuestos, genera el PDF y guarda los datos entre sesiones. Lo que falla no es el «qué hace» sino el «cómo se ve». Esta feature es **exclusivamente de presentación**: no toca cálculos, ni numeración, ni persistencia, ni el contenido informativo del PDF.

**Restricción rectora**: si un cambio propuesto altera un importe, un número de presupuesto, un dato guardado o el conjunto de datos que aparece en el PDF, queda fuera de esta feature.

### Estado de partida verificado

Antes de redactar esta especificación se ha comprobado qué existe realmente en la aplicación implementada:

| Elemento | Situación real hoy |
|----------|-------------------|
| Secciones existentes | **Tres**: Presupuestos, Catálogo y Perfil |
| Sección «Clientes» | **No existe**. La spec 001 (FR-008) la excluyó expresamente: los datos del cliente viven dentro de cada presupuesto y solo se recuperan como sugerencias de autocompletado |
| Estados del presupuesto | **No existen**. La spec 001 (FR-032) los excluyó expresamente; los presupuestos son siempre editables y el dato guardado no tiene ningún campo de estado |
| Navegación común | **Ya existe**, visible en todas las páginas, con enlaces a las tres secciones |
| Punto de entrada | La raíz muestra directamente la **lista de presupuestos**; no hay página de inicio |
| Paleta de colores | Definida en un único sitio para la aplicación, pero el **PDF lleva sus colores escritos aparte**, así que hoy la paleta está duplicada |
| Enfoque móvil | Ya es mobile-first, con zonas pulsables de 44 px y sin desplazamiento horizontal |

Dos puntos del encargo chocaban con este estado de partida —la sección «Clientes» y los cinco estados del presupuesto—; ambos quedaron resueltos en «Clarifications» a favor de la restricción rectora, de modo que esta feature **no añade ninguna funcionalidad**.

## Clarifications

### Session 2026-08-07

- **Q: La sección «Clientes» que cita el encargo no existe en la aplicación y la spec 001 la descartó a propósito (FR-008). ¿Qué hacemos con ella?**
  → **A: Prescindir de ella.** La navegación y la página de inicio llevan a las **tres** secciones que existen de verdad: Presupuestos, Catálogo y Perfil. No se crea ninguna sección nueva, ni siquiera de solo lectura. La feature se mantiene puramente de presentación y el FR-008 de la spec 001 queda intacto.

- **Q: El encargo pide un resumen «por estado» y distintivos para Borrador, Enviado, Aceptado, Rechazado y Caducado, pero el presupuesto no guarda ningún estado y el propio encargo prohíbe cambiar el esquema de datos. ¿Qué situaciones representamos?**
  → **A: Solo las deducibles: Vigente y Caducado.** Se calculan al vuelo comparando la fecha de caducidad (emisión + 30 días naturales, spec 001 FR-023) con la fecha actual. Cero cambios en datos y en lógica. Los otros cuatro estados (Borrador, Enviado, Aceptado, Rechazado) **no se implementan ni se dejan preparados**: exigirían guardar un dato nuevo y contradicen el FR-032 de la spec 001. El distintivo visual se define como un elemento reutilizable, de modo que admitir más situaciones en el futuro sea un cambio pequeño, pero hoy solo se usan las dos que existen.

- **Q: La aplicación y el PDF no pueden usar hoy la misma familia tipográfica. ¿Se incrusta una fuente para igualarlas o se relaja el criterio?**
  → **A: Una única familia por soporte, sin incrustar nada.** La aplicación mantiene la tipografía del sistema del usuario y el PDF mantiene la que su generador trae de serie; ambas sin serifa y de aire neutro, de modo que se parezcan. No se añade ningún archivo de fuente al proyecto. La unidad de marca entre pantalla y documento se consigue con el color, el espaciado y la jerarquía, no con el nombre de la fuente.

- **Q: «Contraste suficiente» no se puede comprobar. ¿Con qué listón concreto medimos la nueva paleta?**
  → **A: Nivel AA.** Al menos **4,5:1** entre el texto corriente y su fondo, y al menos **3:1** para el texto grande, los iconos y los bordes de los campos de formulario. El listón se aplica por igual al tema claro, al tema oscuro y al PDF. Se comprueba pegando los dos colores en cualquier comprobador de contraste gratuito, sin leer código.

- **Q: Con cuatro destinos y un móvil de 360 px, ¿dónde va la navegación común?**
  → **A: Barra superior, donde ya está.** Se rediseña sin cambiarla de sitio ni de forma: el rótulo «PresupuestosPro» es el acceso a la página de inicio —la convención que cualquiera espera en una web— y a su lado van los tres enlaces de sección. No se construye ninguna barra inferior ni ningún menú desplegable, de modo que llegar a cualquier sección sigue costando una sola pulsación.

- **Q: ¿Dónde aterriza el freelancer cuando llega a una dirección que no existe?**
  → **A: En la página de inicio, en silencio.** Sin mensaje de error y sin pantalla de «no encontrado» que diseñar y mantener. Cambia el destino de reserva actual, que hoy es la lista de presupuestos. Cubre también el enlace guardado a un presupuesto que después se eliminó.

- **Q: ¿Cómo se comprueba que el PDF sigue diciendo exactamente lo mismo tras el rediseño?**
  → **A: Comparación manual contra un PDF de referencia.** Antes de tocar nada se guarda el PDF de un presupuesto de ejemplo; al terminar se abren los dos en paralelo y se repasa una lista fija de datos: número, fecha de emisión, fecha de caducidad, datos del freelancer, datos del cliente, cada línea con su cantidad y su precio, base imponible, IVA, retención y total. No se monta ninguna comprobación automática del contenido del PDF.

Consecuencia de todas estas respuestas: esta feature **no guarda ningún dato nuevo y no incorpora ninguna dependencia**. Las decisiones de la spec 001 (FR-008 y FR-032) siguen vigentes sin enmienda.

### Session 2026-08-07 — revisión del checklist de UX

Auditar la calidad de los requisitos ([checklists/ux.md](./checklists/ux.md)) destapó cuatro decisiones pendientes y varias lagunas de redacción. Resueltas así:

- **Q: La spec cuantifica el contraste pero no dice nada de teclado, foco ni lectores de pantalla. ¿Hasta dónde llega la accesibilidad?**
  → **A: Base exigible.** Se añaden cuatro requisitos (FR-029a a FR-029d): foco visible, recorrido completo por teclado, anuncio comprensible del distintivo y de la sección actual, y errores de formulario asociados a su campo. No cambian datos ni lógica, y es el momento barato de decidirlo.

- **Q: Varios requisitos son vagos justo donde su criterio de éxito sí es preciso. ¿Qué hacemos?**
  → **A: Llevar la cifra al propio requisito**, aunque se repita en el criterio de éxito. Afecta a FR-017, FR-017a, FR-019, FR-020, FR-022, FR-025, FR-027, FR-033 y FR-034. Se asume la duplicación a cambio de que quien implemente leyendo solo los requisitos no se quede sin el número.

- **Q: El SC-001 medía «saber dónde ir para crear el primer presupuesto», pero ningún requisito daba esa acción a la portada. ¿La tiene?**
  → **A: Sí, acción principal.** La página de inicio incorpora un «Nuevo presupuesto» destacado (FR-007b) que se comporta **exactamente** igual que el que ya existe en la lista (FR-007c). Se asume conscientemente la consecuencia: al asignarse el número en el momento de crear (spec 001, FR-020), una pulsación accidental consume un número y deja un hueco permanente en la numeración.

- **Q: Tres criterios de éxito dependían del juicio de una persona sin decir cuántas ni con qué método. ¿Cómo se cierran?**
  → **A: Reescribirlos como comprobaciones objetivas.** SC-001, SC-009 y SC-010 pasan a describir hechos verificables de un vistazo (qué se ve sin desplazarse, qué comparten documento y pantalla, qué elemento es mayor y más fuerte) en lugar de pedir la opinión de un observador. Los verifica una persona sola, sin panel ni protocolo, que es lo que exige el Principio IV.

Además se corrigieron, sin necesidad de decisión, siete lagunas de redacción: el choque entre FR-006 y FR-012 sobre la dirección raíz; el distintivo que no debe aparecer en el PDF (FR-026d); la conservación del tema oscuro (FR-028c); el PDF siempre en claro (FR-030a); la codificación de acentos y «€» (FR-036a); la concordancia de singular y plural en los recuentos (FR-009a); y el logo de proporciones extremas (FR-035a). Todos eran casos límite o supuestos que no tenían ningún requisito que los hiciera exigibles.

### Session 2026-08-09 — cierre de los huecos restantes del checklist de UX

Segunda pasada sobre [checklists/ux.md](./checklists/ux.md), centrada en los ítems que seguían sin marcar. Decisiones tomadas:

- **Q: La spec pone listón a 360 px pero no dice nada de tablet ni escritorio. ¿Cómo se ve la aplicación en pantallas anchas?**
  → **A: Se mantiene lo que ya existe.** Contenedor centrado con un ancho máximo de **880 px** y los **dos puntos de corte actuales (600 px y 720 px)**; no se añade ninguno nuevo. El rediseño no cambia la estructura responsiva heredada de la spec 001, solo el aspecto de lo que hay dentro (FR-027a).

- **Q: «El texto se acomoda sin romper la maquetación» no se puede comprobar. ¿Qué hace exactamente un nombre de cliente o una descripción de línea que no cabe?**
  → **A: Se parte en varias líneas.** El texto fluye a las líneas que necesite y la fila crece de alto. **Nada se recorta y nada se esconde**: no hay puntos suspensivos, ni tope de líneas, ni desplazamiento dentro de una celda. Un dato visible en la lista nunca exige abrir el presupuesto para leerlo entero (FR-023a).

- **Q: Un perfil incompleto impide descargar el PDF. ¿Avisa de ello la página de inicio?**
  → **A: No.** El resumen son recuentos de presupuestos y nada más. El bloqueo se sigue comunicando donde ya funciona hoy —al pulsar «Descargar PDF» en el editor— y la portada no gana ningún aviso, marca ni indicador por perfil incompleto. Añadirlo sería funcionalidad nueva en una feature declarada solo de presentación (Principio III, FR-008b).

- **Q: La spec no dice nada de animaciones ni de la preferencia de movimiento reducido. ¿Qué incorpora el rediseño?**
  → **A: Transiciones en hover y foco, más una aparición suave al cambiar de sección.** Hoy no hay ninguna; se añaden las dos. Consecuencia asumida: al haber movimiento, respetar la preferencia de **movimiento reducido** del sistema deja de ser opcional y pasa a ser exigible (FR-029e), con su propia comprobación. Las duraciones salen de la definición visual única, como cualquier otro valor (FR-021a).

- **Q: El PDF de referencia es la puerta de salida de la feature, pero la spec no dice dónde se guarda ni qué pasa si se pierde. ¿Cómo se asegura?**
  → **A: Fuera del proyecto, acompañado de una copia del generador original.** Junto al `referencia.pdf` se guarda una copia intacta de `src/pdf/generarPdf.ts` tal como estaba antes de tocarlo. Como el proyecto **no tiene control de versiones**, esa copia es lo único que permite regenerar la referencia si se pierde; sin ella, la comparación del FR-038 sería irrecuperable (FR-037a).

Además se cerraron, sin necesidad de decisión, cinco lagunas de redacción: la dirección concreta a la que se muda la lista (FR-011); la distinción entre bordes decorativos y bordes de control a efectos de contraste, que existía en el contrato pero no en el requisito (FR-028); las pantallas a las que aplica el criterio de formularios (FR-024); el comportamiento del resumen cuando todos los presupuestos están caducados o ninguno lo está (FR-009b); y la presentación de un presupuesto sin líneas en el PDF (FR-035b). También se comprobó que la geometría del PDF (A4, márgenes de 18 mm) ya estaba fijada en el contrato de maquetación, y que el aviso «Generando…» durante la descarga ya existe y queda protegido por el FR-005.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Aterrizar en una página de inicio que orienta (Priority: P1)

El freelancer abre la aplicación y, en lugar de caer directamente en una lista, ve una página de inicio que le dice de un vistazo dónde está: el nombre del producto, accesos claros a cada sección y un pequeño resumen de su actividad (cuántos presupuestos tiene, cuántos siguen vigentes, cuántos ha hecho este año). Desde ahí entra donde necesite, y en cualquier página puede saltar a otra sección sin recurrir al botón atrás del navegador.

**Why this priority**: Es el cambio con efecto inmediato y visible sobre la orientación del usuario, y no depende del rediseño estético para aportar valor.

**Independent Test**: Se puede probar entero abriendo la aplicación en su dirección base y comprobando que aparece la página de inicio con sus accesos y su resumen, entrando a cada sección desde ahí, y saltando entre secciones usando solo la navegación común.

**Acceptance Scenarios**:

1. **Given** la aplicación desplegada, **When** el freelancer abre su dirección base sin indicar ninguna sección concreta, **Then** ve la página de inicio, no la lista de presupuestos.
2. **Given** la página de inicio, **When** el freelancer la observa, **Then** encuentra un acceso claramente identificado a cada una de las tres secciones —Presupuestos, Catálogo y Perfil— y, destacada sobre ellos, la acción «Nuevo presupuesto».
3. **Given** la página de inicio, **When** el freelancer pulsa «Nuevo presupuesto», **Then** se crea un presupuesto y se abre su editor exactamente igual que si hubiera pulsado el mismo botón en la lista, con el número siguiente y la fecha de hoy.
4. **Given** la página de inicio con cinco presupuestos guardados, de los cuales dos han superado su fecha de caducidad, **When** el freelancer mira el resumen de actividad, **Then** ve el total de presupuestos y su reparto entre vigentes y caducados (5 en total, 3 vigentes, 2 caducados), y esos recuentos coinciden con lo que muestra la lista de presupuestos.
5. **Given** un único presupuesto guardado, **When** el freelancer mira el resumen, **Then** lee «1 presupuesto» en singular, no «1 presupuestos».
6. **Given** un acceso de la página de inicio, **When** el freelancer lo pulsa, **Then** llega a la sección correspondiente.
7. **Given** cualquier página de la aplicación, incluido el editor de un presupuesto, **When** el freelancer la tiene abierta, **Then** ve la barra de navegación arriba y puede ir a cualquier otra sección y a la página de inicio con una sola pulsación, sin usar el botón atrás.
8. **Given** la navegación común, **When** el freelancer está en una sección concreta, **Then** esa sección aparece marcada como la actual.
9. **Given** cualquier página, **When** el freelancer pulsa el rótulo «PresupuestosPro» de la barra superior, **Then** llega a la página de inicio.
10. **Given** una aplicación recién estrenada, sin perfil, sin catálogo y sin presupuestos, **When** el freelancer abre la página de inicio, **Then** el resumen muestra cero sin errores y la página le indica en lenguaje llano por dónde empezar.
11. **Given** un móvil de 360 px en vertical, **When** el freelancer abre la página de inicio, **Then** la acción «Nuevo presupuesto», los tres accesos y el resumen se ven sin desplazarse, y no hay desplazamiento horizontal.
12. **Given** la página de inicio, **When** el freelancer la recorre solo con el teclado, **Then** alcanza y activa la acción principal y los tres accesos, y cada elemento enfocado muestra un contorno visible.
13. **Given** un enlace guardado a un presupuesto concreto, **When** el freelancer lo abre, **Then** llega a ese presupuesto y no a la página de inicio.
14. **Given** tres presupuestos, todos ellos caducados, **When** el freelancer mira el resumen, **Then** lee «3 presupuestos», «0 vigentes» y «3 caducados»: ningún recuento desaparece por valer cero.
15. **Given** un perfil al que le faltan datos obligatorios para el PDF, **When** el freelancer abre la página de inicio, **Then** **no** ve ningún aviso ni marca al respecto; el aviso sigue apareciendo solo al pulsar «Descargar PDF» en el editor.

---

### User Story 2 - Ver una aplicación sobria y ordenada (Priority: P2)

El freelancer recorre las secciones y todo se ve como un mismo producto: una sola familia tipográfica, unos pocos tamaños con jerarquía evidente, márgenes que se repiten, tablas legibles, formularios alineados y, sobre todo, unos totales que destacan del resto porque son lo que de verdad importa. Nada chilla: colores contenidos y usados con criterio.

**Why this priority**: Es la mitad «imagen profesional» del encargo dentro de la aplicación. Va después de US1 porque la orientación pesa más que la estética, y porque el rediseño se apoya en la estructura de páginas que US1 deja cerrada.

**Independent Test**: Se puede probar recorriendo las cinco pantallas (inicio, lista, editor, catálogo y perfil) y comprobando que títulos, tablas, formularios, botones, avisos, distintivos y totales siguen las mismas reglas de tipografía, color y espaciado en todas ellas, y que cada pareja de texto y fondo supera el listón de contraste.

**Acceptance Scenarios**:

1. **Given** la aplicación rediseñada, **When** se revisa cualquier pantalla, **Then** todos los textos usan la misma familia tipográfica y un conjunto acotado de tamaños con jerarquía distinguible entre título de página, título de sección y texto corriente.
2. **Given** la aplicación rediseñada, **When** se revisan sus colores, **Then** todos proceden de una paleta limitada definida en un único lugar, y ningún color suelto aparece escrito directamente en una pantalla concreta.
3. **Given** el editor de un presupuesto, **When** el freelancer mira el bloque de totales, **Then** el total a pagar destaca visualmente sobre la base imponible, el IVA y la retención, y se distingue del resto del formulario.
4. **Given** la lista de presupuestos con varias filas, **When** el freelancer la recorre, **Then** las cabeceras se distinguen de las filas, los importes quedan alineados entre sí y cada fila es distinguible de la siguiente.
5. **Given** cualquier formulario, **When** el freelancer lo rellena, **Then** las etiquetas, los campos y los textos de ayuda mantienen la misma alineación y el mismo espaciado en todas las pantallas.
6. **Given** un presupuesto en la lista, **When** el freelancer lo mira, **Then** ve un distintivo visual de su situación —«Vigente» o «Caducado»— diferenciado por color y acompañado de su texto.
7. **Given** un distintivo de situación, **When** se comprueba su accesibilidad, **Then** su significado se entiende también por su texto, sin depender solo del color.
8. **Given** un presupuesto cuya fecha de caducidad es hoy, **When** el freelancer lo mira, **Then** aparece como «Vigente»; al día siguiente aparece como «Caducado».
9. **Given** el rediseño terminado, **When** el freelancer usa la aplicación en un móvil, **Then** sigue sin haber desplazamiento horizontal y las zonas pulsables siguen siendo cómodas con el dedo.
10. **Given** el rediseño terminado, **When** se revisan todos los textos visibles, **Then** siguen en español de España, con los importes en euros y las fechas en formato `DD/MM/AAAA`.
11. **Given** el rediseño terminado, **When** el freelancer repite cualquier operación de la aplicación (crear, editar, duplicar, eliminar, exportar, importar), **Then** obtiene exactamente el mismo resultado que antes del rediseño.
12. **Given** cualquier pantalla, **When** se recorre con el tabulador de principio a fin, **Then** todos los controles se alcanzan, cada uno muestra un contorno de foco visible y ninguno queda inaccesible sin ratón.
13. **Given** un formulario con un error, **When** un lector de pantalla llega al campo afectado, **Then** anuncia el mensaje de error junto al campo, no solo como un bloque suelto de la página.
14. **Given** el aparato en tema oscuro, **When** el freelancer recorre la aplicación, **Then** sigue adaptándose al tema y no aparece ningún selector de tema propio.
15. **Given** el aparato con la preferencia de movimiento reducido activada, **When** el freelancer pasa por encima de un botón y cambia de sección, **Then** no percibe ningún movimiento ni aparición gradual, y todas las funciones siguen disponibles.

---

### User Story 3 - Enviar un PDF que transmita la misma imagen profesional (Priority: P3)

El freelancer descarga el PDF de un presupuesto y el documento se ve como una pieza de la misma marca que la aplicación: mismos colores, misma tipografía, mismos criterios de espaciado, cabecera ordenada con su logo y sus datos, tabla de conceptos legible y un bloque de totales donde el importe a pagar salta a la vista. El cliente que lo recibe percibe seriedad.

**Why this priority**: Es lo que ve el cliente final, pero llega después porque la plantilla del PDF debe heredar los criterios visuales que US2 fija.

**Independent Test**: Se puede probar descargando el PDF de un presupuesto completo y comparándolo con la pantalla del editor: colores, tipografía y jerarquía deben reconocerse como el mismo producto, y todos los datos del documento deben ser los mismos que antes del rediseño.

**Acceptance Scenarios**:

1. **Given** un presupuesto con perfil completo y logo, **When** el freelancer descarga el PDF, **Then** el documento usa los mismos colores y la misma jerarquía visual que la aplicación.
2. **Given** el PDF de referencia guardado antes de tocar la plantilla, **When** se abre junto al PDF nuevo del mismo presupuesto y se repasa la lista fija de datos, **Then** ambos contienen exactamente los mismos: número, fechas, datos del freelancer, datos del cliente, cada línea, base imponible, IVA, retención y total, con los mismos importes al céntimo; las únicas diferencias son de color, tipografía, espaciado y posición.
3. **Given** un PDF rediseñado, **When** el cliente lo abre, **Then** distingue con claridad la cabecera, el bloque de datos de ambas partes, la tabla de conceptos y el bloque de totales, y el total a pagar destaca sobre los demás importes.
4. **Given** un presupuesto sin retención de IRPF, **When** se descarga el PDF, **Then** sigue sin aparecer ninguna línea de retención.
5. **Given** un presupuesto con IVA al 0 %, **When** se descarga el PDF, **Then** sigue apareciendo el texto «Operación exenta de IVA».
6. **Given** un perfil sin logo, **When** se descarga el PDF, **Then** el documento se genera sin logo, sin huecos raros ni descuadres en la cabecera.
7. **Given** un presupuesto con muchas líneas que ocupan más de una página, **When** se descarga el PDF, **Then** el documento mantiene el mismo diseño en todas las páginas y no recorta contenido.
8. **Given** el PDF rediseñado, **When** se revisan sus textos, **Then** siguen en español de España, con importes en euros y fechas en `DD/MM/AAAA`, y las vocales acentuadas, la «ñ» y el «€» se imprimen bien, sin caracteres de sustitución.
9. **Given** el aparato del freelancer en tema oscuro, **When** descarga el PDF, **Then** el documento sale igualmente en su versión clara.
10. **Given** un logo muy ancho, y después uno muy alto, **When** se descarga el PDF, **Then** el logo se encaja respetando su proporción, sin deformarse y sin invadir el bloque del número.
11. **Given** cualquier presupuesto, **When** se revisa su PDF, **Then** el documento **no** muestra ningún distintivo de «Vigente» ni «Caducado»: esa marca vive solo en la aplicación.

---

### Edge Cases

- **Aplicación vacía (sin presupuestos)**: el resumen de la página de inicio muestra ceros y un mensaje que explica cómo empezar, en lugar de una tarjeta vacía o un error.
- **Un único presupuesto**: los recuentos del resumen se redactan de forma que no queden mal en singular.
- **Muchos presupuestos**: el resumen sigue siendo un vistazo (recuentos), no una segunda lista; la página de inicio no crece indefinidamente.
- **Dirección antigua guardada por el freelancer**: los enlaces que ya funcionaban antes del cambio siguen llevando a la misma pantalla; solo cambia lo que se ve al entrar sin indicar sección.
- **Dirección inexistente o mal escrita**: la aplicación no se queda en blanco; lleva al freelancer a la página de inicio, en silencio y sin mensaje de error.
- **Enlace guardado a un presupuesto ya eliminado**: mismo comportamiento, aterriza en la página de inicio. Es el único caso en que un enlace que antes funcionaba deja de llevar a su pantalla, y ocurre porque el presupuesto ya no existe, no por el cambio de esta feature.
- **Nombres largos de cliente o descripciones largas de línea**: el texto se acomoda sin romper la maquetación ni provocar desplazamiento horizontal en el móvil.
- **Importes muy grandes**: la columna de importes conserva su alineación y no se solapa con la columna contigua.
- **Preferencia de movimiento reducido**: las transiciones y la aparición al cambiar de sección desaparecen por completo; la aplicación se comporta igual, solo que sin movimiento.
- **Nombres largos de cliente o descripciones largas de línea** (detalle): el texto se parte en varias líneas y la fila crece; nunca se recorta con puntos suspensivos.
- **Preferencia de tema del sistema (claro/oscuro)**: la paleta cumple el listón de contraste del FR-028 en ambos temas; el PDF, al ser un documento impreso, mantiene siempre su versión clara y también lo cumple.
- **Color de marca sobre fondo de marca**: si un texto blanco sobre el azul de marca no llegara a 4,5:1, se oscurece el azul hasta que llegue, en lugar de dejar el botón o el enlace como está.
- **Pantalla muy estrecha (360 px)**: los cuatro destinos de la barra superior siguen siendo legibles y pulsables sin recortar rótulos; si la fila se parte en dos líneas, la barra sigue sin tapar el contenido ni obligar a desplazarse en horizontal.
- **Espera durante la generación del PDF**: el documento no es instantáneo. Se mantiene el aviso que la aplicación ya da hoy —el botón pasa a leer «Generando…» y queda inhabilitado hasta terminar—, protegido por el FR-005. El rediseño cambia su aspecto, no su comportamiento, y no añade ningún indicador nuevo.
- **Logo con proporciones extremas** (muy ancho o muy alto): la cabecera del PDF lo encaja sin deformarlo ni invadir los datos contiguos.
- **Presupuesto caducado**: su distintivo de situación es visible tanto en la lista como al abrirlo, sin que ello impida seguir editándolo (la spec 001 mantiene los presupuestos siempre editables).

## Requirements *(mandatory)*

### Functional Requirements

#### Restricción rectora: solo presentación

- **FR-001**: Esta feature MUST NOT modificar ninguna regla de cálculo: base imponible, IVA, retención de IRPF, total, redondeo y orden de las operaciones quedan exactamente como están.
- **FR-002**: Esta feature MUST NOT modificar el esquema de los datos guardados ni el formato del archivo de copia de seguridad. Una copia exportada antes del cambio MUST poder importarse después sin pérdidas.
- **FR-003**: Esta feature MUST NOT añadir, quitar ni renombrar ningún dato que aparezca en el PDF: cambia cómo se presenta, no qué se dice.
- **FR-004**: Esta feature MUST NOT alterar la numeración de presupuestos, las fechas de emisión y caducidad, las validaciones existentes ni los mensajes de error ya definidos por la spec 001.
- **FR-005**: Todas las operaciones existentes (crear, abrir, editar, duplicar, eliminar, exportar, importar, descargar PDF) MUST seguir disponibles y comportarse igual que antes.

#### Página de inicio

- **FR-006**: El sistema MUST ofrecer una página de inicio que sea lo primero que ve el freelancer al abrir la aplicación en su dirección base sin indicar ninguna sección.
- **FR-007**: La página de inicio MUST ofrecer un acceso claramente identificado y etiquetado a cada una de las tres secciones de la aplicación: **Presupuestos**, **Catálogo** y **Perfil**.
- **FR-007a**: El sistema MUST NOT crear ninguna sección «Clientes»: la spec 001 (FR-008) la excluyó y esta feature no altera esa decisión.
- **FR-007b**: La página de inicio MUST ofrecer, además de los tres accesos, una **acción principal «Nuevo presupuesto»** visualmente destacada sobre ellos.
- **FR-007c**: Esa acción MUST comportarse **exactamente** igual que la que ya existe en la lista de presupuestos: mismo número asignado, mismas fechas y mismo destino. El sistema MUST NOT introducir ninguna variante de creación propia de la portada.
- **FR-008**: La página de inicio MUST mostrar un resumen breve de actividad basado únicamente en datos ya guardados, sin almacenar nada nuevo.
- **FR-008a**: El resumen MUST mostrar el número total de presupuestos y su reparto entre **vigentes** y **caducados**, deduciendo la situación de cada uno al vuelo a partir de su fecha de caducidad ya existente.
- **FR-008b**: El resumen MUST limitarse a los recuentos de presupuestos. El sistema MUST NOT mostrar en la página de inicio ningún aviso, marca ni indicador de que el perfil esté incompleto: esa condición se sigue comunicando únicamente al intentar descargar el PDF, como hasta ahora.
- **FR-009**: Los recuentos del resumen MUST coincidir en todo momento con lo que muestra la lista de presupuestos.
- **FR-009a**: Los rótulos del resumen MUST concordar en número: con un solo presupuesto se lee «1 presupuesto», no «1 presupuestos».
- **FR-009b**: El resumen MUST mostrar siempre los tres recuentos —total, vigentes y caducados—, **incluidos los que valgan cero**. Con todos los presupuestos caducados se lee «0 vigentes»; sin ninguno caducado se lee «0 caducados». El sistema MUST NOT ocultar un recuento por estar a cero ni cambiar la disposición del bloque según qué situaciones haya.
- **FR-010**: Cuando no hay ningún presupuesto guardado, el resumen MUST mostrar cero y la página MUST explicar en lenguaje llano cuál es el primer paso, en coherencia con los estados vacíos que ya define la spec 001 (FR-040).
- **FR-011**: La página de inicio MUST NOT sustituir a la lista de presupuestos: al ceder la raíz, la lista MUST mudarse a su **propia dirección de sección, `/presupuestos`**, y seguir siendo accesible allí con todas sus funciones intactas. Es la dirección a la que apuntan el acceso de la portada y el enlace de la barra de navegación.
- **FR-012**: Las direcciones de sección y de presupuesto que ya funcionaban antes de esta feature MUST seguir llevando a la misma pantalla, de modo que un enlace guardado a un presupuesto concreto no se rompa. **La única excepción es la dirección raíz**, que por el FR-006 pasa deliberadamente a mostrar la página de inicio en lugar de la lista.
- **FR-013**: Una dirección desconocida MUST llevar al freelancer a la **página de inicio**, sin mostrar ningún mensaje de error y sin dejar la pantalla en blanco.
- **FR-013a**: Un enlace guardado que apunte a un presupuesto ya eliminado MUST comportarse igual: lleva a la página de inicio.
- **FR-013b**: El sistema MUST NOT incorporar una pantalla de «no encontrado»: la página de inicio es el único destino de reserva.

#### Navegación común

- **FR-014**: Todas las páginas de la aplicación, incluida la de edición de un presupuesto, MUST mostrar una navegación común visible con acceso a la página de inicio y a todas las secciones.
- **FR-014a**: La navegación común MUST ocupar una **barra en la parte superior** de la página, en la que el rótulo del producto («PresupuestosPro») hace de acceso a la página de inicio y junto a él aparecen los enlaces a Presupuestos, Catálogo y Perfil.
- **FR-014b**: El sistema MUST NOT esconder los destinos de la navegación tras un botón de menú ni trasladarlos a una barra inferior fija.
- **FR-015**: La navegación común MUST permitir moverse entre cualquier par de secciones con una sola pulsación, sin necesidad de usar el botón atrás del navegador.
- **FR-016**: La navegación común MUST indicar visualmente en qué sección se encuentra el freelancer.
- **FR-017**: La navegación común MUST ser utilizable en pantalla de móvil: sus cuatro destinos MUST mantener una zona pulsable de al menos **44 px** de alto a 360 px de ancho, sin recortar rótulos ni provocar desplazamiento horizontal.
- **FR-017a**: La navegación común MUST NOT tapar el contenido de la página, y a 360 px MUST NOT ocupar más de **96 px** de alto **total, relleno propio incluido** (dos filas de 44 px más los 8 px que restan para separación y relleno), de modo que el comienzo del contenido siga a la vista. Si la barra no cupiera, la salida MUST ser reducir la separación, nunca superar el tope.

#### Sistema visual

- **FR-018**: Toda la paleta de colores de la aplicación MUST estar definida en un único lugar, y ninguna pantalla MUST escribir un color suelto por su cuenta.
- **FR-019**: La paleta MUST ser limitada y sobria: **como máximo doce** colores por tema de pantalla —el claro y el oscuro cuentan por separado y declaran los mismos nombres—, repartidos en un color de marca (y su variante oscura), una escala de neutros para texto, fondos y bordes, y los colores mínimos imprescindibles para avisos y situaciones. El sistema MUST NOT introducir degradados ni colores decorativos sin función.
- **FR-019a**: Los colores del PDF forman un **conjunto aparte** y no cuentan para ese tope, porque el documento no tiene tema claro ni oscuro (FR-030a): son **como máximo cuatro** y viven en la misma definición única que el resto (FR-018, FR-031).
- **FR-020**: El sistema MUST usar una única familia tipográfica en toda la aplicación y, **como máximo, cinco tamaños de texto y tres grosores**, definidos también en ese único lugar.
- **FR-020a**: La familia tipográfica de la aplicación MUST ser una de las ya disponibles en el aparato del usuario, y la del PDF una de las que su generador trae de serie. El sistema MUST NOT incorporar ningún archivo de tipografía al proyecto. Ambas MUST ser sin serifa y de aire neutro, de modo que pantalla y documento se perciban emparentados.
- **FR-021**: El espaciado (márgenes y separaciones internas) MUST proceder de una escala definida en ese mismo lugar y aplicarse de forma uniforme en todas las pantallas.
- **FR-021a**: El rediseño MUST incorporar transiciones al pasar por encima y al recibir el foco (botones, enlaces y campos) y una aparición suave del contenido al cambiar de sección. Sus duraciones MUST proceder de la misma definición única que el color y el espaciado (FR-018), y MUST ser breves —**no más de 200 ms**— para no retrasar la respuesta a una pulsación. El sistema MUST NOT animar ningún importe, recuento ni dato del presupuesto.
- **FR-022**: La jerarquía visual MUST distinguirse por **tamaño y grosor**, no solo por color: el título de página MUST ser mayor que el título de sección, y este mayor que el texto corriente, en los tres casos con una diferencia visible sin comparar uno al lado del otro. Cada pantalla MUST tener **un único** título de página.
- **FR-023**: Las tablas MUST distinguir la fila de cabecera de las filas de datos, separar las filas entre sí y alinear los importes de forma consistente.
- **FR-023a**: Un texto que no quepa en su hueco —nombre de cliente, descripción de línea— MUST partirse en tantas líneas como necesite, dejando crecer el alto de su fila. El sistema MUST NOT recortarlo con puntos suspensivos, MUST NOT limitarlo a un número fijo de líneas y MUST NOT desplazarlo dentro de su celda: ningún dato visible puede quedar oculto ni exigir abrir el presupuesto para leerse entero.
- **FR-024**: Los formularios MUST presentar etiqueta, campo, texto de ayuda y mensaje de error con la misma disposición y el mismo espaciado en **todas** las pantallas que contengan campos: editor de presupuesto, catálogo y perfil.
- **FR-025**: El bloque de totales de un presupuesto MUST destacar el total a pagar sobre la base imponible, el IVA y la retención **por tamaño y por grosor a la vez**, siendo el importe de mayor tamaño de su bloque y el único con el grosor más fuerte. Un filete MUST separarlo de los importes que lo preceden.
- **FR-026**: El sistema MUST mostrar un distintivo visual de la situación de cada presupuesto, diferenciable por color y acompañado siempre de su texto, de modo que se entienda sin depender del color.
- **FR-026a**: Las únicas situaciones representadas MUST ser **Vigente** y **Caducado**, deducidas al vuelo comparando la fecha de caducidad del presupuesto con la fecha actual. Un presupuesto cuya caducidad sea hoy MUST considerarse vigente.
- **FR-026b**: El sistema MUST NOT introducir los estados Borrador, Enviado, Aceptado ni Rechazado, ni guardar ningún campo de estado: la spec 001 (FR-032) los excluyó y esta feature no altera esa decisión.
- **FR-026c**: El distintivo de situación MUST NOT alterar lo que el freelancer puede hacer con un presupuesto: un presupuesto caducado sigue siendo editable, duplicable y descargable como PDF igual que antes.
- **FR-026d**: El distintivo MUST aparecer **en la lista de presupuestos y en la ficha del presupuesto abierto**, y MUST NOT aparecer en el PDF: incorporarlo al documento añadiría un dato que hoy no contiene, cosa que prohíbe el FR-003.
- **FR-027**: El diseño MUST mantener el enfoque mobile-first ya existente: se diseña primero para el teléfono y se amplía después. A partir de **360 px** de ancho, ninguna pantalla MUST provocar desplazamiento horizontal, y toda zona pulsable (botones, enlaces de navegación, campos y controles de línea) MUST medir al menos **44 px** de alto.
- **FR-027a**: Por encima de los 360 px, el diseño MUST conservar la estructura responsiva que la aplicación ya tiene: contenido centrado con un ancho máximo de **880 px** y los **dos únicos puntos de corte existentes, 600 px y 720 px**. El sistema MUST NOT añadir puntos de corte nuevos ni ampliar ese ancho máximo: en pantallas más anchas, el espacio sobrante queda como margen a ambos lados.
- **FR-028**: Toda combinación de color de texto y fondo de la paleta MUST alcanzar una relación de contraste de al menos **4,5:1** en el texto corriente y **3:1** en el texto grande, los iconos y los **bordes de control**. Se entiende por borde de control el que delimita un elemento con el que el freelancer interactúa —el contorno de un campo de formulario, de un desplegable o de un botón— y que le permite localizarlo. Los **bordes decorativos**, que solo separan visualmente sin delimitar nada manipulable —líneas entre filas de una tabla, filetes y separadores—, quedan **exentos** de ese listón.
- **FR-028a**: El listón de contraste del FR-028 MUST cumplirse por igual en el tema claro, en el tema oscuro y en el PDF.
- **FR-028b**: El distintivo de situación y los avisos MUST cumplir también ese listón, tanto en su texto como en el borde que los delimita.
- **FR-028c**: El rediseño MUST conservar la adaptación al tema claro y oscuro del aparato que la aplicación ya tiene. El sistema MUST NOT ofrecer un selector de tema propio.
- **FR-029**: Todos los textos visibles MUST permanecer en español de España, con importes en euros con formato español y fechas en `DD/MM/AAAA`.

#### Accesibilidad

- **FR-029a**: Todo elemento que pueda recibir el foco del teclado MUST mostrarlo con un **contorno visible** que cumpla el listón de contraste del FR-028. El sistema MUST NOT suprimir el indicador de foco del navegador sin sustituirlo por otro visible.
- **FR-029b**: Todas las funciones de la aplicación MUST poder alcanzarse y activarse **solo con el teclado**, incluidos los cuatro destinos de la navegación, los accesos y la acción principal de la página de inicio, y los controles de línea del editor.
- **FR-029c**: El distintivo de situación y la sección actual de la navegación MUST anunciarse de forma comprensible a un lector de pantalla, sin depender del color ni de la posición.
- **FR-029d**: Cada mensaje de error de un formulario MUST estar asociado a su campo, de modo que un lector de pantalla lo lea al llegar a él y no solo como un bloque suelto en la página.

- **FR-029e**: Cuando el aparato del freelancer declara la preferencia de **movimiento reducido**, el sistema MUST suprimir todas las transiciones y la aparición del FR-021a. La supresión MUST ser completa: ningún elemento conserva movimiento residual, y la aplicación MUST seguir siendo plenamente utilizable sin él.

#### Plantilla del PDF

- **FR-030**: La plantilla del PDF MUST rediseñarse siguiendo los mismos criterios de color, tipografía, espaciado y jerarquía que la aplicación, de modo que se reconozcan como el mismo producto.
- **FR-030a**: El PDF MUST generarse **siempre en su versión clara**, con independencia de que el aparato del freelancer tenga activado el tema oscuro.
- **FR-031**: Los colores y criterios visuales del PDF MUST proceder de la misma definición única de la paleta, en lugar de estar escritos aparte como ahora.
- **FR-032**: El PDF MUST presentar de forma claramente diferenciada la cabecera (logo y datos del freelancer), los datos del cliente, los datos del documento (número y fechas), la tabla de conceptos y el bloque de totales.
- **FR-033**: El PDF MUST destacar el total a pagar sobre los demás importes del desglose **por tamaño y por grosor a la vez**, siendo el importe de mayor tamaño del documento.
- **FR-034**: El PDF MUST mantener el mismo diseño cuando el documento ocupa varias páginas, sin recortar contenido, y la **cabecera de la tabla MUST repetirse en cada página**.
- **FR-035**: El PDF MUST generarse correctamente cuando no hay logo, sin dejar huecos ni descuadrar la cabecera.
- **FR-035a**: Un logo de proporciones extremas (muy ancho o muy alto) MUST encajarse respetando su proporción, sin deformarlo y sin invadir el bloque del número de presupuesto.
- **FR-035b**: Las situaciones que hoy **impiden generar el documento** —presupuesto sin ninguna línea, perfil sin los datos obligatorios— MUST seguir bloqueándose antes de generarlo, mediante la validación heredada de la spec 001, y MUST seguir comunicándose con los mismos mensajes y en el mismo sitio que hoy. El rediseño MUST NOT inventar ninguna presentación de esos casos dentro del PDF: si el documento se genera, es porque los datos están completos.
- **FR-036**: El PDF MUST seguir mostrando la línea de retención solo cuando la retención se aplica, y el texto «Operación exenta de IVA» cuando el IVA es 0 %.
- **FR-036a**: Todos los caracteres del español —vocales acentuadas, «ñ», «ç»— y el símbolo «€» MUST imprimirse correctamente en el documento, sin caracteres de sustitución ni huecos.

#### Comprobación de que nada ha cambiado

- **FR-037**: Antes de modificar la plantilla, MUST guardarse el PDF de un presupuesto de ejemplo que ejercite todos los bloques del documento —logo, cliente de tipo empresa/autónomo, varias líneas, IVA distinto de cero y retención aplicada— como **PDF de referencia**.
- **FR-037a**: El PDF de referencia MUST conservarse **fuera del proyecto**, acompañado de una **copia intacta del generador del PDF** tal como estaba antes del rediseño. Al no existir control de versiones en el proyecto, esa copia es el único medio de regenerar la referencia si se pierde; sin ella, la comprobación del FR-038 quedaría sin patrón contra el que comparar y la feature no podría darse por terminada.
- **FR-038**: Al terminar el rediseño, MUST compararse el PDF de referencia con el PDF nuevo del mismo presupuesto, repasando una lista fija: número, fecha de emisión, fecha de caducidad, datos del freelancer, datos del cliente, cada línea con su descripción, cantidad, precio unitario e importe, base imponible, IVA, retención y total.
- **FR-039**: Cualquier diferencia detectada en esa comparación que no sea de aspecto (color, tipografía, espaciado o posición) MUST tratarse como un fallo que impide dar la feature por terminada.
- **FR-040**: La comprobación MUST poder realizarla una persona no técnica abriendo ambos documentos, sin ejecutar herramientas ni leer código.

### Key Entities

Esta feature **no introduce ninguna entidad de datos nueva ni modifica las existentes**. Trabaja sobre elementos de presentación que no se guardan:

- **Definición visual única**: el lugar donde viven la paleta de colores, los tamaños y grosores tipográficos y la escala de espaciado. Es la fuente de la que beben tanto la aplicación como la plantilla del PDF. No es un dato del usuario y no se guarda ni se exporta.
- **Resumen de actividad**: conjunto de recuentos calculados en el momento a partir de los presupuestos ya guardados (total, vigentes, caducados). Es una vista, no un dato: no se guarda, no se exporta y no puede desincronizarse.
- **Situación de un presupuesto (deducida, no guardada)**: **Vigente** o **Caducado**, según su fecha de caducidad —que la spec 001 ya calcula como emisión + 30 días naturales— sea igual o posterior a hoy, o anterior. No es un campo: no se guarda, no se exporta y el freelancer no la fija a mano. Se recalcula sola con el paso del tiempo.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: En un móvil de 360 px, la página de inicio muestra **sin desplazarse**: la acción «Nuevo presupuesto», los tres accesos con su rótulo y el resumen de actividad. Los cuatro elementos son alcanzables desde la primera pantalla.
- **SC-002**: Desde cualquier pantalla, llegar a cualquier otra sección requiere **una sola pulsación** y **cero** usos del botón atrás del navegador.
- **SC-003**: Los recuentos del resumen de la página de inicio (total, vigentes y caducados) coinciden con la lista de presupuestos en el **100 %** de las comprobaciones, y vigentes + caducados suma **siempre** el total.
- **SC-004**: El **100 %** de los colores visibles procede de la definición única de la paleta; **cero** colores sueltos escritos en una pantalla concreta o en la plantilla del PDF.
- **SC-005**: Se usa **una única** familia tipográfica dentro de cada soporte —una en toda la aplicación y una en todo el PDF, ambas sin serifa— y **como máximo cinco** tamaños de texto distintos en cada soporte.
- **SC-005a**: **Cero** archivos de tipografía se añaden al proyecto: aplicación y PDF usan solo las familias ya disponibles en el aparato del usuario y en el generador del documento.
- **SC-006**: El **100 %** de los datos de la lista fija (número, ambas fechas, datos de ambas partes, cada línea, base imponible, IVA, retención y total) coincide **al céntimo y carácter a carácter** entre el PDF de referencia y el PDF rediseñado del mismo presupuesto; **cero** diferencias que no sean de aspecto.
- **SC-007**: Una copia de seguridad exportada antes del rediseño se importa después sin pérdidas ni avisos en el **100 %** de los casos.
- **SC-008**: En un móvil de 360 px de ancho, **ninguna** pantalla provoca desplazamiento horizontal y **todas** las zonas pulsables mantienen al menos 44 px.
- **SC-009**: El PDF y la aplicación comparten **el mismo color de marca, la misma escala de espaciado y la misma jerarquía de tamaños**, y ambos usan una tipografía sin serifa. Los tres se comprueban comparando el documento con la pantalla, sin necesidad de opinión.
- **SC-010**: En el bloque de totales, tanto en pantalla como en PDF, el **total a pagar** es el importe de mayor tamaño de su bloque, el único con el grosor más fuerte, y está separado de los anteriores por un filete.
- **SC-011**: El significado de cada distintivo de situación se entiende **sin recurrir al color**, porque su texto lo dice.
- **SC-011a**: El **100 %** de las parejas de texto y fondo de la paleta alcanza 4,5:1 (texto corriente) o 3:1 (texto grande, iconos y bordes de campo), comprobado con un comprobador de contraste gratuito, en tema claro, tema oscuro y PDF.
- **SC-011b**: **Todas** las funciones de la aplicación se alcanzan y se activan solo con el teclado, y **el 100 %** de los elementos enfocados muestran un contorno visible.
- **SC-008a**: En una pantalla de escritorio ancha, el contenido queda **centrado y sin superar los 880 px**; ningún bloque de texto se estira de borde a borde. Los únicos cambios de disposición ocurren en los dos puntos de corte declarados (600 px y 720 px).
- **SC-008b**: Un nombre de cliente o una descripción de línea de **120 caracteres** se lee **entera** en la lista, repartida en varias líneas, sin puntos suspensivos, sin recorte y sin desplazamiento horizontal a 360 px.
- **SC-011c**: Con la preferencia de movimiento reducido activada en el aparato, **cero** elementos de la aplicación se mueven, aparecen progresivamente o cambian de color de forma gradual, y **todas** las funciones siguen disponibles.
- **SC-012**: El **100 %** de los textos visibles en aplicación y PDF está en español de España, con importes en euros y fechas en `DD/MM/AAAA`.
- **SC-013**: Una persona **no técnica** puede verificar todos los criterios de aceptación de esta especificación usando únicamente la aplicación y el PDF descargado.

## Assumptions

Supuestos adoptados ante detalles no especificados en el encargo:

- **Alcance estrictamente de presentación**: se ha tomado la frase «la lógica de negocio, los cálculos, la API y el esquema de datos no deben cambiar en absoluto» como la restricción de mayor rango del encargo. Los dos puntos del encargo que chocaban con ella (la sección «Clientes» y los cinco estados) se elevaron como aclaración y se resolvieron a favor de esa restricción: ver «Clarifications».
- **«La raíz del servidor»**: la aplicación se sirve como sitio estático y se entiende como «abrir la dirección base de la aplicación sin indicar ninguna sección». No se introduce ningún servidor ni componente de backend nuevo.
- **«La API»**: la aplicación implementada no expone ninguna interfaz de programación; la restricción se interpreta como que ni la forma de los datos ni las funciones internas de dominio (cálculo, numeración, fechas, validación) se tocan.
- **Resumen de actividad**: un puñado de recuentos calculados al vuelo (total de presupuestos, vigentes y caducados), nunca una segunda lista de presupuestos.
- **Caducidad**: «Caducado» es deducible sin guardar nada, comparando la fecha de caducidad (emisión + 30 días naturales, spec 001 FR-023) con la fecha actual. Es el único de los cinco estados del encargo representable sin tocar el esquema de datos, y por eso es el único que se implementa.
- **Frontera del día**: un presupuesto cuya caducidad cae hoy se considera vigente; pasa a caducado al día siguiente. Es la lectura natural de «válido hasta el DD/MM/AAAA» que ya imprime el PDF.
- **Navegación común**: ya existe; el trabajo consiste en incorporar la página de inicio y en rediseñarla, no en crearla de cero.
- **Tema claro y oscuro**: la aplicación ya se adapta a la preferencia del sistema y se mantiene esa capacidad. El PDF, por ser un documento destinado a imprimirse o enviarse, conserva siempre su versión clara.
- **Tipografía**: la unidad tipográfica se busca **dentro de cada soporte**, no entre soportes. La aplicación usa las tipografías del sistema del usuario y el PDF las de serie de su generador; no se incorpora ningún archivo de fuente, para no añadir dependencias ni retrasar la carga (Principio I de la constitución). Lo que hace que pantalla y documento se reconozcan como el mismo producto son el color, el espaciado y la jerarquía (FR-030, SC-009).
- **Sin cambios en los textos**: el rediseño no reescribe rótulos, mensajes ni etiquetas existentes; solo altera su presentación. Los textos nuevos se limitan a la página de inicio y al distintivo de situación («Vigente», «Caducado»).
- **Crear desde la portada**: se acepta conscientemente que un «Nuevo presupuesto» destacado en la página de inicio facilite pulsaciones accidentales. Como el número se asigna al crear (spec 001, FR-020) y eliminar no lo devuelve, cada pulsación de más deja un hueco permanente en la numeración. Es un riesgo asumido a cambio de acortar el camino al trabajo real; la spec 001 ya daba por buenos los huecos de numeración.
- **Alcance de la accesibilidad**: se cubren foco visible, teclado, anuncio del distintivo y de la sección actual, asociación de errores a su campo y respeto de la preferencia de movimiento reducido. **No** se persigue una certificación completa ni una auditoría formal: son los cinco puntos que afectan a lo que esta feature construye. El quinto entra porque el rediseño introduce movimiento donde antes no lo había (FR-021a); sin esa decisión no habría hecho falta.
- **Sin nuevas dependencias externas**: el rediseño se hace con los medios ya presentes en el proyecto.
- **Verificación de no regresión**: descansa en dos apoyos. Para la aplicación, la batería de comprobaciones ya existente de la spec 001, que debe seguir pasando íntegra. Para el PDF —cuyo contenido esas comprobaciones no repasan dato a dato—, la comparación manual contra un PDF de referencia guardado antes de empezar (FR-037 a FR-040). No se monta ninguna comprobación automática del contenido del documento: montarla y mantenerla cuesta más de lo que aporta en una feature que no toca los datos (Principio I).

## Out of Scope

- Cualquier cambio en cálculos, redondeos, numeración, fechas o validaciones.
- Cualquier cambio en el esquema de datos guardados o en el formato del archivo de copia de seguridad.
- **Sección «Clientes»** en cualquiera de sus formas (de solo lectura o con gestión completa): decidido en «Clarifications»; el FR-008 de la spec 001 sigue vigente.
- **Estados Borrador, Enviado, Aceptado y Rechazado**, y cualquier campo guardado que los sostenga: decidido en «Clarifications»; el FR-032 de la spec 001 sigue vigente. Solo se representan Vigente y Caducado, que se deducen de datos que ya existen.
- Bloquear, avisar o restringir un presupuesto caducado: sigue siendo editable como cualquier otro.
- Añadir o quitar información del contenido del PDF (condiciones de pago, notas al pie, textos personalizables) — sigue fuera, igual que en la spec 001.
- Funcionalidades nuevas de gestión: envío por email, nube, cuentas de usuario, multidivisa, multi-idioma.
- Búsqueda, filtros u ordenación en la lista de presupuestos.
- Gráficas o cuadros de mando analíticos en la página de inicio: el resumen es un vistazo de recuentos.
- Personalización del aspecto por parte del freelancer (elegir colores o tipografías).
- **Incrustar archivos de tipografía** en la aplicación o en el PDF: decidido en «Clarifications»; cada soporte usa las familias que ya tiene disponibles.
- Modo de impresión de las pantallas de la aplicación (el documento imprimible es el PDF).

## Dependencies

- Depende de la aplicación entregada en la **spec 001** (`specs/001-generador-presupuestos`), que debe seguir funcionando exactamente igual después de esta feature.
- No introduce ninguna dependencia de sistemas o servicios externos.

