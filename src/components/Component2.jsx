import React, { useContext } from "react";
import { MyContext } from "../context/MyContext"; // Importamos el contexto modular

/**
 * COMPONENTE 2: Lee el Estado Global
 * 
 * Este componente demuestra la reactividad de React. Aunque está en un archivo separado
 * y no está emparentado directamente por props con el Componente 1, se volverá a renderizar
 * automáticamente mostrando el valor actualizado en tiempo real cada vez que el Componente 1
 * modifique el contexto.
 */
export default function Component2() {
  // Consumimos únicamente el valor 'data' del contexto (no necesitamos el setter)
  const { data } = useContext(MyContext);

  return (
    <div
      style={{
        border: "2px solid #fff",
        padding: "20px",
        margin: "15px 0",
        backgroundColor: "#b32424",
        borderRadius: "8px",
        color: "white",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h3>Componente 2 (Solo Lector)</h3>
      <p>Este componente solo lee del estado global, sin recibir props.</p>
      <div
        style={{
          padding: "10px",
          backgroundColor: "rgba(255,255,255,0.1)",
          borderRadius: "4px",
          fontSize: "1.3rem",
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        Valor leído desde Context: {data}
      </div>
    </div>
  );
}
