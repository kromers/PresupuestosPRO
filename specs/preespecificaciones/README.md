# Pre-especificaciones · Tres direcciones visuales para PresupuestosPro

Tres respuestas **mutuamente excluyentes** al mismo encargo: sustituir el sistema visual de la
[spec 002](../002-index-y-rediseno-visual/) por uno con voz propia, sin tocar ni una función,
ni un cálculo, ni un dato guardado, ni el contenido informativo del PDF.

Cada documento es la **entrada para `/speckit.specify`**: se pega tal cual como descripción de
la feature. No son specs.

| Nº | Dirección | Documento | Rama prevista | Referencias | En una frase |
|----|-----------|-----------|---------------|-------------|--------------|
| 004 | A · **Despacho** | [004-direccion-despacho.md](./004-direccion-despacho.md) | `004-direccion-despacho` | Mercury, HEY | Serif editorial sobre papel crema y verde botella: parece un documento con peso jurídico |
| 005 | B · **Terminal** | [005-direccion-terminal.md](./005-direccion-terminal.md) | `005-direccion-terminal` | Linear, Raycast | Oscuro nativo, monoespaciada para los datos y lista densa: parece un sistema, no un Excel |
| 006 | C · **Rotulación** | [006-direccion-rotulacion.md](./006-direccion-rotulacion.md) | `006-direccion-rotulacion` | Stripe, Notion Calendar | Claro, mucho aire, un acento violeta y elevación real: el registro visual de un SaaS de 2026 |

## Cómo se comparan

| | A · Despacho | B · Terminal | C · Rotulación |
|---|---|---|---|
| Tema principal | Claro cálido | **Oscuro** | Claro frío |
| Familias | Serif + sans | Mono + sans | Una sola sans |
| Escala de texto | 32/22/18/16/14 | 28/20/18/16/13 | 36/24/20/16/13 |
| Colores por tema | 12 | **13** | 12 |
| Marca | Verde botella `#1F4A3A` | Azul eléctrico `#5B8CFF` | Violeta `#6541F2` |
| Densidad | Baja | **Alta** | Baja |
| Ancho máximo | 880 px | 1120 px (lista y editor) | 960 px |
| Radio | 6 / 3 px | 6 / 4 px, filas sin radio | 12 px / píldora |
| Fuente del PDF | `times` + `helvetica` | `courier` + `helvetica` | `helvetica` |
| Requisitos de la 002 que enmienda | 3 | **6** | 3 |
| Riesgo principal | Parece poco actual, a propósito | Descarta al usuario no técnico | Se parece a todo lo demás |
| A quién favorece | Consultor, formador, abogado | Desarrollador, perfil técnico | Diseñador, fotógrafo, agencia |

Los tres documentos comparten, palabra por palabra: el mismo objetivo, el mismo diagnóstico de
siete puntos, la misma restricción rectora, los mismos invariantes y el mismo núcleo de
criterios de aceptación. **Lo único que cambia es la dirección visual y lo que se deriva de
ella**, que es exactamente lo que se quiere poner a comparar.

## Flujo previsto

Las tres ramas se parten de `main`, que ya tiene estos cuatro archivos, de modo que desde
cualquiera de ellas se pueden consultar los tres documentos.

```bash
# Por cada dirección, partiendo siempre de main:
git checkout main
git checkout -b 004-direccion-despacho
# → /speckit.specify con el contenido de 004-direccion-despacho.md
# → /speckit.plan → /speckit.tasks → /speckit.implement
# → npm run dev y mirarla

# Y para compararlas después:
git checkout 004-direccion-despacho   # npm run dev
git checkout 005-direccion-terminal   # npm run dev
git checkout 006-direccion-rotulacion # npm run dev
```

Al elegir, **solo una se fusiona** en `main` con `--no-ff`. Las otras dos se conservan sin
borrar, igual que la rama de la spec 003, y su documento queda aquí como registro de la opción
descartada y de por qué.

## Lo que las tres dan por sentado

- **Restricción rectora**: si un cambio altera un importe, un número de presupuesto, un dato
  guardado o el conjunto de datos del PDF, queda fuera. Las tres son capa de presentación.
- **`src/pantallas/flujos.test.tsx` pasa sin modificarse** en las tres. Es la prueba de que ha
  sido un cambio de presentación y nada más.
- **Cero dependencias nuevas, cero archivos de tipografía, cero recursos externos** y el
  presupuesto de 150 KB comprimidos intacto.
- **Accesibilidad AA, 44 px de zona pulsable, 360 px sin desplazamiento horizontal y los dos
  únicos puntos de corte** siguen siendo obligatorios: ninguna dirección los negocia.
- La numeración 004/005/006 es correlativa por comodidad con la herramienta, **no** implica que
  se vayan a implementar las tres.
