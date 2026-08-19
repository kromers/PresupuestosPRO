# Guía de validación — Dirección visual A «Despacho»

**Feature**: [004-direccion-despacho](./spec.md) · **Fecha**: 2026-08-19

Todo lo que sigue se comprueba **con el navegador, un móvil y el PDF descargado**. Solo dos
puntos exigen una búsqueda de texto en archivos, y están marcados. No hace falta leer código ni
abrir la consola.

## El paso 0: la foto del antes

`referencia.pdf` es el PDF **generado con el código anterior al rediseño**. Es contra lo que se
compara el PDF nuevo en V1, para confirmar que el documento cambió de aspecto sin perder ni un
dato. Por eso se genera desde `main`: en esta rama el documento ya sale rediseñado.

> **No hay prisa ni riesgo de perderlo.** El código anterior sigue intacto en `main`, así que
> la referencia se puede capturar en cualquier momento con un `git checkout main`. Hacerlo al
> principio solo ahorra una ida y vuelta.

El **presupuesto de ejemplo** se crea **una sola vez y da igual en qué rama**: vive en el
`localStorage` del navegador, que va por dirección (`localhost:5173`) y no por rama. Es
exactamente lo que garantiza el FR-026, y lo que permite que el mismo presupuesto sirva para
comparar las tres direcciones.

1. `npm install && npm run dev`, y crear el presupuesto de ejemplo con todo lo que estresa un
   diseño: logo cargado en Perfil, cliente de nombre largo, **cuatro líneas** con descripciones
   de longitudes muy distintas (una de una palabra y otra que ocupe dos renglones), IVA al 21 %
   y retención de IRPF aplicada.
2. `git checkout main`, arrancar de nuevo y descargar el PDF de ese presupuesto: es
   **`referencia.pdf`**. Exportar también la copia de seguridad `.json`, como red.
3. `git checkout 004-direccion-despacho` y seguir con los recorridos.

## Poner en marcha la rama

```bash
git checkout 004-direccion-despacho
npm install
npm run dev            # http://localhost:5173
npm run dev -- --host  # para abrirlo desde el móvil en la misma wifi
```

```bash
npm test               # debe pasar entero
npm run lint
npm run build          # deja dist/ listo
npm run preview
```

---

## V1 · El documento (SC-001, SC-002, SC-003)

1. Abrir el presupuesto de ejemplo y pulsar **Descargar PDF**.
2. Abrir el PDF nuevo **junto a `referencia.pdf`**, uno al lado del otro.
3. Repasar los **doce datos**: número · fecha de emisión · fecha de caducidad · datos del
   freelancer · datos del cliente · cada línea con su cantidad y su precio · base imponible ·
   IVA · retención · total.
   - ✅ **Coinciden los doce** y el aspecto ha cambiado.
   - ❌ Falta o difiere alguno → la feature ha roto la restricción rectora. Parar.
4. Mirar la tipografía: `PRESUPUESTO`, el número y `TOTAL A PAGAR` en **serif**; el cuerpo, los
   datos de las partes y las columnas de importes en **sans**. Se distingue sin ampliar.
5. Poner el aparato en **tema oscuro** y volver a descargar. El PDF sale igual: fondo claro,
   tinta oscura.
6. Comprobar que los acentos, la «ñ» y el «€» se ven bien. Si aparecen caracteres basura, se ha
   roto la codificación WinAnsi.

## V2 · La jerarquía en pantalla (SC-004, SC-005, SC-006, SC-023)

1. Abrir la **portada**. El título de página es el elemento tipográfico dominante; el resumen
   de actividad queda por debajo, no compitiendo.
2. Medir a ojo: el aire entre el título y la entradilla es **mayor** que el que separa la
   etiqueta de un campo de su campo (mirar cualquier campo en Perfil para comparar).
3. Recorrer las **cinco** pantallas buscando el verde de marca. Debe aparecer en **tres sitios
   y solo tres**: rótulo del producto, pestaña de la sección actual y acción principal.
4. Buscar el azul de la versión anterior. **No debe aparecer en ninguna parte.**
5. En la lista, mirar la barra de acciones: las cuatro acciones se ven en **tres tratamientos**
   —una rellena, una con contorno y una solo texto—, no las cuatro iguales.

## V3 · La lista (SC-009, SC-024)

1. Sobrevolar una fila: **la fila entera** se despega del fondo.
2. En cada fila, el importe es el único elemento con el grosor más fuerte; el número de
   presupuesto se distingue por **familia tipográfica**, no por color.
3. El distintivo se ve como un **punto de color seguido de su rótulo escrito**. Aparece en la
   lista y en la ficha del presupuesto abierto, y **no** en el PDF.
4. Tapar con el dedo el borde de una tarjeta o de una fila: sigue distinguiéndose del lienzo
   (SC-008).

## V4 · Los estados (SC-010, SC-011, SC-012)

1. Mirar **Eliminar** en reposo: **no** se ve rojo. Sobrevolarlo: sí. Alcanzarlo con el
   tabulador: también.
