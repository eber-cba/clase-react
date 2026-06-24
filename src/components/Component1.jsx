import React, { useContext } from "react";
import { MyContext } from "../context/MyContext"; // Importamos el contexto modular

/**
 * COMPONENTE 1: Modifica el Estado Global
 * 
 * Este componente demuestra cómo podemos obtener la función de actualización (`setData`)
 * desde el contexto global para modificar el estado, y cómo también podemos leer el valor (`data`).
 */
export default function Component1() {
  // Consumimos el contexto 'MyContext' usando el hook useContext
  const { data, setData } = useContext(MyContext);

  return (
    <div
      style={{
        border: "2px solid #fff",
        padding: "20px",
        margin: "15px 0",
        backgroundColor: "#2e3b8b",
        borderRadius: "8px",
        color: "white",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h3>Componente 1 (Escritor/Lector)</h3>
      <p>Este componente puede cambiar el estado global de la aplicación.</p>
      <p style={{ fontSize: "1.2rem" }}>
        Valor actual en el contexto: <strong>{data}</strong>
      </p>
      <button
        style={{
          padding: "8px 16px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
        onClick={() => setData(data + 1)}
      >
        Incrementar Estado Global (+1)
      </button>
    </div>
  );
}
