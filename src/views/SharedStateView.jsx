import React, { useContext } from "react";
import Component1 from "../components/Component1";
import Component2 from "../components/Component2";
import { MyContext } from "../context/MyContext";

/**
 * VISTA: SHARED STATE VIEW
 * 
 * Esta vista muestra el funcionamiento de MyContext reuniendo los componentes
 * Component1 y Component2 para ilustrar la comunicación entre componentes
 * distantes sin prop-drilling.
 */
export default function SharedStateView() {
  const { data } = useContext(MyContext);

  return (
    <div
      style={{
        padding: "25px",
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <h2 style={{ color: "#007bff", marginBottom: "10px" }}>☁️ Comunicación Libre: Componente 1 y Componente 2</h2>
      <p style={{ color: "#666", lineHeight: "1.5" }}>
        En esta vista, <strong>Componente 1</strong> actúa como escritor y lector, mientras que 
        <strong> Componente 2</strong> actúa únicamente como lector. Al hacer clic en el botón de incrementar del Componente 1,
        el Componente 2 se actualiza automáticamente gracias al estado reactivo global en `MyContext`.
      </p>

      <div
        style={{
          fontSize: "1.8rem",
          fontWeight: "bold",
          textAlign: "center",
          margin: "20px 0",
          color: "#333",
          padding: "15px",
          backgroundColor: "#e8f4fd",
          borderRadius: "8px",
          border: "1px solid #b8daff",
        }}
      >
        Estado Global en MyContext: {data}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginTop: "10px",
        }}
      >
        <Component1 />
        <Component2 />
      </div>
    </div>
  );
}
