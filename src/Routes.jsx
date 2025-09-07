// src/app/router.jsx
import React from "react";
import Inicio from "./pages/Inicio";
import Ejercicio1 from "./pages/Ejercicio1";
import Ejercicio2 from "./pages/Ejercicio2";
import Ejercicio3 from "./pages/Ejercicio3";
import Ejercicio4 from "./pages/Ejercicio4";
import Ejercicio5 from "./pages/Ejercicio5";
import Luces from "./pages/Luces";
import Sombras from "./pages/Sombras";
import Efectos from "./pages/Efectos";
import Laboratorio1 from "./pages/Laboratorio1";
import Prac_2 from "./pages/Prac_2";
import Prac_3 from "./pages/Prac_3";
import Prac_4 from "./pages/Prac_4";
import Prac_5 from "./pages/Prac_5";

const routes = [
  { path: "/", element: <Inicio />, index: true },
  { path: "ejercicio1", element: <Ejercicio1 /> },
  { path: "ejercicio2", element: <Ejercicio2 /> },
  { path: "ejercicio3", element: <Ejercicio3 /> },
  { path: "ejercicio4", element: <Ejercicio4 /> },
  { path: "ejercicio5", element: <Ejercicio5 /> },
  { path: "luces", element: <Luces /> },
  { path: "sombras", element: <Sombras /> },
  { path: "efectos", element: <Efectos /> },
  { path: "laboratorio1", element: <Laboratorio1 /> },
  { path: "Prac2", element: <Prac_2 /> },
  { path: "Prac3", element: <Prac_3 /> },
  { path: "Prac4", element: <Prac_4/> },
  { path: "Prac5", element: <Prac_5/> },


];

export default routes;
