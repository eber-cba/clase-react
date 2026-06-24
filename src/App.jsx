import React from "react";
import { Routes, Route } from "react-router-dom"; // Importamos los componentes de enrutamiento

// 1. IMPORTACIÓN DE PROVEEDORES (CONTEXTOS GLOBALES)
import { CounterProvider } from "./context/CounterContext";
import { MyProvider } from "./context/MyContext";

// 2. IMPORTACIÓN DE VISTAS (PÁGINAS)
import Home from "./views/Home";
import CounterView from "./views/CounterView";
import SharedStateView from "./views/SharedStateView";
import TodoView from "./views/TodoView";
import LoginView from "./views/LoginView";

// 3. IMPORTACIÓN DE COMPONENTES ESTRUCTURALES
import Navbar from "./components/Navbar";

/**
 * COMPONENTE PRINCIPAL: App.jsx
 * 
 * En este archivo configuramos los proveedores globales de datos (Context Providers)
 * y el mapa de navegación (Rutas).
 * 
 * La regla fundamental:
 * - Los proveedores envuelven todo el árbol de componentes/rutas para que cualquier
 *   vista que cargue el Router tenga acceso inmediato a esos estados globales.
 */
function App() {
  return (
    // Envolvemos con el proveedor del contador
    <CounterProvider>
      {/* Envolvemos también con nuestro otro proveedor personalizado */}
      <MyProvider>
        
        {/* Navbar se muestra en todas las rutas de la app */}
        <Navbar />

        {/* Contenedor principal para las diferentes páginas */}
        <main
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            padding: "0 20px 40px 20px",
            fontFamily: "'Segoe UI', sans-serif",
          }}
        >
          {/* Definimos el switch de rutas */}
          <Routes>
            {/* Cada Route conecta una URL específica (path) con su componente (element) */}
            <Route path="/" element={<Home />} />
            <Route path="/contador" element={<CounterView />} />
            <Route path="/compartido" element={<SharedStateView />} />
            <Route path="/tareas" element={<TodoView />} />
            <Route path="/login" element={<LoginView />} />
          </Routes>
        </main>

      </MyProvider>
    </CounterProvider>
  );
}

export default App;
