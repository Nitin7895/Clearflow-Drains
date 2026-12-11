"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/**
 * Fewer, bolder moves. Sections stay server components and opt in with data attributes:
 *  data-split   headline reveals line by line
 *  data-reveal  fade and rise
 *  data-stagger children rise one after another
 *  data-paper   paper slides in and settles (data-from = left | right | up)
 *  data-stamp   rubber stamp slams down
 *  data-tape    tape sticks down
 *  data-hero-item  hero entrance sequence
 */
export default function Animations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("js");
      return;
    }

    // Phones get small fade and slide moves only. No line splitting, no big swings.
    const phone = window.matchMedia("(max-width: 767px)").matches;
    let ctx: gsap.Context | undefined;
    let cancelled = false;

    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        // Split headings only when they are about to scroll in. Spreads the layout cost out.
        const split = (el: HTMLElement) => {
          const hero = el.hasAttribute("data-hero-split");
          SplitText.create(el, {
            type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
            onSplit(self) {
              self.masks?.forEach((m) => {
                const mm = m as HTMLElement;
                mm.style.paddingBottom = "0.08em";
                mm.style.marginBottom = "-0.08em";
              });
              el.style.visibility = "visible";
              return gsap.fromTo(self.lines, { yPercent: 110 }, {
                yPercent: 0, duration: 0.9, ease: "power4.out", stagger: 0.09, delay: hero ? 0.1 : 0,
                scrollTrigger: hero ? undefined : { trigger: el, start: "top 88%", once: true },
              });
            },
          });
        };
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          if (phone) {
            // Headings simply show on phones. The paragraph and cards below them still fade in.
            el.style.visibility = "visible";
          } else if (el.hasAttribute("data-hero-split")) split(el);
          else ScrollTrigger.create({ trigger: el, start: "top 150%", once: true, onEnter: () => split(el) });
        });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.fromTo(el, { y: 36, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onComplete: () => gsap.set(el, { clearProps: "transform" }),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
          const kids = Array.from(el.children) as HTMLElement[];
          gsap.fromTo(kids, { y: 50, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
            onComplete: () => gsap.set(kids, { clearProps: "transform" }),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-paper]").forEach((el) => {
          const from = el.dataset.from || "up";
          const k = phone ? 0.25 : 1;
          const x = (from === "left" ? -90 : from === "right" ? 90 : 0) * k;
          const y = (from === "up" ? -70 : 40) * k;
          gsap.fromTo(el, { x, y, rotation: (from === "left" ? -5 : from === "right" ? 5 : 0) * k, opacity: 0 }, {
            x: 0, y: 0, rotation: 0, opacity: 1, duration: from === "up" ? 0.9 : 0.85, ease: from === "up" && !phone ? "bounce.out" : "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onComplete: () => gsap.set(el, { clearProps: "transform" }),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-tape]").forEach((el) => {
          gsap.fromTo(el, { scaleX: 0, transformOrigin: "left center" }, {
            scaleX: 1, duration: 0.35, ease: "power2.out", delay: 0.25,
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
            onStart: () => { el.style.transition = "none"; },
            onComplete: () => { gsap.set(el, { clearProps: "transform" }); el.style.transition = ""; },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-stamp]").forEach((el) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 92%", once: true }, delay: 0.5 });
          tl.set(el, { opacity: 0.9 })
            .fromTo(el, { scale: 2.8, rotation: 12 }, { scale: 1, rotation: 0, duration: 0.26, ease: "power4.in" })
            .to(el, { scaleX: 1.05, scaleY: 0.94, duration: 0.07 })
            .to(el, { scale: 1, duration: 0.25, ease: "back.out(3)" });
        });
      });
      ScrollTrigger.refresh();
      (window as unknown as { __animReady?: boolean }).__animReady = true;
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);
  return null;
}
