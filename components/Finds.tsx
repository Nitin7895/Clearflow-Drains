"use client";

import { useState, type ReactNode } from "react";
import { FINDS } from "@/lib/content";
import { Tape } from "./ui";

const S = { fill: "none", stroke: "#15130f", strokeWidth: 4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const art: Record<string, ReactNode> = {
  fatberg: (
    <svg viewBox="0 0 240 160" {...S} aria-hidden="true">
      <path d="M26 118c-12-30 8-56 36-52 6-22 40-30 56-12 18-14 50-2 52 24 20 4 28 28 12 42-10 10-30 6-40 12-24 8-58 8-82 2-18-4-28-8-34-16Z" fill="#faf6ea" />
      <path d="M70 96c14 6 24-4 36 4M130 84c14 4 20 14 32 10M92 120c12 4 28 0 40 6" strokeWidth="2.6" />
      <path d="M58 70c10 4 14 12 12 22M150 62c8 8 10 16 6 26" strokeWidth="2.6" />
      <ellipse cx="176" cy="118" rx="14" ry="10" fill="#ffd400" />
      <path d="M163 114c8-6 20-6 26 2" strokeWidth="2.2" />
    </svg>
  ),
  car: (
    <svg viewBox="0 0 240 160" {...S} aria-hidden="true">
      <path d="M22 108v-18c0-8 6-12 14-14l30-6 26-26c4-4 8-6 14-6h46c8 0 14 4 18 12l12 22 22 6c6 2 10 6 10 12v18c0 4-4 6-8 6H30c-6 0-8-2-8-6Z" fill="#ffd400" />
      <path d="M104 52l-18 24h56l-16-24Z M152 52l16 24h12" fill="#faf6ea" strokeWidth="3" />
      <circle cx="76" cy="116" r="17" fill="#15130f" /><circle cx="76" cy="116" r="6" fill="#faf6ea" strokeWidth="2" />
      <circle cx="176" cy="116" r="17" fill="#15130f" /><circle cx="176" cy="116" r="6" fill="#faf6ea" strokeWidth="2" />
    </svg>
  ),
  tile: (
    <svg viewBox="0 0 240 160" {...S} aria-hidden="true">
      <path d="M44 34h152l-12 100H56Z" fill="#faf6ea" />
      <path d="M78 34l-4 100M108 34l-2 100M138 34l2 100M168 34l6 100" strokeWidth="3" />
      <path d="M56 134l128 0" strokeWidth="6" />
      <path d="M64 56l22 18M152 90l18 20" strokeWidth="2.4" />
      <circle cx="200" cy="40" r="14" fill="#ffd400" />
    </svg>
  ),
  fork: (
    <svg viewBox="0 0 240 160" {...S} aria-hidden="true">
      <g transform="rotate(-24 120 80) translate(-6 0)">
        <path d="M20 76c30-4 56-4 82-2l16-8c4-2 8 0 8 4v36c0 4-4 6-8 4l-16-8c-26 2-52 2-82-2-8-2-8-22 0-24Z" fill="#faf6ea" />
        <path d="M126 58h14v44h-14Z" fill="#faf6ea" />
        <path d="M140 62h66M140 74h66M140 86h66M140 98h66" strokeWidth="9" />
        <path d="M140 62h66M140 74h66M140 86h66M140 98h66" strokeWidth="3" stroke="#faf6ea" />
      </g>
      <circle cx="44" cy="130" r="10" fill="#ffd400" />
    </svg>
  ),
  roots: (
    <svg viewBox="0 0 240 160" {...S} aria-hidden="true">
      <path d="M20 40c40 6 56 30 90 34s60-18 110-6" />
      <path d="M26 74c34-2 50 20 78 24s66-6 104 12" />
      <path d="M24 108c30-8 56 6 84 6s64-16 108-6" />
      <path d="M60 46c10 24 8 50-6 70M120 74c4 20 0 40-14 56M172 64c14 14 22 36 18 58" strokeWidth="3" />
      <rect x="196" y="24" width="28" height="12" fill="#ffd400" transform="rotate(10 210 30)" />
    </svg>
  ),
  sock: (
    <svg viewBox="0 0 240 160" {...S} aria-hidden="true">
      <path d="M92 20h56v70l36 24c10 8 8 24-6 26l-26 4c-10 2-18-2-24-8L84 98c-6-4-8-10-8-16V28c0-4 4-8 16-8Z" fill="#faf6ea" />
      <path d="M76 38h72M76 52h72" strokeWidth="3" stroke="#15130f" />
      <path d="M80 36h68v14H80Z" fill="#ffd400" strokeWidth="3" />
      <path d="M150 124c8 4 18 2 24-4" strokeWidth="2.6" />
    </svg>
  ),
};

function FindCard({ f, i }: { f: (typeof FINDS)[number]; i: number }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href.split("#")[0] + "#finds" : "";
    const text = `${f.title}. ${f.caption} (via FlowPoint Drainage)`;
    try {
      if (navigator.share) {
        await navigator.share({ title: f.title, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* cancelled */
    }
  };
  return (
    <figure className={`has-tape sheet drop relative p-4 pt-7 ${f.span}`} style={{ rotate: `${f.rot}deg` }}>
      <Tape className="-top-3 left-1/2 -ml-11" rot={i % 2 ? 5 : -5} />
      <div className="grid-paper flex aspect-[3/2] items-center justify-center border-2 border-ink/80 p-3">{art[f.id]}</div>
      <figcaption className="mt-4">
        <p className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">Exhibit {i + 1} · {f.where}</p>
        <p className="display mt-1 text-[2rem]">{f.title}</p>
        <p className="hand mt-1 text-[1.55rem] leading-tight">{f.caption}</p>
        <button type="button" onClick={share} className="tap mt-3 border-2 border-ink bg-paper-hi px-3 py-1 text-base font-bold lg:text-sm transition-colors hover:bg-hi">
          {copied ? "Copied. Go on, post it" : "Share this find"}
        </button>
      </figcaption>
    </figure>
  );
}

export default function Finds() {
  return (
    <section id="finds" data-cam="deposits" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <p data-reveal className="eyebrow">What we pulled out</p>
        <h2 data-split className="h2 mt-4 max-w-4xl">Things that were not supposed to be in there.</h2>
        <p data-reveal className="mt-5 max-w-xl text-lg text-ink-soft">The sort of thing a camera turns up in drains. Illustrated examples. We will not judge what you flushed.</p>
        <div data-stagger className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-12">
          {FINDS.map((f, i) => (
            <FindCard key={f.id} f={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
