"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

interface TimelineEntry {
  role: string;
  company: string;
  location?: string;
  period: string;
  description: string;
  type: "work" | "education";
}

const EXPERIENCE: TimelineEntry[] = [
  {
    role: "FCT Dual Remoto",
    company: "ACCOM Consulting - Ertheo",
    location: "Málaga",
    period: "Nov 2025 – Abr 2026",
    description:
      "Creación de ERP-CRM personalizado para la gestión de campamentos deportivos, servicios y clientes usando Spring Boot, React, Vite y Apps Scripts. Creación de automatizaciones con N8N integrado con asistente de voz en Vapi.",
    type: "work",
  },
  {
    role: "FCT Dual",
    company: "Universidad de Córdoba",
    location: "Vicerrect. de Transf. Digital y Gestión de Datos · Córdoba",
    period: "Ene 2025 – Mar 2025",
    description:
      "Creación de una aplicación web para la gestión y reserva de viajes entre Córdoba y Belmez, con gestión de una base de datos, para optimizar el tamaño del autobús según la demanda.",
    type: "work",
  },
  {
    role: "FCT",
    company: "Nibbble Electric",
    location: "Palma del Río",
    period: "Abr 2023 – Jun 2023",
    description:
      "Realización de esquemas eléctricos (Eplan Electric), montaje de cuadros eléctricos, diseños en 2D (AutoCAD) y diseños en 3D (SolidWorks y SolidEdge).",
    type: "work",
  },
];

const EDUCATION: TimelineEntry[] = [
  {
    role: "Grado Superior en Desarrollo de Aplicaciones Multiplataforma",
    company: "IES Antonio Gala",
    location: "Palma del Río, Córdoba",
    period: "Sep 2024 – Actualidad",
    description: "",
    type: "education",
  },
  {
    role: "Grado Superior en Automatización y Robótica Industrial",
    company: "Salesiano San Luis Rey",
    location: "Palma del Río, Córdoba",
    period: "Sep 2021 – Jun 2023",
    description: "",
    type: "education",
  },
];

function TimelineColumn({
  title,
  icon,
  entries,
  delay = 0,
}: {
  title: string;
  icon: React.ReactNode;
  entries: TimelineEntry[];
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
    >
      {/* Column header */}
      <div className="flex items-center gap-3 mb-8">
        <span className="p-2.5 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-600">
          {icon}
        </span>
        <h3 className="text-xl font-bold text-slate-800">{title}</h3>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 top-2 bottom-0 w-px bg-gradient-to-b from-cyan-300 to-slate-200" />

        <div className="space-y-8">
          {entries.map((entry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: delay + i * 0.1 }}
              className="relative pl-12"
            >
              {/* Dot */}
              <span className="absolute left-2 top-1.5 w-4 h-4 -translate-x-1/2 rounded-full border-2 border-cyan-400 bg-white shadow-sm" />

              {/* Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-cyan-200 hover:shadow-md transition-all duration-200">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                  <p className="font-bold text-slate-800 text-sm leading-snug">
                    {entry.role}
                  </p>
                  <span className="shrink-0 text-xs font-semibold text-cyan-600 bg-cyan-50 border border-cyan-100 px-2.5 py-0.5 rounded-full">
                    {entry.period}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-500 mb-1">
                  {entry.company}
                </p>
                {entry.location && (
                  <p className="text-xs text-slate-400 mb-3">{entry.location}</p>
                )}
                {entry.description && (
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {entry.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experiencia" className="py-24 px-6 bg-white">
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
            Trayectoria
          </span>
          <h2 className="mt-2 text-4xl font-extrabold text-slate-800">
            Experiencia y Formación
          </h2>
          <div className="mt-4 mx-auto w-12 h-1 rounded-full bg-gradient-to-r from-cyan-300 to-cyan-500" />
        </motion.div>

        {/* Two-column timeline */}
        <div className="grid md:grid-cols-2 gap-12">
          <TimelineColumn
            title="Experiencia"
            icon={<Briefcase size={18} />}
            entries={EXPERIENCE}
            delay={0}
          />
          <TimelineColumn
            title="Formación"
            icon={<GraduationCap size={18} />}
            entries={EDUCATION}
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
}
