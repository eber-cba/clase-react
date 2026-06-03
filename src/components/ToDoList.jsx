import React from "react";

function ToDoList() {
  const [tarea, setTarea] = React.useState("");
  const [tareas, setTareas] = React.useState([
    "Comprar leche",
    "Hacer ejercicio",
    "Llamar a mamá",
  ]);
  const colores = ["red", "green", "blue", "yellow", "orange"];
  function handleOnChange(e) {
    setTarea(e.target.value);
  }
  function handleSubmit(e) {
    e.preventDefault();

    setTareas([...tareas, tarea]);
    setTarea("");
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          onChange={handleOnChange}
          type="text"
          placeholder="Agregar tarea..."
          value={tarea}
        />
        <button type="submit">Agregar</button>
      </form>

      <h2>Lista de Tareas</h2>
      <ul>
        {tareas.map((tarea, index) => (
          <li st key={index}>
            {tarea}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;
