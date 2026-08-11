# Fase 1 — Modelo de datos

**Feature**: PresupuestosPro v0 | **Fecha**: 2026-08-05 | **Plan**: [plan.md](./plan.md) | **Spec**: [spec.md](./spec.md)

Todo lo que la aplicación guarda cabe en **un único objeto** que se lee al arrancar y se escribe al cambiar. No hay base de datos, tablas ni relaciones: hay un documento JSON en el navegador.

## Convenciones que aplican a todo el modelo

| Convención | Regla |
|---|---|
| **Dinero** | Siempre **céntimos enteros** (`2000000` = 20.000,00 €). Nunca decimales. Se convierte a euros solo al mostrar o imprimir. |
| **Redondeo** | A la mitad hacia arriba, 2 decimales. Se redondea el importe de **cada línea** y después se suman (SUP1). Como todos los valores son ≥ 0, equivale a `Math.round`. |
| **Fechas** | Se guardan como `AAAA-MM-DD` (texto ordenable). Se muestran como `DD/MM/AAAA`. |
| **Identificadores** | Cadena generada por `dominio/id.ts`. Interno: nunca se enseña al usuario. Usa `crypto.randomUUID()` cuando está disponible y **una reserva propia cuando no lo está**: esa función solo existe en contextos seguros (HTTPS o `localhost`), y el servidor de desarrollo servido a la red local para probar en el móvil va por HTTP plano. Sin la reserva, crear un presupuesto desde el teléfono falla. |
| **Campos de texto** | Se recortan los espacios sobrantes antes de guardar y de validar. |

---

## Estado completo de la aplicación

```text
EstadoApp
├── perfil: Perfil
├── catalogo: Servicio[]
├── presupuestos: Presupuesto[]
└── contadores: { [año: string]: number }   // último número consumido en ese año
```

Se guarda en `localStorage` bajo la clave `presupuestospro.v1.datos`. El logo viaja aparte, en `presupuestospro.v1.logo`, para no reescribir la imagen en cada pulsación de tecla.

---

## Perfil

El freelancer que emite. Único en la aplicación.

| Campo | Tipo | Obligatorio | Reglas |
|---|---|---|---|
| `nombre` | texto | Para emitir el PDF | No vacío (FR-001a, FR-027) |
| `nif` | texto | Para emitir el PDF | No vacío. No se valida el formato del NIF: la spec no lo pide y un falso rechazo bloquearía al usuario |
| `email` | texto | No | Libre |
| `telefono` | texto | No | Libre |
| `direccion` | texto multilínea | No | Libre |
| `logo` | imagen en texto (data URL) o vacío | No | Máx. 600 px de ancho tras reescalado; máx. 500 KB ya reescalado (D10) |
| `irpfAplica` | sí/no | Sí | Valor inicial: no |
| `irpfTipo` | `15` o `7` | Sí | Valor inicial: `15`. Solo tiene efecto si `irpfAplica` es sí |

`irpfAplica` e `irpfTipo` son **valores por defecto que hereda cada presupuesto nuevo** (FR-015). Cambiarlos no altera presupuestos ya creados.

---

## Servicio (catálogo)

Plantilla para crear líneas rápidamente.

| Campo | Tipo | Obligatorio | Reglas |
|---|---|---|---|
| `id` | identificador | Sí | Interno |
| `nombre` | texto | Sí | No vacío |
| `precioCents` | entero | Sí | ≥ 0 |

**Regla clave (FR-006)**: al añadir una línea desde el catálogo se **copian** nombre y precio a la línea. La línea no guarda ninguna referencia al servicio. Por eso editar o borrar un servicio no puede alterar ningún presupuesto existente: no hay hilo que cortar.

---

## Presupuesto

El documento que se emite.

| Campo | Tipo | Obligatorio | Reglas |
|---|---|---|---|
| `id` | identificador | Sí | Interno |
| `numero` | texto `AAAA-NNN` | Sí | Asignado al crear. Nunca cambia, ni al editar ni al regenerar el PDF (FR-032) |
| `fechaEmision` | `AAAA-MM-DD` | Sí | Fecha de creación. No editable en v0 |
| `cliente` | Cliente | Sí | Ver abajo |
| `lineas` | Linea[] | Sí | Puede estar vacío mientras se edita; impide descargar el PDF |
| `tipoIva` | `21` \| `10` \| `4` \| `0` | Sí | Valor inicial `21` (FR-013). Único para todo el presupuesto |
| `irpfAplica` | sí/no | Sí | Heredado del perfil al crear; editable aquí sin tocar el perfil |
| `irpfTipo` | `15` o `7` | Sí | Heredado del perfil al crear |

**Sin estados** (FR-032): no existe campo `estado`. Un presupuesto es siempre editable y su PDF se puede regenerar cuantas veces haga falta.

`fechaCaducidad` **no se guarda**: se calcula siempre como `fechaEmision + 30 días naturales` (FR-023). Guardar un dato derivado solo abre la puerta a que se desincronice.

### Cliente (dentro del presupuesto, no es una entidad aparte)

