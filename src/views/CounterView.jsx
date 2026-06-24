import React, { useContext } from "react";
import Increment from "../components/Increment";
import Decrement from "../components/Decrement";
import { CounterContext } from "../context/CounterContext";

/**
 * VISTA: COUNTER VIEW
 * 
 * Esta vista muestra el funcionamiento de CounterContext reuniendo los componentes
 * Increment y Decrement, que leen y escriben sobre el mismo estado global.
 */
export default function CounterView() {
  const { count } = useContext(CounterContext);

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
      <h2 style={{ color: "#28a745", marginBottom: "10px" }}>☁️ Demostración de Context API: Contador Global</h2>
      <p style={{ color: "#666", lineHeight: "1.5" }}>
        Aquí tenemos dos componentes independientes: <strong>Incrementar</strong> y <strong>Decrementar</strong>.
        Ambos se comunican directamente a través de `CounterContext` sin pasarse datos entre sí por props.
      </p>

      <div
        style={{
          fontSize: "2rem",
          fontWeight: "bold",
          textAlign: "center",
          margin: "20px 0",
          color: "#333",
          padding: "15px",
          backgroundColor: "#e8f7ec",
          borderRadius: "8px",
          border: "1px solid #c3ebd0",
        }}
      >
        Valor del Contador Global: {count}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginTop: "10px",
        }}
      >
        <Increment />
        <Decrement />
      </div>
    </div>
  );
}
