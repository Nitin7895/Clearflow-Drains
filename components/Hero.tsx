import { PHONE_HREF } from "@/lib/content";
import { Arrow, PhoneIcon, Stamp, Tape, Tick } from "./ui";

function VanDoor() {
  return (
    <div className="relative mx-auto w-full max-w-[470px] rotate-[2.5deg]">
      <div className="relative border-[3px] border-ink bg-hi px-6 pb-7 pt-8 shadow-[9px_9px_0_#15130f] sm:px-8" style={{ borderRadius: 28 }}>
        {[["left-3", "top-3"], ["right-3", "top-3"], ["left-3", "bottom-3"], ["right-3", "bottom-3"]].map(([a, b], i) => (
          <span key={i} aria-hidden="true" className={`absolute ${a} ${b} h-2.5 w-2.5 rounded-full border-2 border-ink bg-hi-deep`} />
        ))}
        <span aria-hidden="true" className="absolute bottom-10 right-[-3px] h-10 w-3 rounded-l-md border-[3px] border-ink bg-ink" />
        <span aria-hidden="true" className="absolute inset-y-6 left-[63%] w-[2px] bg-ink/25" />
        <div className="rough text-center">
          <p className="display text-[1.55rem] tracking-wider">FlowPoint Drainage</p>
          <p className="hand -mt-1 text-2xl">Your local area</p>
          <div className="mx-auto my-3 h-[3px] w-24 bg-ink" />
          <p className="display text-[clamp(4.6rem,9vw,6.4rem)] leading-[0.82]">from £XX</p>
          <p className="display mt-1 text-[1.9rem] leading-none">CCTV drain survey</p>
          <p className="mx-auto mt-3 max-w-[16rem] text-[0.82rem] max-lg:text-[0.9rem] font-bold leading-snug">Blocked drain? Fixed today.</p>
          <p className="display mt-4 text-[2.3rem] leading-none">0000 000 0000</p>
        </div>
      </div>
      <p className="hand mt-6 -rotate-2 pl-2 text-2xl">design concept. made up, like the number.</p>
    </div>
  );
}

function JobBoard() {
  const done = [
    "camera goes down the drain",
    "footage shown as it goes",
    "report and plan sent after",
  ];
  return (
    <div className="hero-slide-l has-tape sheet drop stain relative -rotate-[2deg] p-5 pt-6" style={{ ["--r" as string]: "-2deg" }}>
      <Tape className="-top-3 left-6" rot={-8} />
      <div className="flex items-baseline justify-between">
        <p className="display text-3xl">A survey visit</p>
        <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">On site</p>
      </div>
      <p className="hand mt-1 text-[1.75rem]">Every survey</p>
      <ul className="hand mt-1 space-y-0.5 text-[1.45rem]">
        {done.map((j) => (
          <li key={j} className="flex items-center gap-2">
            <Tick className="h-4 w-5 shrink-0" />
            <span>{j}</span>
          </li>
        ))}
        <li className="flex items-center gap-2 pt-1">
          <Arrow className="h-5 w-5 shrink-0" />
          <span className="highlight">We explain what we found</span>
        </li>
      </ul>
      <Stamp r={-10} className="absolute -bottom-5 -right-3 !text-[1.7rem]">Surveyed</Stamp>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" data-cam="clear" className="relative overflow-hidden pb-16 pt-24 md:pb-28 md:pt-36">
      <div className="mx-auto grid max-w-[1280px] items-start gap-x-8 gap-y-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow hero-fade" style={{ ["--d" as string]: ".3s" }}>Fictional drainage company, demo only</p>
          <h1 className="display mt-5 text-[clamp(2.9rem,6.4vw,6.2rem)]" style={{ lineHeight: 0.86 }}>
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]"><span className="hero-rise">CCTV drain surveys{" "}</span></span>
            <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]"><span className="hero-rise" style={{ animationDelay: ".22s" }}><span className="highlight">in your local area</span></span></span>
          </h1>
          <p className="hero-fade mt-5 max-w-xl text-lg leading-relaxed md:mt-8 md:text-xl" style={{ ["--d" as string]: ".55s" }}>
            <span className="md:hidden">Surveys, reports and repairs.</span>
            <span className="max-md:hidden">FlowPoint Drainage is a fictional company made for a website demo. Surveys, plans and reports, sonde and trace, unblocking and repairs. Blocked drain? Fixed today.</span>
          </p>
          <div className="hero-fade mt-6 flex flex-wrap items-center gap-5 max-sm:flex-col max-sm:items-stretch max-sm:gap-3 md:mt-9" style={{ ["--d" as string]: ".7s" }}>
            <a href={PHONE_HREF} className="btn btn-lg"><PhoneIcon className="h-6 w-6" />Call now</a>
            <a href="#quote" className="btn btn-lg btn-paper">Get a quote<Arrow className="h-6 w-6" /></a>
          </div>
          <ul className="hero-fade mt-7 flex flex-wrap gap-x-6 gap-y-1.5 text-base font-bold md:mt-9 lg:text-[0.95rem]">
            {["Independent engineer", "Footage and written report", "Your local area"].map((t) => (
              <li key={t} className="flex items-center gap-2"><Tick className="h-4 w-5" />{t}</li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-4 lg:pt-6">
          <div className="hero-slide-r"><VanDoor /></div>
          <div className="relative z-10 mt-10 max-w-[330px] sm:ml-auto lg:-ml-10 lg:mr-auto">
            <JobBoard />
          </div>
        </div>
      </div>
    </section>
  );
}
