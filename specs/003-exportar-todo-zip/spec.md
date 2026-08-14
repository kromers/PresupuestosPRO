# Feature Specification: Exportar todos mis presupuestos en un .zip

**Feature Branch**: `003-exportar-todo-zip`

**Created**: 2026-08-12

**Status**: Publicada

**Input**: User description: "Que el freelancer pueda llevarse TODOS sus presupuestos de una sola vez, en un único archivo comprimido .zip, como copia de seguridad y para archivarlos donde quiera. Un botón «Exportar todo (.zip)» en la lista de presupuestos que descarga un zip con un PDF por presupuesto y un único archivo de datos con toda la información."

## Clarifications

### Session 2026-08-12

- Q: Si al preparar la copia falla la generación del PDF de un presupuesto concreto, ¿debe cancelarse la exportación entera o continuar con los demás? → A: Continuar. El zip se genera con los PDF que sí han salido y con el archivo de datos completo, y al terminar se avisa de cuáles no se pudieron incluir.
- Q: Cuando el nombre de un cliente contiene caracteres que no se pueden usar en un nombre de archivo, ¿qué debe ocurrir exactamente con esos caracteres? → A: Sustituir cada carácter conflictivo (`/ \ : * ? " < > |`) por un guion, conservando tildes, «ñ», espacios y puntos. `Diseño/Web S.L.` → `Diseño-Web S.L.`
- Q: ¿Cómo debe llamarse el archivo de datos que va dentro del zip? → A: `presupuestospro-copia-AAAA-MM-DD.json`, exactamente el mismo nombre y formato que la aplicación ya descarga por separado, para que sacarlo del zip y restaurarlo funcione sin cambio alguno.
- Q: Mientras se prepara la copia, ¿qué debe ver exactamente el freelancer en pantalla? → A: Un contador concreto que avanza, «Preparando la copia… 12 de 50», con el botón deshabilitado mientras dura.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Llevarme todos mis presupuestos de una vez (Priority: P1)

El freelancer termina el trimestre y quiere guardar su trabajo fuera del ordenador. Entra
en **Presupuestos**, pulsa **Exportar todo (.zip)** y su navegador le descarga un único
archivo comprimido. Lo copia a un disco externo o a su carpeta de la gestoría. Al
descomprimirlo con doble clic encuentra sus presupuestos en PDF, uno por archivo y con un
nombre que reconoce, más un archivo de datos que le permitirá recuperar la aplicación el
día que cambie de ordenador.

**Why this priority**: Es la funcionalidad entera. Hoy los datos viven solo en el
navegador de un ordenador; sin esto, formatear el equipo significa perderlo todo. Un solo
clic convierte el producto en algo en lo que se puede confiar para trabajar de verdad.

**Independent Test**: Se puede probar completamente creando tres presupuestos, pulsando el
botón una vez y comprobando en la carpeta de descargas que aparece **un** archivo
`presupuestospro-copia-AAAA-MM-DD.zip`; al descomprimirlo se ven tres PDF y un archivo de
datos. Entrega valor por sí sola: es la copia de seguridad completa.

**Acceptance Scenarios**:

1. **Given** un freelancer con tres presupuestos creados (por ejemplo `2026-001` de
   "Estudio García", `2026-002` de "Panadería Luis" y `2026-003` de "Diseño/Web S.L."),
   **When** pulsa **Exportar todo (.zip)** en la lista de presupuestos, **Then** el
   navegador descarga un único archivo llamado `presupuestospro-copia-AAAA-MM-DD.zip` con
   la fecha del día de la exportación.
2. **Given** ese archivo descargado, **When** el freelancer lo descomprime con doble clic,
   **Then** ve exactamente tres archivos PDF —`2026-001 - Estudio García.pdf`,
   `2026-002 - Panadería Luis.pdf` y `2026-003 - Diseño-Web S.L.pdf`— más un archivo de
   datos, y nada más.
3. **Given** un presupuesto cualquiera del zip, **When** el freelancer lo abre y lo compara
   con el PDF que descarga desde la app para ese mismo presupuesto, **Then** ambos
   documentos contienen los mismos datos, los mismos rótulos y los mismos importes,
   cuadrando al céntimo.
