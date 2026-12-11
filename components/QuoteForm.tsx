"use client";

import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { PROBLEMS, PHONE_DISPLAY, PHONE_HREF } from "@/lib/content";
import { Arrow, Tape } from "./ui";

type Values = { name: string; phone: string; postcode: string; problem: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;
const empty: Values = { name: "", phone: "", postcode: "", problem: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Put your name in so we know who to ask for.";
  const phone = v.phone.replace(/[\s\-()]/g, "");
  if (!/^(\+44|0044|0)\d{9,10}$/.test(phone)) e.phone = "That does not look like a UK number. Try 07123 456789.";
  if (!/^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i.test(v.postcode.trim())) e.postcode = "UK postcode please, like AB1 2CD.";
  if (!v.problem) e.problem = "Pick the closest one.";
  if (v.message.length > 400) e.message = "Keep it under 400 characters. Phone us for the full saga.";
  return e;
}

export default function QuoteForm() {
  const [v, setV] = useState<Values>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [ref, setRef] = useState("");
  const errors = validate(v);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV((p) => ({ ...p, [k]: e.target.value }));
  const blur = (k: keyof Values) => () => setTouched((t) => ({ ...t, [k]: true }));
  const show = (k: keyof Values) => (touched[k] ? errors[k] : undefined);
  const aria = (k: keyof Values) => ({ "aria-invalid": show(k) ? true : undefined, "aria-describedby": show(k) ? `q-${k}-err` : undefined });
  const Err = ({ k }: { k: keyof Values }) => (show(k) ? <p id={`q-${k}-err`} role="alert" className="mt-1.5 text-sm font-bold text-[#b3261e]">{errors[k]}</p> : null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, phone: true, postcode: true, problem: true, message: true });
    const first = (["name", "phone", "postcode", "problem", "message"] as const).find((k) => errors[k]);
    if (first) { document.getElementById(`q-${first}`)?.focus(); return; }
    setStatus("sending");
    window.setTimeout(() => { setRef(`CD-${Math.floor(10000 + Math.random() * 89999)}`); setStatus("done"); }, 900);
  };

  const Label = ({ k, children }: { k: string; children: React.ReactNode }) => <label htmlFor={`q-${k}`} className="mb-1.5 block text-sm font-extrabold uppercase tracking-widest lg:text-xs">{children}</label>;

  return (
    <section id="quote" data-cam="clear" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p data-reveal className="eyebrow">Get a quote</p>
          <h2 data-split className="h2 mt-4">Tell us what is going on.</h2>
          <p data-reveal className="mt-6 max-w-md text-lg text-ink-soft">Fill in the sheet and we will come back to you. The price is agreed before any work starts.</p>
          <p data-reveal className="mt-6 text-lg">Rather talk? <a href={PHONE_HREF} className="tap-link highlight font-extrabold">{PHONE_DISPLAY}</a></p>
        </div>

        <div data-paper data-from="right" className="has-tape sheet drop relative rotate-[0.8deg] p-6 pt-10 sm:p-10 sm:pt-12 lg:col-span-7" style={{ ["--r" as string]: "0.8deg" }}>
          <Tape className="-top-3 left-1/2 -ml-12" rot={-3} />
          <AnimatePresence mode="wait" initial={false}>
            {status !== "done" ? (
              <m.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }} className="grid gap-5">
                <p className="display text-3xl">Job request sheet</p>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><Label k="name">Name</Label><input id="q-name" autoComplete="name" value={v.name} onChange={set("name")} onBlur={blur("name")} placeholder="Jo Bennett" className="field" {...aria("name")} /><Err k="name" /></div>
                  <div><Label k="phone">Phone</Label><input id="q-phone" type="tel" autoComplete="tel" inputMode="tel" value={v.phone} onChange={set("phone")} onBlur={blur("phone")} placeholder="07123 456789" className="field" {...aria("phone")} /><Err k="phone" /></div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div><Label k="postcode">Postcode</Label><input id="q-postcode" autoComplete="postal-code" value={v.postcode} onChange={set("postcode")} onBlur={blur("postcode")} placeholder="AB1 2CD" className="field uppercase" {...aria("postcode")} /><Err k="postcode" /></div>
                  <div>
                    <Label k="problem">What is the problem?</Label>
                    <select id="q-problem" value={v.problem} onChange={set("problem")} onBlur={blur("problem")} className="field" {...aria("problem")}>
                      <option value="" disabled>Choose one</option>
                      {PROBLEMS.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <Err k="problem" />
                  </div>
                </div>
                <div>
                  <label htmlFor="q-message" className="mb-1.5 flex justify-between text-sm font-extrabold uppercase tracking-widest lg:text-xs"><span>Anything else? <span className="font-semibold normal-case tracking-normal text-ink-soft">(optional)</span></span><span className="tabular-nums text-ink-soft">{v.message.length}/400</span></label>
                  <textarea id="q-message" rows={4} value={v.message} onChange={set("message")} onBlur={blur("message")} placeholder="Which room? How long has it been like this? Has anyone flushed a dinosaur?" className="field resize-none" {...aria("message")} />
                  <Err k="message" />
                </div>
                <button type="submit" disabled={status === "sending"} className="btn btn-lg mt-1 scroll-mb-32 disabled:opacity-70">
                  {status === "sending" ? "Sending it over" : <>Get my quote<Arrow className="h-6 w-6" /></>}
                </button>
                <p className="text-sm text-ink-soft lg:text-xs">Sample form. Nothing is sent anywhere.</p>
              </m.form>
            ) : (
              <m.div key="done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="lined relative -m-2 min-h-[420px] p-6 sm:p-8" role="status">
                <m.span initial={{ scale: 2.6, opacity: 0, rotate: -2 }} animate={{ scale: 1, opacity: 0.9, rotate: -10 }} transition={{ duration: 0.3, ease: "easeIn", delay: 0.35 }} className="stamp absolute right-4 top-4 !text-[2.2rem]" style={{ ["--r" as string]: "0deg" }}>Received</m.span>
                <p className="display text-3xl">Job {ref}</p>
                <p className="mt-1 text-sm font-bold text-ink-soft">{v.problem} · {v.postcode.toUpperCase().trim()}</p>
                <p className="hand mt-6 text-[2.1rem] leading-[1.2]">Right, {v.name.trim().split(" ")[0]}. Got it.</p>
                <p className="hand text-[2.1rem] leading-[1.2]">I will ring you on {v.phone.trim()} as soon as I can. Until then, go easy on the water and put the kettle on.</p>
                <p className="hand mt-4 text-[3rem] leading-none -rotate-2">Cheers, the team</p>
                <p className="mt-1 text-sm font-bold text-ink-soft">FlowPoint Drainage</p>
                <button type="button" onClick={() => { setV(empty); setTouched({}); setStatus("idle"); }} className="tap-link mt-6 text-base font-bold underline underline-offset-4">Send another one</button>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
