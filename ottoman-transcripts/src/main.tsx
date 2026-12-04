import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../../src/styles/theme.css';
import './static.css';
import { StaticApp } from './StaticApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StaticApp />
  </StrictMode>
);
