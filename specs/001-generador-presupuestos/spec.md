# Feature Specification: PresupuestosPro v0 — Generador de presupuestos para freelancers

**Feature Branch**: `001-generador-presupuestos` *(nombre del directorio de la feature; el proyecto no tiene repositorio git inicializado, por lo que no se ha creado rama)*

**Created**: 2026-08-05

**Status**: Publicada

**Input**: User description: "PresupuestosPro v0 — Herramienta para que un freelancer español cree presupuestos profesionales con su marca y los descargue en PDF para enviárselos a sus clientes, sin pelearse con Excel ni con plantillas. Incluye perfil con marca, catálogo de servicios, líneas de presupuesto, cálculo automático de base imponible / IVA / retención de IRPF / total, numeración anual AAAA-NNN, validez de 30 días, generación de PDF y persistencia local. Seis decisiones clarificadas con el solicitante: clientes por autocompletado (sin CRUD), tipo de IVA elegible por presupuesto (21/10/4/0 exento), IRPF configurado en el perfil y ajustable por presupuesto, presupuestos sin estados y siempre editables tras generar el PDF, lista de presupuestos con abrir/editar/eliminar/duplicar, y texto fijo automático 'Operación exenta de IVA' cuando el IVA es 0 %."

## Contexto de negocio

Son las once de la noche. Un cliente ha pedido precio y hay que mandárselo mañana. Hoy el freelancer abre una hoja de cálculo vieja, copia un presupuesto anterior, cambia los conceptos a mano, calcula el IVA con la calculadora del móvil y cruza los dedos para que los números cuadren. Tarda demasiado y el resultado se ve poco profesional.

PresupuestosPro sustituye ese ritual: el freelancer elige conceptos, la aplicación calcula los impuestos sin equivocarse y produce un PDF con su marca listo para enviar.

**Éxito de negocio**: emitir un presupuesto correcto y con buena imagen en menos de 5 minutos.

### Usuarios

- **El freelancer (usa la aplicación)**. Autónomo en España (diseñador, programador, fotógrafo, consultor…). Trabaja solo, no es técnico y hace varios presupuestos al mes. Sabe manejarse con una web normal; no sabe (ni quiere saber) de impuestos más allá de lo justo.
- **El cliente (NO usa la aplicación)**. Recibe el PDF por email. Puede ser **empresa/autónomo** o **particular**. La distinción importa porque determina si se aplica o no la retención de IRPF.

## Clarifications

### Session 2026-08-05

- Q: ¿Cómo protegemos al freelancer de perder todos sus presupuestos si le pasa algo a su ordenador? → A: Exportar e importar un archivo de copia con perfil, catálogo y presupuestos.
- Q: ¿Qué datos del cliente recoge el presupuesto y cuáles son obligatorios para poder descargar el PDF? → A: Nombre, NIF y dirección; el nombre siempre es obligatorio y el NIF además cuando el cliente es empresa/autónomo.
- Q: ¿Qué campos concretos componen los «datos de contacto» del freelancer que se imprimen en el PDF? → A: Email, teléfono y dirección, los tres opcionales.
- Q: ¿Cuándo se guardan los cambios que hace el freelancer? → A: Autoguardado continuo, sin botón «Guardar» ni avisos de cambios pendientes.
- Q: ¿Qué se encuentra el freelancer la primera vez que abre la aplicación, sin perfil ni datos? → A: Entra directo a la aplicación; las pantallas vacías le explican qué hacer y el perfil solo se le reclama al descargar el PDF.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Crear un presupuesto y que los impuestos se calculen solos (Priority: P1)

El freelancer crea un presupuesto nuevo, indica a quién va dirigido y si ese cliente es empresa/autónomo o particular, y va añadiendo líneas escritas a mano con su descripción, cantidad y precio unitario. Según escribe, la aplicación muestra en todo momento la base imponible, el IVA, la retención de IRPF (cuando corresponde) y el total a pagar, además del número de presupuesto, la fecha de emisión y la fecha hasta la que es válido.

**Why this priority**: Es el corazón del producto y el que elimina el dolor principal —la calculadora del móvil y el miedo a equivocarse con los impuestos—. Sin esto no hay producto; con solo esto ya se sustituye la hoja de cálculo para hacer números fiables.

