import React, { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

/**
 * COMPONENTE DECREMENT
 * 
 * Consume `CounterContext` para disminuir el valor del contador global.
 */
export default function Decrement() {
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
      <h4>Componente Decrementar</h4>
      <p>Valor actual: <strong>{count}</strong></p>
      <button
        style={{
          padding: "8px 16px",
          backgroundColor: "#dc3545",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
        onClick={() => setCount(count - 1)}
      >
        Decrementar (-1)
      </button>
    </div>
  );
}
