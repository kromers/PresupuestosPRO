# Research: Exportar todos mis presupuestos en un .zip

**Fecha**: 2026-08-12 · **Spec**: [spec.md](./spec.md) · **Plan**: [plan.md](./plan.md)

Ocho decisiones. Las tres primeras son las que determinan si la feature funciona; el resto
resuelve dudas concretas de implementación y de prueba.

---

## D1 — Cómo se construye un .zip dentro del navegador

**Decisión**: añadir **`fflate`** como dependencia y cargarla con `import()` dinámico, igual
que ya se hace con jsPDF.

**Motivo**: el archivo ZIP es un formato binario con trampas silenciosas. La que más importa
aquí es el **bit 11 del campo de banderas de propósito general**, que declara que el nombre
del archivo va en UTF-8. Si no se activa, un nombre como `2026-002 - Panadería Luis.pdf`
llega al usuario como `Panader¡a` al descomprimirlo en Windows. Esta feature está llena de
«ñ» y tildes por definición —son nombres de clientes españoles— así que ese detalle no es un
caso raro, es el caso normal. A eso se suman el CRC-32 por archivo, el directorio central y
el registro EOCD, cada uno con su orden de bytes.

`fflate` resuelve todo eso, **no arrastra ninguna dependencia transitiva** (verificado con
`npm view fflate dependencies`) y expone exactamente lo que hace falta: `zipSync` para
construir y `unzipSync` para que las pruebas puedan abrir el resultado y comprobarlo.

**Alternativas descartadas**:

| Alternativa | Por qué no |
|---|---|
| **JSZip** | Es la opción más conocida, pero arrastra cuatro dependencias transitivas (`lie`, `pako`, `setimmediate`, `readable-stream`), verificado con `npm view jszip dependencies`. Cuatro paquetes más en un proyecto que presume de tener tres dependencias de producción. |
| **Escribir el ZIP a mano** | Es tentador —el método STORE cabe en unas 120 líneas— y sería la opción con cero dependencias. Se descarta por dónde caen los errores: un fallo en el CRC o en el bit de UTF-8 no rompe una prueba, rompe el archivo de seguridad del usuario, y lo descubre el día que intenta recuperarlo. En la funcionalidad que la propia spec llama «su seguro de vida», la fiabilidad pesa más que evitar una dependencia. |
| **`CompressionStream` nativo** | Comprime, pero no empaqueta: seguiríamos escribiendo a mano las cabeceras y el directorio central, que es justamente la parte delicada. Resuelve el problema fácil y deja el difícil. |

**Sobre el presupuesto de 150 KB**: no se ve afectado. La importación es dinámica, así que
`fflate` solo se descarga cuando el freelancer pulsa el botón, exactamente igual que jsPDF
hoy. Se verifica mirando la salida de `npm run build`, donde debe seguir apareciendo como un
fragmento aparte y no dentro del paquete inicial.

---

## D2 — Cómo obtener los bytes de un PDF sin descargarlo

**Decisión**: partir `generarPdf.ts` en un **constructor** y dos **consumidores**.

Hoy la función termina en `doc.save(...)`, que dispara la descarga y no devuelve nada:

```
generarPdf(entrada) → construye el documento → doc.save() → void
```

Se extrae el cuerpo a `construirDocumento(entrada): jsPDF` y se le cuelgan dos salidas:

```
construirDocumento(entrada) → jsPDF
        ├── generarPdf(entrada)     → doc.save(...)              (pantalla del presupuesto, sin cambios visibles)
        └── bytesPdf(entrada)       → doc.output('arraybuffer')  (la exportación en zip)
```

**Motivo**: esto convierte FR-011 —«el PDF del zip es idéntico al de la app»— de una promesa
que hay que vigilar en una **propiedad estructural**. No hay dos caminos que puedan
divergir con el tiempo: hay un único constructor y dos maneras de sacar el resultado. Si
alguien cambia el diseño del PDF dentro de un año, cambia para los dos a la vez porque no
existe otro sitio donde tocarlo.

