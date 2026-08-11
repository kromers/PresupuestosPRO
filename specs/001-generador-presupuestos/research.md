# Fase 0 — Investigación y decisiones técnicas

**Feature**: PresupuestosPro v0 | **Fecha**: 2026-08-05 | **Plan**: [plan.md](./plan.md)

## Punto de partida

La especificación no dejó ninguna incógnita funcional abierta (`/speckit.clarify` cerró las cinco que quedaban). Las restricciones técnicas venían dadas por la constitución del proyecto —Principio I, Simplicidad Ante Todo— y por la petición explícita al planificar:

> Priorizar la simplicidad. Versión 1 publicable online enseguida y que funcione bien en móviles. Sin infraestructura que la spec no necesite: sin cuentas de usuario y sin base de datos en la nube.

Eso convierte la Fase 0 en un ejercicio de **elegir lo mínimo que cumple**, no de resolver incógnitas. No queda ningún `NEEDS CLARIFICATION`.

---

## D1. Arquitectura general: todo en el navegador

**Decisión**: Aplicación web de una sola página que se ejecuta íntegramente en el navegador. Sin servidor propio, sin base de datos, sin API.

**Por qué**: La spec dice que los datos viven en el ordenador del freelancer, que no hay cuentas y que no hay nube. Con esas tres condiciones, un backend no tendría literalmente nada que hacer: ni autenticar, ni guardar, ni calcular. Añadirlo sería pagar servidores, despliegues y mantenimiento a cambio de cero funcionalidad.

**En lenguaje de negocio**: coste de infraestructura cero, cero datos fiscales ajenos bajo nuestra custodia y nada que se pueda filtrar desde un servidor que no existe. El precio a pagar es que los datos viven en un solo navegador, y eso ya lo compensa la copia de seguridad exportable.

**Alternativas descartadas**:
- *Backend ligero con base de datos*: obligaría a cuentas de usuario (para saber de quién es cada presupuesto), que la spec excluye explícitamente.
- *Aplicación de escritorio (Electron/Tauri)*: obliga a instalar, a firmar binarios y a publicar versiones por sistema operativo. Contradice "publicable online enseguida" y complica el uso desde el móvil.

---

## D2. Interfaz: React + Vite

**Decisión**: React 18 con Vite 5 como herramienta de construcción.

**Por qué**: La pantalla central del producto son unos totales que se recalculan solos ante cualquier cambio (FR-018). Eso es exactamente lo que un framework reactivo resuelve de serie; hacerlo a mano con JavaScript plano significa reescribir esa maquinaria peor. Entre los reactivos, React es el que más gente conoce y el que más fácil hace relevar a quien mantenga esto. Vite produce archivos estáticos listos para subir a cualquier hosting.

**Alternativas descartadas**:
- *JavaScript sin framework*: más simple de arrancar, más difícil de mantener en cuanto aparecen cinco pantallas y un recálculo continuo. La constitución pide la opción más simple **de implementar y mantener**, no solo de empezar.
- *Svelte*: técnicamente más ligero, pero con menos gente disponible que lo conozca; la ventaja de tamaño es irrelevante a esta escala.
- *Next.js / Nuxt*: traen servidor y renderizado en servidor, justo lo que hemos decidido no tener.

---

## D3. TypeScript

**Decisión**: TypeScript en todo el proyecto.

**Por qué**: El producto trata con dinero e impuestos y su criterio de éxito es "cuadrar al céntimo". TypeScript impide confundir un importe en euros con uno en céntimos, o un porcentaje con un multiplicador, que son exactamente los errores que producen un presupuesto mal calculado. La plantilla de Vite lo trae configurado: el coste de adopción es nulo.

**Alternativas descartadas**: *JavaScript a secas* — ahorra un paso de compilación que Vite ya hace de todas formas, a cambio de perder la red de seguridad justo donde más duele.

---

## D4. Estado y guardado: Contexto de React + `localStorage`

**Decisión**: Un único estado global mediante Context de React, persistido en `localStorage` con escrituras agrupadas cada 300 ms. Sin librería de gestión de estado.

**Por qué**: Los datos de la aplicación son un objeto pequeño (perfil, catálogo, presupuestos, contadores) que se lee entero al arrancar y se guarda entero al cambiar. Eso son unas pocas decenas de líneas. Una librería de estado añadiría un concepto más que aprender sin resolver ningún problema que tengamos.

`localStorage` frente a IndexedDB: `localStorage` es síncrono y trivial (leer y escribir texto), lo que encaja con el autoguardado continuo que decidió la spec. Su límite de ~5 MB es holgado para decenas de presupuestos al año más un logo reescalado.

