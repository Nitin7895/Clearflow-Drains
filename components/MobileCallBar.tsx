"use client";

import { useEffect, useState } from "react";
import { PHONE_HREF } from "@/lib/content";
import { PhoneIcon } from "./ui";

/** Phones only. Two big buttons. Slides away near the footer and while a form field is focused. */
export default function MobileCallBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let nearFooter = false, typing = false;
    const update = () => setHidden(nearFooter || typing);
    const footer = document.querySelector("footer");
    const io = new IntersectionObserver(([e]) => { nearFooter = e.isIntersecting; update(); });
    if (footer) io.observe(footer);
    const onIn = (e: FocusEvent) => { if ((e.target as HTMLElement).matches?.("input, textarea, select")) { typing = true; update(); } };
    const onOut = () => { typing = false; update(); };
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => { io.disconnect(); document.removeEventListener("focusin", onIn); document.removeEventListener("focusout", onOut); };
  }, []);

  return (
    <div data-callbar inert={hidden} className={`fixed inset-x-0 bottom-0 z-50 grid grid-cols-[1fr_1.5fr] gap-3 border-t-[3px] border-ink bg-hi px-4 pb-[max(0.6rem,env(safe-area-inset-bottom))] pt-2.5 transition-transform duration-300 md:hidden ${hidden ? "translate-y-full" : ""}`}>
      <a href={PHONE_HREF} className="display flex h-12 items-center justify-center gap-2 border-[3px] border-ink bg-ink text-[1.4rem] text-hi">
        <PhoneIcon className="h-5 w-5" />
        Call
      </a>
      <a href="#quote" className="display flex h-12 items-center justify-center border-[3px] border-ink bg-paper-hi text-[1.4rem]">
        Request a quote
      </a>
    </div>
  );
}