La alternativa —duplicar la lógica de dibujo para la exportación— quedaría desactualizada en
el primer retoque del diseño, y el usuario no lo notaría hasta abrir su copia meses después.

**Nota de implementación**: `doc.output('arraybuffer')` es API pública de jsPDF y no altera
el documento, así que ambos consumidores producen el mismo binario.

---

## D3 — Compresión: STORE para los PDF, DEFLATE para el JSON

**Decisión**: los PDF entran en el zip **sin comprimir** (nivel 0) y el archivo de datos
**comprimido** (nivel por defecto de `fflate`).

**Motivo**: un PDF ya viene comprimido por dentro. Volver a pasarlo por deflate consume
tiempo de CPU y devuelve una reducción marginal, y ese tiempo sale directamente del
presupuesto de 30 segundos de SC-006, que es el criterio más apretado de la spec. El archivo
de datos es el caso opuesto: es JSON con el logo en base64, texto muy repetitivo que
comprime muchísimo.

`fflate` permite fijar el nivel por archivo, así que la decisión no añade complejidad: es un
campo en el objeto de entrada.

**Alternativa descartada**: comprimir todo por igual (lo más simple de escribir). Se
descarta porque con 50 o 200 presupuestos el coste se nota justo donde la spec pone el
límite, y el ahorro de espacio en los PDF es despreciable.

---

## D4 — Que el contador de avance se vea de verdad

**Decisión**: **ceder el hilo principal entre presupuesto y presupuesto** con
`await new Promise((r) => setTimeout(r, 0))`, y notificar el avance mediante una función
`onProgreso(hechos, total)` que la pantalla traduce a estado de React.

**Motivo**: esta es la trampa clásica de FR-026 y conviene dejarla escrita. Un bucle
`for` que genera 50 PDF seguidos monopoliza el hilo principal de principio a fin. React
puede actualizar su estado cuantas veces quiera, pero **el navegador no repinta hasta que el
bucle termina**: el freelancer vería «Preparando la copia… 1 de 50» congelado durante 30
segundos y después, de golpe, la descarga. Es decir, exactamente la experiencia de
aplicación colgada que la pregunta 4 de la clarificación quiso evitar, pero con un contador
puesto por encima.

Ceder el hilo un instante en cada vuelta le da al navegador la oportunidad de repintar. El
coste es despreciable frente a lo que tarda jsPDF en dibujar un documento.

**Alternativas descartadas**:

| Alternativa | Por qué no |
|---|---|
| **Web Worker** | Es la respuesta canónica a «no bloquees el hilo principal», y de verdad mantendría la interfaz fluida. Se descarta por el Principio I: jsPDF dentro de un worker exige empaquetado aparte, el logo viaja como dato entre hilos y aparece toda la coreografía de mensajes. Mucha maquinaria para una espera que ocurre una vez cada varios meses. |
| **`requestAnimationFrame`** | Funciona igual de bien para ceder el hilo, pero se detiene si el freelancer cambia de pestaña — y cambiar de pestaña mientras esperas 30 segundos es justo lo que haría cualquiera. `setTimeout` sigue avanzando. |
| **No ceder y dejar solo un mensaje fijo** | Es la opción descartada expresamente en la clarificación. |

---

## D5 — Dónde vive el código

**Decisión**: dos archivos nuevos, ninguna carpeta nueva.

| Archivo | Qué contiene | Por qué ahí |
|---|---|---|
| `src/dominio/nombresArchivo.ts` | Saneado de caracteres (FR-017/017a) y composición de los tres nombres: zip, PDF y archivo de datos (FR-015, FR-016, FR-018, FR-019) | Son funciones puras de texto, sin interfaz ni entrada/salida. Es la frontera de riesgo que describe CLAUDE.md: se prueban de manera exhaustiva, entrada por entrada |
| `src/almacen/exportarZip.ts` | Orquestación: recorrer presupuestos, pedir bytes, acumular fallos, empaquetar y descargar | Pertenece a la familia de la copia de seguridad y se apoya en `construirCopia()`, que ya vive en `src/almacen/copia.ts`, a su lado |

