import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { vaciarAlmacen } from './almacen/almacen';

// Cada prueba parte de una aplicación vacía, como el primer arranque real.
afterEach(() => {
  cleanup();
  vaciarAlmacen();
  localStorage.clear();
});
