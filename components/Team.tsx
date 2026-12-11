import { TEAM } from "@/lib/content";
import Avatar from "./Avatar";
import { Stamp, Tape } from "./ui";

const place = ["lg:ml-0", "lg:ml-14", "lg:ml-5"];
const rot = [-1.8, 1.6, -0.8];

export default function Team() {
  return (
    <section id="team" data-cam="clear" className="relative border-y-[3px] border-ink bg-paper-2 py-24 md:py-32" style={{ backgroundImage: "var(--noise)" }}>
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <p data-reveal className="eyebrow">Meet the team</p>
        <h2 data-split className="h2 mt-4 max-w-4xl">Six of us. Four vans. One kettle.</h2>

        <div className="mt-14 grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
          <article data-paper data-from="left" className="has-tape sheet drop stain relative -rotate-[1.2deg] p-7 pt-10 sm:p-10 sm:pt-12 lg:col-span-6" style={{ ["--r" as string]: "-1.2deg" }}>
            <Tape className="-top-3 left-1/2 -ml-12" rot={-3} />
            <p className="text-sm font-bold uppercase tracking-widest text-ink-soft">A note from the owner</p>
            <div className="mt-4 space-y-4 text-[1.08rem] leading-relaxed">
              <p>Hello,</p>
              <p>FlowPoint Drainage is a made-up company for a website demo. This is where a real owner would say a few honest words about why they started the business.</p>
              <p>The idea is simple. A camera shows what is in the pipe, and we make sure you understand what it means. You get the footage, a written report and a plain explanation.</p>
              <p>If the drain is the water company&apos;s, we will tell you, and the report gives you something to send them.</p>
              <p>If you do ring, do not be embarrassed. We have all flushed something. We will not judge.</p>
            </div>
            <p className="hand mt-6 text-[3.2rem] leading-none -rotate-2">FlowPoint</p>
            <p className="mt-1 text-sm font-bold text-ink-soft">Fictional company, demo only.</p>
            <p className="hand mt-4 text-[1.6rem]">P.S. A photo of the problem helps. Text it over.</p>
            <Stamp r={8} className="absolute -bottom-5 right-5 !text-[1.4rem]">Demo</Stamp>
          </article>

          <ul className="space-y-9 lg:col-span-6 lg:pt-10">
            {TEAM.map((p, i) => (
              <li key={p.name} data-paper data-from="right" className={`has-tape relative flex gap-5 border-[3px] border-ink p-4 pt-6 shadow-[7px_7px_0_#15130f] sm:gap-6 sm:p-5 sm:pt-7 ${i === 1 ? "bg-hi" : "sheet"} ${place[i]}`} style={{ ["--r" as string]: `${rot[i]}deg`, rotate: `${rot[i]}deg` }}>
                <Tape className={`-top-3 ${i === 1 ? "right-10" : "left-8"}`} rot={i === 1 ? 6 : -6} />
                <Avatar variant={p.variant} className="h-24 w-24 shrink-0 border-[3px] border-ink sm:h-28 sm:w-28" />
                <div className="min-w-0">
                  <h3 className="display text-[2.4rem]">{p.name}</h3>
                  <p className="text-sm font-extrabold uppercase tracking-wider">{p.meta}</p>
                  <p className="mt-2 text-base lg:text-[0.95rem]"><span className="font-bold">{p.label}</span> <span className="hand text-[1.45rem]">{p.tool}</span></p>
                  <p className="mt-1 text-base italic lg:text-[0.95rem]">{p.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
