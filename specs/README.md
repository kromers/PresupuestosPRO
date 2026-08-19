# Estado del producto — PresupuestosPro

Índice de las especificaciones del proyecto. Cada feature vive en `specs/NNN-nombre/` con
su spec, plan, research, data-model, contracts, quickstart y tasks.

Las reglas de producto están en [.specify/memory/constitution.md](../.specify/memory/constitution.md)
y las decisiones técnicas vigentes en [CLAUDE.md](../CLAUDE.md).

## Specs

| Nº  | Nombre                                                               | Qué aporta                                                                                                                                                                                                                                                                       | Estado                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Rama                                                                                |
| --- | -------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 001 | [Generador de presupuestos](./001-generador-presupuestos/)           | El producto entero: perfil con marca, catálogo de servicios, líneas de presupuesto, cálculo de base/IVA/retención de IRPF, numeración anual `AAAA-NNN`, validez de 30 días, PDF descargable, persistencia en `localStorage` y copia de seguridad `.json` exportable e importable | **Publicada, implementada y validada.** 61 de 61 tareas, incluidos el recorrido manual V1–V10 en escritorio y móvil real y la publicación de `dist/`. **Modificada por la 002**, que sustituyó su capa visual y su punto de entrada, y **por la 003**, que reorganizó por dentro su generador de PDF sin cambiar el documento                                                                                                                                                                      | Sin rama: el repositorio git aún no existía                                         |
| 002 | [Página de inicio y rediseño visual](./002-index-y-rediseno-visual/) | Portada con resumen de actividad y acción «Nuevo presupuesto», navegación común rediseñada, sistema visual único (paleta ≤ 12 colores por tema, tipografía, espaciado) del que beben pantalla y PDF, distintivo Vigente/Caducado calculado al vuelo y accesibilidad AA           | **Publicada, implementada y validada.** 62 de 62 tareas, incluidas las manuales: PDF contra referencia, contraste, teclado, 360 px, pantalla ancha y no regresión de datos. **Modifica la 001**: le sustituye la apariencia de las cinco pantallas y del PDF, mueve el punto de entrada de la lista de presupuestos a la portada y unifica la paleta que la 001 tenía duplicada. No enmienda ningún requisito funcional suyo: FR-008 (sin sección Clientes) y FR-032 (sin estados) siguen vigentes | Sin rama: el repositorio git aún no existía                                         |
| 003 | [Exportar todo en un .zip](./003-exportar-todo-zip/)                 | Botón «Exportar todo (.zip)» en la lista que descarga un único paquete con un PDF por presupuesto y el `.json` restaurable, con nombres saneados, contador de avance y aviso si algún PDF falla                                                                                  | **Publicada, implementada y cerrada.** 44 de 44 tareas, incluidas las validaciones manuales del quickstart. **Modifica la 001** por dentro: parte su `generarPdf()` en un constructor único (`construirDocumento()`) del que cuelgan la descarga y los bytes, y reutiliza su formato de copia `.json` sin duplicarlo. El documento que recibe el cliente no cambia, y con él se conserva intacta la maquetación de la 002                                                                          | `003-exportar-todo-zip`, fusionada en `main` con `--no-ff` (`541b7a3`) y conservada |
| 004 | [Dirección visual A «Despacho»](./004-direccion-despacho/) | Sustituye el sistema visual de la 002 por una dirección con voz propia: serif editorial para titulares e importes, papel crema, verde botella como único color de marca, dos elevaciones, tres niveles de botón, los estados que faltaban y catorce iconos. Alcanza a las cinco pantallas y al PDF, que adopta `times` sin incrustar nada | **Implementada, pendiente de validación manual.** 61 tareas: hechas todas las de código; quedan las que exigen navegador, móvil y el PDF de referencia. **Una de tres alternativas mutuamente excluyentes** con las specs 005 y 006: se implementan las tres enteras y solo una se fusiona. Enmienda tres requisitos de la 002 (FR-020, FR-020a y FR-021) y no toca `src/dominio/` ni `src/almacen/`, de modo que los datos son compatibles entre las tres ramas | `004-direccion-despacho`, sin fusionar |
## Cómo encaja cada una sobre la anterior

- **002 sobre 001** — es la única relación de sustitución: cambia _cómo se ve_ la
  aplicación y por dónde se entra a ella, sin tocar cálculos, numeración, persistencia ni
  el contenido informativo del PDF. Los dos puntos del encargo que chocaban con la 001
  (sección «Clientes» y los cinco estados del presupuesto) se resolvieron a favor de la
  001 y no llegaron a implementarse.
- **003 sobre 001 y 002** — es puramente aditiva de cara al usuario. Su único cambio en
  código existente es el corte del generador de PDF en `construirDocumento()`, hecho de
  forma que el PDF exportado y el descargado desde la pantalla son el mismo documento por
  construcción, no por vigilancia. La red de seguridad de ese corte fue dejar pasar
  `src/pantallas/flujos.test.tsx` sin modificarlo.

- **004, 005 y 006 entre sí** — no se apilan: son **tres respuestas al mismo encargo**, cada una
  en su rama, partidas todas de `main`. Comparten objetivo, diagnóstico, invariantes y política
  de iconos; solo cambia la dirección visual. Sus pre-especificaciones y el protocolo de
  elección están en [preespecificaciones/](./preespecificaciones/).

## Trabajo pendiente

Ninguno. Las tres specs tienen todas sus tareas cerradas, incluidas las validaciones
manuales que exigen un navegador, un móvil o un ojo humano y que ninguna prueba en jsdom
cubre.

Quedan abiertos tres ítems del [checklist de UX de la 002](./002-index-y-rediseno-visual/checklists/ux.md),
que **no son tareas** sino huecos de redacción detectados al auditar la spec y nunca
resueltos: CHK039 (quién compara el PDF contra su referencia y cuándo), CHK041 (el
escenario de primera apertura con las tres secciones vacías a la vez) y CHK042 (qué ve el
freelancer si su navegador conserva estilos antiguos en caché tras un despliegue). No
bloquean nada de lo entregado; conviene tenerlos a la vista por si reaparecen en una spec
futura.
