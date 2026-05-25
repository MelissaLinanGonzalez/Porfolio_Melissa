"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

const PROJECTS = [
  {
    title: "FoodFlowSystem",
    description:
      "Aplicación creada para el TFG. Es una aplicación de gestión de comandas e inventario para restaurantes, además de contar con un módulo de contabilidad completo para el análisis de ventas y rendimiento.",
    tags: ["Spring Boot", "React", "Vite", "MySQL", "Tailwind CSS"],
    repoUrl: "https://github.com/MelissaLinanGonzalez/Proyecto_FoodFlowSystem.git",
  },
  {
    title: "WikiDam",
    description:
      "Aplicación de foro para estudiantes de DAM para compartir recursos como vídeos, documentos y demás, que cuenta con autodetección de temática mediante análisis de contenido.",
    tags: ["Java", "Spring Boot", "React", "Firebase"],
    repoUrl: "https://github.com/MelissaLinanGonzalez/WikiDam.git",
  },
  {
    title: "¿Quién es Quién? — Harry Potter Edition",
    description:
      "Juego del Quién es Quién versión Harry Potter. Adivina el personaje mágico haciendo preguntas de sí/no en esta versión temática del clásico juego de mesa.",
    tags: ["JavaScript", "HTML", "CSS"],
    repoUrl: "https://github.com/MelissaLinanGonzalez/Quien_Es_Quien.git",
  },
];

export default function Projects() {
  return (
    <section
      id="proyectos"
      className="py-24 px-6"
      style={{ background: "linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 100%)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest text-cyan-600 uppercase">
            Proyectos
          </span>
          <h2 className="mt-2 text-4xl font-extrabold text-slate-800">
            Lo que he construido
          </h2>
          <div className="mt-4 mx-auto w-12 h-1 rounded-full bg-gradient-to-r from-cyan-300 to-cyan-500" />
          <p className="mt-5 text-slate-500 max-w-xl mx-auto">
            Una selección de proyectos reales donde he aplicado mis conocimientos
            de desarrollo full stack, desde el diseño de la base de datos hasta la interfaz final.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} {...project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
