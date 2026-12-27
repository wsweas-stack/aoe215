import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import PressPageInjector from './components/PressPageInjector';
import './styles/press-page.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <PressPageInjector />
  </React.StrictMode>
);
