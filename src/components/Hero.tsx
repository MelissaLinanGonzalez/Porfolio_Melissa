"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToAbout = () => {
    document.getElementById("sobre-mi")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50"
    >
      {/* Decorative blobs */}
      <div
        aria-hidden
        className="absolute top-1/4 -right-32 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #67E8F9, #22D3EE)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-1/4 -left-32 w-80 h-80 rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #A5F3FC, #67E8F9)" }}
      />

      {/* Grid decorativo sutil */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#1E293B 1px, transparent 1px), linear-gradient(90deg, #1E293B 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Badge */}
        <motion.div variants={item} className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-sm font-medium">
            <Sparkles size={14} className="text-cyan-500" />
            Disponible para nuevas oportunidades
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-800 mb-4 leading-tight"
        >
          Hola, soy{" "}
          <span
            className="relative inline-block"
            style={{
              background: "linear-gradient(135deg, #22D3EE, #0E7490)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Melissa
          </span>
        </motion.h1>

        {/* Role */}
        <motion.p
          variants={item}
          className="text-xl sm:text-2xl font-semibold text-slate-600 mb-6"
        >
          Desarrolladora Full Stack · DAM Graduate
        </motion.p>

        {/* Description */}
        <motion.p
          variants={item}
          className="text-base sm:text-lg text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Apasionada por construir aplicaciones web modernas con{" "}
          <span className="text-cyan-600 font-medium">Spring Boot</span>,{" "}
          <span className="text-cyan-600 font-medium">React</span> y{" "}
          <span className="text-cyan-600 font-medium">Next.js</span>. Transformo
          ideas en productos digitales elegantes y funcionales.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            id="hero-contact-btn"
            onClick={scrollToContact}
            className="px-8 py-3.5 rounded-xl font-semibold text-slate-900 transition-all duration-200 shadow-lg hover:shadow-cyan-200/60 hover:-translate-y-0.5 active:translate-y-0"
            style={{
              background: "linear-gradient(135deg, #67E8F9, #22D3EE)",
            }}
          >
            Contactar
          </button>
          <button
            id="hero-projects-btn"
            onClick={() =>
              document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-8 py-3.5 rounded-xl font-semibold text-slate-700 border border-slate-200 bg-white hover:border-cyan-300 hover:text-cyan-700 transition-all duration-200 hover:-translate-y-0.5"
          >
            Ver proyectos
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 hover:text-cyan-500 transition-colors"
        aria-label="Scroll hacia abajo"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  );
}