**Detalle que importa**: el logo se guarda en **su propia clave**. Si viviera dentro del objeto principal, cada tecla pulsada reescribiría la imagen entera en disco.

**Alternativas descartadas**:
- *IndexedDB*: pensado para volúmenes grandes y consultas; su API asíncrona complicaría el autoguardado sin aportar nada a esta escala.
- *Redux / Zustand*: potencia innecesaria para un estado que cabe en una pantalla.
- *Cookies o `sessionStorage`*: las primeras viajan en cada petición (no hay peticiones) y el segundo se borra al cerrar la pestaña, incumpliendo FR-028.

**Riesgo asumido y mitigado**: borrar los datos del navegador borra la aplicación entera. Lo mitiga la copia de seguridad de FR-035/FR-036, y el quickstart recomienda exportarla periódicamente.

---

## D5. Generación del PDF: jsPDF + jspdf-autotable, cargados bajo demanda

**Decisión**: Construir el PDF en el propio navegador con jsPDF y su extensión de tablas, importados dinámicamente en el momento en que el freelancer pulsa "Descargar PDF".

**Por qué**: Es la única opción que produce un **archivo PDF de verdad que se descarga**, tanto en escritorio como en el navegador del móvil, sin servidor. La carga bajo demanda es importante para el objetivo de rendimiento: la librería pesa más que el resto de la aplicación junta, y quien solo entra a mirar un presupuesto no debería pagar esa descarga.

**Verificación pendiente en implementación**: las fuentes estándar de jsPDF usan codificación WinAnsi, que incluye el símbolo € y las vocales acentuadas y la ñ. La primera tarea de PDF debe confirmar visualmente que "Diseño", "€" y "Operación exenta de IVA" se imprimen correctamente; si algún carácter fallara, la salida documentada es incrustar una fuente Unicode, con el coste de tamaño que conlleva.

**Alternativas descartadas**:
- *Diálogo de impresión del navegador con CSS de impresión*: no descarga un archivo, se comporta de forma distinta en cada navegador y en móvil es errático. Incumpliría "el PDF descargado" de los criterios de aceptación.
- *pdfmake*: capaz, pero incrusta sus propias fuentes y engorda mucho el paquete.
- *Generar el PDF en un servidor*: reintroduce el backend que hemos eliminado, y enviaría los datos del cliente fuera del dispositivo.

---

## D6. Navegación: react-router en modo hash

**Decisión**: `react-router-dom` con `HashRouter` (direcciones del tipo `.../#/presupuestos/2026-001`).

**Por qué**: Con cuatro pantallas hace falta que el botón "atrás" del móvil funcione como el usuario espera; si no, cada retroceso saca de la aplicación. El modo hash además evita tener que configurar reescrituras en el hosting: cualquier servidor de archivos estáticos sirve la aplicación sin ajustes. Eso es literalmente lo que hace posible "publicable enseguida".

**Alternativas descartadas**:
- *`BrowserRouter`*: direcciones más limpias, pero exige configurar el hosting para que devuelva `index.html` en cualquier ruta. Un paso más y una fuente de fallos en el despliegue.
- *Sin enrutador, cambiando pantallas con una variable*: rompe el botón "atrás" en móvil.

---

## D7. Estilos: CSS propio, móvil primero

**Decisión**: CSS escrito a mano con variables, partiendo del diseño para móvil y ampliando a pantallas grandes. Sin framework de CSS ni librería de componentes.

**Por qué**: Son cuatro pantallas con formularios y una tabla. Un framework de componentes traería cientos de piezas que no vamos a usar y un aspecto genérico; un framework de utilidades traería una capa de compilación y una sintaxis que aprender. Escribir el CSS directamente es aquí lo más simple de implementar y de mantener.

**Reglas concretas que se aplicarán**: zonas pulsables de al menos 44 px, campos numéricos con `inputmode="decimal"` para que el móvil abra el teclado numérico, tabla de líneas que se reorganiza en tarjetas por debajo de 600 px de ancho, y ningún desplazamiento horizontal.

**Alternativas descartadas**: *Tailwind* (capa de construcción y sintaxis adicionales), *Material UI / Bootstrap* (peso y estética ajena para cuatro pantallas).

---

## D8. Dinero: céntimos enteros

**Decisión**: Todos los importes se almacenan y se calculan como **números enteros de céntimos**. La conversión a euros ocurre solo al mostrar y al imprimir.

**Por qué**: Los decimales de coma flotante acumulan errores mínimos que se hacen visibles justo donde no deben (un total que difiere en un céntimo del que suma el cliente). Trabajar en céntimos elimina el problema de raíz, sin librerías.

