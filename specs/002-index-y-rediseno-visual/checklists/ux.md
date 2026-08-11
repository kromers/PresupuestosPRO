# UX Requirements Quality Checklist: Página de inicio y rediseño visual de PresupuestosPro

**Purpose**: Auditar la **calidad de los requisitos de experiencia de usuario** —¿están completos, claros, medibles y sin contradecirse?— antes de generar las tareas. No comprueba si la aplicación funciona: comprueba si lo que pide la spec está bien escrito.
**Created**: 2026-08-07
**Feature**: [spec.md](../spec.md)
**Alcance**: aplicación en pantalla **y** documento PDF · **Profundidad**: puerta formal previa a `/speckit-tasks`

**Cómo se usa**: cada ítem es una pregunta sobre el texto de la spec. Si la respuesta es «no» o «no está escrito», es un hueco que corregir antes de escribir tareas — o una decisión consciente de dejarlo fuera, anotada como tal.

## Completitud de los requisitos — Página de inicio

- [x] CHK001 ¿Está especificado **qué contiene** cada acceso de la página de inicio, más allá de su rótulo (descripción, icono, orden de aparición)? [Completitud, Spec §FR-007]
- [x] CHK002 ¿Define la spec si la página de inicio ofrece una **acción directa para crear un presupuesto**, o si el freelancer debe pasar antes por la sección Presupuestos? [Gap, Spec §FR-006–FR-011]
- [x] CHK003 ¿Está especificado el **orden** en que aparecen las tres secciones, tanto en la página de inicio como en la barra de navegación? [Gap, Spec §FR-007, §FR-014a]
- [x] CHK004 ¿Dice la spec **a qué dirección se muda la lista de presupuestos** al ceder la raíz a la página de inicio, o solo que «sigue siendo accesible»? [Completitud, Spec §FR-011]
- [x] CHK005 ¿Están definidos los **textos concretos** del mensaje de primeros pasos que ve un freelancer sin datos, o solo que debe explicarse «en lenguaje llano»? [Clarity, Spec §FR-010]
- [x] CHK006 ¿Especifica la spec si el resumen de actividad muestra algo **cuando hay presupuestos pero el perfil está incompleto** (el dato que bloquea la descarga del PDF)? [Gap, Coverage]

## Completitud de los requisitos — Sistema visual y accesibilidad

- [x] CHK007 ¿Existe un requisito de **foco visible** para los elementos enfocables con teclado? Aparece en [contracts/sistema-visual.md](../contracts/sistema-visual.md) pero **no** como requisito en la spec. [Gap, Trazabilidad]
- [x] CHK008 ¿Están definidos requisitos de **navegación por teclado** (orden de tabulación, acceso a todos los destinos sin ratón) para la barra y para la página de inicio? [Gap, Coverage]
- [x] CHK009 ¿Se especifica cómo anuncia un **lector de pantalla** el distintivo de situación y la sección actual de la navegación? [Gap, Coverage]
- [x] CHK010 ¿Están definidos requisitos de **asociación entre un mensaje de error y su campo** en los formularios, o solo su disposición visual? [Gap, Spec §FR-024]
- [x] CHK011 ¿Existe algún requisito sobre **animaciones o transiciones** en el rediseño, incluida la preferencia del sistema de movimiento reducido? [Gap]
- [x] CHK012 ¿Hay un requisito explícito de que el rediseño **mantiene el tema oscuro**? Los Assumptions lo dan por hecho y el §FR-028a exige contraste en oscuro, pero ningún FR obliga a conservarlo. [Gap, Assumption]
- [x] CHK013 ¿Están especificados los **anchos de pantalla** contemplados más allá de los 360 px (tablet, escritorio, ancho máximo de contenido)? [Completitud, Spec §FR-027, §SC-008]
- [x] CHK014 ¿Se define qué ocurre visualmente con **textos largos** (nombre de cliente, descripción de línea) más allá de «se acomoda sin romper la maquetación»? [Clarity, Spec §Edge Cases]

## Completitud de los requisitos — PDF

