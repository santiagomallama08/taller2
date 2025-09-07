import { Canvas, useLoader } from "@react-three/fiber";
import React, { useRef, useEffect } from "react";
import { TextureLoader } from "three";

const Lab1 = () => {
  const cubeTexture = useLoader(TextureLoader, "/assets/texture1.jpg");
  const sphereTexture = useLoader(TextureLoader, "/assets/texture2.jpg");
  const coneTexture = useLoader(TextureLoader, "/assets/alpha.png");
  const coneTexture1 = useLoader(TextureLoader, "/assets/texture1.jpg");
  const albedoTexture = useLoader(TextureLoader, "/assets/texture1.jpg");
  const alphaTexture = useLoader(TextureLoader, "/assets/alpha.png");

  const boxRef = useRef();
  const esfeRef = useRef();
  const group1Ref = useRef();
  const group2Ref = useRef();
  const group3Ref = useRef();

  useEffect(() => {
    let animationFrameId;

    const animate = () => {
      if (boxRef.current && esfeRef.current) {
        boxRef.current.rotation.x += 0.01;
        boxRef.current.rotation.y += 0.01;
        esfeRef.current.rotation.x += 0.01;
        esfeRef.current.rotation.y += 0.01;
      }
      // Rotación animada de los grupos
      if (group1Ref.current) {
        group1Ref.current.rotation.y += 0.005;
      }
      if (group2Ref.current) {
        group2Ref.current.rotation.x += 0.005;
      }
      if (group3Ref.current) {
        group3Ref.current.rotation.z += 0.005;
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <>
      {/* Iluminación */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />

      {/* Base: plano que actúa como suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="lightgray" />
      </mesh>

      {/* Grupo 1: Cubo, Esfera, Cono */}
      <group
        ref={group1Ref}
        position={[-8, 1, 0]}
        rotation={[8, 0, 0]}
        scale={[1.2, 1.2, 1.2]}
      >
        {/* Cubo */}
        <mesh ref={boxRef} position={[-2, 1, 0]} castShadow>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial map={cubeTexture} />
        </mesh>
        {/* Esfera */}
        <mesh ref={esfeRef} position={[0, 1, 0]} castShadow>
          <sphereGeometry args={[1.5, 32, 32]} />
          <meshStandardMaterial map={sphereTexture} />
        </mesh>
        {/* Cono */}
        <mesh position={[2, 0, 0]} castShadow>
          <coneGeometry args={[1, 3, 32]} />
          <meshStandardMaterial map={coneTexture} />
        </mesh>
      </group>

      {/* Grupo 2: Cilindro, Torus, Esfera */}
      <group
        ref={group2Ref}
        position={[0, 2, 0]}
        rotation={[10, 0, 0]}
        scale={[0.9, 0.9, 0.9]}
      >
        {/* Cilindro */}
        <mesh position={[-2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
          <meshStandardMaterial map={coneTexture1} />
        </mesh>
        {/* Torus */}
        <mesh position={[0, 0, 0]} castShadow>
          <torusGeometry args={[1, 0.4, 16, 100]} />
          <meshStandardMaterial map={albedoTexture} alphaMap={alphaTexture} transparent={true} />
        </mesh>
        {/* Esfera */}
        <mesh position={[2, 1, 0]} castShadow>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial map={sphereTexture} />
        </mesh>
      </group>

      {/* Grupo 3: Esfera, Cono, Cubo */}
      <group
        ref={group3Ref}
        position={[8, 2, 0]}
        rotation={[15, 0, 0]}
        scale={[1, 1, 1]}
      >
        {/* Esfera */}
        <mesh position={[-2, 1, 0]} castShadow>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial map={sphereTexture} />
        </mesh>
        {/* Cono */}
        <mesh position={[0, 0, 0]} castShadow>
          <coneGeometry args={[1, 3, 32]} />
          <meshStandardMaterial map={coneTexture} />
        </mesh>
        {/* Cubo */}
        <mesh position={[2, 1, 0]} castShadow>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial map={cubeTexture} />
        </mesh>
      </group>
    </>
  );
};

export default Lab1;