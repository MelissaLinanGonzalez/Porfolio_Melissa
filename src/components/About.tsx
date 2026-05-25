"use client";

import { motion, type Variants } from "framer-motion";
import { Code2, Layers, Zap } from "lucide-react";

const skills = [
  { label: "Backend",   items: ["Spring Boot", "Java", "REST APIs", "JPA/Hibernate"] },
  { label: "Frontend",  items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { label: "Tools",     items: ["Git", "Docker", "N8N", "Apps Script", "MySQL"] },
];

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};
const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  show:   { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

export default function About() {
  return (
    <section
      id="sobre-mi"
      className="py-24 px-6 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold tracking-widest text-cyan-600 uppercase">
            Sobre Mí
          </span>
          <h2 className="mt-2 text-4xl font-extrabold text-slate-800">
            Un poco sobre mí
          </h2>
          <div className="mt-4 mx-auto w-12 h-1 rounded-full bg-gradient-to-r from-cyan-300 to-cyan-500" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Text column */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-5 text-slate-600 leading-relaxed"
          >
            <p className="text-lg">
              Soy <span className="font-semibold text-slate-800">Melissa Liñán González</span>,
              desarrolladora full stack de Palma del Río (Córdoba). Me gradué en
              <span className="text-cyan-600 font-medium"> Desarrollo de Aplicaciones Multiplataforma</span> y
              tengo experiencia real trabajando en proyectos ERP-CRM, aplicaciones de gestión y
              automatizaciones empresariales.
            </p>
            <p>
              Me encanta construir cosas que de verdad funcionen: desde la arquitectura del
              backend con Spring Boot hasta una interfaz React que haga decir &ldquo;¡qué limpio está esto!&rdquo;.
              Soy detallista, rápida aprendiendo y no le tengo miedo a ningún stack nuevo.
            </p>
            <p>
              Ahora bien, tengo que confesarte algo:{" "}
              <span className="font-semibold text-slate-800">
                soy de las pocas programadoras que no tiene gato. 🙅
              </span>{" "}
              En casa me espera{" "}
              <span className="inline-flex items-center gap-1 font-bold text-cyan-700 bg-cyan-50 px-2 py-0.5 rounded-full border border-cyan-100">
                Cooper 🐾
              </span>
              , mi bodeguero andaluz, que es básicamente mi QA personal: si algo le aburre,
              lo ignora; si le mola, menea el rabo. El código aprobado por Cooper llega a producción.
            </p>
            <p>
              Cuando no estoy picando código o luchando con un bug, me encontrarás paseando a
              Cooper, descubriendo nuevas herramientas de automatización o intentando aprender
              algo nuevo que no me pidió nadie pero me pareció interesante.
            </p>

            {/* Valores rápidos */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { icon: <Code2 size={18} />,  label: "Clean Code"   },
                { icon: <Layers size={18} />, label: "Full Stack"   },
                { icon: <Zap size={18} />,    label: "Automatización" },
              ].map((v) => (
                <div
                  key={v.label}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-center"
                >
                  <span className="text-cyan-500">{v.icon}</span>
                  <span className="text-xs font-semibold text-slate-700">{v.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Skills column */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {skills.map((group) => (
              <div key={group.label}>
                <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-3">
                  {group.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700 hover:border-cyan-300 hover:text-cyan-700 hover:bg-cyan-50 transition-colors cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Cooper card */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-cyan-50 to-slate-50 border border-cyan-100 flex items-center gap-4"
            >
              <span className="text-4xl select-none">🐶</span>
              <div>
                <p className="font-bold text-slate-800 text-sm">Cooper, el bodeguero</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Chief Happiness Officer · Aprobador de commits · Experto en siestas
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
