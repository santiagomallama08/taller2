import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import GUI from 'lil-gui';

const SombrasEscena = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // === Base ===
    const scene = new THREE.Scene();

    const sizes = { width: window.innerWidth, height: window.innerHeight };

    // Camera
    const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
    camera.position.set(1, 1, 2);
    scene.add(camera);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    // ✅ Sombras activadas (imprescindible para ver sombras)
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // sombras más suaves
    mountRef.current.appendChild(renderer.domElement);

    // === Luces ===
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.3);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 1024;
    directionalLight.shadow.mapSize.height = 1024;
    directionalLight.shadow.camera.near = 1;
    directionalLight.shadow.camera.far = 6;
    directionalLight.shadow.camera.top = 2;
    directionalLight.shadow.camera.right = 2;
    directionalLight.shadow.camera.bottom = -2;
    directionalLight.shadow.camera.left = -2;
    directionalLight.shadow.radius = 2; // blur suave
    directionalLight.position.set(0.8, 2.5, -1);
    scene.add(directionalLight);

    const spotLight = new THREE.SpotLight(0xffffff, 3.6, 10, Math.PI * 0.3);
    spotLight.castShadow = true;
    spotLight.shadow.mapSize.width = 1024;
    spotLight.shadow.mapSize.height = 1024;
    spotLight.shadow.camera.near = 1;
    spotLight.shadow.camera.far = 6;
    spotLight.position.set(0, 2, 2);
    scene.add(spotLight);
    scene.add(spotLight.target);

    const pointLight = new THREE.PointLight(0xffffff, 2.7);
    pointLight.castShadow = true;
    pointLight.shadow.mapSize.width = 1024;
    pointLight.shadow.mapSize.height = 1024;
    pointLight.shadow.camera.near = 0.1;
    pointLight.shadow.camera.far = 5;
    pointLight.position.set(-1, 1, 0);
    scene.add(pointLight);

    // === Material compartido
    const material = new THREE.MeshStandardMaterial({
      color: 0x8888ff,
      metalness: 0.3,
      roughness: 0.6,
    });

    // === Objetos
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.9, 32, 32), material);
    sphere.position.x = -1.5;
    sphere.castShadow = true;

    const plane = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), material);
    plane.rotation.x = -Math.PI * 0.5;
    plane.position.y = -0.65;
    plane.receiveShadow = true;

    scene.add(sphere, plane);

    // === Controles
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    // === GUI (Lil-GUI)
    const gui = new GUI();

    // Luces - Intensidades y on/off
    const luzFolder = gui.addFolder('Luces');
    // Ambient
    const ambFolder = luzFolder.addFolder('Ambient');
    ambFolder.add(ambientLight, 'visible').name('Visible');
    ambFolder.add(ambientLight, 'intensity').min(0).max(3).step(0.001).name('Intensity');

    // Directional
    const dirFolder = luzFolder.addFolder('Directional');
    dirFolder.add(directionalLight, 'visible').name('Visible');
    dirFolder.add(directionalLight, 'intensity').min(0).max(5).step(0.01).name('Intensity');
    // Posición de la direccional (punto 2)
    const dirPos = dirFolder.addFolder('Position');
    dirPos.add(directionalLight.position, 'x', -10, 10, 0.01).name('X');
    dirPos.add(directionalLight.position, 'y', -10, 10, 0.01).name('Y');
    dirPos.add(directionalLight.position, 'z', -10, 10, 0.01).name('Z');

    // Spot (para experimento del punto 3)
    const spotFolder = luzFolder.addFolder('Spot');
    spotFolder.add(spotLight, 'visible').name('Visible');
    spotFolder.add(spotLight, 'intensity').min(0).max(8).step(0.01).name('Intensity');

    // Point (para experimento del punto 3)
    const pointFolder = luzFolder.addFolder('Point');
    pointFolder.add(pointLight, 'visible').name('Visible');
    pointFolder.add(pointLight, 'intensity').min(0).max(8).step(0.01).name('Intensity');

    // Material
    const matFolder = gui.addFolder('Material');
    matFolder.add(material, 'metalness').min(0).max(1).step(0.01).name('Metalness');
    matFolder.add(material, 'roughness').min(0).max(1).step(0.01).name('Roughness');

    // === Resize
    const handleResize = () => {
      sizes.width = window.innerWidth;
      sizes.height = window.innerHeight;
      camera.aspect = sizes.width / sizes.height;
      camera.updateProjectionMatrix();
      renderer.setSize(sizes.width, sizes.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', handleResize);

    // === Animate
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      sphere.rotation.y = 0.1 * t;
      sphere.rotation.x = 0.15 * t;

      controls.update();
      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };
    tick();

    // === Cleanup
    return () => {
      gui.destroy();
      window.removeEventListener('resize', handleResize);
      mountRef.current && mountRef.current.removeChild(renderer.domElement);
      controls.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} style={{ width: '70vw', height: '70vh' }} />;
};

export default SombrasEscena;
