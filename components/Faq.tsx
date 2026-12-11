"use client";

import { useState } from "react";
import { FAQS } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" data-cam="clear" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p data-reveal className="eyebrow">Questions</p>
          <h2 data-split className="h2 mt-4">Straight answers.</h2>
          <p data-reveal className="hand mt-6 text-[2rem]">Still not sure? Ring us. We like a chat.</p>
        </div>
        <div data-stagger className="border-t-[3px] border-ink lg:col-span-7">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b-[3px] border-ink">
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="group flex w-full items-center justify-between gap-6 py-5 text-left md:py-6">
                    <span className={`display text-[clamp(1.9rem,3.2vw,2.6rem)] ${isOpen ? "highlight" : "group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4"}`}>{f.q}</span>
                    <span className={`grid h-10 w-10 shrink-0 place-items-center border-[3px] border-ink transition-colors ${isOpen ? "bg-ink text-hi" : "bg-hi"}`} aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="square">{isOpen ? <path d="M5 12h14" /> : <path d="M12 5v14M5 12h14" />}</svg>
                    </span>
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="max-w-2xl pb-6 text-[1.08rem] leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