**Independent Test**: Se puede probar completamente creando un presupuesto desde cero, escribiendo las dos líneas del ejemplo de referencia (1.500,00 € y 500,00 €) y comprobando en pantalla que la base es 2.000,00 €, el IVA 420,00 €, la retención −300,00 € y el total 2.120,00 €. Entrega valor por sí sola: cálculo fiscal correcto sin ayuda externa.

**Acceptance Scenarios**:

1. **Given** un presupuesto nuevo para un cliente de tipo empresa/autónomo con IVA al 21 % y retención del 15 % activada, **When** el freelancer añade una línea "Diseño de página web" de 1 × 1.500,00 € y otra "Sesión de fotos de producto" de 1 × 500,00 €, **Then** la pantalla muestra base imponible 2.000,00 €, IVA (21 %) 420,00 €, retención de IRPF (−15 %) −300,00 € y total 2.120,00 €.
2. **Given** ese mismo presupuesto, **When** el freelancer cambia la retención de 15 % a 7 %, **Then** el total pasa a 2.280,00 € sin necesidad de pulsar ningún botón de recalcular.
3. **Given** ese mismo presupuesto, **When** el freelancer desactiva la retención de IRPF, **Then** el total pasa a 2.420,00 €.
4. **Given** ese mismo presupuesto, **When** el freelancer marca al cliente como "particular", **Then** la retención deja de aplicarse aunque estuviera activada y el total pasa a 2.420,00 €.
5. **Given** ese mismo presupuesto, **When** el freelancer cambia el tipo de IVA de 21 % a 10 %, **Then** el IVA pasa a 200,00 € y el total se recalcula solo.
6. **Given** un presupuesto con tres líneas, **When** el freelancer edita la cantidad de una línea o elimina otra, **Then** la base, el IVA, la retención y el total se actualizan inmediatamente.
7. **Given** que es el primer presupuesto del año en curso, **When** el freelancer lo crea, **Then** recibe automáticamente el número `AAAA-001` con el año en curso y la fecha de emisión de hoy.
8. **Given** que ya existe un presupuesto `2026-001`, **When** el freelancer crea otro en 2026, **Then** este recibe automáticamente el número `2026-002`.
9. **Given** un presupuesto recién creado, **When** el freelancer consulta sus fechas, **Then** ve la fecha de emisión y la fecha concreta de caducidad, que es 30 días naturales posterior a la de emisión.
10. **Given** la aplicación recién estrenada, sin perfil ni catálogo, **When** el freelancer crea un presupuesto y le añade líneas, **Then** ve sus totales calculados correctamente sin que se le exija configurar nada antes.

---

### User Story 2 - Descargar el presupuesto en PDF con mi marca (Priority: P2)

El freelancer guarda una sola vez su nombre, NIF, email, teléfono, dirección y logo. A partir de ese momento, cualquier presupuesto puede descargarse como PDF que muestra su marca, los datos de ambas partes, el número, las fechas, la tabla de conceptos y el desglose completo de impuestos, listo para adjuntarlo a un email.

**Why this priority**: Es lo que convierte unos números correctos en algo enviable a un cliente y es la mitad "imagen profesional" del objetivo de negocio. Va después de P1 porque sin presupuesto no hay nada que imprimir.

**Independent Test**: Se puede probar rellenando el perfil con nombre, NIF, contacto y logo, abriendo un presupuesto existente y descargando su PDF; el documento descargado debe poder abrirse y contener todos los datos esperados. Entrega valor por sí sola: un documento presentable para enviar al cliente.

**Acceptance Scenarios**:

1. **Given** un perfil con nombre, NIF, email, teléfono, dirección y logo guardados, **When** el freelancer descarga el PDF de un presupuesto con retención, **Then** el PDF muestra el logo, los datos del freelancer, los datos del cliente, el número del presupuesto, la fecha de emisión, la fecha de caducidad, la tabla de líneas y el desglose de base imponible, IVA, retención de IRPF y total.
2. **Given** un presupuesto sin retención de IRPF (cliente particular o retención desactivada), **When** el freelancer descarga el PDF, **Then** el documento no incluye ninguna línea de retención.
3. **Given** un presupuesto con el tipo de IVA en 0 % (exento), **When** el freelancer descarga el PDF, **Then** el documento muestra el importe de IVA a 0,00 € y el texto "Operación exenta de IVA".
4. **Given** un perfil sin logo cargado, **When** el freelancer descarga el PDF, **Then** el documento se genera igualmente y simplemente no muestra logo.
5. **Given** un presupuesto sin ninguna línea, **When** el freelancer intenta descargar el PDF, **Then** la aplicación no genera el documento y muestra un aviso comprensible explicando que hay que añadir al menos una línea.
6. **Given** un perfil sin nombre o sin NIF, **When** el freelancer intenta descargar el PDF, **Then** la aplicación no genera el documento y le indica exactamente qué dato del perfil falta.
7. **Given** un presupuesto para un cliente de tipo empresa/autónomo sin NIF rellenado, **When** el freelancer intenta descargar el PDF, **Then** la aplicación no genera el documento y le pide el NIF del cliente.
8. **Given** un presupuesto para un cliente particular sin NIF y sin dirección, **When** el freelancer descarga el PDF, **Then** el documento se genera con normalidad y el bloque del cliente muestra solo su nombre.
9. **Given** un presupuesto cualquiera, **When** el freelancer revisa el PDF, **Then** todos los importes aparecen en euros con formato español (por ejemplo `1.234,56 €`) y las fechas en formato `DD/MM/AAAA`.

