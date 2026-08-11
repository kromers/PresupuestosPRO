# Contrato: documento PDF del presupuesto

**Requisitos que cubre**: FR-024, FR-025, FR-026, FR-027, FR-033, FR-034 | **Escenarios**: Historia de usuario 2 de la [spec](../spec.md)

Este PDF es lo único del producto que ve el cliente final. Es la cara del freelancer, así que su contenido y su orden son un contrato, no una sugerencia de maquetación.

## Formato del archivo

| Aspecto | Valor |
|---|---|
| Tamaño de página | A4 vertical (210 × 297 mm) |
| Márgenes | 18 mm por los cuatro lados |
| Fuente | Helvetica (estándar de PDF), tamaños 9–20 pt |
| Idioma | Español de España, rótulos fijos |
| Nombre del archivo | `Presupuesto-AAAA-NNN.pdf` (p. ej. `Presupuesto-2026-001.pdf`) |
| Páginas | Las que hagan falta; la tabla continúa con su cabecera repetida |

## Estructura, de arriba abajo

### 1. Cabecera

- **Logo** del freelancer arriba a la izquierda, altura máxima 20 mm, proporción respetada. Si no hay logo, el bloque se omite y el resto sube: no queda hueco (FR-024, caso límite "sin logo").
- **"PRESUPUESTO"** y debajo el **número** `AAAA-NNN`, alineados a la derecha.

### 2. Bloque de las dos partes

Dos columnas a la misma altura:

| Izquierda — quién emite | Derecha — para quién |
|---|---|
| Nombre del freelancer | Rótulo "Para:" |
| NIF | Nombre del cliente |
| Dirección (si la hay) | NIF (si lo hay) |
| Teléfono (si lo hay) | Dirección (si la hay) |
| Email (si lo hay) | |

**Regla**: los campos opcionales vacíos no se imprimen ni dejan línea en blanco. Nombre y NIF del freelancer están garantizados porque sin ellos no se llega a generar el PDF (FR-027).

### 3. Fechas

Una línea con ambas, en formato `DD/MM/AAAA`:

> Fecha de emisión: 05/08/2026 · Válido hasta: 04/09/2026

Se imprime la **fecha concreta de caducidad**, nunca el texto "30 días" (SUP4).

### 4. Tabla de líneas

| Columna | Alineación | Contenido |
|---|---|---|
| Descripción | Izquierda | Texto de la línea; ajusta a varias líneas si es largo |
| Cantidad | Derecha | Número en formato español (`1`, `1,5`) |
| Precio unitario | Derecha | `1.500,00 €` |
| Importe | Derecha | `1.500,00 €` |

Si la tabla no cabe en una página, continúa en la siguiente **repitiendo la fila de cabecera**.

### 5. Bloque de totales

Alineado a la derecha, en este orden exacto:

```text
Base imponible          2.000,00 €
IVA (21 %)                420,00 €
Retención IRPF (−15 %)   −300,00 €     ← solo si se aplica
─────────────────────────────────
TOTAL A PAGAR           2.120,00 €     ← destacado
```

Reglas de este bloque:

- La línea de **retención solo aparece cuando la retención se aplica de verdad** (FR-025). Cliente particular o retención desactivada ⇒ la línea no existe, no se imprime a cero.
- El porcentaje va **dentro del rótulo**, para que el cliente entienda de dónde sale la cifra.
- Cuando el tipo de IVA es **0 %**, la línea de IVA muestra `IVA (0 %) 0,00 €` y justo debajo del bloque aparece el texto fijo **"Operación exenta de IVA"** (FR-026). No hay campo libre de motivo.
- El TOTAL se destaca tipográficamente: es el número que el cliente busca.

### 6. Pie

Numeración `Página X de Y` centrada, en cuerpo pequeño. Nada más: sin condiciones de pago, sin notas al pie, sin marca de la aplicación (fuera de alcance en v0).

## Formatos, sin excepciones

| Dato | Formato | Ejemplo |
|---|---|---|
| Importes | `Intl.NumberFormat('es-ES')`, siempre con 2 decimales y `€` | `1.234,56 €` |
| Importes negativos | Signo menos delante | `−300,00 €` |
| Cantidades | Español, sin decimales innecesarios | `1`, `1,5` |
| Fechas | `DD/MM/AAAA` | `04/09/2026` |
| Porcentajes | Número, espacio, `%` | `21 %` |

## Precondiciones

El PDF **no se genera** si falta cualquiera de estos datos, y se avisa nombrando el que falta (FR-027):

1. Nombre del freelancer
2. NIF del freelancer
3. Nombre del cliente
4. NIF del cliente, si es empresa/autónomo
5. Al menos una línea

## Comprobación de caracteres (tarea de implementación)

Las fuentes estándar de PDF usan codificación WinAnsi, que cubre `€`, vocales acentuadas y `ñ`. La primera tarea que genere un PDF debe verificar a ojo que se imprimen bien **"Diseño"**, **"2.120,00 €"** y **"Operación exenta de IVA"**. Si algún carácter apareciera mal, la solución documentada es incrustar una fuente Unicode, asumiendo el aumento de tamaño del archivo.
