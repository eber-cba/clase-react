# 🚀 Guía Práctica: Context API en React

Esta guía está diseñada para ayudarte a comprender el uso de **Context API** para gestionar el estado global en tus aplicaciones de React y cómo integrarlo de forma sencilla con **React Router**.

---

## 1. ¿Qué problema resuelve Context API?

En React, los datos fluyen de padres a hijos a través de las `props`. Cuando un componente muy abajo en el árbol necesita un dato del componente raíz, debemos pasar esa prop a través de todos los niveles intermedios, aunque esos componentes intermedios no la utilicen. A este problema se le llama **Prop Drilling**.

```mermaid
graph TD
    A[Componente Abuelo (Tiene el Estado)] -->|prop| B[Componente Padre]
    B -->|prop| C[Componente Hijo]
    C -->|prop| D[Componente Nieto (Usa el Estado)]
    style A fill:#4CAF50,stroke:#388E3C,stroke-width:2px,color:#fff
    style B fill:#9E9E9E,stroke:#757575,stroke-width:2px,color:#fff
    style C fill:#9E9E9E,stroke:#757575,stroke-width:2px,color:#fff
    style D fill:#2196F3,stroke:#1976D2,stroke-width:2px,color:#fff
```

**Context API** actúa como una "nube de datos" a la que cualquier componente puede acceder directamente sin pasar por intermediarios.

```mermaid
graph TD
    subgraph Contexto Global (Nube)
        State[(Estado Global)]
    end
    A[Componente Abuelo] -->|Provee| State
    D[Componente Nieto] -.->|Consume Directamente| State
    style State fill:#FF9800,stroke:#F57C00,stroke-width:2px,color:#fff
    style A fill:#4CAF50,stroke:#388E3C,stroke-width:2px,color:#fff
    style D fill:#2196F3,stroke:#1976D2,stroke-width:2px,color:#fff
```

---

## 2. Los 3 Pasos Clave de Context API

Para usar un contexto en React, siempre seguimos estos tres pasos fundamentales:

### Paso 1: Crear el Contexto
Usamos la función `createContext()` de React. Esto crea el canal de comunicación.

```jsx
import { createContext } from "react";

// 1. Creamos el contexto
export const MiContexto = createContext();
```

### Paso 2: Proveer el Contexto
Envolvemos los componentes que necesitan acceder a los datos con el componente `<MiContexto.Provider>` y le pasamos el atributo `value` (los datos que queremos compartir).

```jsx
import { useState } from "react";
import { MiContexto } from "./MiContexto";

export default function App() {
  const [data, setData] = useState("Hola desde el Estado Global");

  return (
    // 2. Proveemos el contexto y definimos el valor compartido
    <MiContexto.Provider value={{ data, setData }}>
      <ComponenteHijo />
    </MiContexto.Provider>
  );
}
```

### Paso 3: Consumir el Contexto
En cualquier componente hijo envuelto por el proveedor, usamos el hook `useContext()` para extraer la información.

```jsx
import { useContext } from "react";
import { MiContexto } from "./MiContexto";

export default function ComponenteNieto() {
  // 3. Consumimos el contexto directamente
  const { data, setData } = useContext(MiContexto);

  return (
    <div>
      <p>Valor global: {data}</p>
      <button onClick={() => setData("¡Estado actualizado!")}>
        Actualizar Estado
      </button>
    </div>
  );
}
```

---

## 3. Modularizar el Contexto (Buenas Prácticas)

Para mantener tu código limpio y profesional, es una excelente práctica agrupar la creación del contexto y su componente proveedor en un solo archivo dentro de la carpeta `src/context/`.

### Ejemplo: `CounterContext.jsx`

```jsx
import { createContext, useState } from "react";

// 1. Creamos y exportamos el contexto para que lo consuman los componentes
export const CounterContext = createContext();

// 2. Creamos el proveedor modular que gestiona su propio estado
export const CounterProvider = ({ children }) => {
  const [count, setCount] = useState(0);

  return (
    <CounterContext.Provider value={{ count, setCount }}>
      {children} {/* Permite que cualquier componente hijo se renderice dentro */}
    </CounterContext.Provider>
  );
};
```

---

## 4. Integrar Context con React Router 🚦

Cuando usamos rutas en nuestra aplicación, el flujo de datos no cambia. La regla de oro es: **El Provider debe envolver a los componentes que definen las rutas (como `BrowserRouter` o estar justo dentro de él) para que todas las páginas tengan acceso al contexto.**

### Estructura en `App.jsx`

```jsx
import { Routes, Route } from "react-router-dom";
import { CounterProvider } from "./context/CounterContext";
import Navbar from "./components/Navbar";
import Home from "./views/Home";
import Contador from "./views/CounterView";

function App() {
  return (
    // Envolvemos toda nuestra aplicación con el proveedor global
    <CounterProvider>
      <Navbar />
      <main className="container mt-4">
        <Routes>
          {/* Todas estas vistas y sus hijos podrán consumir CounterContext */}
          <Route path="/" element={<Home />} />
          <Route path="/contador" element={<Contador />} />
        </Routes>
      </main>
    </CounterProvider>
  );
}

export default App;
```

> [!IMPORTANT]
> Si un componente está **fuera** del `<CounterProvider>`, al intentar consumir el contexto con `useContext(CounterContext)` obtendrá `undefined` y la aplicación fallará. ¡Asegúrate siempre de que tus componentes estén envueltos por su respectivo proveedor!

---

## 💡 Resumen para clase
1. **Contexto**: Es la nube de datos global de tu aplicación.
2. **Provider**: El encargado de suministrar el estado global a sus hijos a través del prop `value`.
3. **useContext**: El hook que te permite conectarte a la nube de datos desde cualquier componente hijo de forma inmediata.
4. **Rutas**: Envolver las rutas (`<Routes>`) con el `Provider` garantiza que el estado global persista y esté disponible sin importar a qué página navegue el usuario.