---

### User Story 3 - Conservar y gestionar mis presupuestos (Priority: P3)

El freelancer cierra la aplicación y la vuelve a abrir días después: su perfil, su catálogo y todos sus presupuestos siguen ahí. Desde una lista puede ver de un vistazo número, cliente, fecha y total de cada presupuesto, abrir cualquiera para revisarlo o modificarlo, eliminar los que ya no sirven y duplicar uno existente para partir de él en un encargo parecido. Además puede llevarse todos sus datos a un archivo de copia y recuperarlos después, ya sea porque cambia de ordenador o porque algo salió mal.

**Why this priority**: Sin persistencia el producto es un juguete de una sola sesión, y sin lista no hay forma de encontrar lo emitido. Duplicar ataca directamente el hábito descrito en el contexto ("copia un presupuesto anterior") pero ahora sin riesgo de errores.

**Independent Test**: Se puede probar creando dos presupuestos, cerrando la aplicación por completo, volviéndola a abrir y comprobando que ambos siguen en la lista con sus datos intactos, y después duplicando uno y eliminando otro.

**Acceptance Scenarios**:

1. **Given** un perfil configurado, un catálogo con servicios y dos presupuestos creados, **When** el freelancer cierra la aplicación y la vuelve a abrir, **Then** el perfil, el catálogo y los dos presupuestos siguen ahí con los mismos datos.
2. **Given** un presupuesto a medio rellenar con dos líneas ya escritas, **When** el freelancer cierra la aplicación sin pulsar ningún botón de guardar y la vuelve a abrir, **Then** el presupuesto sigue ahí con esas dos líneas.
3. **Given** varios presupuestos guardados, **When** el freelancer abre la lista de presupuestos, **Then** ve para cada uno al menos su número, el nombre del cliente, la fecha de emisión y el total.
4. **Given** un presupuesto del que ya se descargó el PDF, **When** el freelancer lo reabre, cambia una línea y vuelve a descargar el PDF, **Then** la aplicación se lo permite, el número del presupuesto no cambia y el nuevo PDF refleja el cambio.
5. **Given** un presupuesto existente, **When** el freelancer lo duplica, **Then** se crea uno nuevo con los mismos datos de cliente, las mismas líneas y la misma configuración de impuestos, pero con el número siguiente disponible y la fecha de emisión de hoy, sin alterar el original.
6. **Given** un presupuesto en la lista, **When** el freelancer lo elimina, **Then** deja de aparecer en la lista y su número no se reasigna a ningún presupuesto posterior.
7. **Given** un perfil, un catálogo y varios presupuestos, **When** el freelancer exporta una copia de seguridad y después importa ese archivo en una aplicación vacía, **Then** recupera exactamente los mismos datos, incluidos el logo y el contador de numeración, y el siguiente presupuesto que cree recibe el número correcto.
8. **Given** un archivo que no es una copia válida de la aplicación, **When** el freelancer intenta importarlo, **Then** la aplicación avisa del problema y sus datos actuales quedan intactos.

---

### User Story 4 - Reutilizar mis servicios habituales desde un catálogo (Priority: P4)

El freelancer mantiene una lista de los servicios que vende habitualmente, cada uno con su nombre y su precio por defecto. Al montar un presupuesto puede tirar de ese catálogo en lugar de reescribir la descripción y el precio cada vez, y sigue pudiendo ajustar cantidad y precio en la línea concreta.

