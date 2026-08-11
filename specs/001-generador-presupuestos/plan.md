# Implementation Plan: PresupuestosPro v0 — Generador de presupuestos para freelancers

**Branch**: `001-generador-presupuestos` | **Date**: 2026-08-05 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-generador-presupuestos/spec.md`

## Summary

Una **página web que funciona entera dentro del navegador del freelancer**. No hay servidor, no hay base de datos y no hay cuentas de usuario: los presupuestos se guardan en el propio navegador, el PDF se fabrica en el móvil o el portátil del usuario, y publicar la aplicación consiste en subir un puñado de archivos a un hosting estático.

Traducido a decisiones técnicas: una aplicación de una sola página (React + Vite + TypeScript), almacenamiento en `localStorage`, generación del PDF en el cliente con jsPDF cargado solo cuando hace falta, y despliegue estático. El cálculo de impuestos vive en un módulo aislado y sin interfaz, trabajado en **céntimos enteros** para que el ejemplo de referencia cuadre al céntimo, y cubierto por pruebas automáticas.

### Las cuatro decisiones importantes, en lenguaje de negocio

1. **Todo ocurre en el navegador del freelancer.** No pagamos servidores ni base de datos, no custodiamos datos fiscales de nadie y no hay nada que hackear. La contrapartida —si borra los datos del navegador lo pierde todo— ya está cubierta por la copia de seguridad exportable que la spec pide (FR-035 a FR-038).
2. **Se publica subiendo archivos, no desplegando infraestructura.** Al no haber parte de servidor, vale cualquier hosting estático gratuito y el tiempo entre "está listo" y "está online" son minutos, no días.
3. **El dinero se maneja en céntimos enteros, nunca en decimales.** Es la forma estándar de evitar que 0,1 + 0,2 acabe siendo 0,30000000000000004 dentro de un presupuesto. Es lo que sostiene el criterio "debe cuadrar al céntimo" (SC-003).
4. **La interfaz se diseña primero para móvil.** El escenario que da sentido al producto son las once de la noche, y a esa hora es tan probable que el freelancer esté con el móvil como con el portátil.

## Technical Context

**Language/Version**: TypeScript 5.x sobre Node.js 20 LTS (solo para construir; el producto final es HTML/CSS/JS estático)

**Primary Dependencies**: React 18 + Vite 5 (interfaz y empaquetado), react-router-dom 6 en modo hash (navegación y botón "atrás" del móvil), jsPDF + jspdf-autotable (generación del PDF, cargados bajo demanda). Sin librería de estado, sin framework de CSS, sin backend.

**Storage**: `localStorage` del navegador, con escrituras agrupadas cada 300 ms. Dos claves: los datos (`presupuestospro.v1.datos`) y el logo por separado (`presupuestospro.v1.logo`), para no reescribir la imagen en cada pulsación de tecla.

**Testing**: Vitest para el núcleo de cálculo, numeración, validación y formato (donde está el riesgo real). React Testing Library para tres flujos críticos de interfaz. Sin pruebas de navegador automatizadas en v0.

**Target Platform**: Navegadores modernos de móvil y escritorio (Chrome, Safari iOS, Firefox, Edge; últimas dos versiones).

**Project Type**: Aplicación web estática de una sola página, sin backend.

**Performance Goals**: Primera carga por debajo de 2 s en 4G con móvil de gama media (paquete inicial ≤ 150 KB comprimidos; jsPDF, que pesa más, solo se descarga al pulsar "Descargar PDF"). Recálculo de totales imperceptible (< 16 ms) para cumplir FR-018.

**Constraints**: Cero llamadas de red tras la carga inicial: los datos nunca salen del dispositivo. Sin analítica, sin telemetría, sin fuentes ni recursos externos. Todos los importes en céntimos enteros. Idioma español de España fijo.

**Scale/Scope**: Un freelancer por navegador, del orden de decenas de presupuestos y servicios al año. Techo práctico: los ~5 MB de `localStorage`, equivalentes a miles de presupuestos más un logo. Alcance de interfaz: 4 pantallas (lista de presupuestos, editor de presupuesto, catálogo, perfil) y un diálogo de copia de seguridad.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Estado | Justificación |
|---|---|---|
| **I. Simplicidad Ante Todo** | ✅ PASS | Sin backend, sin base de datos, sin cuentas, sin librería de estado, sin framework de CSS, sin PWA. Tres dependencias de producción permanentes (react, react-dom, react-router-dom) y dos cargadas solo al generar el PDF. Cada elección se explica en una frase (ver [research.md](./research.md)). |
| **II. Idioma y Mercado: España** | ✅ PASS | Interfaz, mensajes y PDF en español de España. Importes con `Intl.NumberFormat('es-ES')` (`1.234,56 €`) y fechas `DD/MM/AAAA` centralizados en un único módulo. Sin infraestructura de traducción ni de divisas. |
| **III. Cero Alcance Fantasma** | ✅ PASS | El plan cubre exactamente los requisitos funcionales de la spec. Se descartan explícitamente PWA/modo sin conexión, envío por email, plantillas de PDF, temas visuales y sincronización: ninguno está en la spec. |
| **IV. Verificable por una Persona No Técnica** | ✅ PASS | [quickstart.md](./quickstart.md) incluye un guion de validación manual, clic a clic, que recorre los criterios de aceptación y los importes exactos del ejemplo de referencia, sin mirar consola ni registros. |
| **V. Datos del Usuario con Respeto** | ✅ PASS | Solo se piden los campos que la spec enumera. Los datos no salen del dispositivo: no hay servidor al que enviarlos. Sin claves ni secretos en el código, porque no hay ningún servicio externo al que autenticarse. |

**Resultado del gate inicial: PASS.** Sin violaciones que justificar, por lo que *Complexity Tracking* queda vacío.

## Project Structure

### Documentation (this feature)

```text
specs/001-generador-presupuestos/
├── spec.md              # Especificación (ya existente)
├── plan.md              # Este archivo
├── research.md          # Fase 0: decisiones técnicas con alternativas descartadas
├── data-model.md        # Fase 1: entidades, validaciones y reglas de cálculo
├── quickstart.md        # Fase 1: cómo arrancarlo, probarlo, publicarlo y validarlo a mano
├── contracts/
│   ├── backup-file.md       # Formato del archivo de copia de seguridad
│   ├── backup-schema.json   # Esquema JSON validable de ese archivo
│   └── pdf-document.md      # Qué contiene y cómo se estructura el PDF
├── checklists/
│   └── requirements.md  # Checklist de calidad de la spec (ya existente)
└── tasks.md             # Fase 2 (/speckit.tasks — NO lo crea este comando)
```

### Source Code (repository root)

```text
index.html                     # Punto de entrada de Vite
package.json
tsconfig.json
vite.config.ts
public/
└── favicon.svg

