import React, { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

/**
 * COMPONENTE INCREMENT
 * 
 * Consume `CounterContext` para aumentar el valor del contador global.
 */
export default function Increment() {
  // Extraemos el contador y la función para cambiarlo del contexto global
  const { count, setCount } = useContext(CounterContext);

  return (
    <div
      style={{
        padding: "15px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        margin: "10px 0",
        backgroundColor: "#f9f9f9",
      }}
    >
      <h4>Componente Incrementar</h4>
      <p>Valor actual: <strong>{count}</strong></p>
      <button
        style={{
          padding: "8px 16px",
          backgroundColor: "#28a745",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
        onClick={() => setCount(count + 1)}
      >
        Incrementar (+1)
      </button>
    </div>
  );
}
