# Contrato: contenido del archivo .zip

**Spec**: [spec.md](../spec.md) · **Requisitos cubiertos**: FR-009 a FR-019, FR-022a

Este es el contrato que ve el freelancer: lo que encuentra al descomprimir. También es el
contrato que tendrá que leer la futura funcionalidad de importar, así que cambiarlo más
adelante no es gratis.

---

## Forma del paquete

```text
presupuestospro-copia-2026-03-15.zip
├── 2026-001 - Estudio García.pdf
├── 2026-002 - Panadería Luis.pdf
├── 2026-003 - Diseño-Web S.L.pdf
└── presupuestospro-copia-2026-03-15.json
```

**Estructura plana, sin carpetas.** Ninguna entrada del zip contiene `/` ni `\` en su
nombre (FR-014, FR-017). Al descomprimir con doble clic, los archivos aparecen directamente.

**Nada más.** El zip no lleva `README`, ni manifiesto, ni carpeta de metadatos, ni informe de
errores: con `N` presupuestos exportados correctamente hay exactamente `N + 1` entradas.

---

## Las entradas

| Entrada | Cuántas | Nombre | Compresión |
|---|---|---|---|
| PDF de presupuesto | Una por presupuesto exportado con éxito | `{número} - {cliente saneado}.pdf` | Ninguna (STORE) |
| Archivo de datos | Exactamente una, siempre | `presupuestospro-copia-{AAAA-MM-DD}.json` | Deflate |

La elección de compresión está justificada en [D3](../research.md): los PDF ya vienen
comprimidos y volver a comprimirlos gasta el presupuesto de 30 segundos de SC-006.

### Codificación de los nombres

Los nombres van en **UTF-8 con el bit 11 de banderas activado**. No es un detalle interno:
sin él, `2026-002 - Panadería Luis.pdf` se descomprime en Windows como `Panader¡a`, y en
este producto los nombres con «ñ» y tildes son la norma, no la excepción.

---

## El PDF de cada presupuesto

Byte a byte el mismo documento que la aplicación descarga desde la pantalla del presupuesto
(FR-011). No es una copia parecida ni una variante simplificada: **procede de la misma
función constructora**, según la decisión [D2](../research.md).

Su contenido y sus rótulos siguen siendo los del
[contrato de la spec 001](../../001-generador-presupuestos/contracts/pdf-document.md) con la
maquetación de la
[spec 002](../../002-index-y-rediseno-visual/contracts/pdf-maquetacion.md). Esta feature
**no aporta ni una palabra nueva** al documento (FR-002).

El único punto donde el PDF del zip y el descargado desde la app difieren es el **nombre del
archivo**, y a propósito:

| Dónde | Nombre |
|---|---|
| Descarga individual desde la app (ya existente, no se toca) | `Presupuesto-2026-001.pdf` |
| Dentro del zip | `2026-001 - Estudio García.pdf` |

Dentro del zip conviene el nombre del cliente, porque el freelancer va a mirar cuarenta
archivos seguidos y busca por cliente, no por número.

---

## El archivo de datos

Idéntico —mismo nombre y mismo contenido— al que produce hoy el botón «Exportar copia de
seguridad» (FR-013a). Su formato es `ArchivoCopia`, definido en
[src/almacen/copia.ts](../../../src/almacen/copia.ts):

```json
{
  "formato": "presupuestospro-copia",
  "version": 1,
  "exportadoEl": "2026-03-15",
  "datos": { "perfil": {}, "catalogo": [], "presupuestos": [], "contadores": {} },
  "logo": "data:image/png;base64,..."
}
```

**Garantías**:

- Pasa `validarCopia()` sin modificación alguna.
- Un archivo extraído del zip es indistinguible de uno descargado suelto: se puede arrastrar
  a «Importar copia» y funciona.
- Contiene **todos** los presupuestos, incluidos aquellos cuyo PDF haya fallado (FR-022a).
  Por eso un PDF ausente nunca significa un dato perdido.
- `exportadoEl` lleva la misma fecha que aparece en los dos nombres de archivo.

---

## Cuándo NO se produce un zip

| Situación | Resultado |
|---|---|
| Cero presupuestos | Aviso en pantalla, ninguna descarga (FR-021). No existe el zip de cero PDF |
| Falla el PDF de algún presupuesto | El zip **sí** se descarga, con el resto de PDF y el JSON completo, más un aviso que nombra los números que faltan (FR-022, FR-022b) |
| Fallo total del empaquetado | Ninguna descarga y un mensaje en español sin jerga; la aplicación queda como estaba (FR-022c) |