**Why this priority**: Es puro ahorro de tiempo y consistencia; el producto ya funciona sin él (las líneas se pueden escribir a mano, US1), pero es lo que hace que el objetivo de "menos de 5 minutos" se cumpla de forma repetida.

**Independent Test**: Se puede probar dando de alta tres servicios con sus precios, creando un presupuesto y añadiendo dos líneas desde el catálogo, comprobando que la descripción y el precio llegan ya rellenos.

**Acceptance Scenarios**:

1. **Given** el catálogo vacío, **When** el freelancer da de alta un servicio con nombre y precio por defecto, **Then** el servicio aparece en el catálogo y queda disponible para futuros presupuestos.
2. **Given** un catálogo con servicios, **When** el freelancer edita el nombre o el precio de uno o lo elimina, **Then** el cambio se refleja en el catálogo.
3. **Given** un catálogo con servicios, **When** el freelancer añade una línea a un presupuesto eligiendo un servicio del catálogo, **Then** la línea llega con la descripción y el precio unitario del servicio ya rellenos y ambos siguen siendo editables en esa línea.
4. **Given** un presupuesto que ya usó un servicio del catálogo, **When** el freelancer cambia después el precio por defecto de ese servicio o lo elimina del catálogo, **Then** el presupuesto ya creado conserva sus líneas intactas y sus totales no cambian.
5. **Given** un encargo que no está catalogado, **When** el freelancer añade una línea escribiéndola a mano, **Then** la aplicación se lo permite sin obligarle a crear antes el servicio en el catálogo.

---

### User Story 5 - No reescribir los datos de un cliente que repite (Priority: P5)

Cuando el freelancer empieza a teclear el nombre de un cliente al que ya presupuestó antes, la aplicación se lo sugiere y, al aceptarlo, rellena sus datos automáticamente. No hay agenda ni pantalla de clientes: los datos siguen viviendo dentro de cada presupuesto y pueden retocarse ahí mismo.

**Why this priority**: Comodidad clara pero prescindible; el producto es completo sin ella y es lo último que debe construirse.

**Independent Test**: Se puede probar creando un presupuesto para "Estudio Norte S.L.", creando después otro y tecleando "Estu" en el nombre del cliente para ver la sugerencia y aceptarla.

**Acceptance Scenarios**:

1. **Given** un presupuesto anterior emitido a un cliente, **When** el freelancer empieza a teclear ese nombre en un presupuesto nuevo, **Then** la aplicación le ofrece ese cliente como sugerencia.
2. **Given** una sugerencia de cliente ofrecida, **When** el freelancer la acepta, **Then** los datos del cliente (incluido su tipo empresa/autónomo o particular) se rellenan solos y siguen siendo editables en ese presupuesto.
3. **Given** un cliente rellenado desde una sugerencia, **When** el freelancer modifica sus datos en el presupuesto actual, **Then** el presupuesto anterior de ese cliente no se ve afectado.
4. **Given** un cliente nunca usado antes, **When** el freelancer teclea su nombre, **Then** no aparece ninguna sugerencia y puede escribir los datos con normalidad.

---

### Edge Cases

- **Presupuesto sin ninguna línea**: no se genera el PDF; la aplicación avisa con un mensaje claro de que hace falta al menos una línea.
- **Perfil incompleto (sin nombre o sin NIF) al descargar el PDF**: no se genera el documento y se indica qué dato concreto falta.
- **Cliente empresa/autónomo sin NIF al descargar el PDF**: no se genera el documento y se pide ese dato concreto.
- **Cliente que pasa de particular a empresa/autónomo**: el NIF, que era opcional, pasa a ser obligatorio para poder descargar el PDF.
- **Sin logo cargado**: el PDF se genera igualmente, sin logo, y sin mostrar ningún hueco ni error.
- **Cliente particular con la retención activada por error**: la retención no se aplica; manda siempre el tipo de cliente.
- **Cambio de tipo de cliente a mitad de un presupuesto**: al pasar de empresa/autónomo a particular, la retención deja de aplicarse y el total se recalcula al instante; al volver a empresa/autónomo se recupera la configuración de retención que tenía el presupuesto.
- **Línea escrita a mano fuera del catálogo**: permitida siempre; no todo encargo está catalogado.
- **Servicio del catálogo eliminado o con el precio cambiado**: los presupuestos ya creados conservan sus líneas y sus totales sin alteración.
- **Primer presupuesto de un año nuevo**: el contador reinicia a `001` con el año en curso (por ejemplo, tras `2026-014` viene `2027-001`).
- **Presupuesto eliminado**: su número no se reutiliza; la numeración puede tener huecos y eso es correcto.
- **Cantidad o precio inválidos** (cantidad cero o negativa, precio negativo, descripción vacía): la línea no se acepta y se indica el motivo, en lugar de propagar un cálculo erróneo.
- **Presupuesto con muchas líneas**: el PDF no recorta contenido; continúa en las páginas que hagan falta.
- **Todas las líneas a precio 0,00 €**: el presupuesto es válido y muestra base, IVA, retención y total a 0,00 €.
- **Primer arranque sin ningún dato**: la aplicación es utilizable desde el principio; la lista de presupuestos y el catálogo muestran un mensaje que explica qué son y cómo empezar, y no se bloquea el paso por no tener perfil.
- **Presupuesto empezado y abandonado**: al crearse consume su número aunque se quede a medias; si el freelancer lo elimina, ese número queda como hueco permanente.
- **Importación de un archivo que no es una copia válida** (archivo corrupto, de otra aplicación o incompleto): la aplicación avisa y no toca los datos existentes.
- **Importación sobre datos existentes**: se advierte de que la copia reemplazará lo que hay y se pide confirmación antes de continuar.