4. **Given** la exportación ya terminada, **When** el freelancer vuelve a la lista de
   presupuestos, **Then** sigue viendo exactamente los mismos presupuestos, con los mismos
   números, fechas e importes que antes de exportar: nada se ha creado, modificado ni
   borrado.
5. **Given** un freelancer con perfil relleno, logo cargado y servicios en el catálogo,
   **When** exporta, **Then** el archivo de datos del zip contiene su perfil, su logo, su
   catálogo de servicios y todos sus presupuestos.

---

### User Story 2 - Que me avise si no hay nada que guardar (Priority: P2)

El freelancer acaba de abrir la aplicación por primera vez, o ha borrado todos sus
presupuestos. Pulsa **Exportar todo (.zip)** y, en lugar de descargar un archivo vacío que
le haría creer que tiene una copia de seguridad, la aplicación le dice claramente que
todavía no hay presupuestos que exportar.

**Why this priority**: Una copia de seguridad vacía es peor que no tener copia: da una
falsa sensación de seguridad. Es barato de construir y evita el único fallo grave que
puede tener esta funcionalidad.

**Independent Test**: Se puede probar en una aplicación recién abierta, sin ningún
presupuesto: pulsar el botón y comprobar que aparece un aviso en pantalla y que la carpeta
de descargas sigue igual.

**Acceptance Scenarios**:

1. **Given** un freelancer sin ningún presupuesto creado, **When** pulsa **Exportar todo
   (.zip)**, **Then** la aplicación muestra un aviso claro de que todavía no hay
   presupuestos que exportar y **no** descarga ningún archivo.
2. **Given** ese aviso en pantalla, **When** el freelancer crea su primer presupuesto y
   vuelve a pulsar el botón, **Then** la descarga se produce con normalidad.

---

### User Story 3 - Ver que está trabajando cuando tengo muchos presupuestos (Priority: P3)

El freelancer lleva dos años usando la aplicación y tiene más de cincuenta presupuestos.
Pulsa **Exportar todo (.zip)** y la preparación tarda unos segundos. Durante ese rato la
aplicación le indica que está trabajando, de forma que no piense que el botón no ha
funcionado ni lo pulse cinco veces seguidas.

**Why this priority**: Mejora la confianza en volúmenes altos, pero el resultado final es
correcto con o sin ella. Es lo último que se puede recortar sin romper la promesa.

**Independent Test**: Se puede probar con cincuenta presupuestos: pulsar el botón y
comprobar que aparece el contador «Preparando la copia… N de 50» avanzando, que el botón no
admite un segundo clic mientras dura, y que al terminar se descarga un único zip.

**Acceptance Scenarios**:

1. **Given** un freelancer con cincuenta presupuestos, **When** pulsa **Exportar todo
   (.zip)**, **Then** la aplicación muestra «Preparando la copia… N de 50» con el número N
   avanzando, y el botón queda deshabilitado hasta que la descarga comienza.
2. **Given** una exportación en curso, **When** el freelancer vuelve a pulsar el botón,
   **Then** no se inicia una segunda exportación ni se descargan dos archivos.

---

### Edge Cases

- **Sin presupuestos**: se avisa y no se descarga nada (User Story 2). No se genera nunca un
  zip sin PDF dentro.
- **Nombre de cliente con caracteres conflictivos**: un cliente llamado "Diseño/Web S.L."
  contiene una barra, que en muchos sistemas separa carpetas. Esa barra —y el resto de
  caracteres de FR-017— se sustituye por un guion, de modo que el PDF se llama
  `2026-003 - Diseño-Web S.L.pdf` y el zip se abre en Windows, macOS y Linux sin romperse ni
  crear carpetas inesperadas. La «ñ» y las tildes se conservan.
- **Presupuesto sin cliente escrito todavía**: el PDF sigue incluyéndose y su nombre usa el
  número del presupuesto con un texto genérico en lugar del nombre del cliente, de modo que
  ningún presupuesto se queda fuera de la copia.
- **Presupuesto sin líneas o a cero**: se incluye igual. La copia de seguridad recoge lo que
  hay, no solo lo que está terminado.
- **Presupuestos caducados o antiguos**: se incluyen todos, sin filtrar por situación ni por
  año.
