"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useMotionValue, useSpring, type Variants } from "framer-motion";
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
  const sectionRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.matchMedia("(pointer: coarse)").matches);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* ── Posición absoluta del blob principal siguiendo el ratón ── */
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Spring suave: el blob va ligeramente por detrás del cursor
  const springConfig = { stiffness: 60, damping: 18, mass: 1 };
  const blobX = useSpring(rawX, springConfig);
  const blobY = useSpring(rawY, springConfig);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isMobile || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      // Posición relativa al contenedor (en px)
      rawX.set(e.clientX - rect.left);
      rawY.set(e.clientY - rect.top);
    },
    [isMobile, rawX, rawY]
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    el.addEventListener("mousemove", handleMouseMove);
    return () => el.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  const scrollToContact = () => {
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToAbout = () => {
    document.getElementById("sobre-mi")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50"
    >
      {/* ── Blob turquesa que sigue al ratón (desktop only) ── */}
      {!isMobile && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute w-72 h-72 rounded-full blur-3xl opacity-30"
          style={{
            background: "radial-gradient(circle, #67E8F9, #22D3EE)",
            // Centramos el blob sobre el cursor restando la mitad de su tamaño (144px = w-72/2)
            x: blobX,
            y: blobY,
            translateX: "-50%",
            translateY: "-50%",
            top: 0,
            left: 0,
          }}
        />
      )}

      {/* Blob estático esquina derecha */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/4 -right-32 w-80 h-80 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #A5F3FC, #67E8F9)" }}
      />
      {/* Blob estático esquina izquierda */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-1/4 -left-32 w-72 h-72 rounded-full opacity-10 blur-3xl"
        style={{ background: "radial-gradient(circle, #CFFAFE, #67E8F9)" }}
      />

      {/* Grid decorativo sutil */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#1E293B 1px, transparent 1px), linear-gradient(90deg, #1E293B 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Contenido — completamente estático ── */}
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

        {/* Name — fijo, sin parallax */}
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
            style={{ background: "linear-gradient(135deg, #67E8F9, #22D3EE)" }}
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