## Requirements *(mandatory)*

### Functional Requirements

#### Perfil y marca del freelancer

- **FR-001**: El sistema MUST permitir guardar y editar el perfil del freelancer con estos campos: nombre, NIF, email, teléfono, dirección y logo.
- **FR-001a**: En el perfil, el nombre y el NIF MUST ser obligatorios para poder emitir un PDF; el email, el teléfono, la dirección y el logo MUST ser opcionales, y el PDF MUST mostrar únicamente los que estén rellenos.
- **FR-002**: El sistema MUST permitir cargar, sustituir y quitar el logo, y MUST tratar el logo como opcional.
- **FR-003**: El sistema MUST permitir configurar en el perfil si el freelancer aplica retención de IRPF (sí/no) y a qué tipo (15 % general o 7 % nuevos autónomos).

#### Catálogo de servicios

- **FR-004**: El sistema MUST permitir crear, editar y eliminar servicios del catálogo, cada uno con nombre y precio por defecto.
- **FR-005**: El sistema MUST permitir añadir una línea de presupuesto a partir de un servicio del catálogo, rellenando automáticamente su descripción y su precio unitario.
- **FR-006**: Una vez añadida al presupuesto, la línea MUST ser independiente del catálogo: los cambios posteriores en el servicio (edición o eliminación) MUST NOT alterar los presupuestos ya creados.

#### Presupuesto: cliente y líneas

- **FR-007**: El sistema MUST permitir crear un presupuesto indicando los datos del cliente —nombre, NIF y dirección— y su tipo: **empresa/autónomo** o **particular**.
- **FR-007a**: El nombre del cliente MUST ser obligatorio siempre. El NIF del cliente MUST ser obligatorio cuando el tipo es **empresa/autónomo** y opcional cuando es **particular**. La dirección MUST ser siempre opcional, y el PDF MUST mostrar únicamente los datos que estén rellenos.
- **FR-008**: El sistema MUST NOT ofrecer una pantalla de gestión de clientes; los datos del cliente viven dentro de cada presupuesto.
- **FR-009**: El sistema MUST sugerir clientes usados en presupuestos anteriores mientras se teclea su nombre y MUST rellenar sus datos al aceptar la sugerencia, dejándolos editables en ese presupuesto.
- **FR-010**: El sistema MUST permitir añadir líneas escritas a mano, con descripción, cantidad y precio unitario, sin obligar a que existan en el catálogo.
- **FR-011**: El sistema MUST permitir editar y eliminar cualquier línea del presupuesto en cualquier momento, incluso después de haber descargado el PDF.
- **FR-012**: El sistema MUST rechazar líneas con cantidad menor o igual a cero, precio unitario negativo o descripción vacía, indicando el motivo al freelancer.

#### Cálculos e impuestos

