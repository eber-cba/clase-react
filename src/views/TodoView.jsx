import React from "react";
import ToDoList from "../components/ToDoList";

/**
 * VISTA: TODO VIEW
 * 
 * Envuelve el componente ToDoList para presentarlo como una sección en la navegación.
 */
export default function TodoView() {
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
      <h2 style={{ color: "#17a2b8", marginBottom: "15px" }}>📋 Lista de Tareas (Estado Local)</h2>
      <p style={{ color: "#666", lineHeight: "1.5", marginBottom: "20px" }}>
        Este es un ejemplo clásico de un **Estado Local** (`useState` dentro de `ToDoList`). 
        A diferencia de los estados globales en los contextos, este estado se destruye cuando sales
        de esta vista y regresas, demostrando a los alumnos la diferencia de ciclo de vida entre
        estados locales y globales.
      </p>

      <div
        style={{
          maxWidth: "500px",
          margin: "0 auto",
          padding: "20px",
          border: "1px solid #eee",
          borderRadius: "8px",
          backgroundColor: "#fafafa",
        }}
      >
        <ToDoList />
      </div>
    </div>
  );
}
