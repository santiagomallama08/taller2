// src/pages/Prac_2.jsx
import React from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Practica2 from "../components/Practica2";

const Prac_2 = () => {
  return (
    <Canvas
      className="position-absolute w-100 h-100"
      style={{ position: "fixed", width: "100vw", height: "100vh" }}
      camera={{ position: [10, 5, 10], fov: 40 }}
      shadows
    >
      {/* Escenario */}
      <ambientLight intensity={1} />
      <directionalLight position={[5, 20, 5]} intensity={1.2} castShadow />
      <Environment preset="city" />
      <axesHelper args={[2]} />

      {/* Piso */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#e6e6e6" />
      </mesh>

      {/* Lógica de la práctica */}
      <Practica2 />

      <OrbitControls enableRotate />
    </Canvas>
  );
};

export default Prac_2;
