# Guía de validación — Dirección visual B «Terminal»

**Feature**: [005-direccion-terminal](./spec.md) · **Fecha**: 2026-08-19

Todo se comprueba **con el navegador, un móvil y el PDF descargado**. Solo dos puntos exigen una
búsqueda de texto en archivos, y están marcados.

## El paso 0: se reutiliza el de la rama 004

El **presupuesto de ejemplo** y el **`referencia.pdf`** son los mismos que se prepararon para la
dirección 004. No hay que rehacerlos: las tres ramas comparten las claves de `localStorage` y el
formato de lo guardado (FR-027), así que el presupuesto sigue ahí al cambiar de rama, y el PDF de
referencia se generó desde `main`, que es el código anterior a las tres direcciones.

Si aún no existen:

1. `npm run dev` en la rama que sea, y crear el presupuesto de ejemplo: logo cargado en Perfil,
   cliente de nombre largo, **cuatro líneas** con descripciones de longitudes muy distintas, IVA
   al 21 % y retención de IRPF aplicada.
2. `git checkout main`, arrancar y descargar su PDF: es `referencia.pdf`. Exportar también la
   copia `.json`.

Para esta dirección conviene además tener **diez o más presupuestos**, porque la densidad es su
apuesta central y con uno solo no se ve. Duplicar el de ejemplo varias veces basta.

## Poner en marcha la rama

```bash
git checkout 005-direccion-terminal
npm install
npm run dev            # http://localhost:5173
npm run dev -- --host  # para abrirlo desde el móvil
```

```bash
npm test               # debe pasar entero, sin modificar ninguna prueba
npm run lint
npm run build
```

> **No ejecutar `npm run format`.** Su script es `prettier --write .` y pasa por todo el
> repositorio, incluidos `src/dominio/`, `src/almacen/` y `flujos.test.tsx`, que esta feature no
> puede tocar. En la rama 004 reescribió ~90 archivos y hubo que revertirlo. Formatear solo lo
> modificado.

**Pon el aparato en modo oscuro antes de empezar**: es el tema principal de esta dirección.

---

## V1 · La densidad (SC-001, SC-002, SC-003)

1. Con **diez presupuestos**, abrir la lista en una ventana de escritorio de 900 px de alto:
   **caben los diez sin desplazar**.
2. Mirar la columna de importes: están alineados por su unidad, y dos importes de igual longitud
   ocupan **exactamente el mismo ancho**. Un truco: poner dos de 1.000,00 € y comprobar que sus
   cifras caen en la misma vertical.
3. Números de presupuesto, fechas e importes en monoespaciada. Rótulos de botón y **nombre del
   cliente**, en sans — es intencionado ([D4](./research.md)).
4. Entre filas hay un **filete**, no un hueco. Las filas no tienen esquina redondeada.

## V2 · Las tres superficies (SC-004, SC-005)

1. Con el aparato en **modo oscuro**, tapar con el dedo o con una regla en pantalla el borde de
   una fila: **la fila sigue distinguiéndose del lienzo**.
2. Comparar la cabecera de columnas con las filas: se distinguen **por su fondo**, no solo por el
   peso del texto.
3. Sobrevolar una fila: sube al nivel de la cabecera.
4. Pegar en un comprobador de contraste gratuito los tres valores de superficie de
   [contracts/sistema-visual.md](./contracts/sistema-visual.md) y confirmar: **1,16:1** entre
   lienzo y superficie, **1,23:1** entre superficie y superficie alta, **1,43:1** entre extremos.
5. Cambiar el aparato a **modo claro** y recorrer la aplicación: sigue siendo utilizable y legible.

## V3 · El ancho único (SC-009, SC-010)

1. En una ventana de **1440 px**, ir pasando de Presupuestos a Catálogo y a Perfil mirando el
   rótulo «PresupuestosPro» de la barra: **no se mueve ni un píxel**.
2. En Perfil y en Catálogo, comprobar que **ningún campo de texto se estira a todo el ancho**: se
   quedan en su columna y el resto queda vacío a su derecha.
3. Estrechar la ventana progresivamente: el contenido se adapta; el ancho máximo es un tope, no
   una anchura fija.

## V4 · El documento (SC-018, SC-019, SC-020)

1. Descargar el PDF del presupuesto de ejemplo y abrirlo junto a `referencia.pdf`.
2. Repasar los **doce datos**: número · fecha de emisión · fecha de caducidad · datos del
   freelancer · datos del cliente · cada línea con cantidad y precio · base imponible · IVA ·
   retención · total.
   - ❌ Si falta o difiere alguno, la feature ha roto la restricción rectora. Parar.