- **Dos presupuestos del mismo cliente**: sus nombres de archivo no chocan porque cada
  presupuesto tiene un número distinto y el número va delante.
- **Volumen alto (50+ presupuestos)**: la exportación tarda más, pero termina y produce un
  único archivo (User Story 3).
- **Un presupuesto suelto no se puede convertir a PDF**: la exportación no se cancela. El zip
  se entrega con el resto de los PDF y con el archivo de datos completo —donde ese
  presupuesto sí figura íntegro—, y al terminar se avisa de qué números faltan, para que el
  freelancer sepa que su copia está incompleta y no crea lo contrario.
- **El freelancer cancela la descarga en el navegador**: la aplicación queda como estaba y
  puede volver a pulsar el botón sin efectos secundarios.

## Requirements *(mandatory)*

### Functional Requirements

#### Lo que esta feature NO cambia

- **FR-001**: Esta feature MUST NOT modificar ninguna regla de cálculo: base imponible, IVA,
  retención de IRPF, total y redondeo quedan exactamente como están.
- **FR-002**: Esta feature MUST NOT modificar el contenido, los rótulos ni el aspecto del
  PDF de un presupuesto. El documento que se guarda en el zip es el mismo que ya produce la
  aplicación.
- **FR-003**: Esta feature MUST NOT modificar el esquema de los datos guardados ni el
  formato del archivo de copia de seguridad ya existente.
- **FR-004**: Esta feature MUST NOT alterar la numeración de presupuestos, las fechas de
  emisión y caducidad ni las validaciones existentes.
- **FR-005**: Todas las operaciones existentes (crear, abrir, editar, duplicar, eliminar,
  descargar PDF, descargar la copia de datos y restaurarla) MUST seguir disponibles y
  comportarse igual que antes.

#### El botón

- **FR-006**: La lista de presupuestos MUST ofrecer una acción claramente etiquetada
  **«Exportar todo (.zip)»**, visible sin desplazarse por la lista de presupuestos y
  reconocible sin conocimientos técnicos.
- **FR-007**: La acción MUST completarse con una sola pulsación: sin diálogos de
  configuración, sin elegir qué incluir y sin pasos intermedios.
- **FR-008**: Mientras la exportación está en curso, el sistema MUST impedir que se inicie
  una segunda exportación simultánea.

#### Qué contiene el archivo

- **FR-009**: El sistema MUST producir **un único** archivo comprimido `.zip` por
  exportación.
- **FR-010**: El zip MUST contener un documento PDF por cada presupuesto existente, sin
  excepciones ni filtros por situación, cliente, año o estado de relleno.
- **FR-011**: Cada PDF del zip MUST ser equivalente al que la aplicación genera para ese
  mismo presupuesto desde su pantalla: mismos datos, mismos rótulos, mismo diseño y mismos
  importes al céntimo.
- **FR-012**: El zip MUST contener además un único archivo de datos con toda la información
  del freelancer: sus presupuestos, su catálogo de servicios y su perfil, logo incluido.
- **FR-013**: El archivo de datos MUST usar el mismo formato de copia de seguridad que la
  aplicación ya sabe restaurar, para que una copia hecha con esta funcionalidad sirva el día
  de mañana para recuperar la aplicación.
- **FR-013a**: Ese archivo MUST llamarse `presupuestospro-copia-AAAA-MM-DD.json`, con la
  misma fecha de exportación que el zip que lo contiene. Es el mismo nombre y el mismo
  contenido que la aplicación produce al descargar la copia de datos por separado: un
  archivo extraído del zip MUST ser indistinguible de uno descargado suelto, y la
  restauración ya existente MUST aceptarlo sin ninguna adaptación.
- **FR-014**: El zip MUST NOT contener ningún archivo distinto de los PDF de los
  presupuestos y ese único archivo de datos.

#### Nombres de archivo

- **FR-015**: El archivo descargado MUST llamarse `presupuestospro-copia-AAAA-MM-DD.zip`,
  donde `AAAA-MM-DD` es la fecha del día en que se realiza la exportación. Ejemplo: una
  exportación hecha el 15/03/2026 produce `presupuestospro-copia-2026-03-15.zip`.
