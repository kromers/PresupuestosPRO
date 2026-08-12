# CLAUDE.md — PresupuestosPro

Generador de presupuestos en PDF para freelancers españoles que funciona entero
dentro del navegador: sin servidor, sin base de datos y sin cuentas de usuario.

## Stack y decisiones vigentes

- **TypeScript 5 + React 18 + Vite 5**, SPA estática. Node 20 LTS solo para construir.
- **react-router-dom 6 en modo hash** (`#`): permite publicar en cualquier hosting
  estático sin reglas de reescritura. `base: './'` en `vite.config.ts`.
- **Persistencia en `localStorage`**, escrituras agrupadas cada 300 ms. Dos claves:
  `presupuestospro.v1.datos` y `presupuestospro.v1.logo` (separado para no reescribir
  la imagen en cada tecla). No hay botón de guardar.
- **El dinero siempre en céntimos enteros**, redondeo half-up. Nunca decimales.
- **PDF con jsPDF + jspdf-autotable cargados bajo demanda**, solo al pulsar
  «Descargar PDF». Sin plantillas HTML ni motor de plantillas.
- **Sistema visual en `src/estilos/tema.css`**: único archivo donde aparece un valor de
  color. `src/pdf/temaPdf.ts` lee esas variables, para que la paleta tenga una sola
  definición.
- **Sin librería de estado, sin framework de CSS, sin backend, sin PWA, sin analítica,
  sin fuentes ni recursos externos.** Cero llamadas de red tras la carga inicial.
- **Presupuesto de rendimiento**: paquete inicial ≤ 150 KB comprimidos, primera carga
  < 2 s en 4G, recálculo de totales < 16 ms.
- **Pruebas con Vitest** (jsdom) + React Testing Library. Sin pruebas de navegador.

## Arrancar y probar en local

```bash
npm install
npm run dev            # http://localhost:5173
npm run dev -- --host  # abrirlo desde el móvil en la misma wifi

npm test               # Vitest, una pasada
npm run test:watch
npm run lint           # ESLint 9 (flat config)
npm run format         # Prettier

npm run build          # tsc -b && vite build → dist/
npm run preview
```

## Convenciones

- **Todo en español de España**: código, nombres de archivo y de función, comentarios,
  commits, interfaz y PDF. Importes con `Intl.NumberFormat('es-ES')`, fechas `DD/MM/AAAA`.
- **La frontera que importa es por riesgo, no por capas**: `src/dominio/` (dinero,
  cálculo, numeración, fechas, validación, clientes) son funciones puras sin interfaz y
  con cobertura exhaustiva; `src/almacen/` guarda; `pantallas/` y `componentes/` solo
  consumen. Un cambio de presentación que necesite tocar `dominio/` o `almacen/` es
  señal de que se ha salido del alcance.
- **Formato y colocación**: Prettier con comillas simples, punto y coma, coma final y
  ancho 100. Las pruebas viven junto al archivo que prueban (`calculo.test.ts`).
- **Los importes del ejemplo de referencia (2.120,00 €, 2.280,00 € y 2.420,00 €) son
  pruebas automáticas**: si fallan, el cálculo está roto.
- **Nada de secretos en el repositorio**: es público y no hay servicio externo al que
  autenticarse.
- **Commits sin referencias a IA** ni coautorías generadas.
- **Flujo Spec-Driven**: cada feature nace en `specs/NNN-nombre/` con spec, plan,
  research, data-model, contracts, quickstart y tasks. El plan se escribe antes de tocar
  código y pasa el Constitution Check.

Las reglas de producto viven en `.specify/memory/constitution.md` y el estado del
producto en `specs/README.md`.
