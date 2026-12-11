"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const SmoothScroll = dynamic(() => import("./SmoothScroll"), { ssr: false });
const Animations = dynamic(() => import("./Animations"), { ssr: false });

/** Starts smooth scroll and the scroll animations once the page has painted and the browser is idle. */
export default function MotionLoader() {
  const [go, setGo] = useState(false);
  useEffect(() => {
    const start = () => setGo(true);
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(start, { timeout: 1500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(start, 600);
    return () => window.clearTimeout(t);
  }, []);
  return go ? <><SmoothScroll /><Animations /></> : null;
}
