import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/content";
import { PhoneIcon } from "./ui";

/** Road sign / van sticker style strip. Static on purpose. */
export default function Emergency() {
  return (
    <section data-cam="blocked" aria-labelledby="emergency-h" className="relative overflow-hidden border-y-[3px] border-ink bg-hi">
      <div aria-hidden="true" className="hazard h-5 border-b-[3px] border-ink" />
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div data-paper data-from="up" className="relative lg:col-span-8">
            <div className="bg-ink p-2.5 shadow-[10px_10px_0_rgba(21,19,15,.9)]" style={{ borderRadius: 30 }}>
              <div className="border-[3px] border-ink bg-hi px-6 py-7 text-center md:px-10 md:py-9" style={{ borderRadius: 22 }}>
                <p className="eyebrow !justify-center">Emergency</p>
                <h2 id="emergency-h" className="display mt-3 text-[clamp(3.4rem,9.4vw,8.2rem)]">Water backing up?</h2>
                <p className="display mx-auto mt-2 inline-block bg-ink px-5 pb-1 pt-2 text-[clamp(3rem,8vw,6.8rem)] text-hi">Don&apos;t wait.</p>
              </div>
            </div>
            <div aria-hidden="true" className="display absolute -right-3 -top-7 grid h-28 w-28 rotate-[10deg] place-items-center rounded-full border-[3px] border-hi bg-ink text-center text-hi shadow-[4px_4px_0_rgba(21,19,15,.35)] md:-right-8 md:h-32 md:w-32">
              <span className="text-[2.2rem] leading-[0.85]">Ring<br /><span className="text-[1.6rem] tracking-wide">us</span></span>
            </div>
          </div>

          <div data-reveal className="lg:col-span-4">
            <p className="text-lg font-semibold leading-snug">Turn the water off at the stopcock. Stop flushing. Keep kids and pets out of the water. Then ring us.</p>
            <a href={PHONE_HREF} className="btn btn-ink btn-lg mt-7 w-full !text-[clamp(1.9rem,3.2vw,2.5rem)]">
              <PhoneIcon className="h-7 w-7" />
              {PHONE_DISPLAY}
            </a>
            <p className="mt-4 text-base font-semibold lg:text-sm">A real person answers. Ring or send a message.</p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="hazard h-5 border-t-[3px] border-ink" />
    </section>
  );
}
