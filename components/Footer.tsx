"use client";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.05] py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">

        {/* ── Wordmark ──────────────────────────────────────────────────── */}
        <a
          href="#hero"
          className="font-mono text-sm font-semibold tracking-widest text-ink-600 hover:text-ink-400 transition-colors"
        >
          {/* ── EDIT: your initials ──────────────────────────────────── */}
          <span className="text-accent-400/60">{"<"}</span>AC
          <span className="text-accent-400/60">{" />"}</span>
        </a>

        {/* ── Copyright ─────────────────────────────────────────────────── */}
        <p className="font-mono text-xs text-ink-600 tracking-wide text-center">
          {/* ── EDIT: your name ──────────────────────────────────────── */}
          © {year} Alex Carter · Built with Next.js &amp; Tailwind CSS
        </p>

        {/* ── Back to top ───────────────────────────────────────────────── */}
        <a
          href="#hero"
          className="font-mono text-xs tracking-widest text-ink-600 hover:text-ink-400 uppercase transition-colors"
        >
          ↑ Back to top
        </a>

      </div>
    </footer>
  );
}
