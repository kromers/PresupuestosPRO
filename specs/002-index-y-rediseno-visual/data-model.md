# Fase 1 — Modelo de datos

**Feature**: [002-index-y-rediseno-visual](./spec.md) · **Fecha**: 2026-08-07

## Lo importante primero: nada cambia

El modelo de datos de esta feature es, literalmente, **el de la spec 001 sin una sola modificación**. Ver [data-model.md de la spec 001](../001-generador-presupuestos/data-model.md), que sigue siendo la referencia vigente.

| Elemento | Estado |
|---|---|
| `Perfil`, `Servicio`, `Cliente`, `Linea`, `Presupuesto`, `EstadoApp` | Sin cambios. Ni un campo añadido, quitado ni renombrado |
| Claves de `localStorage` (`presupuestospro.v1.datos`, `presupuestospro.v1.logo`) | Sin cambios |
| Formato del archivo de copia de seguridad | Sin cambios. Una copia exportada antes de esta feature se importa después sin pérdidas (FR-002) |
| Reglas de cálculo, redondeo, numeración y validación | Sin cambios (FR-001, FR-004) |

**Comprobación mecánica**: si el diff de la implementación toca cualquier archivo bajo `src/dominio/` o `src/almacen/`, la feature se ha salido de su alcance. Sus pruebas deben pasar **sin retocarse**.

## La única incorporación: una derivación de vista

No es una entidad de datos. Es una función pura que mira presupuestos ya guardados y devuelve algo que no se almacena en ningún sitio.

### Situación de un presupuesto

**Dónde vive**: `src/componentes/situacion.ts` (nunca en `src/dominio/` — ver [D2 en research.md](./research.md)).

| Aspecto | Definición |
|---|---|
| Valores posibles | `'vigente'` \| `'caducado'` |
| Entrada | Un `Presupuesto` ya guardado y la fecha de hoy |
| Regla | **Vigente** si su fecha de caducidad es igual o posterior a la de hoy; **caducado** en caso contrario |
| Fecha de caducidad | La que ya calcula `dominio/fechas.ts` — emisión + 30 días naturales. No se recalcula aquí |
| Comparación | Directa entre cadenas `AAAA-MM-DD`, que se ordenan igual que las fechas que representan |
| Persistencia | **Ninguna.** No se guarda, no se exporta, no aparece en la copia de seguridad |
| Quién la fija | Nadie. Se recalcula sola con el paso del tiempo; el freelancer no puede cambiarla |

**Reglas de validación**: ninguna. Es una derivación total —todo presupuesto tiene exactamente una situación— y no puede fallar ni quedar indefinida.

**Transiciones de estado**: una sola, y la provoca el calendario, no el usuario:

```text
vigente ──(pasa el día de caducidad)──► caducado
```

No hay camino de vuelta salvo editando la fecha de emisión, cosa que la spec 001 no permite. La transición **no cambia lo que el freelancer puede hacer**: un presupuesto caducado sigue siendo editable, duplicable y descargable (FR-026c).

**Textos visibles** (español de España, FR-029): `Vigente` y `Caducado`.

### Resumen de actividad

**Dónde vive**: mismo archivo, misma naturaleza. Recuentos calculados en el momento sobre la lista de presupuestos.

| Recuento | Definición |
|---|---|
| Total | Número de presupuestos guardados |
| Vigentes | Cuántos tienen situación `vigente` |
| Caducados | Cuántos tienen situación `caducado` |

**Invariante comprobable**: vigentes + caducados = total, siempre (SC-003). Con cero presupuestos, los tres valen cero y la página de inicio muestra su mensaje de primeros pasos (FR-010).

Al derivarse de la misma lista que pinta la pantalla de presupuestos, **no puede desincronizarse**: no hay dos fuentes que puedan discrepar.

## Entidades de presentación, sin datos detrás

Se documentan porque el implementador las va a crear, pero ninguna guarda nada.

| Elemento | Qué es | Dónde |
|---|---|---|
| **Sistema visual** | Variables CSS de color, tipografía, espaciado y radios. Único lugar del proyecto donde aparece un valor de color | `src/estilos/tema.css` — contrato en [contracts/sistema-visual.md](./contracts/sistema-visual.md) |
| **Tema del PDF** | Traducción de las variables `--pdf-*` a las tripletas RGB que jsPDF entiende | `src/pdf/temaPdf.ts` |
| **Distintivo de situación** | La etiqueta que muestra «Vigente» o «Caducado», con color **y** texto (FR-026, SC-011) | `src/componentes/DistintivoSituacion.tsx` |