- [x] CHK015 ¿Está especificado el comportamiento del **logo con proporciones extremas** como requisito, o solo como caso límite sin requisito que lo respalde? [Gap, Spec §Edge Cases, §FR-035]
- [x] CHK016 ¿Define la spec qué ve el freelancer **mientras se genera el PDF** (el documento no es instantáneo)? [Gap, Coverage]
- [x] CHK017 ¿Están especificados los **márgenes, el tamaño de página y la orientación** del documento, o se dan por heredados de la spec 001 sin decirlo? [Completitud, Spec §FR-030–FR-034]
- [x] CHK018 ¿Se exige que la **cabecera de la tabla se repita** en cada página de un documento largo? El §FR-034 dice «mismo diseño», que es más débil. [Clarity, Spec §FR-034]
- [x] CHK019 ¿Hay un requisito sobre la **codificación de caracteres** del documento (acentos, «ñ», «€»), que es un modo de fallo real del formato PDF? [Gap]

## Claridad de los requisitos — términos sin cuantificar

- [x] CHK020 ¿Están definidos **«sobria»** y **«profesional»** con criterios comprobables, o quedan al gusto de quien revisa? [Ambigüedad, Spec §US2, §FR-019]
- [x] CHK021 ¿Está acotada **«paleta limitada»** con un número máximo de colores? El §SC-004 exige un único origen, pero ninguno limita la cantidad. [Ambigüedad, Spec §FR-019]
- [x] CHK022 ¿Es medible **«jerarquía visual sin ambigüedad»** desde la spec? La cuantificación vive en el contrato, no en el requisito. [Medibilidad, Spec §FR-022]
- [x] CHK023 ¿Está cuantificado **«conjunto acotado de tamaños y grosores»** en el requisito? El tope de cinco está en el §SC-005, no en el §FR-020. [Clarity, Spec §FR-020]
- [x] CHK024 ¿Qué significa exactamente **«destacar»** el total a pagar: mayor tamaño, mayor peso, color distinto, o cualquiera de ellos? [Ambigüedad, Spec §FR-025, §FR-033]
- [x] CHK025 ¿Está definido **«zonas pulsables cómodas con el dedo»** dentro del requisito, o solo como 44 px en el criterio de éxito? [Clarity, Spec §FR-017, §FR-027 vs §SC-008]
- [x] CHK026 ¿Está acotado **«no consumir tanto alto en móvil»** con una medida, o queda a interpretación? [Ambigüedad, Spec §FR-017a]
- [x] CHK027 ¿Se define **«bordes de los campos de formulario»** con precisión suficiente para saber a qué elementos se aplica el listón de 3:1 y a cuáles no? [Clarity, Spec §FR-028]
- [x] CHK028 ¿Distingue la spec entre **bordes decorativos y bordes de control** a efectos de contraste? La distinción existe en el contrato pero no en el requisito. [Gap, Spec §FR-028]

## Consistencia entre requisitos

- [x] CHK029 ¿Son coherentes el §FR-012 («las direcciones que ya funcionaban siguen llevando a la misma pantalla») y el §FR-006 (la raíz pasa a ser la página de inicio), siendo la raíz una dirección que ya funcionaba? [Conflicto, Spec §FR-006 vs §FR-012]
- [x] CHK030 ¿Es coherente el §FR-013a (un enlace a un presupuesto eliminado lleva al inicio) con el §FR-012 (los enlaces guardados siguen funcionando)? [Consistencia, Spec §FR-012 vs §FR-013a]
- [x] CHK031 ¿Son coherentes los requisitos de estados vacíos de esta feature con los que ya fija la spec 001 (§FR-040), o podrían acabar con dos tratamientos visuales distintos? [Consistencia, Spec §FR-010]
- [x] CHK032 ¿Se aplican los requisitos de formulario del §FR-024 por igual a **todas** las pantallas con campos (editor, catálogo, perfil), o solo se enuncian en abstracto? [Consistencia, Spec §FR-024]
- [x] CHK033 ¿Es coherente el §FR-003 («no se añade ningún dato al PDF») con la posibilidad de mostrar el distintivo de situación en el documento? ¿Está dicho explícitamente que el distintivo **no** aparece en el PDF? [Gap, Spec §FR-003 vs §FR-026]
- [x] CHK034 ¿Está claro si el distintivo de situación debe aparecer **en la lista, en la ficha, o en ambas**? El requisito dice «de cada presupuesto»; el caso límite dice ambas. [Clarity, Spec §FR-026 vs §Edge Cases]

## Calidad de los criterios de aceptación

