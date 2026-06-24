import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // Importamos el enrutador del navegador
import App from "./App.jsx";
import "./index.css";

/**
 * ARCHIVO DE ENTRADA PRINCIPAL: main.jsx
 * 
 * Para que el enrutamiento funcione en toda nuestra aplicación de React,
 * debemos envolver el componente raíz <App /> dentro de <BrowserRouter>.
 * Esto habilita el uso de Hooks como useNavigate, useParams, y componentes como Routes/Route.
 */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