2. Pulsar cualquier botón, enlace o campo: cambia visiblemente **mientras** se pulsa, no solo
   al sobrevolarlo.
3. Con **dos o más** presupuestos guardados, pulsar **Exportar todo (.zip)**: ese botón queda
   deshabilitado y **su propio rótulo** indica el avance («Preparando la copia… 3 de 12») hasta terminar.
   Ya no hay un contador en un párrafo aparte.
4. Recorrer toda la aplicación con el **tabulador**: todo lo enfocable muestra contorno visible
   y todas las funciones se alcanzan sin ratón.

## V5 · Los ceros y los estados vacíos (SC-007)

1. Con presupuestos vigentes y **ninguno caducado**, mirar el resumen: el «0» **no** se ve en
   ámbar.
2. Vaciar los datos (o abrir en una ventana privada) y mirar la portada: los tres recuentos a
   cero, sin color de estado, y la explicación del primer paso a la vista.

## V6 · Los iconos (SC-013)

1. Recorrer las cinco pantallas: **ningún icono aparece sin su rótulo de texto al lado**.
2. Repetir a **360 px** de ancho: sigue sin haber ningún icono suelto.
3. Contar las formas distintas: son **catorce**, las del inventario de
   [data-model.md](./data-model.md).

## V7 · Móvil y accesibilidad (SC-014, SC-015, SC-016, SC-017)

1. En un **móvil real**, o con el navegador a 360 px, recorrer las cinco pantallas: ninguna se
   desplaza en horizontal, y todo lo pulsable mide 44 px o más de alto.
2. En una ventana de **1440 px**, comprobar que ningún párrafo de texto corrido supera los ~68
   caracteres por línea. Las tablas y los campos **sí** pueden ser más anchos: es intencionado.
3. Pegar en un comprobador de contraste gratuito los pares de
   [contracts/sistema-visual.md](./contracts/sistema-visual.md) y confirmar que los números
   coinciden con los de la tabla, en **los dos temas**.
4. Activar **movimiento reducido** en el sistema y recorrer la aplicación: no queda ninguna
   transición ni aparición, y todo sigue siendo utilizable.

## V8 · Sin red y sin recursos ajenos (SC-018, SC-021)

1. Abrir la pestaña **Red** del navegador y recargar. Filtrar por fuentes: **cero** peticiones
   de tipografía. Filtrar por dominio: **cero** peticiones a terceros.
2. Navegar por la aplicación con la pestaña Red abierta: tras la carga inicial no hay ni una
   petición más.
3. `npm run build` y comprobar que el peso del paquete inicial no ha subido respecto de `main`.

## V9 · Intercambiabilidad entre ramas (SC-019)

> Solo se puede completar cuando exista una segunda rama terminada. Hasta entonces, basta con
> el paso 1.

1. Confirmar que las claves de almacenamiento y el formato guardado **no han cambiado** respecto
   de `main`: importar la copia `.json` del paso 0 y comprobar que todo vuelve intacto.
2. Con el presupuesto de ejemplo creado, `git checkout 005-direccion-terminal`, reconstruir y
   recargar: **el presupuesto sigue ahí**, con su número, su cliente y sus importes.
3. Volver a `004-direccion-despacho`: sigue ahí. Comprobar también el catálogo y el logo del
   perfil.

## V10 · Definición única y no regresión _(los dos únicos con búsqueda en archivos)_

1. **(archivo)** Buscar `#`, `rgb(` o `hsl(` en `src/estilos/base.css` y
   `src/estilos/pantallas.css`: **cero resultados**. En `src/pdf/*.ts`, el único resultado
   admitido es el mapa `RESERVA` de `temaPdf.ts` (SC-022).
2. **(archivo)** Confirmar que `src/pantallas/flujos.test.tsx` **no aparece** entre los archivos
   modificados de la rama. Si aparece, la feature se ha salido de su alcance.
3. `npm test` pasa entero, incluidas las pruebas de los importes de referencia
   (2.120,00 €, 2.280,00 € y 2.420,00 €). Si fallan, el cálculo está roto y esta feature no
   debería haberlo tocado.

---

## Resultado

| Historia                    | Comprobaciones | Se da por buena cuando                                                    |
| --------------------------- | -------------- | ------------------------------------------------------------------------- |
| 1 · El documento (P1)       | V1             | Los doce datos coinciden y el PDF se ve en serif                          |
| 2 · La jerarquía (P2)       | V2, V3, V5, V7 | Las cinco pantallas rediseñadas, sin azul y sin desplazamiento horizontal |
| 3 · Los estados (P3)        | V4             | Pulsado, foco, trabajo en curso y peligro solo al acercarse               |
| 4 · Intercambiabilidad (P4) | V9             | El mismo presupuesto aparece en las tres ramas                            |
| Transversal                 | V6, V8, V10    | Catorce iconos con rótulo, cero red y `flujos.test.tsx` intacto           |