- **FR-013**: El sistema MUST permitir elegir el tipo de IVA **por presupuesto** entre 21 % (valor inicial), 10 %, 4 % y 0 % (exento), aplicándolo por igual a todas las líneas.
- **FR-014**: El sistema MUST NOT permitir tipos de IVA distintos entre líneas del mismo presupuesto.
- **FR-015**: Cada presupuesto nuevo MUST heredar del perfil la configuración de retención de IRPF (si aplica y a qué tipo), y el sistema MUST permitir cambiarla dentro de ese presupuesto (activarla, desactivarla o alternar entre 15 % y 7 %) sin modificar el perfil.
- **FR-016**: El sistema MUST NOT aplicar retención de IRPF cuando el cliente es de tipo **particular**, con independencia de lo que indiquen el perfil o el propio presupuesto.
- **FR-017**: El sistema MUST calcular automáticamente: base imponible = suma de los importes de todas las líneas (cantidad × precio unitario); IVA = base imponible × tipo de IVA del presupuesto; retención de IRPF (cuando se aplica) = base imponible × 15 % o × 7 %; y total = base imponible + IVA − retención de IRPF.
- **FR-018**: El sistema MUST recalcular y mostrar los cuatro importes de forma inmediata ante cualquier cambio en las líneas, el tipo de IVA, la retención o el tipo de cliente, sin que el freelancer tenga que pulsar ningún botón de recalcular.
- **FR-019**: El sistema MUST trabajar con importes de 2 decimales redondeando las mitades hacia arriba, redondeando primero el importe de cada línea y sumando después las líneas para obtener la base imponible.

#### Numeración y fechas

- **FR-020**: El sistema MUST asignar automáticamente a cada presupuesto, en el momento de su creación, un número con formato `AAAA-NNN` (por ejemplo `2026-001`) correlativo dentro del año en curso.
- **FR-021**: El contador de numeración MUST reiniciarse a `001` en cada año natural nuevo.
- **FR-022**: El sistema MUST NOT reutilizar el número de un presupuesto eliminado ni permitir números duplicados.
- **FR-023**: El sistema MUST registrar y mostrar la fecha de emisión del presupuesto y su fecha de caducidad, calculada como 30 días naturales posteriores a la de emisión.

#### PDF

- **FR-024**: El sistema MUST permitir descargar el presupuesto como PDF que incluya el logo (si lo hay), los datos del freelancer, los datos del cliente, el número, la fecha de emisión, la fecha de caducidad, la tabla de líneas y el desglose de base imponible, IVA, retención y total.
- **FR-025**: El PDF MUST mostrar la línea de retención de IRPF únicamente cuando la retención se aplica de verdad.
- **FR-026**: Cuando el tipo de IVA del presupuesto es 0 %, el PDF MUST incluir automáticamente el texto fijo "Operación exenta de IVA", sin pedir al freelancer que escriba ningún motivo ni referencia legal.
- **FR-027**: El sistema MUST impedir la descarga del PDF y avisar con un mensaje comprensible cuando falte alguno de los datos obligatorios: nombre y NIF del freelancer, nombre del cliente, NIF del cliente si es empresa/autónomo, y al menos una línea.

#### Persistencia y gestión

- **FR-028**: El sistema MUST conservar el perfil, el catálogo de servicios y todos los presupuestos entre sesiones, de modo que sigan disponibles al cerrar y volver a abrir la aplicación.
- **FR-028a**: El sistema MUST guardar los cambios automáticamente según se introducen, sin botón «Guardar» y sin avisos de cambios pendientes. Un presupuesto a medias MUST sobrevivir al cierre de la aplicación con lo introducido hasta ese momento.
- **FR-029**: El sistema MUST ofrecer una lista de presupuestos guardados que muestre al menos número, cliente, fecha de emisión y total.
- **FR-030**: El sistema MUST permitir abrir, editar y eliminar cualquier presupuesto desde esa lista.
- **FR-031**: El sistema MUST permitir duplicar un presupuesto: el nuevo conserva datos de cliente, líneas y configuración de impuestos, pero recibe un número nuevo y la fecha de emisión del día, sin alterar el original.
- **FR-032**: Los presupuestos MUST NOT tener estados (no hay borrador/emitido/aceptado): permanecen siempre editables y su PDF puede regenerarse cuantas veces haga falta conservando el mismo número.

#### Idioma y formatos

- **FR-033**: Toda la interfaz, los mensajes de aviso y el PDF MUST estar en español de España.
- **FR-034**: Todos los importes MUST expresarse en euros con formato español (`1.234,56 €`) y todas las fechas en formato `DD/MM/AAAA`.

#### Copia de seguridad

