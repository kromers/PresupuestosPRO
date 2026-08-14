# Estado del producto — PresupuestosPro

Índice de las especificaciones del proyecto. Cada feature vive en `specs/NNN-nombre/` con
su spec, plan, research, data-model, contracts, quickstart y tasks.

Las reglas de producto están en [.specify/memory/constitution.md](../.specify/memory/constitution.md)
y las decisiones técnicas vigentes en [CLAUDE.md](../CLAUDE.md).

## Specs

| Nº | Nombre | Qué aporta | Estado | Rama |
|----|--------|-----------|--------|------|
| 001 | [Generador de presupuestos](./001-generador-presupuestos/) | El producto entero: perfil con marca, catálogo de servicios, líneas de presupuesto, cálculo de base/IVA/retención de IRPF, numeración anual `AAAA-NNN`, validez de 30 días, PDF descargable, persistencia en `localStorage` y copia de seguridad `.json` exportable e importable | **Publicada e implementada.** 59 de 61 tareas; quedan T056 (recorrido manual V1–V10 en escritorio y móvil real) y T057 (publicar `dist/` en hosting estático). **Modificada por la 002**, que sustituyó su capa visual y su punto de entrada, y **por la 003**, que reorganizó por dentro su generador de PDF sin cambiar el documento | Sin rama: el repositorio git aún no existía |
| 002 | [Página de inicio y rediseño visual](./002-index-y-rediseno-visual/) | Portada con resumen de actividad y acción «Nuevo presupuesto», navegación común rediseñada, sistema visual único (paleta ≤ 12 colores por tema, tipografía, espaciado) del que beben pantalla y PDF, distintivo Vigente/Caducado calculado al vuelo y accesibilidad AA | **Publicada e implementada.** 51 de 62 tareas; las 11 restantes son validaciones manuales (PDF contra referencia, contraste, teclado, 360 px, pantalla ancha, no regresión de datos). **Modifica la 001**: le sustituye la apariencia de las cinco pantallas y del PDF, mueve el punto de entrada de la lista de presupuestos a la portada y unifica la paleta que la 001 tenía duplicada. No enmienda ningún requisito funcional suyo: FR-008 (sin sección Clientes) y FR-032 (sin estados) siguen vigentes | Sin rama: el repositorio git aún no existía |
| 003 | [Exportar todo en un .zip](./003-exportar-todo-zip/) | Botón «Exportar todo (.zip)» en la lista que descarga un único paquete con un PDF por presupuesto y el `.json` restaurable, con nombres saneados, contador de avance y aviso si algún PDF falla | **Publicada, implementada y cerrada.** 44 de 44 tareas, incluidas las validaciones manuales del quickstart. **Modifica la 001** por dentro: parte su `generarPdf()` en un constructor único (`construirDocumento()`) del que cuelgan la descarga y los bytes, y reutiliza su formato de copia `.json` sin duplicarlo. El documento que recibe el cliente no cambia, y con él se conserva intacta la maquetación de la 002 | `003-exportar-todo-zip`, fusionada en `main` con `--no-ff` (`541b7a3`) y conservada |

## Cómo encaja cada una sobre la anterior

- **002 sobre 001** — es la única relación de sustitución: cambia *cómo se ve* la
  aplicación y por dónde se entra a ella, sin tocar cálculos, numeración, persistencia ni
  el contenido informativo del PDF. Los dos puntos del encargo que chocaban con la 001
  (sección «Clientes» y los cinco estados del presupuesto) se resolvieron a favor de la
  001 y no llegaron a implementarse.
- **003 sobre 001 y 002** — es puramente aditiva de cara al usuario. Su único cambio en
  código existente es el corte del generador de PDF en `construirDocumento()`, hecho de
  forma que el PDF exportado y el descargado desde la pantalla son el mismo documento por
  construcción, no por vigilancia. La red de seguridad de ese corte fue dejar pasar
  `src/pantallas/flujos.test.tsx` sin modificarlo.

## Validaciones manuales pendientes

Ninguna spec tiene trabajo de código pendiente. Lo que queda abierto son comprobaciones
que exigen un navegador, un móvil o un ojo humano, y que ninguna prueba en jsdom cubre:

- **001**: recorrido V1–V10 del quickstart en escritorio y móvil real; publicación de
  `dist/` en un hosting estático.
- **002**: comparación del PDF contra `referencia.pdf`, auditoría de contraste, recorrido
  por teclado, comprobación a 360 px y en pantalla ancha, y no regresión de datos al
  importar una copia anterior al rediseño.
