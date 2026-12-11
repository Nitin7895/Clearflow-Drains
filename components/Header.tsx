"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { NAV, PHONE_DISPLAY, PHONE_HREF } from "@/lib/content";
import { PhoneIcon } from "./ui";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Menu open: lock page scroll, make the page behind inert, trap focus, close on Escape.
  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const behind = Array.from(document.querySelectorAll<HTMLElement>("main, footer, [data-callbar]"));
    behind.forEach((el) => el.setAttribute("inert", ""));
    headerRef.current?.querySelector<HTMLElement>("#mobile-menu a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btnRef.current?.focus(); return; }
      if (e.key !== "Tab" || !headerRef.current) return;
      const f = Array.from(headerRef.current.querySelectorAll<HTMLElement>("a[href], button")).filter((el) => el.getClientRects().length > 0);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    const mq = window.matchMedia("(min-width: 1280px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      behind.forEach((el) => el.removeAttribute("inert"));
      html.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const close = () => setOpen(false);
    window.addEventListener("fp:nav", close);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("fp:nav", close);
    };
  }, []);

  return (
    <header ref={headerRef} className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-300 ${scrolled || open ? "border-b-[3px] border-ink bg-paper" : "border-b-[3px] border-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="tap flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center border-[3px] border-ink bg-hi" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#15130f" strokeWidth="3.4" strokeLinecap="square"><path d="M3 17h7a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3h5" /></svg>
          </span>
          <span className="display text-[1.7rem] leading-none">FlowPoint <span className="font-extrabold text-ink-soft">Drainage</span></span>
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 xl:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="relative whitespace-nowrap py-1 text-[0.95rem] font-bold after:absolute after:inset-x-0 after:bottom-0 after:-z-10 after:h-[0.55em] after:origin-left after:scale-x-0 after:bg-hi after:transition-transform after:duration-200 hover:after:scale-x-100">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={PHONE_HREF} className="btn hidden !px-4 !py-[.6rem] !text-[1.2rem] whitespace-nowrap sm:inline-flex">
            <PhoneIcon className="h-5 w-5" />
            Call us: {PHONE_DISPLAY}
          </a>
          <button ref={btnRef} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center border-[3px] border-ink bg-paper-hi xl:hidden">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" aria-hidden="true">
              {open ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M3 7h18M3 17h18" />}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div id="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }} className="absolute inset-x-0 top-full flex h-[calc(100dvh-4.2rem)] flex-col overflow-y-auto overscroll-contain bg-paper px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:px-10 xl:hidden">
            <nav aria-label="Mobile" className="pt-2">
              <ul>
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} onClick={() => setOpen(false)} className="display flex min-h-[3.75rem] items-center border-b-2 border-ink/20 text-[clamp(2.2rem,10vw,3rem)]">{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto grid gap-3 pt-8">
              <a href={PHONE_HREF} className="btn btn-ink btn-lg"><PhoneIcon className="h-6 w-6" />Call us</a>
              <a href="#quote" onClick={() => setOpen(false)} className="btn btn-paper btn-lg">Request a quote</a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
