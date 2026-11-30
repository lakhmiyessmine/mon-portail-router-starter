import React from 'react';
import ReactDOM from 'react-dom/client';
// QUAND DÉCLARER BrowserRouter ? Une seule fois à la racine de l'application.
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);