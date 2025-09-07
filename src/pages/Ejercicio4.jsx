import React, { useState } from "react";
import Objgrupo from "../components/objgrupo";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";

const presets = ["warehouse", "sunset", "night"];

const Ejercicio4 = () => {
  const [preset, setPreset] = useState(presets[0]);

  return (
    <div style={{ padding: "2rem" }}>
      <h3>Agrupacion de Elementos con @react-three/fiber</h3>

      <div style={{ marginBottom: "1rem" }}>
        {presets.map((p) => (
          <button
            key={p}
            onClick={() => setPreset(p)}
            style={{
              marginRight: "0.5rem",
              background: preset === p ? "#ccc" : "#eee",
              border: "1px solid #888",
              padding: "0.5rem 1rem",
              cursor: "pointer",
            }}
          >
            {p}
          </button>
        ))}
      </div>

      <div style={{ height: "600px" }}>
        <Canvas
          className="position-absolute w-100 h-100"
          style={{ position: "fixed", width: "100vw", height: "100vh" }}
          camera={{ position: [10, 5, 10], fov: 40 }}
        >
          <axesHelper args={[2]} />
          <Environment preset={preset} />
          <Objgrupo/>
          <OrbitControls enableRotate={true} />
        </Canvas>
      </div>
    </div>
  );
};

export default Ejercicio4;