**Motivo**: se consideró crear `src/exportacion/`, pero una carpeta nueva para un archivo, en
un producto que ya separa por riesgo y no por capas, es exactamente el tipo de estructura
anticipada que prohíbe el Principio I. `copia.ts` y `exportarZip.ts` son la misma idea —
llevarse los datos— y se leen mejor juntos.

---

## D6 — Fallo de un PDF suelto

**Decisión**: `try` / `catch` alrededor de la generación de **cada** presupuesto. El que
falla se apunta en una lista de números y el bucle continúa. La función devuelve
`{ fallidos: string[] }` y la pantalla lo convierte en un aviso.

**Motivo**: es la traducción directa de FR-022/022a/022b. Merece la pena subrayar por qué el
resultado sigue siendo honesto: el archivo de datos se construye a partir del estado
completo, **no** de los PDF generados, así que un PDF que falta nunca implica un dato
perdido. La copia sigue sirviendo para restaurar el 100 %; lo que falta es la versión
imprimible de ese presupuesto, y el aviso lo dice por su número.

---

## D7 — Cómo se prueba sin abrir un navegador

**Decisión**: tres niveles, ninguno de ellos «abrir el PDF y mirarlo» de forma automática.

1. **Nombres de archivo** (`dominio/nombresArchivo.test.ts`): funciones puras, cobertura
   exhaustiva de los nueve caracteres conflictivos, del cliente vacío y del ejemplo
   `Diseño/Web S.L.` de la spec.
2. **Contenido del zip** (`almacen/exportarZip.test.ts`): se construye el zip en memoria y se
   vuelve a abrir con `unzipSync` de `fflate` para comprobar cuántas entradas tiene, cómo se
   llaman, que el JSON de dentro pasa `validarCopia()`, y que con un PDF que falla el zip
   sale igualmente y `fallidos` trae ese número. Nada de esto necesita navegador.
3. **Cuadre al céntimo** (SC-003): no se comprueba abriendo el PDF —jsdom no lo dibuja— sino
   **por construcción**, gracias a D2: los dos caminos llaman al mismo `construirDocumento`.
   La comprobación visual de un PDF real queda en [quickstart.md](./quickstart.md), como ya
   se hizo en la spec 001.

**Sobre la descarga**: `URL.createObjectURL` no existe en jsdom. Se sigue el patrón que ya
usa `copia.test.ts`, que prueba `construirCopia` y `nombreArchivoCopia` y deja
`descargarCopia` sin prueba automática. Aquí igual: se prueba **la construcción de los
bytes**, y el disparo de la descarga —cuatro líneas de DOM idénticas a las que ya existen—
se valida a mano en el quickstart.

---

## D8 — Nombre del PDF cuando el presupuesto no tiene cliente

**Decisión**: usar `«número» - Sin cliente todavía.pdf`.

**Motivo**: FR-018 pide «un texto genérico» sin fijar cuál. `Sin cliente todavía` es
**literalmente el texto que la lista de presupuestos ya muestra hoy** para esos casos
([ListaPresupuestos.tsx](../../src/pantallas/ListaPresupuestos.tsx)). Reutilizarlo hace que
el freelancer encuentre en el zip la misma palabra que ve en pantalla, sin inventar
vocabulario nuevo.

---

## Riesgo conocido: dos botones que suenan igual

Tras esta feature, la barra de acciones tendrá **«Exportar copia de seguridad»** (la que ya
existe, descarga el `.json` suelto) y **«Exportar todo (.zip)»** (la nueva). Para el
freelancer no técnico al que apunta el producto, ambos rótulos dicen prácticamente lo mismo
y el que suena más completo es el que *menos* contiene.

No se cambia nada por el Principio III: retocar el botón existente no está en la spec. Se
deja anotado aquí porque es el tipo de detalle que conviene mirar al validar, y porque
renombrar el botón antiguo a algo como «Exportar solo los datos» sería una spec de dos
líneas si al probarlo resulta confuso.