- **FR-035**: El sistema MUST permitir exportar a un único archivo, en una sola acción, una copia completa de los datos del freelancer: perfil (incluido el logo), catálogo de servicios, todos los presupuestos y el estado del contador de numeración.
- **FR-036**: El sistema MUST permitir importar un archivo de copia previamente exportado y dejar la aplicación con exactamente los mismos datos que tenía al exportarlo, incluida la numeración.
- **FR-037**: El sistema MUST avisar y no alterar ningún dato existente cuando el archivo que se intenta importar no sea una copia válida de la aplicación.
- **FR-038**: Antes de sustituir datos existentes por una importación, el sistema MUST advertir al freelancer de que la copia reemplazará lo que tiene ahora y pedirle confirmación.

#### Primer uso y estados vacíos

- **FR-039**: El sistema MUST NOT obligar a completar el perfil antes de usar la aplicación: desde el primer arranque el freelancer MUST poder crear un presupuesto y ver sus totales calculados. El perfil solo se reclama al intentar descargar el PDF (FR-027).
- **FR-040**: Cuando no hay presupuestos, servicios en el catálogo o perfil guardados, las pantallas correspondientes MUST mostrar un mensaje que explique en lenguaje llano qué son y cuál es la acción para empezar, en lugar de aparecer simplemente vacías.

### Key Entities

- **Perfil del freelancer**: identidad y marca de quien emite. Nombre y NIF (obligatorios para emitir), email, teléfono, dirección y logo (opcionales), y configuración por defecto de retención de IRPF (aplica sí/no y tipo 15 %/7 %). Es único en la aplicación.
- **Servicio del catálogo**: concepto que el freelancer vende habitualmente. Nombre y precio por defecto. Sirve de plantilla para crear líneas; no queda vinculado a las líneas ya creadas.
- **Presupuesto**: el documento que se emite. Número `AAAA-NNN`, fecha de emisión, fecha de caducidad, datos del cliente al que va dirigido, tipo de cliente (empresa/autónomo o particular), tipo de IVA aplicado, configuración de retención de IRPF y conjunto de líneas. Sus importes (base, IVA, retención, total) se derivan siempre de sus líneas y su configuración.
- **Línea de presupuesto**: cada concepto facturable dentro de un presupuesto. Descripción, cantidad y precio unitario; su importe es el producto de ambos. Pertenece a un único presupuesto.
- **Cliente (dato embebido, no entidad gestionable)**: nombre (obligatorio), NIF (obligatorio si es empresa/autónomo, opcional si es particular), dirección (opcional) y tipo (empresa/autónomo o particular). Vive dentro de cada presupuesto; los clientes usados en el pasado solo se recuperan como sugerencias de autocompletado.
- **Contador de numeración anual**: lleva la cuenta del último número consumido en cada año natural para asignar el siguiente sin repetir.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Con el perfil ya configurado, un freelancer emite un presupuesto de tres líneas y descarga su PDF en **menos de 5 minutos** desde que abre la aplicación.
- **SC-002**: Con el catálogo de servicios ya poblado, montar un presupuesto de tres líneas conocidas lleva **menos de 60 segundos**.
- **SC-003**: El ejemplo de referencia cuadra **al céntimo** en sus tres variantes: 2.120,00 € con retención del 15 %, 2.280,00 € con retención del 7 % y 2.420,00 € sin retención (cliente particular).
- **SC-004**: **Cero** presupuestos requieren que el freelancer compruebe los cálculos con una calculadora externa: los importes mostrados en pantalla coinciden siempre con los del PDF descargado.
- **SC-005**: El **100 %** de los presupuestos creados tienen un número único con formato `AAAA-NNN`, correlativo dentro del año y sin duplicados, incluso después de eliminar presupuestos.
- **SC-006**: Tras cerrar y reabrir la aplicación, el **100 %** del perfil, del catálogo y de los presupuestos siguen disponibles y sin cambios.
- **SC-007**: El **100 %** de los PDF generados incluyen número, fecha de emisión, fecha de caducidad y desglose completo de impuestos, y muestran el logo siempre que haya uno cargado.
- **SC-008**: Una persona **no técnica** puede verificar todos los criterios de aceptación de esta especificación usando únicamente la aplicación y el PDF descargado, sin leer código, registros ni consola.
- **SC-009**: Un intento de generar un PDF con datos obligatorios ausentes produce **siempre** un aviso que identifica el dato que falta, y **nunca** un documento incompleto.
- **SC-010**: Una copia de seguridad exportada y vuelta a importar restaura el **100 %** del perfil, el catálogo, los presupuestos y la numeración, sin pérdidas ni duplicados.
- **SC-011**: Un freelancer que abre la aplicación por primera vez consigue crear un presupuesto y ver sus totales **sin configurar nada previamente** y **sin pulsar ningún botón de guardar**.