- **FR-016**: Cada PDF dentro del zip MUST llamarse `«número» - «cliente».pdf`, con el
  número del presupuesto delante. Ejemplo: `2026-001 - Estudio García.pdf`.
- **FR-017**: En el nombre del cliente usado para nombrar el archivo, el sistema MUST
  sustituir por un **guion** (`-`) cada carácter que impida crear un archivo en los sistemas
  operativos habituales o que crearía carpetas dentro del zip, en concreto:
  `/`, `\`, `:`, `*`, `?`, `"`, `<`, `>` y `|`. Ejemplo: `Diseño/Web S.L.` produce
  `2026-003 - Diseño-Web S.L.pdf`.
- **FR-017a**: Las tildes, la «ñ», los espacios y los puntos MUST conservarse tal cual: forman
  parte del nombre real del cliente y los tres sistemas operativos los admiten.
- **FR-018**: Cuando un presupuesto no tenga nombre de cliente, el sistema MUST usar un
  nombre de archivo basado en el número del presupuesto y un texto genérico, de forma que
  ese presupuesto se incluya igualmente.
- **FR-019**: Dos archivos dentro del mismo zip MUST NOT compartir nombre.

#### Seguridad de los datos

- **FR-020**: La exportación MUST ser de solo lectura: al terminar, los presupuestos, el
  catálogo, el perfil y el logo del freelancer MUST quedar exactamente como estaban antes de
  pulsar el botón.
- **FR-021**: Cuando no exista ningún presupuesto, el sistema MUST mostrar un aviso
  comprensible indicando que no hay nada que exportar y MUST NOT descargar ningún archivo.
- **FR-022**: Si falla la preparación del PDF de un presupuesto concreto, el sistema MUST
  continuar con los demás y entregar igualmente el zip, en lugar de cancelar la exportación
  completa.
- **FR-022a**: En ese caso, el zip MUST seguir conteniendo el archivo de datos **completo**,
  con todos los presupuestos: ningún dato del freelancer se pierde porque falte un PDF.
- **FR-022b**: Al terminar una exportación con PDF fallidos, el sistema MUST avisar al
  freelancer de que la copia está incompleta e identificar qué presupuestos no se pudieron
  incluir, por su número.
- **FR-022c**: Si la exportación falla por completo y no puede entregarse ningún archivo, el
  sistema MUST informar con un mensaje en español y sin jerga técnica, y MUST NOT dejar la
  aplicación en un estado distinto del inicial.
- **FR-023**: El archivo MUST generarse y descargarse íntegramente en el ordenador del
  freelancer, sin enviar ningún dato a ningún servicio externo.
- **FR-024**: Todos los textos visibles de esta funcionalidad (botón, aviso de lista vacía,
  indicación de trabajo en curso y mensajes de error) MUST estar en español de España.

#### Volumen y rendimiento

- **FR-025**: La funcionalidad MUST producir un resultado correcto tanto con un solo
  presupuesto como con doscientos.
- **FR-026**: Mientras prepara la copia, el sistema MUST mostrar un contador de avance con
  el presupuesto en curso y el total, con el texto «Preparando la copia… N de M», y MUST
  actualizarlo a medida que avanza.
- **FR-026a**: El botón MUST quedar deshabilitado mientras dura la preparación, y MUST
  recuperar su estado normal cuando la descarga comienza o cuando se produce un error.

### Key Entities

- **Copia completa (el .zip)**: el paquete que el freelancer se lleva. Se identifica por la
  fecha de la exportación. Contiene los documentos legibles (los PDF) y el archivo de datos
  restaurable. No se guarda dentro de la aplicación: existe solo como archivo descargado.
- **Documento de presupuesto (el PDF)**: la representación imprimible de un presupuesto ya
  existente, tal y como la aplicación la genera hoy. Dentro de la copia se identifica por
  número de presupuesto y nombre de cliente.
- **Archivo de datos**: el volcado completo y restaurable de todo lo que el freelancer tiene
  en la aplicación —perfil, logo, catálogo de servicios, presupuestos y numeración—, en el
  mismo formato de copia de seguridad que la aplicación ya utiliza.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Con tres presupuestos creados, el freelancer pulsa el botón una sola vez y
  obtiene **un** archivo `.zip` en su carpeta de descargas, con el nombre
  `presupuestospro-copia-AAAA-MM-DD.zip` y la fecha del día.
