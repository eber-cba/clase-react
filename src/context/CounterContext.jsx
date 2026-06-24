import React, { createContext, useState } from "react";

/**
 * 1. CREACIÓN DEL CONTEXTO DEL CONTADOR
 * 
 * Creamos el contexto para compartir el estado de un contador de forma global.
 */
export const CounterContext = createContext();

/**
 * 2. PROVEEDOR DEL CONTADOR (COUNTER PROVIDER)
 * 
 * Este componente almacena el estado global del contador (`count` y `setCount`)
 * y lo disponibiliza para cualquier vista o componente envuelto por él.
 */
export const CounterProvider = ({ children }) => {
  const [count, setCount] = useState(0); // Estado inicial en 0

  return (
    // Compartimos el valor actual y la función para modificarlo como un objeto
    <CounterContext.Provider value={{ count, setCount }}>
      {children}
    </CounterContext.Provider>
  );
};

export default CounterProvider;
