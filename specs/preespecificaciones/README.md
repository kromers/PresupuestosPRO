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
| Familias | Serif + sans, del sistema | Mono + sans, del sistema | Una sola sans, **Inter incrustada** |
| Escala de texto | 32/22/18/16/14 | 28/20/18/16/13 | 36/24/20/16/13 |
| Colores por tema | 12 | **13** | 12 |
| Marca | Verde botella `#1F4A3A` | Azul eléctrico `#5B8CFF` | Violeta `#6541F2` |
| Densidad | Baja | **Alta** | Baja |
| Ancho máximo | 880 px | 1120 px | 960 px |
| Radio | 6 / 3 px | 6 / 4 px, filas sin radio | 12 px / píldora |
| Iconos | Trazo fino 1,25 px, remates rectos | Geométrico 1,5 px, esquinas vivas | Redondeado 1,75 px |
| Fuente del PDF | `times` + `helvetica` | `courier` + `helvetica` | `helvetica` |
| Requisitos de la 002 que enmienda | 3 | **6** | 4 |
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

## Cómo se elige la ganadora

Decidido el 2026-08-19, **antes** de ver ninguna de las tres, para que la elección no la
decida cuál se mire en mejor momento.

1. **Un único presupuesto de ejemplo**, creado una sola vez y con todo lo que estresa un
   diseño: logo cargado, cliente de nombre largo, tres o cuatro líneas con descripciones
   desiguales, IVA y retención de IRPF aplicados. Como las tres ramas comparten las claves de
   `localStorage` y el formato de lo guardado, **se crea una vez y aparece en las tres**: basta
   cambiar de rama, reconstruir y recargar.
2. **Primero se comparan los tres PDF**, abiertos a la vez y uno al lado del otro. El
   destinatario real de la dirección visual es el cliente que recibe el documento, no el
   freelancer que usa la herramienta, y tres PDF con contenido idéntico son lo único que se
   puede comparar sin sesgo.
3. **Después se comparan las pantallas** con esos mismos datos: portada y lista en escritorio,
   y las dos en un móvil real. Las otras tres pantallas se miran solo para descartar que
   alguna dirección se rompa en ellas.
4. **Decide el propietario del producto.** No hay votación ni tabla de puntos.
5. La elegida se fusiona en `main` con `--no-ff`; las otras dos se conservan sin borrar, y su
   documento se queda aquí como registro de la opción descartada.

## Lo que las tres dan por sentado

- **Restricción rectora**: si un cambio altera un importe, un número de presupuesto, un dato
  guardado o el conjunto de datos del PDF, queda fuera. Las tres son capa de presentación.
- **`src/pantallas/flujos.test.tsx` pasa sin modificarse** en las tres. Es la prueba de que ha
  sido un cambio de presentación y nada más.
- **Cada rama es un frontend completo e intercambiable**: las cinco pantallas y el PDF, no una
  maqueta. Cambiar de rama y recargar muestra los mismos presupuestos, porque las claves de
  `localStorage` y el formato de lo guardado son idénticos en las tres.
- **Cero dependencias nuevas, cero recursos servidos por terceros** y el presupuesto de 150 KB
  comprimidos intacto. La 004 y la 005 no incrustan **ningún** archivo de tipografía; la 006
  incrusta **uno solo**, Inter variable con subset latino y ≤ 40 KB, servida desde el propio
  dominio (decisión del 2026-08-19).
- **Accesibilidad AA, 44 px de zona pulsable, 360 px sin desplazamiento horizontal y los dos
  únicos puntos de corte** siguen siendo obligatorios: ninguna dirección los negocia.
- **La misma política de iconos en las tres**: icono siempre con su rótulo al lado, inventario
  cerrado de catorce, dibujados en el marcado y sin biblioteca. Lo único que cambia entre
  direcciones es el trazo, para que lo que se compare sea la dirección y no otra cosa
  (decisión del 2026-08-19).
- La numeración 004/005/006 es correlativa por comodidad con la herramienta, **no** implica que
  se vayan a implementar las tres.
