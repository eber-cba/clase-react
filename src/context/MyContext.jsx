import React, { createContext, useState } from "react";

/**
 * 1. CREACIÓN DEL CONTEXTO
 * 
 * Usamos createContext() para fundar nuestro canal de comunicación global.
 * Este objeto será importado por los componentes que deseen consumir los datos
 * a través del hook `useContext`.
 */
export const MyContext = createContext();

/**
 * 2. PROVEEDOR DE CONTEXTO (PROVIDER)
 * 
 * Este componente envolverá a toda la aplicación (o a una parte de ella)
 * y proveerá el estado global a todos los componentes hijos.
 * 
 * `children` representa a todos los componentes envueltos dentro de este proveedor.
 */
export const MyProvider = ({ children }) => {
  // Definimos el estado global que queremos compartir.
  // En este caso, un número simple que inicia en 0.
  const [data, setData] = useState(0);

  return (
    // Pasamos el estado (valor y setter) en un objeto en la propiedad 'value'
    <MyContext.Provider value={{ data, setData }}>
      {children}
    </MyContext.Provider>
  );
};

export default MyProvider;
