import React from "react";
import Login from "../components/Login";

/**
 * VISTA: LOGIN VIEW
 * 
 * Envuelve el componente Login para mostrarlo de forma centrada y limpia en su propia ruta.
 */
export default function LoginView() {
  return (
    <div
      style={{
        padding: "25px",
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        fontFamily: "'Segoe UI', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "400px",
      }}
    >
      <h2 style={{ color: "#6c757d", marginBottom: "20px" }}>🔑 Formulario de Ingreso (Estado Local)</h2>
      <p style={{ color: "#666", lineHeight: "1.5", textAlign: "center", maxWidth: "600px", marginBottom: "30px" }}>
        Este formulario utiliza estados locales (`useState`) para controlar las entradas del usuario (inputs controlados).
        Es el paso previo antes de conectar la autenticación con un contexto global (como un AuthContext en JWT).
      </p>

      <Login />
    </div>
  );
}