src/
├── main.tsx                   # Arranque de React
├── App.tsx                    # Rutas (hash), navegación entre pantallas y estructura común
├── estilos/
│   ├── base.css               # Variables, tipografía, reset, diseño móvil primero
│   └── pantallas.css          # Estilos de las cuatro pantallas (se crea con la base)
├── dominio/                   # Lógica pura, sin interfaz. Aquí vive el riesgo.
│   ├── tipos.ts               # Tipos compartidos (Perfil, Presupuesto, Linea…)
│   ├── id.ts                  # Identificadores internos, con reserva fuera de HTTPS
│   ├── dinero.ts              # Céntimos, redondeo half-up, formato es-ES
│   ├── dinero.test.ts
│   ├── calculo.ts             # Base, IVA, IRPF y total de un presupuesto
│   ├── calculo.test.ts
│   ├── numeracion.ts          # AAAA-NNN, reinicio anual, sin reutilizar huecos
│   ├── numeracion.test.ts
│   ├── fechas.ts              # Emisión, caducidad a 30 días, formato DD/MM/AAAA
│   ├── fechas.test.ts
│   ├── validacion.ts          # Qué falta para poder descargar el PDF
│   └── validacion.test.ts
├── almacen/
│   ├── almacen.ts             # Lectura/escritura en localStorage con agrupación
│   ├── AlmacenContexto.tsx    # Estado global de la aplicación y autoguardado
│   ├── copia.ts               # Exportar e importar el archivo de copia
│   └── copia.test.ts
├── pdf/
│   ├── generarPdf.ts          # Construye y descarga el PDF (carga jsPDF bajo demanda)
│   └── imagenLogo.ts          # Reescalado y límite de tamaño del logo
├── componentes/
│   ├── CampoTexto.tsx
│   ├── CampoImporte.tsx       # Teclado numérico en móvil, entrada en euros
│   ├── Boton.tsx
│   ├── Aviso.tsx              # Mensajes de error y confirmaciones
│   └── EstadoVacio.tsx        # Pantallas vacías que explican qué hacer (FR-040)
└── pantallas/
    ├── ListaPresupuestos.tsx  # Lista, abrir, eliminar, duplicar, copia de seguridad
    ├── EditorPresupuesto.tsx  # Cliente, líneas, impuestos, totales en vivo
    ├── Catalogo.tsx           # Alta, edición y baja de servicios
    ├── Perfil.tsx             # Marca, NIF, contacto, logo, IRPF por defecto
    └── flujos.test.tsx        # Tres pruebas de flujo con React Testing Library
```

**Structure Decision**: Proyecto único en la raíz del repositorio, sin separación frontend/backend porque **no hay backend**. La división interna que importa no es por capas técnicas sino por riesgo: `src/dominio/` contiene toda la lógica de dinero, impuestos, numeración y fechas como funciones puras sin interfaz, y es la única parte con cobertura de pruebas exhaustiva. El resto (`pantallas/`, `componentes/`) es interfaz que consume ese núcleo. Esa frontera es lo que permite demostrar que el ejemplo de referencia cuadra al céntimo sin tener que abrir la aplicación.

## Complexity Tracking

> Sin violaciones de la constitución que justificar. El gate inicial y la reevaluación posterior al diseño resultan ambos PASS.

## Post-Design Constitution Re-Check

Reevaluación tras completar la Fase 1 (modelo de datos, contratos y quickstart):

| Principio | Estado | Comprobación tras el diseño |
|---|---|---|
| I. Simplicidad | ✅ PASS | El diseño no introdujo ninguna dependencia nueva. El modelo de datos es un único objeto JSON plano; el archivo de copia es ese mismo objeto con una cabecera de versión, sin formato propio que mantener. |
| II. Idioma y Mercado | ✅ PASS | Formato de importes y fechas centralizado en `dominio/dinero.ts` y `dominio/fechas.ts`; el contrato del PDF fija los rótulos en español. |
| III. Cero Alcance Fantasma | ✅ PASS | Los contratos describen solo el archivo de copia y el PDF, que son los dos requisitos de la spec. No se diseñó ninguna API, sincronización ni formato de importación de terceros. |
| IV. Verificable sin ser técnico | ✅ PASS | `quickstart.md` cierra con un guion de comprobaciones manuales trazadas a los criterios de aceptación de la spec. |
| V. Datos con respeto | ✅ PASS | `data-model.md` no añade ni un campo que la spec no pida. El archivo de copia contiene exactamente los mismos datos, sin identificadores de seguimiento ni marcas de dispositivo. |

**Resultado: PASS.** El plan puede avanzar a `/speckit.tasks`.
