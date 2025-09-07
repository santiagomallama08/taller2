// src/pages/Prac_4.jsx
import React from "react";
import Practica4 from "../components/Practica4";

const Prac_4 = () => {
  // Practica4 ya crea su renderer y dibuja en un <div>, no uses <Canvas> aquí
  return (
    <div style={{ position: "fixed", inset: 0 }}>
      <Practica4 />
    </div>
  );
};

export default Prac_4;
