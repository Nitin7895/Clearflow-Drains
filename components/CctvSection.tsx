"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DEFECTS } from "@/lib/content";
import PipeScene, { type Kind } from "./PipeScene";
import { Stamp, Tape } from "./ui";

const mono = { fontFamily: "ui-monospace, Menlo, Consolas, monospace" };

function useClock() {
  const [t, setT] = useState("14:32:07");
  useEffect(() => {
    let s = 14 * 3600 + 32 * 60 + 7;
    const pad = (n: number) => String(n).padStart(2, "0");
    const id = setInterval(() => {
      s += 1;
      setT(`${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`);
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

function Monitor({ row }: { row: (typeof DEFECTS)[number] }) {
  const clock = useClock();
  return (
    <div className="border-[3px] border-black bg-[#1b1c18] p-3 shadow-[10px_10px_0_#000] md:p-4" style={{ borderRadius: 22 }}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border-2 border-black sm:aspect-[16/10]">
        <AnimatePresence initial={false}>
          <m.div key={row.kind + row.dist} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <PipeScene kind={row.kind as Kind} />
          </m.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute inset-0 z-10 p-3 text-[0.7rem] text-white/90 sm:p-4 sm:text-sm" style={mono}>
          <div className="flex justify-between"><span>CAM 2  150mm CLAY</span><span className="tabular-nums">{clock}</span></div>
          <div className="mt-1 flex items-center gap-1.5"><span className="rec-dot inline-block h-2.5 w-2.5 rounded-full bg-[#ff3b30]" />REC</div>
          <div className="absolute inset-x-3 bottom-3 flex items-end justify-between sm:inset-x-4 sm:bottom-4">
            <span>{row.code} {row.text.toUpperCase()}</span>
            <span className="text-lg font-bold tabular-nums sm:text-2xl">{row.dist} m</span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between px-1 text-xs font-bold uppercase tracking-[0.2em] text-white/40">
        <span>FlowPoint CCTV</span><span aria-hidden="true">● PWR</span>
      </div>
    </div>
  );
}

function Report({ sel, setSel }: { sel: number; setSel: (n: number) => void }) {
  return (
    <div data-paper data-from="left" className="has-tape sheet drop stain relative -rotate-[1deg] p-5 pt-8 sm:p-8 sm:pt-10" style={{ ["--r" as string]: "-1deg" }}>
      <Tape className="-top-3 left-10" rot={-5} />
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-[3px] border-ink pb-2">
        <p className="display text-3xl sm:text-4xl">Drain survey report</p>
        <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">Example report · AB1</p>
      </div>
      <p className="mt-2 text-sm text-ink-soft max-lg:text-base">Pick a row to see the frame. Codes follow the WRc drain survey standard.</p>
      <table className="mt-3 w-full text-left text-[0.95rem] max-lg:text-base">
        <thead>
          <tr className="text-xs uppercase tracking-widest text-ink-soft max-lg:text-[0.8rem]">
            <th className="py-1.5 pr-2 font-extrabold">Dist</th><th className="pr-2 font-extrabold">Code</th><th className="pr-2 font-extrabold">What we saw</th><th className="text-right font-extrabold">Grade</th>
          </tr>
        </thead>
        <tbody>
          {DEFECTS.map((r, i) => {
            const on = i === sel;
            return (
              <tr key={i} onClick={() => setSel(i)} className={`cursor-pointer border-t border-dashed border-ink/30 transition-colors ${on ? "bg-hi" : "hover:bg-hi/40"}`}>
                <td className="whitespace-nowrap py-2.5 pr-2 font-bold tabular-nums">
                  <button type="button" onClick={() => setSel(i)} aria-pressed={on} aria-label={`${r.dist} m, ${r.text}. Show this frame`} className="tap-link text-left">{r.dist} m</button>
                </td>
                <td className="pr-2 font-extrabold" style={mono}>{r.code}</td>
                <td className="pr-2 leading-snug">{r.text}</td>
                <td className="text-right font-extrabold tabular-nums">{r.grade}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="relative mt-5 border-t-[3px] border-ink pt-4">
        <p className="text-sm max-lg:text-base"><b>Structural grade 4.</b> Service grade 3.</p>
        <p className="hand mt-1 text-[1.65rem]">Cut roots at 7.9 m. Patch repair at 14.6 m. Rest is fine for now.</p>
        <Stamp r={-9} className="absolute -top-2 right-0 !text-[1.7rem] max-sm:-top-12">Surveyed</Stamp>
      </div>
    </div>
  );
}

function Slider() {
  const box = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const pos = useRef(50);
  const dragging = useRef(false);

  const set = (p: number) => {
    const v = Math.max(2, Math.min(98, p));
    pos.current = v;
    box.current?.style.setProperty("--pos", `${v}%`);
    handle.current?.setAttribute("aria-valuenow", String(Math.round(v)));
  };
  const fromX = (x: number) => {
    const r = box.current!.getBoundingClientRect();
    set(((x - r.left) / r.width) * 100);
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    set(50);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const o = { v: 8 };
    set(8);
    const st = ScrollTrigger.create({
      trigger: box.current, start: "top 75%", once: true,
      onEnter: () => {
        gsap.to(o, { v: 50, duration: 1.4, ease: "power3.out", onUpdate: () => !dragging.current && set(o.v) });
      },
    });
    return () => st.kill();
  }, []);

  return (
    <div
      ref={box}
      className="relative aspect-[16/10] w-full touch-pan-y select-none overflow-hidden border-[3px] border-black shadow-[10px_10px_0_#000] sm:aspect-[16/8]"
      style={{ ["--pos" as string]: "50%" }}
      onPointerDown={(e) => { dragging.current = true; e.currentTarget.setPointerCapture(e.pointerId); fromX(e.clientX); }}
      onPointerMove={(e) => dragging.current && fromX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      <PipeScene kind="clear">
        <div className="absolute bottom-3 right-3 z-10 text-xs text-white/90 sm:text-sm" style={mono}>FLOW CLEAR · 12.4 m</div>
      </PipeScene>
      <div className="absolute inset-0" style={{ clipPath: "inset(0 calc(100% - var(--pos)) 0 0)" }}>
        <PipeScene kind="blocked">
          <div className="absolute bottom-3 left-3 z-10 text-xs text-white/90 sm:text-sm" style={mono}>FAT + SILT · 11.8 m</div>
        </PipeScene>
      </div>
      <span className="display pointer-events-none absolute left-3 top-3 z-20 border-[3px] border-black bg-paper px-3 py-1 text-xl text-ink sm:text-2xl">Before</span>
      <span className="display pointer-events-none absolute right-3 top-3 z-20 border-[3px] border-black bg-hi px-3 py-1 text-xl text-ink sm:text-2xl">After</span>
      <div className="pointer-events-none absolute inset-y-0 z-20 w-[3px] -translate-x-1/2 bg-hi" style={{ left: "var(--pos)" }} />
      <div
        ref={handle}
        role="slider" tabIndex={0} aria-label="Compare before and after" aria-valuemin={0} aria-valuemax={100} aria-valuenow={50}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") set(pos.current - 5);
          else if (e.key === "ArrowRight") set(pos.current + 5);
          else if (e.key === "Home") set(2);
          else if (e.key === "End") set(98);
          else return;
          e.preventDefault();
        }}
        className="absolute top-1/2 z-20 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center border-[3px] border-black bg-hi text-black"
        style={{ left: "var(--pos)" }}
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true"><path d="m9 6-6 6 6 6M15 6l6 6-6 6" /></svg>
      </div>
    </div>
  );
}

export default function CctvSection() {
  const [sel, setSel] = useState(1);
  return (
    <section id="survey" data-cam="fracture" className="relative bg-crt py-24 text-paper md:py-32">
      <div aria-hidden="true" className="hazard absolute inset-x-0 top-0 h-3" />
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <p data-reveal className="eyebrow text-paper">The camera does not lie</p>
        <h2 data-split className="h2 mt-4 max-w-4xl">See what we see.</h2>
        <p data-reveal className="mt-5 max-w-xl text-lg text-paper/70">Every survey comes with a report like this one. Click a row and the monitor jumps to that spot in the pipe.</p>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="text-ink lg:col-span-6 lg:order-2"><Report sel={sel} setSel={setSel} /></div>
          <div data-paper data-from="right" className="lg:col-span-6 lg:order-1 lg:sticky lg:top-24"><Monitor row={DEFECTS[sel]} /></div>
        </div>

        <div className="mt-28">
          <h3 data-split className="display text-[clamp(2.6rem,6vw,4.6rem)]">Same pipe. Before and after.</h3>
          <p data-reveal className="mb-8 mt-3 max-w-xl text-paper/70">Fat and silt, then the same pipe after jetting. Drag the handle.</p>
          <div data-reveal><Slider /></div>
        </div>
      </div>
    </section>
  );
}