## Assumptions

Decisiones cerradas con el solicitante antes de redactar esta especificación (no son incógnitas pendientes):

- **Clientes**: no hay catálogo ni pantalla de gestión de clientes. Se escriben a mano en cada presupuesto, con autocompletado a partir de presupuestos anteriores.
- **Tipo de IVA**: elegible por presupuesto entre 21 % (inicial), 10 %, 4 % y 0 % exento; nunca por línea.
- **Exención de IVA**: al elegir 0 % el PDF muestra el texto fijo "Operación exenta de IVA"; no se pide al freelancer un motivo ni una referencia legal concreta.
- **Retención de IRPF**: se configura en el perfil (aplica sí/no y tipo 15 %/7 %); cada presupuesto la hereda como valor inicial y puede ajustarla sin modificar el perfil.
- **Ciclo de vida**: los presupuestos no tienen estados ni se bloquean tras generar el PDF. Se asume conscientemente el riesgo de que lleguen a circular dos PDF distintos con el mismo número.
- **Gestión**: la lista de presupuestos permite abrir, editar, eliminar y duplicar.
- **Copia de seguridad**: existe exportación e importación de un archivo con todos los datos; sigue sin haber nube.
- **Datos del cliente**: nombre (siempre obligatorio), NIF (obligatorio solo si es empresa/autónomo) y dirección (opcional).
- **Datos de contacto del freelancer**: email, teléfono y dirección, los tres opcionales.
- **Guardado**: autoguardado continuo, sin botón «Guardar».
- **Primer uso**: no hay asistente obligatorio; se entra directo y las pantallas vacías guían.

Supuestos adicionales adoptados como valores razonables ante detalles no especificados:

- **Redondeo**: 2 decimales con redondeo de mitades hacia arriba; se redondea cada línea y después se suman para obtener la base imponible. Es lo que hace que el ejemplo de referencia cuadre al céntimo.
- **Cantidades**: admiten decimales (por ejemplo, 1,5 horas) y deben ser mayores que cero.
- **Precios unitarios**: cero o positivos. No se admiten importes negativos, porque en v0 no existen los descuentos.
- **Numeración**: el número se asigna al crear el presupuesto, no al descargar el PDF. Eliminar un presupuesto deja un hueco permanente en la numeración. Duplicar consume siempre un número nuevo.
- **Fecha de emisión**: es la fecha de creación del presupuesto y no se edita a mano en v0. Al duplicar, el nuevo presupuesto toma la fecha del día.
- **Validez**: 30 días naturales. El PDF muestra la fecha concreta de caducidad, no el texto "30 días".
- **Logo**: se carga desde el ordenador del freelancer en formatos de imagen habituales. Si no hay logo, el PDF se genera sin él.
- **Volumen**: un único freelancer por instalación, con un volumen del orden de decenas de presupuestos y servicios al año. No hay usuarios, contraseñas ni permisos.
- **Alcance del PDF**: el documento no incluye condiciones de pago, notas al pie ni textos personalizables en esta versión.

## Out of Scope (v0)

- **No es una factura**: nada de facturación electrónica ni VeriFactu en esta versión.
- Sin cuentas de usuario ni inicio de sesión.
- Sin guardar nada en la nube: los datos viven en el ordenador del freelancer.
- Sin multidivisa: solo euros. Sin otros idiomas: solo español de España.
- Sin envío del PDF por email desde la aplicación (el freelancer lo descarga y lo manda él).
- Sin descuentos por línea ni globales.
- Sin IVA por línea (el tipo es único por presupuesto).
- Sin pantalla de gestión de clientes (solo autocompletado desde presupuestos anteriores).
- Sin estados del presupuesto (borrador/emitido/aceptado/rechazado) ni bloqueo tras emitir.
- Sin campo libre de motivo de exención de IVA.
- Sin condiciones de pago, notas al pie ni textos personalizables en el PDF.

## Dependencies

- Ninguna dependencia de sistemas o servicios externos: la aplicación es autónoma y sus datos residen en el equipo del freelancer.
- El stack tecnológico, el framework y el hosting **no se deciden aquí**: la constitución del proyecto (sección "Restricciones Adicionales") los difiere explícitamente a la fase de planificación (`/speckit.plan`).