- [x] CHK035 ¿Es verificable el §SC-001 («identifica en menos de 10 segundos») sin definir con **quién** se mide, **cuántas personas** y **con qué tarea**? [Medibilidad, Spec §SC-001]
- [x] CHK036 ¿Es verificable el §SC-009 («una persona ajena los identifica como el mismo producto») sin un método ni un umbral de acuerdo? [Medibilidad, Spec §SC-009]
- [x] CHK037 ¿Es verificable el §SC-010 («una persona señala el total a pagar sin leer las etiquetas») sin definir el procedimiento? [Medibilidad, Spec §SC-010]
- [x] CHK038 ¿Cubren los criterios de éxito la **navegación por teclado y el foco visible**, o solo el contraste y el color? [Coverage, Spec §SC-011, §SC-011a]
- [ ] CHK039 ¿Está definido **quién** ejecuta la comparación del PDF contra su referencia y **en qué momento** del trabajo? [Clarity, Spec §FR-037–FR-040]
- [x] CHK040 ¿Está especificado **dónde se conserva** el PDF de referencia y qué ocurre si se pierde antes de terminar? [Gap, Spec §FR-037]

## Cobertura de escenarios

- [ ] CHK041 ¿Existen requisitos para el escenario en que el freelancer **abre la aplicación por primera vez** desde la página de inicio, cubriendo las tres secciones vacías a la vez? [Coverage, Spec §FR-010]
- [ ] CHK042 ¿Están cubiertos los escenarios de **recuperación** —qué ve el freelancer si el rediseño se despliega y su navegador conserva estilos antiguos en caché? [Gap, Recovery]
- [x] CHK043 ¿Hay requisitos para el escenario de **un único presupuesto** (singular/plural en los recuentos), o solo un caso límite sin requisito? [Gap, Spec §Edge Cases]
- [x] CHK044 ¿Se especifica el comportamiento del resumen cuando **todos** los presupuestos están caducados, o cuando **ninguno** lo está? [Coverage, Spec §FR-008a]
- [x] CHK045 ¿Están cubiertos los escenarios de **excepción del PDF** (logo ilegible, presupuesto sin líneas) en cuanto a su presentación, o solo en cuanto a su bloqueo funcional heredado de la spec 001? [Coverage, Spec §FR-035]

## Dependencias y supuestos

- [x] CHK046 ¿Está validado el supuesto de que **la batería de pruebas de la spec 001 sigue pasando íntegra**, dado que las pruebas de flujo arrancan en la raíz que esta feature reasigna? [Assumption, Spec §Assumptions, Plan §Riesgo conocido]
- [x] CHK047 ¿Está documentado como requisito, y no solo como supuesto, que **no se incorpora ningún archivo de tipografía**? [Trazabilidad, Spec §FR-020a vs §Assumptions]
- [x] CHK048 ¿Está validado el supuesto de que **los textos existentes no se reescriben** y que los textos nuevos se limitan a la página de inicio? [Assumption, Spec §Assumptions]
- [x] CHK049 ¿Se declara la dependencia de que **el tema visual del PDF debe permanecer en claro** aunque el aparato esté en oscuro, como requisito y no solo como caso límite? [Gap, Spec §Edge Cases]

## Estado tras la revisión del 2026-08-07

**29 de 49 resueltos.** Las correcciones están en la spec, sección [Clarifications → Session 2026-08-07 — revisión del checklist de UX](../spec.md).

| Bloque resuelto | Cómo |
|---|---|
| Accesibilidad (CHK007–CHK010) | Nueva sección de requisitos: FR-029a a FR-029d — foco visible, teclado, lector de pantalla, error asociado a su campo. Nuevo criterio SC-011b |
| Cifras dentro del requisito (CHK020–CHK026) | FR-017, FR-017a, FR-019, FR-020, FR-022, FR-025, FR-027, FR-033 y FR-034 incorporan su número, aunque se repita en el criterio de éxito |
| Acción de crear en la portada (CHK002) | FR-007b y FR-007c. Riesgo de huecos de numeración asumido y anotado en Assumptions |
| Criterios subjetivos (CHK035–CHK038) | SC-001, SC-009 y SC-010 reescritos como hechos comprobables de un vistazo, sin juicio de observador |
| Conflicto de direcciones (CHK029, CHK030) | FR-012 excluye expresamente la raíz, que el FR-006 reasigna a propósito |
| Casos límite sin requisito (CHK012, CHK015, CHK019, CHK043, CHK049) | Promovidos a FR-028c, FR-035a, FR-036a, FR-009a y FR-030a |
| Distintivo fuera del PDF (CHK033, CHK034) | FR-026d fija dónde aparece y dónde no |

## Estado tras la revisión del 2026-08-09