| Campo | Tipo | Obligatorio | Reglas |
|---|---|---|---|
| `nombre` | texto | Sí, siempre | No vacío (FR-007a) |
| `tipo` | `empresa` \| `particular` | Sí | Determina si se aplica IRPF (FR-016) |
| `nif` | texto | Solo si `tipo` es `empresa` | Obligatorio para descargar el PDF cuando es empresa/autónomo |
| `direccion` | texto multilínea | No | En el PDF aparece solo si está rellena |

No hay lista de clientes (FR-008). Las **sugerencias de autocompletado** (FR-009) se calculan al vuelo recorriendo los presupuestos existentes y quedándose con el más reciente de cada nombre distinto. No se guarda ninguna estructura adicional para esto.

### Linea

| Campo | Tipo | Obligatorio | Reglas |
|---|---|---|---|
| `id` | identificador | Sí | Interno |
| `descripcion` | texto | Sí | No vacío (FR-012) |
| `cantidad` | número | Sí | > 0. Admite hasta 2 decimales (p. ej. 1,5 horas) |
| `precioUnitarioCents` | entero | Sí | ≥ 0. Sin importes negativos: en v0 no hay descuentos |

`importeCents` **no se guarda**: se calcula como `redondear(cantidad × precioUnitarioCents)`.

---

## Contadores de numeración

```text
contadores: { "2026": 14, "2027": 3 }
```

Al crear (o duplicar) un presupuesto:

1. `año` = año natural de hoy.
2. `siguiente` = `(contadores[año] ?? 0) + 1`.
3. `numero` = `año` + "-" + `siguiente` con tres dígitos (`2026-001`).
4. Se guarda `contadores[año] = siguiente`.

Consecuencias buscadas:

- **Reinicio anual automático** (FR-021): un año sin entrada empieza en 1.
- **Sin reutilización** (FR-022): eliminar un presupuesto **no** toca los contadores, así que su número queda como hueco permanente. El contador es la fuente de verdad, no la lista de presupuestos.
- **Duplicar consume número nuevo** (FR-031), con la fecha de emisión del día.

---

## Reglas de cálculo (`dominio/calculo.ts`)

Todo en céntimos enteros, en este orden exacto:

```text
importeLinea      = redondearMitadArriba(cantidad × precioUnitarioCents)
baseImponibleCents = suma de los importes de todas las líneas
ivaCents           = redondearMitadArriba(baseImponibleCents × tipoIva / 100)

aplicaIrpf         = presupuesto.irpfAplica  Y  cliente.tipo = "empresa"
irpfCents          = aplicaIrpf ? redondearMitadArriba(base × irpfTipo / 100) : 0

totalCents         = baseImponibleCents + ivaCents − irpfCents
```

`aplicaIrpf` es la traducción literal de FR-016 y del caso límite CL3: **manda el tipo de cliente**. Aunque el presupuesto tenga la retención activada, si el cliente es particular el resultado es 0. Por eso la condición vive en el cálculo y no en la interfaz: no se puede saltar.

### Verificación con el ejemplo de referencia de la spec

| Concepto | Céntimos | Mostrado |
|---|---|---|
| Diseño de página web (1 × 150000) | 150000 | 1.500,00 € |
| Sesión de fotos (1 × 50000) | 50000 | 500,00 € |
| **Base imponible** | **200000** | **2.000,00 €** |
| IVA 21 % | 42000 | 420,00 € |
| IRPF 15 % (cliente empresa) | 30000 | −300,00 € |
| **Total** | **212000** | **2.120,00 €** ✅ |

Variantes: con IRPF al 7 % → `200000 + 42000 − 14000 = 228000` = **2.280,00 €** ✅. Cliente particular (sin IRPF) → `200000 + 42000 = 242000` = **2.420,00 €** ✅.

Estas tres comprobaciones son pruebas automáticas en `dominio/calculo.test.ts`.

---

## Reglas de validación (`dominio/validacion.ts`)

Una única función devuelve la lista de lo que falta para poder descargar el PDF (FR-027). La interfaz muestra esa lista; no decide nada por su cuenta.

| Comprobación | Mensaje al usuario |
|---|---|
| Perfil sin nombre | "Falta tu nombre en el perfil" |
| Perfil sin NIF | "Falta tu NIF en el perfil" |
| Cliente sin nombre | "Falta el nombre del cliente" |
| Cliente empresa/autónomo sin NIF | "Falta el NIF del cliente" |
| Presupuesto sin líneas | "Añade al menos una línea al presupuesto" |

Validación de una línea al añadirla o editarla (FR-012): descripción no vacía, cantidad > 0, precio ≥ 0. Una línea inválida no se acepta y se explica el motivo.

---

## Qué NO existe en este modelo

Se hace explícito para evitar que reaparezca por inercia durante la implementación (Principio III):

- Sin usuarios, contraseñas, sesiones ni permisos.
- Sin entidad Cliente independiente ni su almacenamiento.
- Sin estados del presupuesto ni historial de versiones.
- Sin descuentos, ni por línea ni globales.
- Sin IVA por línea: el tipo es único por presupuesto.
- Sin campo de motivo de exención: el texto del PDF es fijo (FR-026).
- Sin condiciones de pago, notas al pie ni textos personalizables.
- Sin marcas de tiempo de creación/modificación, identificadores de dispositivo ni telemetría.
