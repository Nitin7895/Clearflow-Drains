import { SERVICES } from "@/lib/content";
import { Stamp, Tape, Tick } from "./ui";

function RodArt() {
  return (
    <svg viewBox="0 0 420 150" className="h-auto w-full" fill="none" stroke="#15130f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="A drain rod pushing into a blockage in a pipe">
      <rect x="10" y="40" width="400" height="74" fill="#faf6ea" />
      <path d="M10 40h400M10 114h400" strokeWidth="6" />
      <path d="M268 62c18-14 50-10 62 6 10 14-4 34-28 36-22 2-42-8-40-24 0-8 2-14 6-18Z" fill="#15130f" fillOpacity=".12" />
      <path d="M282 74l14 12M296 68l10 20M310 70l14 8M286 92l18 8M312 90l12 12" strokeWidth="2.4" />
      <path d="M-10 77h196" />
      <path d="M186 77l8-12 8 24 8-24 8 24 8-12" />
      <path d="M92 64v26" strokeWidth="9" />
      <circle cx="372" cy="22" r="0" />
      <path d="M356 26c10-12 30-10 40 4M392 28l6 8-12 2" strokeWidth="3" />
    </svg>
  );
}

export default function Services() {
  return (
    <section id="services" data-cam="blocked" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <p data-reveal className="eyebrow">What we do</p>
        <h2 data-split className="h2 mt-4 max-w-4xl">Look first. Then fix.</h2>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <article data-paper data-from="left" className="has-tape relative -rotate-[1deg] border-[3px] border-ink bg-hi p-7 shadow-[9px_9px_0_#15130f] md:p-11 lg:col-span-7" style={{ ["--r" as string]: "-1deg" }}>
            <Tape className="-top-4 left-10" rot={-7} />
            <Tape className="-top-4 right-12" rot={6} />
            <p className="eyebrow">Also on the list</p>
            <h3 className="display mt-3 text-[clamp(3.6rem,8vw,6.6rem)]">Drain unblocking</h3>
            <p className="mt-5 max-w-lg text-xl leading-snug">Sinks, toilets, gullies and main drains. We will not judge what you flushed.</p>
            <ul className="mt-6 space-y-2 text-[1.05rem] font-bold">
              {["Rods, plungers and jetting", "Camera check if the cause is unclear", "Price agreed before work starts"].map((t) => (
                <li key={t} className="flex items-center gap-3"><Tick className="h-5 w-6 shrink-0" />{t}</li>
              ))}
            </ul>
            <div className="mt-8 flex items-end justify-between gap-6">
              <p className="hand text-[3.4rem] leading-none">from £90</p>
              <div className="w-[52%] max-w-[300px]"><RodArt /></div>
            </div>
            <Stamp r={9} className="absolute -right-3 top-24 !text-[1.5rem] hidden sm:inline-block">Price first</Stamp>
          </article>

          <div className="lg:col-span-5 lg:pt-12" data-paper data-from="right">
            <div className="drop rotate-[1.2deg]">
              <div className="lined torn-b relative border-x border-t border-ink/15 px-6 pb-9 pt-7 sm:px-8">
                <div className="flex items-baseline justify-between border-b-2 border-ink pb-2">
                  <p className="display text-3xl">Also offered</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">Services</p>
                </div>
                <ul>
                  {SERVICES.map((s) => (
                    <li key={s.title} className="group relative border-b border-dashed border-ink/30 py-5 last:border-0">
                      <span aria-hidden="true" className="absolute inset-x-[-0.5rem] bottom-3 top-3 -z-0 origin-left scale-x-0 bg-hi/80 transition-transform duration-300 ease-out group-hover:scale-x-100" />
                      <div className="relative z-10 flex items-baseline justify-between gap-4">
                        <h3 className="display text-[1.9rem]">{s.title}</h3>
                        <span className="hand shrink-0 text-[1.6rem] leading-none">{s.price}</span>
                      </div>
                      <p className="relative z-10 mt-1.5 text-[0.98rem] leading-snug text-ink-soft max-lg:text-base group-hover:text-ink">{s.copy}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
