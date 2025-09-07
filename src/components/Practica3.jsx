// src/components/Practica3Scene.jsx
import React, { useEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";

export default function Practica3() {
  const { scene: robot } = useGLTF("/assets/RobotExpressive.glb");
  const rectRef = useRef();

  useEffect(() => {
    RectAreaLightUniformsLib.init();
    robot.traverse((c) => {
      if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; }
    });
  }, [robot]);

  useEffect(() => {
    if (rectRef.current) rectRef.current.lookAt(0, 1, 0);
  }, []);

  return (
    <>
      {/* Piso */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.65, 0]} receiveShadow>
        <planeGeometry args={[5, 5]} />
        <meshStandardMaterial roughness={0.4} />
      </mesh>

      {/* Objetos de prueba */}
      <mesh position={[-1.5, 0.75, 0]} castShadow>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.375, 0]} castShadow>
        <boxGeometry args={[0.75, 0.75, 0.75]} />
        <meshStandardMaterial roughness={0.4} />
      </mesh>
      <mesh position={[1.5, 0.9, 0]} castShadow>
        <torusGeometry args={[0.3, 0.2, 32, 64]} />
        <meshStandardMaterial roughness={0.4} />
      </mesh>

      {/* Modelo */}
      <primitive object={robot} position={[0.5, -0.7, -1]} scale={0.3} />

      {/* === Luces (mismos valores que tu Three.js) === */}
      <ambientLight color={"#00ffff"} intensity={1.2} />

      <directionalLight
        color={"#ff00ff"}
        intensity={1.5}
        position={[2, 3, 2]}
        castShadow
      />

      <hemisphereLight
        skyColor={"#0000ff"}
        groundColor={"#ff0000"}
        intensity={0.6}
      />

      <pointLight
        color={"#00ff00"}
        intensity={2.5}
        distance={10}
        decay={2}
        position={[-2, 2, 2]}
        castShadow
      />

      <spotLight
        color={"#78ff00"}
        intensity={2}
        position={[0, 2, 3]}
        angle={Math.PI * 0.1}
        penumbra={0.25}
        distance={10}
        castShadow
      />

      <rectAreaLight
        ref={rectRef}
        color={"#4e00ff"}
        intensity={5}
        width={3}
        height={3}
        position={[-1.5, 0, 1.5]}
      />
    </>
  );
}
