# Quickstart: validar la exportación en .zip

**Spec**: [spec.md](./spec.md) · **Plan**: [plan.md](./plan.md)

Guion de validación. Se recorre entero pulsando botones y descomprimiendo archivos: no hace
falta leer código, ni abrir la consola, ni mirar logs (Principio IV de la constitución).

Cada apartado indica qué criterio de éxito comprueba.

---

## Preparar

```bash
npm install          # trae fflate por primera vez
npm test             # todas las pruebas en verde antes de empezar
npm run dev          # http://localhost:5173
```

Las pruebas automáticas cubren los nombres de archivo y el contenido del zip. Lo que sigue
cubre lo que ninguna prueba en jsdom puede ver: que el PDF se abre y se lee bien.

---

## 1 · El camino feliz — SC-001, SC-002

Crea tres presupuestos con estos clientes exactos (el tercero es el importante):

| Número | Cliente |
|---|---|
| `2026-001` | `Estudio García` |
| `2026-002` | `Panadería Luis` |
| `2026-003` | `Diseño/Web S.L.` |

Rellena también tu perfil y sube un logo, para que el archivo de datos lleve algo dentro.

1. Ve a **Presupuestos** y pulsa **Exportar todo (.zip)**.
2. **Esperado**: se descarga **un** archivo llamado `presupuestospro-copia-AAAA-MM-DD.zip`,
   con la fecha de hoy. Ni dos archivos, ni uno por presupuesto.
3. Descomprímelo con doble clic.
4. **Esperado, exactamente cuatro archivos**:

   ```text
   2026-001 - Estudio García.pdf
   2026-002 - Panadería Luis.pdf
   2026-003 - Diseño-Web S.L.pdf
   presupuestospro-copia-AAAA-MM-DD.json
   ```

   Fíjate en tres cosas: la barra de `Diseño/Web` es ahora un guion, la «ñ» y la «í» de
   `Panadería` se ven bien —si aparece `Panader¡a`, el nombre no se marcó como UTF-8 y el
   contrato está roto— y no hay ninguna carpeta.

---

## 2 · Los PDF cuadran al céntimo — SC-003

Este es el criterio que no puede fallar.

1. En uno de los presupuestos, mete las dos líneas del ejemplo de referencia del producto:
   `1.500,00 €` y `500,00 €`, con IVA al 21 % y retención del 15 % para un cliente de tipo
   empresa.
2. Descarga su PDF desde la pantalla del presupuesto (`Presupuesto-2026-001.pdf`).
3. Exporta el zip y saca de dentro `2026-001 - Estudio García.pdf`.
4. Abre los dos, uno al lado del otro.
5. **Esperado**: mismo logo, mismos datos, misma tabla, mismo pie, y el desglose terminando
   en **base 2.000,00 € · IVA (21 %) 420,00 € · retención −300,00 € · total 2.120,00 €** en
   ambos. Lo único distinto entre los dos archivos debe ser su nombre.

> Si estos importes no cuadran, no sigas: el problema no está en la exportación sino en el
> cálculo, y hay pruebas automáticas que deberían haberlo detectado antes.

---

## 3 · Con cero presupuestos no se descarga nada — SC-004

1. Abre la aplicación en una ventana privada, o borra todos los presupuestos.
2. Pulsa **Exportar todo (.zip)**.
3. **Esperado**: un aviso en pantalla diciendo que todavía no hay presupuestos que exportar,
   y **ningún archivo** en la carpeta de descargas. Comprueba la carpeta: un zip vacío es el
   peor fallo posible de esta feature, porque el freelancer creería tener una copia.
4. Crea un presupuesto y vuelve a pulsar: ahora sí debe descargar.

---

## 4 · El nombre conflictivo se abre en cualquier sistema — SC-005

Con el zip del apartado 1, y si tienes acceso a más de un sistema:

- **Windows**: clic derecho → Extraer todo. No debe dar error ni crear una carpeta `Diseño`.
- **macOS**: doble clic en Finder.
- **Linux**: `unzip presupuestospro-copia-*.zip`.

**Esperado**: en los tres, los cuatro archivos sueltos, con sus tildes intactas.

---

## 5 · El contador se mueve de verdad — SC-006

Necesitas volumen. Duplica un presupuesto hasta tener unos 50 (el botón **Duplicar** de cada
fila lo hace rápido).

1. Pulsa **Exportar todo (.zip)** y **no apartes la vista de la pantalla**.
2. **Esperado**:
   - Aparece `Preparando la copia… N de 50` y **el número N va subiendo**. Si se queda
     clavado en `1 de 50` y de repente termina, el hilo principal no se está cediendo: es
     exactamente el fallo que anticipa la decisión [D4](./research.md), y el criterio está
     suspenso aunque el zip salga bien.
   - El botón está deshabilitado: haz clic encima varias veces y comprueba que no se lanza
     una segunda descarga.
   - Todo termina en menos de 30 segundos.
3. Al acabar, descomprime y cuenta: 50 PDF + 1 JSON.

---

## 6 · Exportar no cambia nada — SC-007

1. Antes de exportar, apunta cuántos presupuestos tienes, sus números y el total del primero.
2. Exporta.
3. **Esperado**: la lista muestra los mismos presupuestos, los mismos números y los mismos
   importes. No aparece uno nuevo, no cambia ninguna fecha.
4. Recarga la página (F5) y vuelve a mirar: sigue todo igual. Si algo hubiera escrito en
   `localStorage`, se notaría aquí.

---

## 7 · El archivo de datos sirve para restaurar — FR-013a

Comprueba que la copia es de verdad un seguro de vida y no un adorno:

1. Saca del zip el archivo `presupuestospro-copia-AAAA-MM-DD.json`.
2. Pulsa **Importar copia** en la lista de presupuestos y elige ese archivo.
3. **Esperado**: se acepta sin errores y tus datos siguen ahí — perfil, logo, catálogo y
   presupuestos. El archivo sacado del zip se comporta igual que uno descargado suelto.

> Restaurar no es alcance de esta spec: aquí solo comprobamos que el archivo que escribimos
> es válido para la importación que **ya existe**.

---

## 8 · Un presupuesto sin cliente no se queda fuera — FR-018

1. Crea un presupuesto y deja el nombre del cliente en blanco.
2. Exporta.
3. **Esperado**: dentro del zip hay un `{número} - Sin cliente todavía.pdf`. Ese presupuesto
   entra en la copia como cualquier otro.

---

## 9 · Comprobaciones de proyecto

```bash
npm test             # incluye nombresArchivo.test.ts y exportarZip.test.ts
npm run lint
npm run build
```

En la salida de `npm run build`, comprueba que **`fflate` aparece como fragmento aparte** y
no dentro del paquete inicial. Si se hubiera colado en el paquete principal, la importación
dinámica no está funcionando y el presupuesto de 150 KB comprimidos peligra.

---

## Resumen de cobertura

| Criterio | Apartado |
|---|---|
| SC-001 · un solo zip con la fecha | 1 |
| SC-002 · cuatro archivos exactos | 1 |
| SC-003 · cuadre al céntimo (2.120,00 €) | 2 |
| SC-004 · cero presupuestos, cero descargas | 3 |
| SC-005 · nombre saneado en tres sistemas | 4 |
| SC-006 · contador avanzando, menos de 30 s | 5 |
| SC-007 · la app queda igual | 6 |
| SC-008 · un no técnico lo hace solo | 1 (cronometra a alguien ajeno al proyecto) |
