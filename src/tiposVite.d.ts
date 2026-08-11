/**
 * Declaraciones mínimas para lo que este proyecto usa fuera del navegador.
 *
 * Existe porque `src/pdf/temaPdf.test.ts` necesita leer `tema.css` como texto
 * para comprobar que los valores de reserva del PDF no se han separado de los
 * del archivo, y ninguna de las vías habituales sirve aquí:
 *
 * - `import '...css?raw'` devuelve cadena vacía: Vitest está configurado con
 *   `css: false` y sustituye cualquier importación de CSS por un vacío.
 * - `import.meta.url` no resuelve a una ruta de archivo en este entorno.
 *
 * Queda leer el archivo con `node:fs`, y el proyecto no incluye `@types/node`.
 * Declarar aquí lo justo evita añadir una dependencia y tocar `package.json`,
 * que esta feature tiene prohibido modificar (FR-002, FR-005).
 */
declare module 'node:fs' {
  /** Ruta relativa al directorio desde el que se ejecuta la orden. */
  export function readFileSync(ruta: string, codificacion: 'utf8'): string;
}
