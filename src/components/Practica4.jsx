import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import GUI from "lil-gui";
import { RectAreaLightHelper } from "three/examples/jsm/helpers/RectAreaLightHelper.js";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";

const Practica4 = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // === Escena, cámara y renderer ===
    const scene = new THREE.Scene();
    const sizes = { width: window.innerWidth, height: window.innerHeight };

    const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
    camera.position.set(1, 1, 2);
    scene.add(camera);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    mountRef.current.appendChild(renderer.domElement);

    // === Modelo GLB ===
    const loader = new GLTFLoader();
    loader.load("/assets/RobotExpressive.glb", (gltf) => {
      gltf.scene.traverse((child) => {
        if (child.isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });
      gltf.scene.position.set(0.5, -0.7, -1);
      gltf.scene.scale.set(0.3, 0.3, 0.3);
      scene.add(gltf.scene);
    });

    // === Objetos ===
    const material = new THREE.MeshStandardMaterial({ roughness: 0.4 });

    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 32), material);
    sphere.position.x = -1.5;
    sphere.castShadow = true;

    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), material);
    cube.castShadow = true;

    const torus = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.2, 32, 64), material);
    torus.position.x = 1.5;
    torus.castShadow = true;

    const plane = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), material);
    plane.rotation.x = -Math.PI * 0.5;
    plane.position.y = -0.65;
    plane.receiveShadow = true;

    scene.add(sphere, cube, torus, plane);

    // === Luces ===
    const ambientLight = new THREE.AmbientLight(0x00ffff, 1.2);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xff00ff, 1.5);
    directionalLight.position.set(2, 3, 2);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    const hemisphereLight = new THREE.HemisphereLight(0x0000ff, 0xff0000, 0.6);
    scene.add(hemisphereLight);

    const pointLight = new THREE.PointLight(0x00ff00, 2.5, 10, 2);
    pointLight.position.set(-2, 2, 2);
    pointLight.castShadow = true;
    scene.add(pointLight);

    const spotLight = new THREE.SpotLight(0x78ff00, 2, 10, Math.PI * 0.1, 0.25, 1);
    spotLight.position.set(0, 2, 3);
    spotLight.castShadow = true;
    scene.add(spotLight);

    RectAreaLightUniformsLib.init();
    const rectAreaLight = new THREE.RectAreaLight(0x4e00ff, 5, 3, 3);
    rectAreaLight.position.set(-1.5, 0, 1.5);
    rectAreaLight.lookAt(0, 1, 0);
    scene.add(rectAreaLight);

    // === Helpers ===
    scene.add(new THREE.HemisphereLightHelper(hemisphereLight, 0.2));
    scene.add(new THREE.DirectionalLightHelper(directionalLight, 0.2));
    scene.add(new THREE.PointLightHelper(pointLight, 0.2));
    scene.add(new RectAreaLightHelper(rectAreaLight));
    scene.add(new THREE.AxesHelper(2));

    // === Controles ===
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // ===== HUD para evidencias (opcional) =====
    const hud = document.createElement("div");
    hud.style.cssText = `
      position:fixed; right:12px; top:12px; z-index:9999;
      background:rgba(0,0,0,.6); color:#fff; padding:8px 10px;
      font:12px/1.3 system-ui, sans-serif; border-radius:8px
    `;
    document.body.appendChild(hud);
    const updateHud = () => {
      hud.innerHTML = `
        <div><b>Ambient Intensity:</b> ${ambientLight.intensity.toFixed(2)}</div>
        <div><b>Ambient Color:</b> #${ambientLight.color.getHexString()}</div>
        <div><b>Point Intensity:</b> ${pointLight.intensity.toFixed(2)}</div>
      `;
    };
    updateHud();

    // === lil-gui ===
    const gui = new GUI();

    // Luz ambiental: intensidad
    gui
      .add(ambientLight, "intensity")
      .min(0)
      .max(3)
      .step(0.001)
      .name("Ambient Intensity")
      .onChange((val) => {
        console.log("Ambient Intensity:", val);
        updateHud();
      });

    // Luz ambiental: color
    gui
      .addColor({ color: ambientLight.color.getHex() }, "color")
      .name("Ambient Color")
      .onChange((v) => {
        ambientLight.color.set(v);
        console.log("Ambient Color:", v);
        updateHud();
      });

    // Luz puntual: intensidad
    gui
      .add(pointLight, "intensity")
      .min(0)
      .max(5)
      .step(0.1)
      .name("Point Intensity")
      .onChange((val) => {
        console.log("Point Intensity:", val);
        updateHud();
      });

    // === Resize ===
    const handleResize = () => {
      sizes.width = window.innerWidth;
      sizes.height = window.innerHeight;
      camera.aspect = sizes.width / sizes.height;
      camera.updateProjectionMatrix();
      renderer.setSize(sizes.width, sizes.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener("resize", handleResize);

    // === Animación ===
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      sphere.rotation.y = 0.1 * t;
      cube.rotation.y = 0.1 * t;
      torus.rotation.y = 0.1 * t;
      sphere.rotation.x = 0.15 * t;
      cube.rotation.x = 0.15 * t;
      torus.rotation.x = 0.15 * t;

      controls.update();
      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };
    animate();

    // === Cleanup ===
    return () => {
      window.removeEventListener("resize", handleResize);
      gui.destroy();
      document.body.contains(hud) && document.body.removeChild(hud);
      controls.dispose();
      renderer.dispose();
      mountRef.current && mountRef.current.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
};

export default Practica4;
