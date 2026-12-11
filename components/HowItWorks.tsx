import { STEPS } from "@/lib/content";
import { Stamp, Tape } from "./ui";

const layout = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-2 lg:row-start-1 lg:mt-24",
  "lg:col-start-1 lg:row-start-2 lg:-mt-6",
  "lg:col-start-2 lg:row-start-2 lg:mt-14",
];
const rot = [-1.2, 1.4, 0.8, -1.6];

export default function HowItWorks() {
  return (
    <section id="how" data-cam="roots" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <p data-reveal className="eyebrow">How it works</p>
        <h2 data-split className="h2 mt-4 max-w-3xl">Four steps. No surprises.</h2>

        <ol className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-2 lg:gap-y-8 lg:px-6">
          {STEPS.map((s, i) => (
            <li key={s.title} data-paper data-from={i % 2 ? "right" : "left"} className={`has-tape sheet drop relative p-7 pt-9 md:p-9 md:pt-11 ${layout[i]}`} style={{ ["--r" as string]: `${rot[i]}deg`, rotate: `${rot[i]}deg` }}>
              <Tape className={i % 2 ? "-top-3 right-10" : "-top-3 left-10"} rot={i % 2 ? 7 : -6} />
              <div className="flex items-start gap-5">
                <span className="display grid h-16 w-16 shrink-0 place-items-center border-[3px] border-ink bg-hi text-[3rem] leading-none">{i + 1}</span>
                <div>
                  <h3 className="display text-[clamp(2.4rem,4vw,3.4rem)]">{s.title}</h3>
                  <p className="mt-3 max-w-md text-[1.05rem]">{s.copy}</p>
                  {s.note && <p className="hand mt-3 text-[1.7rem] text-ink-soft">{s.note}</p>}
                </div>
              </div>
              {i === 3 && <Stamp r={-9} className="absolute -bottom-6 right-6 !text-[2.2rem]">Paid</Stamp>}
              {i === 2 && <Stamp r={6} className="absolute -bottom-5 right-8 !text-[1.5rem]">Agreed</Stamp>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
