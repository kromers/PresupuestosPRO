# Implementation Plan: Dirección visual A «Despacho»

**Branch**: `004-direccion-despacho` | **Date**: 2026-08-19 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/004-direccion-despacho/spec.md`

## Summary

Sustituir el sistema visual de la spec 002 por la dirección «Despacho» —serif editorial para
titulares e importes, papel crema, verde botella como único color de marca, dos elevaciones y
tres niveles de botón— en las cinco pantallas y en el PDF, **sin tocar `src/dominio/` ni
`src/almacen/`**.

El enfoque técnico se apoya en que la spec 002 ya dejó el sistema centralizado: cambiar los
**valores** de `src/estilos/tema.css` reescribe la mitad de la apariencia sin tocar una sola
pantalla. Lo que no se resuelve así —el contraste serif/sans, la escala de espaciado ampliada,
las dos elevaciones, los tres niveles de botón, los estados que faltan y los catorce iconos—
se aborda en `base.css` y `pantallas.css` más los seis componentes compartidos, y en el PDF
dentro de las seis funciones de dibujo que ya existen, sin mover ningún dato entre ellas.

**La red de seguridad es `src/pantallas/flujos.test.tsx`**: si hay que modificarlo, la feature
se ha salido de su alcance.

## Technical Context

**Language/Version**: TypeScript 5 · React 18 · Vite 5. Node 20 LTS solo para construir.

**Primary Dependencies**: `react`, `react-dom`, `react-router-dom` 6 en modo hash; `jspdf` +
`jspdf-autotable` cargados bajo demanda; `fflate` para el `.zip`. **Esta feature no añade
ninguna** (FR-027).

**Storage**: `localStorage`, dos claves (`presupuestospro.v1.datos` y
`presupuestospro.v1.logo`), escrituras agrupadas cada 300 ms. **Sin cambios de ningún tipo**:
es lo que hace posible el FR-026, la intercambiabilidad entre las tres ramas.

**Testing**: Vitest sobre jsdom + React Testing Library. Sin pruebas de navegador: todo lo
visual se valida a mano con el [quickstart](./quickstart.md).

**Target Platform**: SPA estática servida desde cualquier hosting sin reglas de reescritura.
Navegadores modernos de escritorio y móvil, con tema claro y oscuro del sistema.

**Project Type**: aplicación de una sola página, un único frontend, sin backend.

**Performance Goals**: paquete inicial ≤ 150 KB comprimidos, primera carga < 2 s en 4G,
recálculo de totales < 16 ms. Sin cambios respecto de hoy (SC-021).

**Constraints**: cero llamadas de red tras la carga inicial · cero recursos externos y cero
archivos de tipografía · contraste AA (4,5:1 y 3:1) en tema claro, oscuro y PDF · 44 px de
zona pulsable · sin desplazamiento horizontal desde 360 px · ancho máximo 880 px y **solo** los
dos puntos de corte existentes (600 px y 720 px) · todo en español de España.

**Scale/Scope**: 5 pantallas (`Inicio`, `ListaPresupuestos`, `EditorPresupuesto`, `Catalogo`,
`Perfil`), 6 componentes compartidos (`Boton`, `CampoTexto`, `CampoImporte`, `Aviso`,
`DistintivoSituacion`, `EstadoVacio`), 3 archivos de estilo, 1 módulo de tema del PDF y 1
generador de documento con seis funciones de dibujo. Un componente nuevo (`Icono`) y ningún
módulo de dominio tocado.

## Constitution Check

_GATE: comprobado antes de la fase 0 y vuelto a comprobar tras la fase 1._

| Principio                                      | Veredicto | Justificación                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------------------------------------------- | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **I. Simplicidad Ante Todo**                   | ✅ Pasa   | Ninguna dependencia nueva, ninguna capa nueva, ningún archivo de tipografía. Las dos familias salen del aparato y las catorce formas de icono se dibujan en el marcado. La alternativa «más simple» —cambiar solo los valores de `tema.css`— se evaluó y **no cumple la spec**: el contraste serif/sans, los tres niveles de botón y los estados que faltan no son valores, son reglas (ver [D2](./research.md)) |
| **II. Idioma y Mercado: España**               | ✅ Pasa   | No se toca ni un texto. Importes, fechas y rótulos siguen saliendo de `dominio/dinero.ts` y `dominio/fechas.ts`. La serif elegida cubre WinAnsi, así que acentos y «€» siguen imprimiéndose bien en el PDF ([D4](./research.md))                                                                                                                                                                                 |
| **III. Cero Alcance Fantasma**                 | ✅ Pasa   | El plan no añade nada que la spec no pida. Las tres decisiones que la pre-especificación dejó abiertas se resuelven aquí como decisiones de diseño ([D5](./research.md), [D6](./research.md), [D7](./research.md)), no como funcionalidad. Frontera vigilada: **cualquier cambio en `src/dominio/` o `src/almacen/` es señal de haberse salido**                                                                 |
| **IV. Verificable por una Persona No Técnica** | ✅ Pasa   | Los 24 criterios de éxito se comprueban con navegador, móvil y el PDF descargado. Solo SC-022 exige una búsqueda de texto en archivos, y está redactado como «cuántos resultados salen», no como lectura de código                                                                                                                                                                                               |
| **V. Datos del Usuario con Respeto**           | ✅ Pasa   | No se pide ni un dato más, no se guarda ni un campo más, no hay secretos ni servicio externo al que autenticarse. El FR-027 refuerza el principio: cero terceros                                                                                                                                                                                                                                                 |

**Resultado: sin violaciones.** La sección «Complexity Tracking» queda vacía a propósito.

**Re-comprobación tras la fase 1**: los artefactos de diseño no introducen ninguna desviación.
El contrato del sistema visual mantiene los doce colores por tema y los cinco tamaños; el
contrato del PDF conserva las seis funciones de dibujo y el conjunto de datos congelado.

## Project Structure

### Documentation (this feature)

```text
specs/004-direccion-despacho/
├── plan.md                      # Este archivo
├── research.md                  # Fase 0: siete decisiones
├── data-model.md                # Fase 1: qué datos cambian (ninguno) y modelo de tokens
├── quickstart.md                # Fase 1: guía de validación, 24 comprobaciones
├── contracts/
│   ├── sistema-visual.md        # Tokens, con contrastes medidos
│   └── pdf-maquetacion.md       # Aspecto del documento; contenido congelado
├── checklists/
│   └── requirements.md          # 16/16, generado por /speckit-specify
└── tasks.md                     # Fase 2, la crea /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── estilos/
│   ├── tema.css                 # REESCRITO: valores nuevos, mismos nombres de token
│   ├── base.css                 # MODIFICADO: familias, estados, tres niveles de botón
│   └── pantallas.css            # MODIFICADO: ritmo, elevaciones, fila, distintivo
├── componentes/
│   ├── Icono.tsx                # NUEVO: catorce formas dibujadas, sin archivo externo
│   ├── Boton.tsx                # MODIFICADO: nivel terciario y estado de trabajo
│   ├── DistintivoSituacion.tsx  # MODIFICADO: punto de color + rótulo
│   ├── Aviso.tsx                # MODIFICADO: icono
│   ├── CampoTexto.tsx           # MODIFICADO: solo estados
│   ├── CampoImporte.tsx         # MODIFICADO: solo estados
│   └── EstadoVacio.tsx          # MODIFICADO: ritmo
├── pantallas/
│   ├── Inicio.tsx               # MODIFICADO: jerarquía, serif, iconos en accesos
│   ├── ListaPresupuestos.tsx    # MODIFICADO: fila, niveles de botón, avance en el botón
│   ├── EditorPresupuesto.tsx    # MODIFICADO: totales y controles de línea
│   ├── Catalogo.tsx             # MODIFICADO: ritmo y campos
│   └── Perfil.tsx               # MODIFICADO: ritmo y campos
├── pdf/
│   ├── temaPdf.ts               # MODIFICADO: solo los valores de RESERVA
│   └── generarPdf.ts            # MODIFICADO: tipografía y filetes dentro de las 6 funciones
├── dominio/                     # INTACTO — tocarlo es señal de salirse del alcance
└── almacen/                     # INTACTO — el FR-026 depende de ello
```

**Structure Decision**: se conserva la estructura existente sin mover ni renombrar nada. La
frontera que importa en este proyecto es **por riesgo, no por capas**: `dominio/` y `almacen/`
son funciones puras con cobertura exhaustiva y quedan fuera; `pantallas/` y `componentes/` solo
consumen. El único archivo nuevo es `componentes/Icono.tsx`, y existe porque catorce formas
repetidas en cinco pantallas sin un sitio común acabarían divergiendo, igual que le pasó a la
paleta antes de la spec 002.

## Complexity Tracking

Sin violaciones del Constitution Check. Nada que justificar.
