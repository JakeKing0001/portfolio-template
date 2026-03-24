"use client";

import SectionLabel from "./SectionLabel";

// ── EDIT: add / remove / reorder your own skills ──────────────────────────────
const SKILL_GROUPS = [
  {
    category: "Frontend",
    skills: [
      { name: "React",       level: 92 },
      { name: "TypeScript",  level: 88 },
      { name: "Next.js",     level: 85 },
      { name: "Tailwind CSS",level: 90 },
      { name: "Framer Motion",level: 72 },
    ],
  },
  {
    category: "Backend & Tools",
    skills: [
      { name: "Node.js",   level: 75 },
      { name: "PostgreSQL",level: 68 },
      { name: "REST APIs", level: 82 },
      { name: "Git & GitHub", level: 90 },
      { name: "Docker",    level: 60 },
    ],
  },
  {
    category: "Currently Learning",
    skills: [
      { name: "GraphQL",  level: 45 },
      { name: "Rust",     level: 30 },
      { name: "AWS / Cloud", level: 50 },
    ],
  },
];

// Tech badges for the icon cloud
const TECH_BADGES = [
  "React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3",
  "Tailwind", "Node.js", "PostgreSQL", "Git", "Figma", "VS Code",
  "Jest", "Vercel", "Linux",
];

interface SkillBarProps {
  name: string;
  level: number;
}

function SkillBar({ name, level }: SkillBarProps) {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-sans text-sm text-ink-200">{name}</span>
        <span className="font-mono text-[11px] text-ink-600 group-hover:text-accent-400 transition-colors">
          {level}%
        </span>
      </div>
      <div className="h-[3px] bg-surface-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent-400 to-accent-500 transition-all duration-700"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-surface-900/40">
      <div className="max-w-6xl mx-auto px-6">

        {/* ── Header ──────────────────────────────────────────────────────── */}
        <div className="mb-14">
          <SectionLabel number="02" label="Skills & Stack" />
          <h2 className="font-serif text-4xl md:text-5xl leading-tight text-ink-50 max-w-lg">
            Tools I use to{" "}
            <em className="not-italic text-gradient">build things.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {SKILL_GROUPS.map(({ category, skills }) => (
            <div
              key={category}
              className="p-6 rounded-sm bg-surface-800/60 border border-white/[0.06] card-hover"
            >
              <h3 className="font-mono text-[11px] tracking-[0.2em] text-accent-400 uppercase mb-5">
                {category}
              </h3>
              <div className="space-y-4">
                {skills.map((s) => (
                  <SkillBar key={s.name} {...s} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Tech badge cloud ──────────────────────────────────────────────── */}
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-ink-600 uppercase mb-5">
            Also familiar with
          </p>
          <div className="flex flex-wrap gap-2.5">
            {TECH_BADGES.map((tech) => (
              <span
                key={tech}
                className="inline-block px-3 py-1.5 rounded-sm bg-surface-800 border border-white/[0.06] font-mono text-xs text-ink-400 hover:border-accent-400/30 hover:text-ink-200 transition-all duration-200 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
