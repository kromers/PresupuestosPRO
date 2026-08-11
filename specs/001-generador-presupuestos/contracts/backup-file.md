# Contrato: archivo de copia de seguridad

**Requisitos que cubre**: FR-035, FR-036, FR-037, FR-038 | **Esquema validable**: [backup-schema.json](./backup-schema.json)

Este archivo es el único formato que la aplicación produce y vuelve a leer. Es un contrato con el propio usuario a lo largo del tiempo: una copia hecha hoy debe poder restaurarse dentro de dos años.

## Identidad del archivo

| Aspecto | Valor |
|---|---|
| Extensión | `.json` |
| Tipo | `application/json`, codificación UTF-8 |
| Nombre al descargar | `presupuestospro-copia-AAAA-MM-DD.json` (fecha de la exportación) |
| Versión actual | `1` |

## Estructura

```json
{
  "formato": "presupuestospro-copia",
  "version": 1,
  "exportadoEl": "2026-08-05",
  "datos": {
    "perfil": {
      "nombre": "Ana Ruiz",
      "nif": "12345678Z",
      "email": "ana@ejemplo.es",
      "telefono": "600 000 000",
      "direccion": "Calle Mayor 1\n28001 Madrid",
      "irpfAplica": true,
      "irpfTipo": 15
    },
    "catalogo": [
      { "id": "…", "nombre": "Diseño de página web", "precioCents": 150000 }
    ],
    "presupuestos": [
      {
        "id": "…",
        "numero": "2026-001",
        "fechaEmision": "2026-08-05",
        "cliente": {
          "nombre": "Estudio Norte S.L.",
          "tipo": "empresa",
          "nif": "B12345678",
          "direccion": "Av. del Puerto 4\n46021 Valencia"
        },
        "lineas": [
          { "id": "…", "descripcion": "Diseño de página web", "cantidad": 1, "precioUnitarioCents": 150000 }
        ],
        "tipoIva": 21,
        "irpfAplica": true,
        "irpfTipo": 15
      }
    ],
    "contadores": { "2026": 1 }
  },
  "logo": "data:image/png;base64,…"
}
```

## Reglas de exportación

1. Una sola acción produce el archivo completo: perfil, catálogo, todos los presupuestos, los contadores y el logo (FR-035).
2. El logo viaja en la clave `logo` de primer nivel, no dentro del perfil, reflejando cómo se guarda en el navegador. Si no hay logo, la clave se omite o va vacía.
3. `exportadoEl` es informativo: sirve para que el usuario reconozca la copia, no para ninguna lógica.
4. El archivo **no contiene** identificadores de dispositivo, de navegador ni ninguna marca de seguimiento (Principio V).

## Reglas de importación

Se aplican en este orden y la primera que falla detiene el proceso **sin tocar nada** de lo que el usuario ya tiene (FR-037):

| Comprobación | Si falla, mensaje |
|---|---|
| El archivo es JSON válido | "Este archivo no se puede leer. ¿Seguro que es una copia de PresupuestosPro?" |
| `formato` = `"presupuestospro-copia"` | "Este archivo no es una copia de PresupuestosPro." |
| `version` es un número conocido (hoy, `1`) | "Esta copia se hizo con una versión más reciente de la aplicación." |
| `datos` contiene perfil, catálogo, presupuestos y contadores | "Esta copia está incompleta y no se puede restaurar." |

Superadas las comprobaciones y **antes de escribir nada**, se pide confirmación explícita advirtiendo de que la copia reemplazará los datos actuales (FR-038). Si el usuario confirma, la importación es un reemplazo completo: no se fusiona con lo existente. Fusionar obligaría a resolver conflictos de numeración, que es exactamente la clase de complejidad que el Principio I manda evitar.

## Garantía de ida y vuelta

Exportar e importar en una aplicación vacía debe dejarla **idéntica**, incluido el contador de numeración: si antes de exportar el siguiente presupuesto iba a ser el `2026-015`, después de importar tiene que seguir siendo el `2026-015` (SC-010). Esto se cubre con una prueba automática en `almacen/copia.test.ts`.

## Compatibilidad futura

`version` existe para que una versión posterior de la aplicación pueda leer copias antiguas convirtiéndolas al vuelo. Regla para el futuro: **nunca reutilizar un número de versión con una estructura distinta**. En v0 no hay ninguna conversión que implementar.
