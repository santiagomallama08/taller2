import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import GUI from "lil-gui";

const Practica5 = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // === Base ===
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x101015);

    const sizes = { width: window.innerWidth, height: window.innerHeight };

    // Camera
    const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
    camera.position.set(2.8, 2.2, 4.2);
    scene.add(camera);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mountRef.current.appendChild(renderer.domElement);

    // === Luces (key + fill) ===
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(3, 5, 2);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.set(1024, 1024);
    directionalLight.shadow.camera.near = 0.1;
    directionalLight.shadow.camera.far = 20;
    scene.add(directionalLight);

    // === Materiales ===
    const matStandard = new THREE.MeshStandardMaterial({
      color: 0x8899ff,
      metalness: 0.2,
      roughness: 0.5
    });

    const matPhong = new THREE.MeshPhongMaterial({
      color: 0x8899ff,
      shininess: 60, // brillo especular (Phong)
      specular: new THREE.Color(0x222222)
    });

    const matLambert = new THREE.MeshLambertMaterial({
      color: 0x8899ff
    });

    // Material activo (inicia con Standard)
    let currentMaterial = matStandard;

    // === Objetos ===
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 32), currentMaterial);
    sphere.position.set(-1.2, 0.8, 0);
    sphere.castShadow = true;
    sphere.receiveShadow = false;

    const cube = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), currentMaterial);
    cube.position.set(1.2, 0.5, 0);
    cube.castShadow = true;
    cube.receiveShadow = false;

    // Suelo
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.MeshStandardMaterial({ color: 0x303035, roughness: 0.9, metalness: 0 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0;
    ground.receiveShadow = true;

    scene.add(sphere, cube, ground);

    // === Controles de órbita ===
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // === GUI ===
    const gui = new GUI();

    // Carpeta Material
    const matFolder = gui.addFolder("Material");
    const params = {
      materialType: "Standard", // Standard | Phong | Lambert
      color: "#8899ff",
      metalness: matStandard.metalness,
      roughness: matStandard.roughness
    };

    const applyMaterialToObjects = (material) => {
      sphere.material = material;
      cube.material = material;
      currentMaterial = material;
    };

    // selector de tipo
    matFolder.add(params, "materialType", ["Standard", "Phong", "Lambert"])
      .name("Type")
      .onChange((v) => {
        if (v === "Standard") {
          matStandard.color.set(params.color);
          matStandard.metalness = params.metalness;
          matStandard.roughness = params.roughness;
          applyMaterialToObjects(matStandard);
          metalCtrl.domElement.parentElement.style.display = "";
          roughCtrl.domElement.parentElement.style.display = "";
        } else if (v === "Phong") {
          matPhong.color.set(params.color);
          applyMaterialToObjects(matPhong);
          // ocultar sliders que no aplican
          metalCtrl.domElement.parentElement.style.display = "none";
          roughCtrl.domElement.parentElement.style.display = "none";
        } else {
          matLambert.color.set(params.color);
          applyMaterialToObjects(matLambert);
          metalCtrl.domElement.parentElement.style.display = "none";
          roughCtrl.domElement.parentElement.style.display = "none";
        }
      });

    // color común
    matFolder.addColor(params, "color").name("Color").onChange((v) => {
      currentMaterial.color.set(v);
    });

    // metalness/roughness (solo Standard)
    const metalCtrl = matFolder.add(params, "metalness", 0, 1, 0.01).name("Metalness")
      .onChange((v) => {
        if (currentMaterial === matStandard) matStandard.metalness = v;
      });
    const roughCtrl = matFolder.add(params, "roughness", 0, 1, 0.01).name("Roughness")
      .onChange((v) => {
        if (currentMaterial === matStandard) matStandard.roughness = v;
      });

    matFolder.open();

    // Carpeta Luces (para ver sombras bajo distintas condiciones)
    const lightFolder = gui.addFolder("Luces");
    lightFolder.add(ambientLight, "intensity", 0, 2, 0.01).name("Ambient Intensity");
    lightFolder.add(directionalLight, "intensity", 0, 3, 0.01).name("Directional Intensity");
    const dirPos = lightFolder.addFolder("Directional Pos");
    dirPos.add(directionalLight.position, "x", -10, 10, 0.01);
    dirPos.add(directionalLight.position, "y", -10, 10, 0.01);
    dirPos.add(directionalLight.position, "z", -10, 10, 0.01);

    // === Resize ===
    const onResize = () => {
      sizes.width = window.innerWidth;
      sizes.height = window.innerHeight;
      camera.aspect = sizes.width / sizes.height;
      camera.updateProjectionMatrix();
      renderer.setSize(sizes.width, sizes.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener("resize", onResize);

    // === Animate ===
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      sphere.rotation.y = 0.4 * t;
      cube.rotation.y = -0.3 * t;

      controls.update();
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };
    tick();

    // Cleanup
    return () => {
      window.removeEventListener("resize", onResize);
      gui.destroy();
      controls.dispose();
      renderer.dispose();
      mountRef.current && mountRef.current.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100vw", height: "100vh" }} />;
};

export default Practica5;
