"use client";

import SectionLabel  from "./SectionLabel";
import ProjectCard   from "./ProjectCard";
import type { Project } from "./ProjectCard";

// ── EDIT: replace with your own projects ─────────────────────────────────────
const PROJECTS: Project[] = [
  {
    number:      "01",
    title:       "Luminary",
    tagline:     "Full-stack SaaS app",
    description:
      "A productivity dashboard that helps remote teams track async work, visualise progress in real-time, and cut down on unnecessary meetings. Built for a 48-hour hackathon — won 1st place out of 120 teams.",
    tags:        ["Next.js", "TypeScript", "Prisma", "Postgres", "Vercel"],
    liveUrl:     "https://example.com",
    githubUrl:   "https://github.com",
    featured:    true,
    colorClass:  "bg-gradient-to-r from-accent-400 to-orange-500",
  },
  {
    number:      "02",
    title:       "Palettify",
    tagline:     "Open-source tool",
    description:
      "A browser extension that extracts colour palettes from any webpage and exports them as CSS variables, Figma styles, or JSON. 600+ active installs on the Chrome Web Store.",
    tags:        ["JavaScript", "Chrome API", "CSS", "HTML"],
    liveUrl:     "https://example.com",
    githubUrl:   "https://github.com",
    colorClass:  "bg-gradient-to-r from-violet-500 to-fuchsia-500",
  },
  {
    number:      "03",
    title:       "DevLog",
    tagline:     "Personal project",
    description:
      "A minimal Markdown-powered developer journal with syntax highlighting, tag filtering, and a public RSS feed. My own daily driver — built to scratch my own itch and deployed on a $5/mo VPS.",
    tags:        ["React", "MDX", "Node.js", "SQLite"],
    liveUrl:     "https://example.com",
    githubUrl:   "https://github.com",
    colorClass:  "bg-gradient-to-r from-emerald-500 to-teal-400",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 max-w-6xl mx-auto px-6">

      {/* ── Header ────────────────────────────────────────────────────────── */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
        <div>
          <SectionLabel number="03" label="Featured Projects" />
          <h2 className="font-serif text-4xl md:text-5xl leading-tight text-ink-50">
            Things I’ve{" "}
            <em className="not-italic text-gradient">shipped.</em>
          </h2>
        </div>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 self-start md:self-auto font-mono text-xs tracking-widest text-ink-400 hover:text-ink-50 uppercase border-b border-ink-600 hover:border-ink-400 transition-all pb-0.5"
        >
          {/* ── EDIT: link to your GitHub profile ───────────────────────── */}
          See all on GitHub →
        </a>
      </div>

      {/* ── Project grid ─────────────────────────────────────────────────── */}
      {/*
        Layout strategy:
          • First card has featured: true → spans 2 cols on md+
          • Cards 2 & 3 each take 1 col
          This gives a nice asymmetric editorial grid.
      */}
      <div className="grid md:grid-cols-2 gap-6">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>

    </section>
  );
}
