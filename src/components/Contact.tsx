"use client";

import { motion } from "framer-motion";
import { Download, Phone, Mail, Github, Linkedin } from "lucide-react";

const contactButtons = [
  {
    id: "contact-cv-btn",
    label: "Descargar CV",
    sublabel: "Versión PDF actualizada",
    icon: <Download size={22} />,
    href: "/MelissaLinanGonzalez.pdf",
    download: true,
    primary: true,
  },
  {
    id: "contact-phone-btn",
    label: "Llamar",
    sublabel: "+34 662 576 665",
    icon: <Phone size={22} />,
    href: "tel:+34662576665",
    download: false,
    primary: false,
  },
  {
    id: "contact-email-btn",
    label: "Enviar Email",
    sublabel: "dev.melissalinan@gmail.com",
    icon: <Mail size={22} />,
    href: "mailto:dev.melissalinan@gmail.com",
    download: false,
    primary: false,
  },
];

const socialLinks = [
  {
    id: "contact-github-link",
    label: "GitHub",
    icon: <Github size={20} />,
    href: "https://github.com/MelissaLinanGonzalez",
  },
  {
    id: "contact-linkedin-link",
    label: "LinkedIn",
    icon: <Linkedin size={20} />,
    href: "https://www.linkedin.com/in/melissalinangonzalez-897b97280",
  },
];

export default function Contact() {
  return (
    <section
      id="contacto"
      className="py-24 px-6 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #F1F5F9 0%, #E0F2FE 50%, #F1F5F9 100%)" }}
    >
      {/* Decorative blobs */}
      <div
        aria-hidden
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #67E8F9, #22D3EE)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full opacity-15 blur-3xl"
        style={{ background: "radial-gradient(circle, #A5F3FC, #67E8F9)" }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold tracking-widest text-cyan-600 uppercase">
            Contacto
          </span>
          <h2 className="mt-2 text-4xl font-extrabold text-slate-800">
            ¡Hablemos!
          </h2>
          <div className="mt-4 mx-auto w-12 h-1 rounded-full bg-gradient-to-r from-cyan-300 to-cyan-500" />
          <p className="mt-5 text-slate-500 max-w-md mx-auto">
            ¿Tienes un proyecto en mente o una oportunidad interesante? Escríbeme o descarga mi CV.
            Cooper y yo estamos listos para el siguiente reto. 🐾
          </p>
        </motion.div>

        {/* Contact buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid sm:grid-cols-3 gap-4 mb-10"
        >
          {contactButtons.map((btn, i) => (
            <motion.a
              key={btn.id}
              id={btn.id}
              href={btn.href}
              {...(btn.download ? { download: true } : {})}
              target={!btn.download && !btn.href.startsWith("tel:") && !btn.href.startsWith("mailto:") ? "_blank" : undefined}
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={
                btn.primary
                  ? {
                      background: "linear-gradient(135deg, #67E8F9, #22D3EE)",
                      animationDelay: `${i * 0.1}s`,
                    }
                  : { animationDelay: `${i * 0.1}s` }
              }
              className={`flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all duration-200 cursor-pointer no-underline ${
                btn.primary
                  ? "shadow-lg shadow-cyan-200/40 border-cyan-300 hover:shadow-cyan-300/60"
                  : "bg-white border-slate-200 hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-100/40"
              }`}
            >
              <span
                className={`p-3 rounded-xl ${
                  btn.primary
                    ? "bg-white/30 text-slate-800"
                    : "bg-cyan-50 text-cyan-600"
                }`}
              >
                {btn.icon}
              </span>
              <div className="text-center">
                <p
                  className={`font-bold text-sm ${
                    btn.primary ? "text-slate-900" : "text-slate-800"
                  }`}
                >
                  {btn.label}
                </p>
                <p
                  className={`text-xs mt-0.5 ${
                    btn.primary ? "text-slate-700" : "text-slate-400"
                  }`}
                >
                  {btn.sublabel}
                </p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex justify-center gap-4"
        >
          {socialLinks.map((social) => (
            <a
              key={social.id}
              id={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:border-cyan-300 hover:text-cyan-600 transition-colors text-sm font-medium"
            >
              {social.icon}
              {social.label}
            </a>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-20 text-center text-sm text-slate-400"
      >
        <p>
          Hecho con{" "}
          <span className="text-cyan-400">♥</span> y mucho café por{" "}
          <span className="font-semibold text-slate-600">Melissa Liñán González</span>
          {" "}·{" "}
          <span>Cooper aprobó este diseño 🐾</span>
        </p>
        <p className="mt-1">
          © {new Date().getFullYear()} — Todos los derechos reservados
        </p>
      </motion.footer>
    </section>
  );
}
