import type { CSSProperties, ReactNode } from "react";

export function Tape({ className = "", rot = -6 }: { className?: string; rot?: number }) {
  return <span aria-hidden="true" data-tape className={`tape ${className}`} style={{ rotate: `${rot}deg`, ["--tr" as string]: `${rot - 4}deg` } as CSSProperties} />;
}

export function Stamp({ children, r = -8, className = "", size }: { children: ReactNode; r?: number; className?: string; size?: string }) {
  return (
    <span data-stamp aria-hidden="true" className={`stamp ${className}`} style={{ ["--r" as string]: `${r}deg`, fontSize: size } as CSSProperties}>
      {children}
    </span>
  );
}

export function Tick({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 24" className={className} fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 13c3 2 5 5 7 8C13 13 18 7 25 3" />
    </svg>
  );
}

export function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h3.5l1.6 4.2-2.2 1.4a11 11 0 0 0 6.500 6.500l1.400-2.200L20 15.500V19a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

/** Hand-drawn curly arrow for annotations */
export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 70" className={className} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8C40 2 78 14 70 40c-4 14-26 10-22-4 3-10 20-4 24 18" />
      <path d="M62 52l10 8 8-12" />
    </svg>
  );
}
