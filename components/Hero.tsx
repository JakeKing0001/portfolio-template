"use client";

import { ArrowDown, Code2, BriefcaseBusiness, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center dot-grid overflow-hidden"
    >
      {/* ── Radial glow behind the text ─────────────────────────────────── */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[700px] h-[700px] rounded-full bg-accent-400/[0.04] blur-[120px]" />
      </div>

      {/* ── Corner decoration lines ──────────────────────────────────────── */}
      <div aria-hidden className="pointer-events-none absolute top-24 left-8 w-px h-32 bg-gradient-to-b from-transparent via-accent-400/30 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute top-24 right-8 w-px h-32 bg-gradient-to-b from-transparent via-white/10 to-transparent" />

      <div className="relative max-w-6xl mx-auto px-6 py-28 pt-36">
        <div className="max-w-3xl">

          {/* ── Eyebrow label ─────────────────────────────────────────────── */}
          <div className="animate-fade-up flex items-center gap-3 mb-8">
            <span className="inline-block w-2 h-2 rounded-full bg-accent-400 shadow-[0_0_8px_2px_rgba(255,183,0,0.6)]" />
            <span className="font-mono text-xs tracking-[0.25em] text-ink-400 uppercase">
              {/* ── EDIT: your current status ───────────────────────────── */}
              Available for internships &amp; freelance
            </span>
          </div>

          {/* ── Main heading ─────────────────────────────────────────────── */}
          <h1 className="animate-fade-up delay-100 font-serif text-5xl sm:text-6xl md:text-7xl leading-[1.08] tracking-tight mb-6">
            {/* ── EDIT: your name ─────────────────────────────────────── */}
            Hi, I’m{" "}
            <em className="not-italic text-gradient">Alex Carter</em>
            <span className="block mt-1 text-ink-200">
              — Frontend Developer.
            </span>
          </h1>

          {/* ── Sub-tagline ──────────────────────────────────────────────── */}
          <p className="animate-fade-up delay-200 text-ink-400 text-lg md:text-xl leading-relaxed max-w-xl mb-10">
            {/* ── EDIT: your intro ────────────────────────────────────── */}
            CS student at UC Davis building fast, accessible interfaces with
            React & TypeScript. I turn complex ideas into clean, enjoyable
            user experiences.
          </p>

          {/* ── CTA buttons ──────────────────────────────────────────────── */}
          <div className="animate-fade-up delay-300 flex flex-wrap items-center gap-4 mb-16">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent-400 text-surface-950 font-sans font-semibold text-sm rounded-sm hover:bg-accent-300 transition-colors duration-200 shadow-[0_0_24px_rgba(255,183,0,0.25)]"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 text-ink-200 font-sans text-sm rounded-sm hover:border-white/20 hover:text-ink-50 hover:bg-white/[0.03] transition-all duration-200"
            >
              Get In Touch
            </a>
          </div>

          {/* ── Social links ─────────────────────────────────────────────── */}
          <div className="animate-fade-up delay-400 flex items-center gap-5">
            {/* ── EDIT: update href values to your real URLs ──────────── */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-600 hover:text-ink-50 transition-colors duration-200"
              aria-label="GitHub"
            >
              <Code2 size={18} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-600 hover:text-ink-50 transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness size={18} />
            </a>
            <a
              href="mailto:alex@example.com"
              className="text-ink-600 hover:text-ink-50 transition-colors duration-200"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
            <div className="h-px w-12 bg-white/10" />
            <span className="font-mono text-[10px] text-ink-600 tracking-widest">
              alex.dev@gmail.com
            </span>
          </div>
        </div>

        {/* ── Floating stat cards ──────────────────────────────────────────── */}
        <div className="animate-fade-in delay-500 hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 flex-col gap-4">
          {[
            { value: "12+", label: "Projects shipped" },
            { value: "3",   label: "Hackathon wins"   },
            { value: "2yr", label: "Coding experience" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="w-44 px-5 py-4 rounded-sm bg-surface-800/80 backdrop-blur border border-white/[0.07] glow-border"
            >
              <p className="font-serif text-3xl text-accent-400 leading-none mb-1">{value}</p>
              <p className="font-mono text-[11px] text-ink-400 tracking-wide">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────────────────────── */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-600 hover:text-ink-400 transition-colors"
        aria-label="Scroll to about"
      >
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </a>
    </section>
  );
}
