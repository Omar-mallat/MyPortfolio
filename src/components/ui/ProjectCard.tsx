"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { Project } from "@/data/portfolio";

type Props = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: Props) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1], delay: index * 0.1 }}
      className="group relative flex flex-col bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 hover:border-accent/40 dark:hover:border-accent/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-900/5 dark:hover:shadow-black/30"
    >
      {/* Accent left bar on hover */}
      <div className="absolute left-0 top-8 bottom-8 w-[3px] bg-accent rounded-full scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />

      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
          {project.year}
        </span>
        {project.featured && (
          <span className="text-[10px] font-mono font-semibold tracking-wider uppercase bg-accent/10 text-accent px-2 py-0.5 rounded-full">
            Featured
          </span>
        )}
      </div>

      <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-2 group-hover:text-accent transition-colors">
        {project.title}
      </h3>

      <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4">
        {project.summary}
      </p>

      {/* Expanded description */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="desc"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4 border-l-2 border-accent/30 pl-3">
              {project.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stack tags */}
      <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-2 py-0.5 rounded-md"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-3 border-t border-zinc-100 dark:border-zinc-800">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-accent dark:hover:text-accent transition-colors"
          >
            <GitHubIcon size={13} />
            GitHub
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-accent dark:hover:text-accent transition-colors"
          >
            <ExternalLink size={13} />
            Live
          </a>
        )}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs font-medium text-zinc-400 dark:text-zinc-500 hover:text-accent dark:hover:text-accent transition-colors ml-auto"
          aria-expanded={expanded}
        >
          {expanded ? "Less" : "Details"}
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.22 }}
            className="inline-flex"
          >
            <ChevronDown size={13} />
          </motion.span>
        </button>
      </div>
    </motion.article>
  );
}
