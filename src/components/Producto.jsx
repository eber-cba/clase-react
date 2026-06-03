import React from "react";

export default function Producto() {
  const productos = [
    { id: 1, nombre: "Producto 1" },
    { id: 2, nombre: "Producto 2" },
    { id: 3, nombre: "Producto 3" },
  ];
  const Nombres = ["Gabi", "Jorge", "Maria"];
  return (
    <div>
      <h2>Producto</h2>
      <ul>
        {productos.map((producto) => (
          <li key={producto.id}>{producto.nombre}</li>
        ))}
      </ul>

      <h2>Nombres</h2>
      <ul>
        {Nombres.map((nombre, index) => (
          <li key={index}>{nombre}</li>
        ))}
      </ul>
    </div>
  );
}
