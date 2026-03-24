"use client";

import { ExternalLink, Github } from "lucide-react";

export interface Project {
  number:      string;   // e.g. "01"
  title:       string;
  tagline:     string;
  description: string;
  tags:        string[];
  liveUrl?:    string;
  githubUrl?:  string;
  featured?:   boolean;  // larger card when true
  colorClass:  string;   // Tailwind class for the top accent bar
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`
        group relative flex flex-col rounded-sm bg-surface-800/70 border border-white/[0.07]
        card-hover overflow-hidden
        ${project.featured ? "md:col-span-2" : ""}
      `}
    >
      {/* ── Accent bar ───────────────────────────────────────────────────── */}
      <div className={`h-[3px] w-full ${project.colorClass}`} />

      {/* ── Mock browser chrome / thumbnail area ─────────────────────────── */}
      <div className="relative h-44 bg-surface-900/80 border-b border-white/[0.05] flex items-center justify-center overflow-hidden">
        {/* Dot-grid texture */}
        <div className="absolute inset-0 dot-grid opacity-40" />

        {/* Project number watermark */}
        <span
          aria-hidden
          className="font-serif text-[8rem] font-bold leading-none text-white/[0.03] select-none pointer-events-none absolute"
        >
          {project.number}
        </span>

        {/* Browser chrome dots */}
        <div className="absolute top-3 left-4 flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/10" />
        </div>

        {/* Central icon / title preview */}
        <div className="text-center z-10">
          <p className="font-mono text-[11px] tracking-widest text-ink-600 uppercase mb-2">
            Project {project.number}
          </p>
          <p className="font-serif text-2xl text-ink-200 opacity-40">
            {project.title}
          </p>
        </div>
      </div>

      {/* ── Card body ─────────────────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <p className="font-mono text-[10px] tracking-widest text-ink-600 uppercase mb-1">
              {project.tagline}
            </p>
            <h3 className="font-serif text-2xl text-ink-50">{project.title}</h3>
          </div>
          {/* ── Links ────────────────────────────────────────────────────── */}
          <div className="flex items-center gap-3 shrink-0 pt-1">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-600 hover:text-ink-50 transition-colors"
                aria-label={`${project.title} on GitHub`}
              >
                <Github size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-600 hover:text-accent-400 transition-colors"
                aria-label={`${project.title} live demo`}
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>

        <p className="text-sm text-ink-400 leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* ── Tech tags ──────────────────────────────────────────────────── */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-[2px] bg-surface-700/70 border border-white/[0.05] font-mono text-[10px] text-ink-600 uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
