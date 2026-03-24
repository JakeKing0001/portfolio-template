"use client";

interface SectionLabelProps {
  number: string;
  label: string;
}

/**
 * Small monospace label with a number — used as a section eyebrow.
 * Example: [ 01 ] ABOUT ME
 */
export default function SectionLabel({ number, label }: SectionLabelProps) {
  return (
    <div className="inline-flex items-center gap-2.5 mb-4">
      <span className="font-mono text-xs text-accent-400 tracking-widest opacity-80">
        {number}
      </span>
      <span className="w-8 h-px bg-accent-400/40" />
      <span className="font-mono text-xs tracking-[0.2em] text-ink-400 uppercase">
        {label}
      </span>
    </div>
  );
}
