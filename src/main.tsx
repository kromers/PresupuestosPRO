import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

const raiz = document.getElementById('raiz');
if (!raiz) throw new Error('No se ha encontrado el elemento raíz');

createRoot(raiz).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