**Reglas de redondeo** (según SUP1 de la spec): se redondea a la mitad hacia arriba, primero el importe de cada línea y después se suman las líneas. Como todos los valores son positivos, `Math.round` de JavaScript implementa exactamente ese comportamiento.

**Alternativas descartadas**:
- *`decimal.js` / `big.js`*: resuelven el mismo problema añadiendo una dependencia; innecesario cuando los importes son céntimos enteros.
- *Números decimales normales*: la vía directa al criterio SC-003 incumplido.

---

## D9. Pruebas: Vitest en el núcleo, tres flujos en la interfaz

**Decisión**: Vitest con cobertura exhaustiva de `src/dominio/` (dinero, cálculo, numeración, fechas, validación) y de la exportación/importación de la copia. React Testing Library para tres flujos: crear un presupuesto y ver sus totales, bloquear la descarga del PDF cuando faltan datos, y duplicar un presupuesto. Sin pruebas automatizadas de navegador.

**Por qué**: El riesgo real del producto son los números y la numeración, no los botones. Ahí es donde una prueba automática paga su coste: el ejemplo de referencia de la spec (2.120,00 € / 2.280,00 € / 2.420,00 €) se convierte en tres pruebas que fallan si alguien rompe el cálculo. Montar Playwright o Cypress para cuatro pantallas sería añadir infraestructura que la spec no pide, y la validación de interfaz ya está cubierta por el guion manual del quickstart, tal y como exige el Principio IV.

**Alternativas descartadas**: *Cobertura E2E completa* (infraestructura desproporcionada para v0), *ninguna prueba* (inaceptable con dinero de por medio).

---

## D10. Logo: reescalado al cargarlo

**Decisión**: Al seleccionar un logo se reescala en el navegador a un máximo de 600 px de ancho y se guarda como imagen codificada en texto. Si tras el reescalado supera 500 KB, se avisa y no se guarda.

**Por qué**: Una foto de móvil moderna puede ocupar varios megas y llenar por sí sola el almacenamiento del navegador, dejando al freelancer sin poder guardar presupuestos. El reescalado es transparente para el usuario y 600 px sobran para un logo impreso en A4.

**Alternativas descartadas**: *Guardar el archivo original* (riesgo de agotar el almacenamiento), *pedir al usuario que redimensione* (traslada un problema técnico a alguien que dijo no querer saber de técnica).

---

## D11. Publicación: hosting estático

**Decisión**: `npm run build` genera una carpeta de archivos estáticos que se sube tal cual a cualquier hosting estático (Netlify, Vercel, Cloudflare Pages o GitHub Pages). Sin variables de entorno, sin secretos, sin configuración de servidor.

**Por qué**: Es la consecuencia directa de no tener backend, y lo que permite pasar de "está listo" a "está online" en minutos. Al usar rutas con hash (D6), ningún hosting necesita reglas especiales.

**Nota de privacidad**: no se incorpora analítica ni ningún recurso externo (fuentes, CDN). Además de respetar el Principio V, mantiene la aplicación funcionando aunque el usuario esté sin cobertura una vez cargada.

---

## D12. Formato de la copia de seguridad: JSON versionado

**Decisión**: Un único archivo `.json` que contiene una cabecera de identificación y versión más el objeto de datos completo, incluido el logo. Se descarga con el nombre `presupuestospro-copia-AAAA-MM-DD.json`.

**Por qué**: Es el mismo objeto que ya vive en el navegador, así que exportar e importar son leer y escribir, sin conversiones que puedan perder información. La cabecera permite rechazar con un mensaje claro un archivo que no sea nuestro (FR-037) y abre la puerta a migrar formatos en el futuro sin romper las copias antiguas.

**Alternativas descartadas**: *ZIP con el logo aparte* (obliga a una librería de compresión para ahorrar unos KB), *CSV* (no representa datos anidados y perdería el logo y los impuestos).

---

## Resumen de dependencias

| Dependencia | Para qué | Cuándo se carga |
|---|---|---|
| react, react-dom | Interfaz y recálculo automático | Siempre |
| react-router-dom | Navegación y botón "atrás" en móvil | Siempre |
| jspdf, jspdf-autotable | Fabricar el PDF descargable | Solo al pulsar "Descargar PDF" |
| vite, typescript, vitest, @testing-library/react | Construir y probar | Solo en desarrollo |

Ninguna dependencia de producción hace peticiones de red. No hay servicios externos, y por tanto no hay claves ni secretos que gestionar.
