import React, { useEffect, useRef } from 'react';
import { useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import GUI from 'lil-gui'; //controlar la intensidad de la luz ambiental
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

const ThreeScene = () => {
    const gltf = useLoader(GLTFLoader, "/assets/RobotExpressive.glb");
    const mountRef = useRef(null);

    useEffect(() => {
        if (!mountRef.current) return;

        const scene = new THREE.Scene();

        const sizes = {
            width: window.innerWidth,
            height: window.innerHeight
        };

        const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
        camera.position.set(1, 1, 2);
        scene.add(camera);

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(sizes.width, sizes.height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mountRef.current.appendChild(renderer.domElement);

        scene.add(gltf.scene);

        gltf.scene.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
            }
        });

        gltf.scene.position.set(0.5, -0.7, -1);
        gltf.scene.scale.set(0.3, 0.3, 0.3);

        /**
         * Lights (MODIFICADAS)
         */
        // Luz ambiental: intensidad y color modificados
        const ambientLight = new THREE.AmbientLight(0x00ffff, 1.2); // Color cian, intensidad 1.2
        scene.add(ambientLight);

        // Luz direccional: intensidad, color y posición modificados
        const directionalLight = new THREE.DirectionalLight(0xff00ff, 1.5); // Color magenta, intensidad 1.5
        directionalLight.position.set(2, 3, 2); // Nueva posición
        scene.add(directionalLight);

        // Luz hemisférica (sin cambios)
        const hemisphereLight = new THREE.HemisphereLight(0x0000ff, 0xff0000, 0.6);
        scene.add(hemisphereLight);

        // Luz puntual: intensidad, color y posición modificados
        const pointLight = new THREE.PointLight(0x00ff00, 2.5, 10, 2); // Color verde, intensidad 2.5
        pointLight.position.set(-2, 2, 2); // Nueva posición
        scene.add(pointLight);

        // Luz spot (sin cambios)
        const spotLight = new THREE.SpotLight(0x78ff00, 2, 10, Math.PI * 0.1, 0.25, 1);
        spotLight.position.set(0, 2, 3);
        scene.add(spotLight);

        RectAreaLightUniformsLib.init();
        const rectAreaLight = new THREE.RectAreaLight(0x4e00ff, 5, 3, 3);
        rectAreaLight.position.set(-1.5, 0, 1.5);
        scene.add(rectAreaLight);

        /**
         * Helpers
         */
        const hemisphereLightHelper = new THREE.HemisphereLightHelper(hemisphereLight, 0.2);
        scene.add(hemisphereLightHelper);

        const directionalLightHelper = new THREE.DirectionalLightHelper(directionalLight, 0.2);
        scene.add(directionalLightHelper);

        const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.2);
        scene.add(pointLightHelper);

        const rectAreaLightHelper = new RectAreaLightHelper(rectAreaLight);
        scene.add(rectAreaLightHelper);

        /**
         * Objects
         */
        const material = new THREE.MeshStandardMaterial({ roughness: 0.4 });

        const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 32), material);
        sphere.position.x = -1.5;

        const cube = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), material);
        const torus = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.2, 32, 64), material);
        torus.position.x = 1.5;

        const plane = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), material);
        plane.rotation.x = -Math.PI * 0.5;
        plane.position.y = -0.65;

        scene.add(sphere, cube, torus, plane);

        /**
         * Controls
         */
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;

        /**
         * GUI (Lil-GUI)
         */
        const gui = new GUI();
        gui.add(ambientLight, "intensity", 0, 3, 0.1).name("Ambient Intensity");
        gui.addColor({ color: ambientLight.color.getHex() }, "color")
            .name("Ambient Color")
            .onChange((value) => ambientLight.color.set(value));
        gui.add(pointLight, "intensity", 0, 5, 0.1).name("Point Intensity");

        /**
         * Resize Handling
         */
        const handleResize = () => {
            sizes.width = window.innerWidth;
            sizes.height = window.innerHeight;

            camera.aspect = sizes.width / sizes.height;
            camera.updateProjectionMatrix();

            renderer.setSize(sizes.width, sizes.height);
        };

        window.addEventListener("resize", handleResize);

        /**
         * Animation Loop
         */
        const clock = new THREE.Clock();

        const animate = () => {
            const deltaTime = clock.getDelta();

            controls.update();
            renderer.render(scene, camera);

            requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener("resize", handleResize);

            mountRef.current.removeChild(renderer.domElement);
        };
    }, [gltf]);

    return <div ref={mountRef} style={{ width: "100%", height: "100%" }} />;
};

export default ThreeScene;