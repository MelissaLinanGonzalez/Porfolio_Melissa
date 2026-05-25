"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  index: number;
}

export default function ProjectCard({
  title,
  description,
  tags,
  repoUrl,
  index,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-cyan-100/50 hover:border-cyan-200 transition-all duration-300"
    >
      {/* Top accent bar */}
      <div
        className="h-1 w-full group-hover:w-full transition-all duration-500"
        style={{ background: "linear-gradient(90deg, #22D3EE, #67E8F9)" }}
      />

      <div className="flex flex-col flex-1 p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-lg font-bold text-slate-800 leading-tight group-hover:text-cyan-700 transition-colors">
            {title}
          </h3>
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver repositorio de ${title}`}
            className="shrink-0 p-2 rounded-lg text-slate-400 hover:text-cyan-500 hover:bg-cyan-50 transition-colors"
          >
            <Github size={18} />
          </a>
        </div>

        {/* Description */}
        <p className="text-sm text-slate-500 leading-relaxed flex-1 mb-5">
          {description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-100 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Link */}
        <a
          href={repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600 hover:text-cyan-800 transition-colors mt-auto"
        >
          <ExternalLink size={14} />
          Ver en GitHub
        </a>
      </div>
    </motion.article>
  );
}