- **SC-002**: Al descomprimir ese archivo aparecen exactamente **tres** PDF, nombrados
  «número - cliente», y **un** archivo `presupuestospro-copia-AAAA-MM-DD.json`: cuatro
  archivos, ni uno más.
- **SC-003**: Cualquier PDF tomado del zip coincide, dato a dato y al céntimo, con el PDF
  que la aplicación descarga para ese mismo presupuesto por separado. El ejemplo de control
  del producto cuadra dentro del zip: base 2.000,00 €, IVA (21 %) 420,00 €, retención
  (−15 %) −300,00 € y **total 2.120,00 €**.
- **SC-004**: Con cero presupuestos, el 100 % de los intentos de exportación termina en un
  aviso en pantalla y en cero archivos descargados.
- **SC-005**: Un cliente llamado "Diseño/Web S.L." produce dentro del zip un archivo llamado
  exactamente `2026-003 - Diseño-Web S.L.pdf`, y el zip se descomprime con doble clic en
  Windows, macOS y Linux sin errores y sin generar carpetas inesperadas.
- **SC-006**: Con 50 presupuestos, la exportación termina en menos de 30 segundos y el
  freelancer ve el contador «Preparando la copia… N de 50» avanzando durante toda la espera,
  sin ningún tramo en que la pantalla parezca detenida.
- **SC-007**: Tras exportar, la lista de presupuestos muestra el mismo número de
  presupuestos, con los mismos números e importes que antes de pulsar el botón: la
  exportación no altera ningún dato.
- **SC-008**: Un freelancer no técnico completa la exportación y localiza sus PDF dentro del
  zip sin ayuda ni documentación, en menos de un minuto.

## Assumptions

- **El ejemplo de control es el del producto: 2.120,00 €.** La petición mencionaba un total
  de control de 3.604,00 €, importe que no existe en este producto ni en sus pruebas
  automáticas. El ejemplo de referencia de PresupuestosPro son las dos líneas de 1.500,00 €
  y 500,00 € con IVA al 21 %, que dan **2.120,00 €** con retención del 15 %, 2.280,00 € con
  retención del 7 % y 2.420,00 € sin retención. SC-003 usa ese ejemplo. La intención de la
  regla —«los PDF del zip cuadran al céntimo con los que genera la app uno a uno»— se
  conserva intacta.
- **El botón nuevo convive con la copia de datos que ya existe.** La lista de presupuestos ya
  ofrece descargar y restaurar la copia de datos en un archivo suelto. Esta spec añade la
  exportación en zip y no retira nada: quitar o renombrar acciones existentes no está en la
  petición y el Principio III de la constitución (Cero Alcance Fantasma) lo excluye.
- **El archivo de datos del zip es el mismo formato de copia que la aplicación ya restaura**,
  para que la futura spec de importación no tenga que aprender un formato nuevo.
- **Se exportan todos los presupuestos**, sin filtrar por situación (vigente o caducado), por
  año ni por si están terminados: es una copia de seguridad, no una selección.
- **La fecha del nombre del zip es la del ordenador del freelancer** en el momento de
  exportar, en formato `AAAA-MM-DD`.
- **La descarga la gestiona el navegador**, con su comportamiento habitual (carpeta de
  descargas o diálogo de guardado, según su configuración). Dónde acaba el archivo no es
  decisión de la aplicación.
- **No hay conexión a red**: el zip se construye entero en el ordenador del freelancer,
  coherente con que la aplicación funciona sin servidor.
- **Restaurar la copia queda fuera de esta spec.** Esta feature solo escribe el archivo; el
  capítulo de importación se aborda por separado.

## Fuera de alcance

- Importar o restaurar el contenido del zip: será otra spec.
- Exportar a Excel, CSV o cualquier formato contable.
- Copias automáticas, programadas o periódicas: la exportación es siempre bajo demanda.
- Enviar el zip por correo electrónico o subirlo a ningún servicio en la nube.
- Elegir qué presupuestos entran en la copia, filtrarlos o agruparlos en carpetas.
- Proteger el zip con contraseña o cifrarlo.
