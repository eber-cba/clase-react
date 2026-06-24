import React from "react";
import { useState, useEffect } from "react";
function Nombres() {
  const [nombres, setNombres] = useState();
  useEffect(() => {
    console.log("hola");
  });

  return (
    <div>
      <input
        value={nombres}
        type="text"
        onChange={(e) => setNombres(e.target.value)}
      />
      <p>{nombres}</p>
    </div>
  );
}

export default Nombres;
