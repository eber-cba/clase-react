import React from "react";

/**
 * VISTA: HOME
 * 
 * Esta es la página de bienvenida de la aplicación, diseñada de forma didáctica
 * para que los alumnos entiendan la estructura de enrutamiento.
 */
export default function Home() {
  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#f0f2f5",
        borderRadius: "12px",
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        color: "#333",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      }}
    >
      <h1 style={{ color: "#007bff", marginBottom: "15px" }}>
        🎓 ¡Bienvenidos a la última clase de React!
      </h1>
      <p style={{ fontSize: "1.2rem", lineHeight: "1.6", color: "#555" }}>
        Esta aplicación de demostración está diseñada para consolidar dos de los conceptos
        más avanzados e importantes del desarrollo con React:
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginTop: "25px",
        }}
      >
        <div
          style={{
            padding: "20px",
            backgroundColor: "#fff",
            borderRadius: "8px",
            borderLeft: "5px solid #28a745",
            boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
          }}
        >
          <h3 style={{ color: "#28a745", marginTop: 0 }}>🚦 React Router DOM</h3>
          <p style={{ margin: 0, color: "#666" }}>
            Navegación fluida y rápida en una Single Page Application (SPA). Cambia de
            "páginas" al instante sin recargar el navegador.
          </p>
        </div>

        <div
          style={{
            padding: "20px",
            backgroundColor: "#fff",
            borderRadius: "8px",
            borderLeft: "5px solid #ff9800",
            boxShadow: "0 2px 4px rgba(0,0,0,0.02)",
          }}
        >
          <h3 style={{ color: "#ff9800", marginTop: 0 }}>☁️ Context API</h3>
          <p style={{ margin: 0, color: "#666" }}>
            El estado global definitivo. Permite compartir datos entre componentes
            sin importar lo lejos que estén en el árbol, evitando el Prop Drilling.
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: "30px",
          padding: "15px",
          backgroundColor: "#e8f4fd",
          borderRadius: "8px",
          border: "1px solid #b8daff",
        }}
      >
        <h4 style={{ color: "#004085", margin: "0 0 8px 0" }}>💡 Desafío didáctico para la clase:</h4>
        <p style={{ margin: 0, color: "#004085" }}>
          Prueba a navegar a las secciones **Contador** o **Estado Compartido**, realiza
          cambios en el estado global (como incrementar el valor) y cambia de página usando el Navbar.
          ¡Verás cómo el estado persiste entre rutas gracias a que los Proveedores envuelven las rutas!
        </p>
      </div>
    </div>
  );
}
