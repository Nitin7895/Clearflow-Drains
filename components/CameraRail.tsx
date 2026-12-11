"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PipeScene, { type Kind } from "./PipeScene";

const mono = { fontFamily: "ui-monospace, Menlo, Consolas, monospace" };

/**
 * Signature moment: a CCTV crawler rides down a pipe on the left edge as you scroll,
 * trailing its cable. The little monitor shows what it sees in each section.
 */
export default function CameraRail() {
  const track = useRef<HTMLDivElement>(null);
  const cam = useRef<HTMLDivElement>(null);
  const cable = useRef<HTMLDivElement>(null);
  const dist = useRef<HTMLSpanElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const [kind, setKind] = useState<Kind>("clear");
  const [wide, setWide] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // The little monitor only exists on wide screens. Phones skip its footage and triggers.
    const isWide = window.matchMedia("(min-width: 1400px)").matches;
    setWide(isWide);
    let max = 1, trackH = 1;
    const measure = () => {
      max = document.documentElement.scrollHeight - window.innerHeight;
      trackH = (track.current?.clientHeight ?? 1) - 26;
    };
    const update = () => {
      const c = cam.current;
      if (!c) return;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const y = p * trackH;
      c.style.transform = `translate3d(0,${y}px,0)`;
      if (cable.current) cable.current.style.height = `${y + 10}px`;
      if (dist.current) dist.current.textContent = (p * 48).toFixed(1);
    };
    let measureId = 0;
    const remeasure = () => {
      cancelAnimationFrame(measureId);
      measureId = requestAnimationFrame(() => { measure(); update(); });
    };
    measure();
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", remeasure);

    let s = 14 * 3600 + 32 * 60 + 7;
    const pad = (n: number) => String(n).padStart(2, "0");
    const tick = setInterval(() => {
      s += 1;
      if (clock.current) clock.current.textContent = `${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
    }, 1000);

    let triggers: ScrollTrigger[] = [];
    const build = () => {
      if (!isWide) return;
      triggers.forEach((t) => t.kill());
      triggers = Array.from(document.querySelectorAll<HTMLElement>("[data-cam]")).map((sec) =>
        ScrollTrigger.create({
          trigger: sec, start: "top 55%", end: "bottom 55%",
          onToggle: (self) => self.isActive && setKind(sec.dataset.cam as Kind),
        }),
      );
    };
    const id = window.setTimeout(build, 400);
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", remeasure);
      cancelAnimationFrame(measureId);
      clearInterval(tick);
      clearTimeout(id);
      ro.disconnect();
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none">
      <div ref={track} className="fixed bottom-3 left-[3px] top-[76px] z-40 w-[10px] min-[1400px]:bottom-[124px] min-[1400px]:left-5 min-[1400px]:w-[14px]">
        <div className="absolute inset-0 border-2 border-ink bg-paper-hi min-[1400px]:border-[3px]" style={{ backgroundImage: "repeating-linear-gradient(to bottom, transparent 0 86px, #15130f 86px 90px)" }} />
        <div ref={cable} className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 bg-ink" style={{ height: 10 }} />
        <div ref={cam} className="absolute left-1/2 top-0 -ml-[10px] will-change-transform min-[1400px]:-ml-[14px]">
          <svg viewBox="0 0 28 26" className="h-auto w-[20px] min-[1400px]:w-[28px]">
            <rect x="3" y="4" width="22" height="13" rx="3" fill="#ffd400" stroke="#15130f" strokeWidth="2.4" />
            <circle cx="14" cy="10.500" r="3.4" fill="#15130f" />
            <circle cx="14" cy="10.500" r="1.200" fill="#faf6ea" />
            <circle cx="7" cy="21" r="3.600" fill="#15130f" />
            <circle cx="21" cy="21" r="3.600" fill="#15130f" />
          </svg>
        </div>
      </div>

      {wide && <div className="fixed bottom-3 left-2 z-40 hidden w-[96px] border-[3px] border-black bg-[#1b1c18] p-1 shadow-[4px_4px_0_rgba(21,19,15,.5)] min-[1400px]:block" style={{ borderRadius: 8 }}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[3px]">
          <AnimatePresence initial={false}>
            <m.div key={kind} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <PipeScene kind={kind} detail={false} />
            </m.div>
          </AnimatePresence>
          <div className="absolute inset-0 z-10 flex flex-col justify-between p-1 text-[8px] leading-none text-white/90" style={mono}>
            <span ref={clock}>14:32:07</span>
            <span className="self-end text-[10px] font-bold"><span ref={dist}>0.0</span> m</span>
          </div>
        </div>
      </div>}
    </div>
  );
}
