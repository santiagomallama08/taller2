// src/pages/Prac_3.jsx
import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Practica3 from "../components/Practica3";

const Prac_3 = () => {
  return (
    <Canvas
      className="position-absolute w-100 h-100"
      style={{ position: "fixed", width: "100vw", height: "100vh" }}
      camera={{ position: [10, 6, 11], fov: 40 }}
      shadows
    >
      <ambientLight intensity={0.1} />
      <Environment preset="city" />

      {/* Helper de ejes (no necesita importación) */}
      <axesHelper args={[2]} />

      <Practica3 />
      <OrbitControls enableRotate enablePan enableZoom />
    </Canvas>
  );
};

export default Prac_3;
