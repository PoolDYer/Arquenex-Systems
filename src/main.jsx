import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import Solicitud from './components/Solicitud';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/^\/cotizar\/?$/.test(window.location.pathname) ? <Solicitud /> : <App />}
  </React.StrictMode>
);
