/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Rutas relativas: la aplicación debe funcionar tal cual en cualquier hosting
// estático, esté en la raíz del dominio o en un subdirectorio.
export default defineConfig({
  base: './',
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/configuracionPruebas.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
