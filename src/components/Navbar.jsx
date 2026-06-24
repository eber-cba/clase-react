import React from "react";
import { NavLink } from "react-router-dom";

/**
 * COMPONENTE: NAVBAR
 * 
 * Este componente utiliza `NavLink` de `react-router-dom` para crear enlaces de navegación.
 * `NavLink` es ideal para barras de navegación porque nos permite detectar automáticamente
 * la ruta activa y aplicarle estilos diferenciados (por ejemplo, poner el enlace en negrita o color azul).
 */
export default function Navbar() {
  // Función para definir estilos dinámicos de los enlaces activos
  const activeStyle = ({ isActive }) => ({
    textDecoration: "none",
    color: isActive ? "#007bff" : "#555",
    fontWeight: isActive ? "bold" : "normal",
    borderBottom: isActive ? "2px solid #007bff" : "none",
    paddingBottom: "5px",
    fontSize: "1.05rem",
    transition: "all 0.2s ease-in-out",
  });

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e0e0e0",
        boxShadow: "0 2px 4px rgba(0,0,0,0.04)",
        fontFamily: "'Segoe UI', sans-serif",
        marginBottom: "25px",
      }}
    >
      <div style={{ fontSize: "1.3rem", fontWeight: "bold", color: "#007bff" }}>
        🏫 React Clase
      </div>
      <div style={{ display: "flex", gap: "20px" }}>
        <NavLink to="/" style={activeStyle}>
          Inicio
        </NavLink>
        <NavLink to="/contador" style={activeStyle}>
          Contador (Context)
        </NavLink>
        <NavLink to="/compartido" style={activeStyle}>
          Compartido (Context)
        </NavLink>
        <NavLink to="/tareas" style={activeStyle}>
          Tareas (Local)
        </NavLink>
        <NavLink to="/login" style={activeStyle}>
          Ingresar
        </NavLink>
      </div>
    </nav>
  );
}
