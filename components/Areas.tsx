"use client";

import { useState } from "react";
import { POSTCODE_AREAS, PHONE_DISPLAY, PHONE_HREF, TOWNS } from "@/lib/content";

const W = 620, H = 600, PAD = 60, PADX = 100;
const lons = TOWNS.map((t) => t.lon), lats = TOWNS.map((t) => t.lat);
const minLon = Math.min(...lons), maxLon = Math.max(...lons);
const minLat = Math.min(...lats), maxLat = Math.max(...lats);
const pos = (t: (typeof TOWNS)[number]) => ({
  x: PADX + ((t.lon - minLon) / (maxLon - minLon)) * (W - PADX * 2),
  y: PAD + (1 - (t.lat - minLat) / (maxLat - minLat)) * (H - PAD * 2),
});

type Res = { ok: true; code: string; place: string } | { ok: false; code?: string; bad?: boolean };

function check(raw: string): Res {
  const s = raw.toUpperCase().replace(/\s+/g, "");
  const outward = s.length >= 5 ? s.slice(0, -3) : s;
  if (!/^[A-Z]{1,2}\d[A-Z\d]?$/.test(outward)) return { ok: false, bad: true };
  const hit = POSTCODE_AREAS.find((a) => a.match.test(outward));
  return hit ? { ok: true, code: outward, place: hit.place } : { ok: false, code: outward };
}

export default function Areas() {
  const [active, setActive] = useState<string | null>(null);
  const [pc, setPc] = useState("");
  const [res, setRes] = useState<Res | null>(null);
  const hq = TOWNS.find((t) => t.hq)!;
  const hp = pos(hq);
  const current = TOWNS.find((t) => t.name === active);

  return (
    <section id="areas" data-cam="roots" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <p data-reveal className="eyebrow">Areas covered</p>
        <h2 data-split className="h2 mt-4 max-w-4xl">Your local area first. Then nearby.</h2>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <form
              data-paper data-from="left"
              onSubmit={(e) => { e.preventDefault(); const r = check(pc); setRes(r); setActive(r.ok ? TOWNS.find((t) => t.name === r.place)?.name ?? null : null); }}
              className="has-tape sheet drop relative -rotate-[1deg] p-6 pt-8"
              style={{ ["--r" as string]: "-1deg" }}
            >
              <span aria-hidden="true" className="tape -top-3 left-8" style={{ rotate: "-5deg" }} />
              <label htmlFor="pc" className="display text-3xl">Do you cover me?</label>
              <p className="mt-1 text-sm text-ink-soft max-lg:text-base">Type your postcode. Full or just the first half.</p>
              <div className="mt-4 flex gap-3">
                <input id="pc" value={pc} onChange={(e) => setPc(e.target.value)} placeholder="AB1 2CD" autoComplete="postal-code" className="field uppercase" aria-describedby="pc-res" />
                <button type="submit" className="btn !px-5 !text-[1.3rem]">Check</button>
              </div>
              <div id="pc-res" aria-live="polite" className="mt-4 min-h-[3.5rem]">
                {res?.ok && <p className="text-lg"><span className="highlight font-extrabold">Yes, we cover {res.code}.</span> <span className="text-ink-soft">Nearest zone: {res.place}.</span></p>}
                {res && !res.ok && !res.bad && <p className="text-lg"><span className="font-extrabold">{res.code} is outside the usual patch.</span> Call us, we might still help. <a href={PHONE_HREF} className="font-extrabold underline underline-offset-4">{PHONE_DISPLAY}</a></p>}
                {res && !res.ok && res.bad && <p className="text-lg text-[#b3261e]">That does not look like a UK postcode. Try something like AB1 or AB1 2CD.</p>}
              </div>
            </form>

            <ul data-stagger className="mt-10" onMouseLeave={() => setActive(null)}>
              {TOWNS.map((t) => (
                <li key={t.name}>
                  <button type="button" onMouseEnter={() => setActive(t.name)} onFocus={() => setActive(t.name)} onBlur={() => setActive(null)} className={`tap flex w-full items-baseline gap-2 border-b border-dashed border-ink/30 px-2 py-2 text-left transition-colors ${active === t.name ? "bg-hi" : "hover:bg-hi/50"}`}>
                    <span className="display text-[1.6rem]">{t.name}</span>
                    <span aria-hidden="true" className="flex-1 border-b-2 border-dotted border-ink/30" />
                    <span className="hand text-[1.4rem]">{t.pc}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div data-paper data-from="right" className="has-tape sheet drop relative rotate-[1deg] p-3 sm:p-5 lg:col-span-7" style={{ ["--r" as string]: "1deg" }}>
            <span aria-hidden="true" className="tape -top-3 right-12" style={{ rotate: "6deg" }} />
            <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Map of the areas covered around your town">
              <defs>
                <pattern id="mapgrid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#15130f" strokeOpacity=".08" /></pattern>
              </defs>
              <rect width={W} height={H} fill="url(#mapgrid)" />
              {TOWNS.filter((t) => !t.hq).map((t) => {
                const p = pos(t);
                const on = active === t.name;
                return <path key={t.name} d={`M${hp.x} ${hp.y} Q ${(p.x + hp.x) / 2 + 14} ${(p.y + hp.y) / 2 - 10} ${p.x} ${p.y}`} fill="none" stroke="#15130f" strokeOpacity={on ? 1 : 0.35} strokeWidth={on ? 4 : 2} strokeDasharray="3 9" strokeLinecap="round" style={{ transition: "all .2s" }} />;
              })}
              {TOWNS.map((t) => {
                const p = pos(t);
                const on = active === t.name;
                return (
                  <g key={t.name} onMouseEnter={() => setActive(t.name)} onMouseLeave={() => setActive(null)} onClick={() => setActive(t.name)} style={{ cursor: "pointer" }}>
                    <circle cx={p.x} cy={p.y} r={t.hq ? 13 : on ? 11 : 8} fill="#ffd400" stroke="#15130f" strokeWidth="3.4" style={{ transition: "r .15s" }} />
                    <text x={p.x} y={p.y - 17} textAnchor="middle" fontSize={on || t.hq ? 26 : 22} fill="#15130f" stroke="#faf6ea" strokeWidth="5" paintOrder="stroke" className="hand" fontWeight={on || t.hq ? 700 : 600}>{t.name}</text>
                  </g>
                );
              })}
            </svg>
            <p className="px-2 pb-1 pt-2 text-base lg:text-[0.95rem]" aria-live="polite">
              {current ? <><b className="display text-xl">{current.name}</b> <span className="text-ink-soft">covered in</span> <b>{current.pc}</b></> : <span className="text-ink-soft">Tap or hover an area. Based in your town. Not on the list? Ring us, we might still help.</span>}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
