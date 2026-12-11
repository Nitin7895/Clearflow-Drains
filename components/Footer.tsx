import { COMPANY, NAV, PHONE_DISPLAY, PHONE_HREF, TOWNS } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative border-t-[3px] border-ink bg-hi pb-28 pt-16 md:pb-12">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <p className="display text-[clamp(3.6rem,13vw,11rem)] leading-[0.82]">FlowPoint<br />Drainage</p>
        <div className="mt-12 grid gap-10 border-t-[3px] border-ink pt-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-widest lg:text-xs">Ring us</h3>
            <a href={PHONE_HREF} className="display tap-link mt-2 text-[2.6rem] leading-none underline decoration-[3px] underline-offset-4">{PHONE_DISPLAY}</a>
            <p className="mt-2 text-base font-semibold lg:text-sm">Answered by a real person.</p>
          </div>
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-widest lg:text-xs">Find us</h3>
            <address className="mt-2 not-italic leading-snug">FlowPoint Drainage<br />Your local area<br /><a href="mailto:hello@example.com" className="tap-link font-bold underline">hello@example.com</a></address>
          </div>
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-widest lg:text-xs">Hours</h3>
            <ul className="mt-2 leading-snug"><li>Hours to be confirmed</li></ul>
          </div>
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-widest lg:text-xs">Areas</h3>
            <p className="mt-2 leading-snug">{TOWNS.map((t) => t.name).join(", ")}.</p>
          </div>
        </div>
        <nav aria-label="Footer" className="mt-8 flex flex-wrap gap-x-7 gap-y-0 text-sm font-extrabold uppercase tracking-wider">
          {NAV.map((n) => <a key={n.href} href={n.href} className="tap-link hover:underline">{n.label}</a>)}
          <a href="#quote" className="tap-link hover:underline">Get a quote</a>
          <a href="#faq" className="tap-link hover:underline">Questions</a>
        </nav>
        <p className="mt-8 max-w-3xl text-sm font-semibold leading-relaxed text-ink/75 lg:text-xs">
          Design concept. {COMPANY} is a fictional company made for a website demo. The phone number, email, prices, reviews and people are placeholders.
        </p>
      </div>
    </footer>
  );
}