3. El número, las fechas y los importes se ven en **monoespaciada**; el titular `PRESUPUESTO` y
   el cuerpo, no.
4. Con el aparato en **modo oscuro**, volver a descargar: el PDF sale con **fondo claro**.
5. Comprobar acentos, «ñ» y «€». Si aparecen caracteres basura, se ha roto la codificación.

## V5 · Los estados (SC-013, SC-014, SC-015, SC-016)

1. Sobrevolar una fila: reacciona **entera**.
2. Pulsar cualquier botón, enlace o campo: cambia visiblemente **mientras** se pulsa.
3. Mirar «Eliminar» en reposo: **no** se ve rojo. Sobrevolarlo o alcanzarlo con el tabulador: sí.
4. Con dos o más presupuestos, pulsar «Exportar todo (.zip)»: el botón queda deshabilitado y **su
   propio rótulo** indica el avance hasta terminar.
5. Recorrer la aplicación entera con el **tabulador**: todo lo enfocable muestra contorno visible.

## V6 · Color, ceros e iconos (SC-007, SC-008, SC-017, SC-024)

1. Recorrer las cinco pantallas: el color de marca aparece **solo** en la sección activa, en la
   acción principal y en el contorno de foco.
2. Con presupuestos vigentes y ninguno caducado, el «0» del resumen **no** lleva color de estado.
3. Ningún icono aparece sin su rótulo al lado, tampoco a 360 px. Las formas distintas son
   **catorce**, las de [data-model.md](./data-model.md).
4. En la barra de acciones de la lista, las cuatro acciones se ven en **tres tratamientos**.

## V7 · Móvil y accesibilidad (SC-006, SC-011, SC-012, SC-021)

1. En un **móvil real** o a 360 px: la tabla se repliega a filas apiladas, ninguna pantalla se
   desplaza en horizontal y todo lo pulsable mide 44 px o más.
2. En un **iPhone real**, tocar cualquier campo de formulario: **no** amplía la página. Es el
   riesgo propio de esta dirección, que usa 13 px en metadatos.
3. Verificar en un comprobador los pares de texto del contrato, **contra las dos superficies**,
   en los dos temas.
4. Activar **movimiento reducido**: no queda ninguna transición ni aparición.

## V8 · Sin red y sin recursos ajenos (SC-022, SC-027)

1. Pestaña **Red** abierta y recargar. Filtrando por fuentes: **cero** peticiones. Por dominio:
   **cero** peticiones a terceros.
2. Navegar con la pestaña abierta: tras la carga inicial, ni una petición más.
3. `npm run build`: el paquete inicial no debe alejarse de los **67,7 kB comprimidos** medidos en
   `main`, y en ningún caso superar 150 kB.

## V9 · Intercambiabilidad entre ramas (SC-025)

1. Con el presupuesto de ejemplo creado, `git checkout 004-direccion-despacho`, reconstruir y
   recargar: **el presupuesto sigue ahí** con su número, su cliente y sus importes.
2. Volver a `005-direccion-terminal`: sigue ahí. Comprobar también catálogo y logo.
3. Importar la copia `.json` del paso 0 y verificar que todo vuelve intacto.

## V10 · Definición única y no regresión *(los dos con búsqueda en archivos)*

1. **(archivo)** Buscar `#`, `rgb(` o `hsl(` en `src/estilos/base.css` y
   `src/estilos/pantallas.css`: **cero resultados**. En `src/pdf/*.ts`, el único admitido es el
   mapa `RESERVA` de `temaPdf.ts` (SC-023).
2. **(archivo)** `git diff main --name-only` **no** debe contener `src/dominio/`, `src/almacen/`
   ni `src/pantallas/flujos.test.tsx`. Si aparecen, la feature se ha salido de su alcance —o se
   ha ejecutado `npm run format`.
3. `npm test` pasa entero, incluidas las pruebas de los importes de referencia (2.120,00 €,
   2.280,00 € y 2.420,00 €).

---

## Resultado

| Historia | Comprobaciones | Se da por buena cuando |
|---|---|---|
| 1 · La densidad (P1) | V1 | Diez presupuestos caben sin desplazar y los importes se alinean |
| 2 · Las superficies (P2) | V2 | Fila y cabecera se distinguen del lienzo con los bordes tapados |
| 3 · El documento (P3) | V4 | Los doce datos coinciden y los datos van en monoespaciada |
| 4 · Los estados (P4) | V5 | Pulsado, foco, trabajo en curso y peligro solo al acercarse |
| 5 · Intercambiabilidad (P5) | V9 | El mismo presupuesto aparece en las tres ramas |
| Transversal | V3, V6, V7, V8, V10 | Ancho único, catorce iconos, cero red, alcance intacto |
