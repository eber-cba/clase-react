import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Producto from "./components/Producto";
import { useState } from "react";
import Login from "./components/Login";
import ToDoList from "./components/ToDoList";

function App() {
  return (
    <>
      {/*  <Producto /> */}
      <ToDoList />
    </>
  );
}

export default App;
