"use client";

import SectionLabel from "./SectionLabel";

const HIGHLIGHTS = [
  { icon: "🎓", label: "UC Davis — B.S. Computer Science, 2025" },
  { icon: "💻", label: "Specialising in React, TypeScript & UI engineering" },
  { icon: "🌍", label: "Remote-friendly · Open to relocation" },
  { icon: "🏆", label: "MLH Global Hackathon — 1st Place, Spring 2024" },
];

export default function About() {
  return (
    <section id="about" className="py-28 max-w-6xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16 items-center">

        {/* ── Left: text ────────────────────────────────────────────────── */}
        <div>
          <SectionLabel number="01" label="About Me" />
          <h2 className="font-serif text-4xl md:text-5xl leading-tight text-ink-50 mb-6">
            Crafting interfaces{" "}
            <em className="not-italic text-gradient">people love</em> to use.
          </h2>
          {/* ── EDIT: write your own bio paragraphs ─────────────────────── */}
          <p className="text-ink-400 leading-relaxed mb-4">
            I’m a Computer Science student at UC Davis with a deep love for the
            intersection of design and engineering. My journey started in high
            school when I built my first website — a fan page that somehow got
            3,000 visitors. I’ve been chasing that feeling ever since.
          </p>
          <p className="text-ink-400 leading-relaxed mb-8">
            Today I build production-grade React applications, contribute to
            open source, and mentor peers through my university’s coding club.
            When I’m not pushing pixels, you’ll find me rock-climbing or
            hunting down the best espresso in Sacramento.
          </p>

          {/* ── Highlight pills ─────────────────────────────────────────── */}
          <ul className="space-y-3">
            {HIGHLIGHTS.map(({ icon, label }) => (
              <li key={label} className="flex items-start gap-3 text-sm text-ink-200">
                <span className="mt-0.5 text-base shrink-0">{icon}</span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right: avatar card ──────────────────────────────────────────── */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            {/* Decorative offset box */}
            <div
              aria-hidden
              className="absolute -inset-3 rounded-sm border border-accent-400/15 -z-10"
            />
            <div
              aria-hidden
              className="absolute -inset-6 rounded-sm border border-white/[0.04] -z-20"
            />

            {/* Avatar placeholder */}
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-sm bg-surface-700 border border-white/[0.07] overflow-hidden flex items-center justify-center">
              {/* ── EDIT: replace with <Image src="…" alt="…" fill /> ───── */}
              <div className="text-center px-4">
                <div className="w-24 h-24 rounded-full bg-surface-600 border-2 border-accent-400/30 flex items-center justify-center mx-auto mb-4">
                  <span className="font-serif text-4xl text-accent-400/60 select-none">AC</span>
                </div>
                <p className="font-mono text-[11px] text-ink-600 tracking-wider">
                  {/* Replace this div with your photo */}
                  Replace with your photo
                </p>
              </div>
            </div>

            {/* Mini badge */}
            <div className="absolute -bottom-4 -right-4 px-4 py-2 bg-surface-800 border border-white/[0.08] rounded-sm shadow-xl">
              <p className="font-mono text-[10px] text-ink-400 tracking-widest">OPEN TO WORK</p>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                <p className="font-sans text-xs font-medium text-ink-50">Available now</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