**43 de 49 resueltos.** Segunda pasada de `/speckit-clarify`, centrada en los 20 ítems que seguían abiertos. Las correcciones están en la spec, sección [Clarifications → Session 2026-08-09](../spec.md).

Cinco decisiones tomadas:

| Ítem | Decisión | Dónde queda |
|---|---|---|
| CHK013 | Se mantiene la estructura responsiva existente: 880 px de ancho máximo y los cortes de 600 y 720 px, sin añadir ninguno | FR-027a |
| CHK014 | Los textos largos se parten en varias líneas; **nunca** se recortan con puntos suspensivos ni se limitan a un número de líneas | FR-023a |
| CHK006 | La portada **no** avisa del perfil incompleto: el resumen son recuentos y nada más | FR-008b |
| CHK011 | **Sí** hay animación: transiciones en hover y foco más aparición al cambiar de sección. Obliga a respetar el movimiento reducido | FR-021a, FR-029e, SC-011c |
| CHK040 | La referencia se guarda fuera del proyecto **con una copia del generador original**, único modo de regenerarla sin control de versiones | FR-037a |

Nueve lagunas cerradas sin necesidad de decisión:

| Ítem | Cómo |
|---|---|
| CHK004 | FR-011 nombra la dirección: la lista se muda a `/presupuestos` |
| CHK027, CHK028 | FR-028 define borde de control frente a borde decorativo, y exime al segundo del listón |
| CHK032 | FR-024 enumera las pantallas: editor, catálogo y perfil |
| CHK031 | FR-010 ya remitía expresamente a los estados vacíos de la spec 001 (FR-040) |
| CHK044 | FR-009b: los tres recuentos se muestran siempre, incluidos los que valgan cero |
| CHK045 | FR-035b: las excepciones se siguen bloqueando antes de generar; el PDF no las presenta |
| CHK017 | Ya estaba fijado en [contracts/pdf-maquetacion.md](../contracts/pdf-maquetacion.md): A4 y márgenes de 18 mm |
| CHK016 | El aviso «Generando…» ya existe y queda protegido por FR-005; anotado en Edge Cases |

## Estado tras la implementación del 2026-08-09

**46 de 49 resueltos.** Los tres ítems de detalle de diseño se cerraron al construir la portada:

| Ítem | Decisión tomada al implementar | Dónde |
|---|---|---|
| CHK001 | Cada acceso lleva rótulo **y** una frase de qué hay dentro; sin iconos, que habrían exigido decidir un juego entero | `src/pantallas/Inicio.tsx`, componente `Acceso` |
| CHK003 | Orden por recorrido de trabajo —**Presupuestos, Catálogo, Perfil**— idéntico en la portada y en la barra: primero donde se trabaja a diario, después lo que se consulta de vez en cuando | `Inicio.tsx` y `App.tsx` |
| CHK005 | «Empieza por tu primer presupuesto» + qué hacer y qué hace falta para el PDF, reutilizando `EstadoVacio` para no abrir un segundo tratamiento visual | `Inicio.tsx` |

### Pendientes (3)

Ninguno bloquea la implementación.

**Deliberadamente fuera de la spec**: CHK039 (quién ejecuta la comparación del PDF — el FR-038 fija *cuándo* y el FR-040 *que pueda hacerla alguien no técnico*; asignar la persona es cosa del equipo, no del requisito), CHK041 (primer arranque con las tres secciones vacías — cada sección ya tiene su estado vacío de la spec 001, y la portada el suyo por FR-010), CHK042 (caché de estilos antiguos — corresponde al despliegue, no a la especificación).

## Notes

- Marca los ítems resueltos con `[x]` y anota debajo la decisión tomada.
- Un «no» no obliga siempre a cambiar la spec: puede resolverse dejando constancia de que el punto queda **deliberadamente fuera** (Principio III de la constitución, «Cero Alcance Fantasma»).
- **Patrón que motivó el bloque de cifras**: varios requisitos eran vagos donde su criterio de éxito sí era preciso. El rigor vivía en los §SC y en los contratos, no en los §FR, de modo que quien implementara leyendo solo los requisitos se quedaba sin el número.
- **Segundo patrón**: varios casos límite no tenían requisito que los respaldara. Un caso límite no es exigible por sí solo.
- **El hueco mayor era accesibilidad más allá del contraste**: la spec cuantificaba bien el contraste y el «no solo color», pero no decía nada de teclado, foco ni lectores de pantalla. Cerrado con FR-029a a FR-029d.
