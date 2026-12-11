"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { DRAIN_PARTS } from "@/lib/content";
import { Squiggle } from "./ui";

const INK = "#15130f";
const PAPER = "#faf6ea";

function Pipe({ d, w = 12, fill = PAPER }: { d: string; w?: number; fill?: string }) {
  return (
    <>
      <path d={d} fill="none" stroke={INK} strokeWidth={w + 6} strokeLinecap="butt" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="butt" strokeLinejoin="round" />
    </>
  );
}

const RUN = "M101 372 L470 382 L650 396 L842 427";
const CLAY = "M700 403.800 L820 422.600";

const label: Record<string, { x: number; y: number; anchor?: "start" | "middle" | "end"; text: string }> = {
  gully: { x: 101, y: 404, anchor: "middle", text: "gully" },
  stack: { x: 484, y: 146, anchor: "start", text: "soil stack" },
  rodding: { x: 585, y: 436, anchor: "middle", text: "rodding eye" },
  chamber: { x: 660, y: 298, anchor: "middle", text: "inspection chamber" },
  clay: { x: 748, y: 450, anchor: "middle", text: "Victorian clay" },
  sewer: { x: 846, y: 396, anchor: "middle", text: "sewer connection" },
};

export default function KnowYourDrain() {
  const [id, setId] = useState(DRAIN_PARTS[0].id);
  const idx = DRAIN_PARTS.findIndex((p) => p.id === id);
  const part = DRAIN_PARTS[idx];
  const on = (k: string) => id === k;

  return (
    <section id="drain" data-cam="displaced" className="grid-paper relative border-y-[3px] border-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <p data-reveal className="eyebrow">Know your drain</p>
        <h2 data-split className="h2 mt-4 max-w-4xl">What is actually under your house.</h2>
        <p data-reveal className="mt-5 max-w-xl text-lg text-ink-soft">Hover or tap the numbers. Six bits of drain, what each one does and what usually goes wrong with it.</p>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          <div data-paper className="sheet drop relative border-[3px] border-ink p-2 sm:p-4 lg:col-span-8" style={{ ["--r" as string]: "-0.4deg" }}>
            <svg viewBox="0 0 1000 520" className="h-auto w-full touch-manipulation" role="group" aria-label="Cross section of a UK house and its drains. Six numbered parts you can select.">
              <defs>
                <pattern id="soil" width="14" height="14" patternUnits="userSpaceOnUse">
                  <path d="M0 14L14 0" stroke={INK} strokeOpacity=".13" strokeWidth="1.4" />
                  <circle cx="4" cy="4" r="1.1" fill={INK} fillOpacity=".25" />
                </pattern>
              </defs>

              {/* soil and ground */}
              <rect x="0" y="330" width="1000" height="190" fill="url(#soil)" />
              <path d="M0 330H1000" stroke={INK} strokeWidth="4" />
              <path d="M786 330v-10h214" stroke={INK} strokeWidth="4" fill="none" />
              <text x="900" y="312" textAnchor="middle" fontSize="22" fill={INK} className="hand" opacity=".7">the road</text>

              {/* highlights for the active part */}
              <g fill="none" stroke="#ffd400" strokeWidth="30" strokeLinecap="round" strokeLinejoin="round" opacity=".95" style={{ transition: "opacity .25s" }}>
                {on("gully") && <rect x="76" y="316" width="50" height="70" rx="6" fill="#ffd400" stroke="none" />}
                {on("stack") && <path d="M470 62V372" />}
                {on("rodding") && <path d="M585 391V326" />}
                {on("chamber") && <rect x="618" y="314" width="84" height="108" rx="6" fill="#ffd400" stroke="none" />}
                {on("clay") && <path d={CLAY} />}
                {on("sewer") && <path d="M820 422.600 L866 431" />}
              </g>

              {/* tree and roots */}
              <rect x="752" y="262" width="16" height="68" fill={PAPER} stroke={INK} strokeWidth="4" />
              <circle cx="760" cy="222" r="52" fill={PAPER} stroke={INK} strokeWidth="4" />
              <path d="M740 196c10-8 24-8 34 0M772 232c-8 6-18 6-26 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
              <path d="M756 330c-4 30-8 52-12 78M764 330c8 26 6 50-8 80M752 332c-16 20-26 40-22 62" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />

              {/* house */}
              <path d="M125 112L345 36 565 112Z" fill="#e8e0cb" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              <rect x="150" y="112" width="390" height="218" fill={PAPER} stroke={INK} strokeWidth="4" />
              <path d="M150 220H540" stroke={INK} strokeWidth="4" />
              <rect x="205" y="140" width="64" height="50" fill="none" stroke={INK} strokeWidth="3" />
              <path d="M237 140v50M205 165h64" stroke={INK} strokeWidth="2" />
              {/* kitchen sink */}
              <rect x="168" y="278" width="82" height="52" fill="#e8e0cb" stroke={INK} strokeWidth="3.4" />
              <path d="M170 276h78" stroke={INK} strokeWidth="6" />
              <path d="M222 252v24M222 252h-14" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
              {/* bathroom */}
              <path d="M392 200h40v-26h-14v-22h-26z" fill="none" stroke={INK} strokeWidth="3.4" strokeLinejoin="round" />
              <path d="M390 220v-14" stroke={INK} strokeWidth="3.4" />
              <rect x="498" y="170" width="30" height="50" fill="none" stroke={INK} strokeWidth="3" />

              {/* waste from sink to gully */}
              <Pipe d="M196 280V300H112V330" w={8} />
              {/* toilet connection to stack */}
              <Pipe d="M432 204H470" w={8} />
              {/* soil stack */}
              <Pipe d="M470 62V372" w={14} />
              <rect x="460" y="50" width="20" height="14" fill={INK} />

              {/* gully */}
              <rect x="84" y="330" width="34" height="48" fill={PAPER} stroke={INK} strokeWidth="4" />
              <path d="M90 336h22M90 344h22M90 352h22" stroke={INK} strokeWidth="2.6" />
              <path d="M84 330h34" stroke={INK} strokeWidth="7" />

              {/* main run */}
              <Pipe d={RUN} w={14} />

              {/* rodding eye */}
              <Pipe d="M585 391V332" w={10} />
              <rect x="573" y="322" width="24" height="10" fill={INK} />

              {/* clay section joints */}
              <g stroke={INK} strokeWidth="4">
                {[715, 745, 775, 805].map((x) => (
                  <path key={x} d={`M${x} ${396 + ((x - 650) / 192) * 31 - 14}v28`} />
                ))}
              </g>

              {/* inspection chamber */}
              <rect x="628" y="328" width="64" height="86" fill={PAPER} stroke={INK} strokeWidth="4" />
              <path d="M628 414h64" stroke={INK} strokeWidth="6" />
              <path d="M628 380h14l8 14M692 384h-14l-8 12" fill="none" stroke={INK} strokeWidth="3" />
              <Pipe d="M628 395H692" w={12} />
              <rect x="620" y="320" width="80" height="10" fill={INK} />

              {/* public sewer */}
              <circle cx="912" cy="446" r="46" fill={PAPER} stroke={INK} strokeWidth="6" />
              <path d="M884 450c10-8 18 8 28 0s18 8 28 0" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
              <Pipe d="M842 427 L868 432" w={12} />
              <text x="912" y="512" textAnchor="middle" fontSize="22" fill={INK} className="hand" opacity=".75">public sewer</text>

              {/* labels */}
              {DRAIN_PARTS.map((p) => {
                const l = label[p.id];
                return (
                  <text key={p.id} x={l.x} y={l.y} textAnchor={l.anchor} fontSize="24" className="hand" fill={INK} stroke={PAPER} strokeWidth="5" paintOrder="stroke" style={{ opacity: on(p.id) ? 1 : 0.8 }}>
                    {l.text}
                  </text>
                );
              })}

              {/* hotspots */}
              {DRAIN_PARTS.map((p, i) => (
                <g
                  key={p.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${i + 1}. ${p.name}`}
                  aria-pressed={on(p.id)}
                  className="cursor-pointer outline-none [&:focus-visible>circle:last-of-type]:stroke-[5]"
                  onMouseEnter={() => setId(p.id)}
                  onFocus={() => setId(p.id)}
                  onClick={() => setId(p.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setId(p.id);
                    }
                  }}
                >
                  <circle cx={p.x} cy={p.y} r="26" fill="transparent" />
                  <circle cx={p.x + 2} cy={p.y + 3} r={on(p.id) ? 17 : 14} fill={INK} />
                  <circle cx={p.x} cy={p.y} r={on(p.id) ? 17 : 14} fill="#ffd400" stroke={INK} strokeWidth="3.4" style={{ transition: "r .15s" }} />
                  <text x={p.x} y={p.y + 7} textAnchor="middle" fontSize="20" fontWeight="900" fill={INK} className="display" style={{ pointerEvents: "none" }}>
                    {i + 1}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="lg:col-span-4">
            <div className="relative lg:sticky lg:top-24">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={part.id}
                  initial={{ opacity: 0, y: 14, rotate: -1 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="sheet drop border-[3px] border-ink p-6 md:p-7"
                  aria-live="polite"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center border-[3px] border-ink bg-hi display text-2xl">{idx + 1}</span>
                    <h3 className="display text-[2.6rem] leading-[0.9]">{part.name}</h3>
                  </div>
                  <dl className="mt-5 space-y-4">
                    <div><dt className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">What it is</dt><dd className="mt-1">{part.what}</dd></div>
                    <div><dt className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">What usually goes wrong</dt><dd className="mt-1">{part.wrong}</dd></div>
                    <div><dt className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">What we do</dt><dd className="mt-1 font-semibold"><span className="highlight">{part.fix}</span></dd></div>
                  </dl>
                  <p className="hand mt-5 flex items-center gap-2 text-[1.7rem] -rotate-1"><Squiggle className="h-7 w-9 shrink-0 -scale-x-100" />{part.note}</p>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Choose a part">
          {DRAIN_PARTS.map((p, i) => (
            <li key={p.id}>
              <button type="button" onClick={() => setId(p.id)} aria-pressed={on(p.id)} className={`flex items-center gap-2 tap border-[3px] border-ink px-3 py-1.5 text-base font-bold lg:text-sm transition-colors ${on(p.id) ? "bg-hi" : "bg-paper-hi hover:bg-hi/50"}`}>
                <span className="display text-lg">{i + 1}</span>{p.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
