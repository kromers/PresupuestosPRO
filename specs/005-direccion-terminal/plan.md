# Implementation Plan: Dirección visual B «Terminal»

**Branch**: `005-direccion-terminal` | **Date**: 2026-08-19 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/005-direccion-terminal/spec.md`

## Summary

Sustituir el sistema visual de la spec 002 por la dirección «Terminal» —oscuro nativo con tres
niveles de superficie, monoespaciada para todo lo que sea un dato, lista convertida en tabla
densa y ancho único de 1120 px— en las cinco pantallas y en el PDF, **sin tocar `src/dominio/`
ni `src/almacen/`**.

El enfoque técnico se apoya en que la spec 002 dejó el sistema centralizado: cambiar los valores
de `src/estilos/tema.css` reescribe la mitad de la apariencia. Lo que no se resuelve así —la
tabla, el reparto mono/sans, el ancho único, los tres niveles de botón, los estados y los
catorce iconos— se aborda en `base.css` y `pantallas.css`, en los seis componentes compartidos y
en el generador del PDF, dentro de sus seis funciones de dibujo.

**Esta rama parte de `main`, no de la 004.** Verificado: `tema.css` no contiene `--familia-titulo`.

**La red de seguridad es `src/pantallas/flujos.test.tsx`**: si hay que modificarlo, la feature se
ha salido de su alcance.

## Technical Context

**Language/Version**: TypeScript 5 · React 18 · Vite 5. Node 20 LTS solo para construir.

**Primary Dependencies**: `react`, `react-dom`, `react-router-dom` 6 en modo hash; `jspdf` +
`jspdf-autotable` bajo demanda; `fflate` para el `.zip`. **Esta feature no añade ninguna**
(FR-028).

**Storage**: `localStorage`, dos claves, escrituras agrupadas cada 300 ms. **Sin cambios**: es
lo que hace posible el FR-027, la intercambiabilidad entre las tres ramas candidatas.

**Testing**: Vitest sobre jsdom + React Testing Library. Sin pruebas de navegador: lo visual se
valida a mano con el [quickstart](./quickstart.md).

**Target Platform**: SPA estática. Navegadores modernos de escritorio y móvil, con tema claro y
oscuro del sistema. **Esta dirección se diseña primero en oscuro**, que es donde vive su usuario.

**Project Type**: aplicación de una sola página, un único frontend, sin backend.

**Performance Goals**: paquete inicial ≤ 150 KB comprimidos, primera carga < 2 s en 4G, recálculo
< 16 ms. Referencia medida en `main`: **67,7 kB comprimidos**.

**Constraints**: cero red tras la carga inicial · cero recursos externos y cero archivos de
tipografía · contraste AA en los dos temas y en el PDF · **superficies del tema oscuro separadas
≥ 1,15:1 entre contiguas y ≥ 1,35:1 entre extremas (FR-004)** · 44 px de zona pulsable · sin
desplazamiento horizontal desde 360 px · **solo** los dos puntos de corte existentes · todo en
español de España.

**Scale/Scope**: 5 pantallas, 6 componentes compartidos, 3 archivos de estilo, 1 módulo de tema
del PDF y 1 generador con seis funciones de dibujo. Un componente nuevo (`Icono`) y ningún
módulo de dominio tocado.

## Constitution Check

*GATE: comprobado antes de la fase 0 y de nuevo tras la fase 1.*

| Principio | Veredicto | Justificación |
|---|---|---|
| **I. Simplicidad Ante Todo** | ✅ Pasa | Ninguna dependencia nueva, ninguna capa nueva, ningún archivo de tipografía. El decimotercer color se justifica por el FR-004 y queda como tope nuevo y cerrado, no como excepción ([D2](./research.md)). Se descartan los atajos de teclado de las referencias por ser funcionalidad, no presentación |
| **II. Idioma y Mercado: España** | ✅ Pasa | No se toca ni un texto. `courier` usa la misma codificación WinAnsi que `helvetica`, así que acentos y «€» siguen imprimiéndose igual ([D5](./research.md)) |
| **III. Cero Alcance Fantasma** | ✅ Pasa | El plan no añade nada que la spec no pida. Las cuatro decisiones abiertas de la pre-especificación se resuelven aquí como decisiones de diseño ([D4](./research.md), [D5](./research.md), [D6](./research.md), [D7](./research.md)). Frontera vigilada: **cualquier cambio en `src/dominio/` o `src/almacen/` es señal de haberse salido** |
| **IV. Verificable por una Persona No Técnica** | ✅ Pasa | Los 27 criterios se comprueban con navegador, móvil y el PDF. Solo SC-023 exige una búsqueda de texto, redactada como «cuántos resultados salen» |
| **V. Datos del Usuario con Respeto** | ✅ Pasa | Ni un dato más, ni un campo más, ni secretos, ni terceros |

**Resultado: sin violaciones.** «Complexity Tracking» queda vacío.

**Re-comprobación tras la fase 1**: los artefactos no introducen desviaciones. El contrato del
sistema visual mantiene los trece colores por tema y los cinco tamaños; el del PDF conserva las
seis funciones de dibujo y el conjunto de datos congelado.

## Project Structure

### Documentation (this feature)

```text
specs/005-direccion-terminal/
├── plan.md                      # Este archivo
├── research.md                  # Fase 0: ocho decisiones
├── data-model.md                # Fase 1: qué datos cambian (ninguno) y modelo de tokens
├── quickstart.md                # Fase 1: guía de validación
├── contracts/
│   ├── sistema-visual.md        # Trece tokens por tema, con contrastes medidos
│   └── pdf-maquetacion.md       # Aspecto del documento; contenido congelado
├── checklists/
│   └── requirements.md          # 16/16, generado por /speckit-specify
└── tasks.md                     # Fase 2, la crea /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── estilos/
│   ├── tema.css                 # REESCRITO: trece tokens por tema, mono, ancho, escala
│   ├── base.css                 # MODIFICADO: familias, ancho único, estados, tres niveles
│   └── pantallas.css            # MODIFICADO: la lista pasa a tabla; superficies; formularios
├── componentes/
│   ├── Icono.tsx                # NUEVO: catorce formas, trazo geométrico de 1,5 px
│   ├── Boton.tsx                # MODIFICADO: nivel terciario y estado de trabajo
│   ├── DistintivoSituacion.tsx  # MODIFICADO: punto de color + rótulo
│   ├── Aviso.tsx                # MODIFICADO: icono
│   ├── CampoTexto.tsx           # MODIFICADO: estados y 16px mínimo
│   ├── CampoImporte.tsx         # MODIFICADO: estados, mono tabular
│   └── EstadoVacio.tsx          # MODIFICADO: ritmo
├── pantallas/
│   ├── Inicio.tsx               # MODIFICADO: jerarquía, mono en las cifras, iconos
│   ├── ListaPresupuestos.tsx    # MODIFICADO: tabla con cabecera de columnas
│   ├── EditorPresupuesto.tsx    # MODIFICADO: columna de formulario limitada, totales
│   ├── Catalogo.tsx             # MODIFICADO: columna limitada, ritmo
│   └── Perfil.tsx               # MODIFICADO: columna limitada, ritmo
├── pdf/
│   ├── temaPdf.ts               # MODIFICADO: solo los valores de RESERVA
│   └── generarPdf.ts            # MODIFICADO: courier en los datos, dentro de las 6 funciones
├── dominio/                     # INTACTO — tocarlo es salirse del alcance
└── almacen/                     # INTACTO — el FR-027 depende de ello
```

**Structure Decision**: se conserva la estructura existente sin mover ni renombrar nada. La
frontera que importa es **por riesgo, no por capas**. El único archivo nuevo es
`componentes/Icono.tsx`, con el mismo inventario de catorce formas que la rama 004 pero con el
trazo propio de esta dirección.

## Complexity Tracking

Sin violaciones del Constitution Check. Nada que justificar.
