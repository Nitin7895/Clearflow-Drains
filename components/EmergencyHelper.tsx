"use client";

import { useState } from "react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/content";
import { PhoneIcon, Stamp, Tape, Tick } from "./ui";

type Ans = { back?: boolean; smell?: boolean; count?: "one" | "few" | "all" };

const QS = [
  { key: "back", q: "Is water coming back up?", hint: "Toilet, shower tray, floor drain, anywhere it should not be.", opts: [["Yes", true], ["No", false]] },
  { key: "smell", q: "Is there a bad smell?", hint: "Sewage, rotten eggs, anything that makes you open a window.", opts: [["Yes", true], ["No", false]] },
  { key: "count", q: "How many drains are affected?", hint: "Think sinks, toilets, bath, washing machine.", opts: [["Just one", "one"], ["A few", "few"], ["Everything", "all"]] },
] as const;

function result(a: Ans) {
  const score = (a.back ? 3 : 0) + (a.count === "all" ? 2 : a.count === "few" ? 1 : 0) + (a.smell ? 1 : 0);
  const level = score >= 3 ? "high" : score >= 1 ? "mid" : "low";
  const base = {
    high: {
      stamp: "Call now",
      head: "This is an emergency. Ring us now.",
      price: "from £XX",
      steps: ["Stop using water. No flushing, no washing machine, no dishwasher.", "Turn the water off at the stopcock if it is coming into the house.", "Keep kids and pets away from the water. It can carry bugs.", "Move anything valuable off the floor."],
    },
    mid: {
      stamp: "Call today",
      head: "Not a flood yet, but it will not fix itself.",
      price: "from £XX",
      steps: ["Go easy on the water until we get there.", "Do not pour chemical drain cleaner down. It can damage old pipes and it is nasty for us to work around.", "Check your outside gully for leaves and muck.", "Ring us and book a visit."],
    },
    low: {
      stamp: "Try this first",
      head: "Probably a simple blockage.",
      price: "from £XX",
      steps: ["Try a plunger on the plug hole. Block the overflow with a wet cloth.", "Hot water with washing-up liquid can shift grease. Not boiling water on plastic pipes.", "Still slow after that? Ring us. A quick visit can find the cause."],
    },
  }[level];
  const extra = a.smell ? ["If it smells like gas rather than sewage, leave the house and ring the gas emergency line on 0800 111 999."] : [];
  return { ...base, steps: [...base.steps, ...extra] };
}

export default function EmergencyHelper() {
  const [ans, setAns] = useState<Ans>({});
  const answered = QS.filter((q) => ans[q.key] !== undefined).length;
  const done = answered === QS.length;
  const res = done ? result(ans) : null;

  const pick = (key: (typeof QS)[number]["key"], val: boolean | string) => setAns((a) => ({ ...a, [key]: val }));

  return (
    <section id="emergency" data-cam="clear" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p data-reveal className="eyebrow">Is it an emergency?</p>
          <h2 data-split className="h2 mt-4">Three questions. Then what to do.</h2>
          <p data-reveal className="mt-6 max-w-md text-lg text-ink-soft">Not sure if you need an engineer or a plunger and a cup of tea? Answer these and get a straight steer. Nothing leaves your phone.</p>
        </div>

        <div data-paper data-from="right" className="has-tape sheet drop relative rotate-[1deg] p-6 pt-9 sm:p-9 sm:pt-11 lg:col-span-7" style={{ ["--r" as string]: "1deg" }}>
          <Tape className="-top-3 right-12" rot={5} />
          <div className="space-y-9">
            {QS.map((q, i) => (
              <fieldset key={q.key}>
                <legend className="display text-xl text-ink-soft">Question {i + 1} of 3</legend>
                <h3 className="display mt-1 text-[clamp(2rem,4vw,2.9rem)]">{q.q}</h3>
                <p className="mt-1 text-ink-soft">{q.hint}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {q.opts.map(([label, val]) => {
                    const on = ans[q.key] === val;
                    return (
                      <button key={label} type="button" aria-pressed={on} onClick={() => pick(q.key, val as boolean | string)} className={`btn ${on ? "" : "btn-paper"}`}>{label}</button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <div aria-live="polite" className="mt-10 border-t-[3px] border-ink pt-8">
            {!res ? (
              <p className="hand text-[1.7rem] text-ink-soft">Answer all three and the steps show up here. ({answered} of 3 done)</p>
            ) : (
              <div>
                <div className="flex flex-wrap items-center gap-4">
                  <Stamp r={-4} className="!text-[2rem]">{res.stamp}</Stamp>
                </div>
                <h3 className="display mt-5 text-[clamp(2.4rem,4.6vw,3.6rem)]">{res.head}</h3>
                <ul className="mt-5 space-y-2.5">
                  {res.steps.map((s) => (
                    <li key={s} className="flex gap-3"><Tick className="mt-1.5 h-4 w-5 shrink-0" /><span>{s}</span></li>
                  ))}
                </ul>
                <p className="mt-6 flex flex-wrap items-baseline gap-x-3"><span className="text-xs font-extrabold uppercase tracking-widest text-ink-soft">Rough price</span><span className="hand text-[2.6rem] leading-none"><span className="highlight">{res.price}</span></span></p>
                <p className="mt-1 text-sm text-ink-soft">A rough guide only. We confirm the price before any work starts.</p>
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <a href={PHONE_HREF} className="btn btn-lg"><PhoneIcon className="h-6 w-6" />{PHONE_DISPLAY}</a>
                  <button type="button" onClick={() => setAns({})} className="tap-link text-base font-bold underline underline-offset-4">Start again</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
