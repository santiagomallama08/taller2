// src/components/Practica-2.jsx
import React, { useEffect, useRef } from "react";

const Practica2 = () => {
  const groupRef = useRef(null);

  useEffect(() => {
    if (!groupRef.current) return;
    // Transformaciones solicitadas
    groupRef.current.rotation.y = Math.PI / 4;  // 45° en Y
    groupRef.current.scale.set(1.5, 1.5, 1.5);  // 150%
    groupRef.current.position.set(0, 2, 0);     // subir 2 en Y
  }, []);

  return (
    <group ref={groupRef}>
      {/* 3 cubos dentro del grupo */}
      <mesh position={[-1.5, 0.5, 0]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff7675" />
      </mesh>

      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#55efc4" />
      </mesh>

      <mesh position={[1.5, 0.5, 0]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#74b9ff" />
      </mesh>
    </group>
  );
};

export default Practica2;
