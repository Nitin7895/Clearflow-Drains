import { NOTES } from "@/lib/content";
import { Tape } from "./ui";

export default function Notes() {
  return (
    <section id="reviews" data-cam="roots" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <p data-reveal className="eyebrow">Reviews</p>
        <h2 data-split className="h2 mt-4 max-w-4xl">Notes from the job.</h2>
        <p data-reveal className="mt-5 max-w-xl text-lg text-ink-soft">Add real customer reviews here.</p>

        <div data-stagger className="mt-14 gap-x-8 md:columns-2 lg:columns-3">
          {NOTES.map((n, i) => {
            const hand = n.style === "hand";
            const sticky = "funny" in n && n.funny;
            return (
              <article
                key={n.job}
                className={`has-tape relative mb-10 break-inside-avoid border border-ink/15 p-5 pt-7 shadow-[0_10px_16px_-8px_rgba(40,28,8,.4)] ${sticky ? "bg-hi" : hand ? "lined" : "sheet"}`}
                style={{ rotate: `${n.rot}deg`, backgroundColor: sticky ? undefined : "#faf6ea" }}
              >
                {i % 3 !== 1 && <Tape className={i % 2 ? "-top-3 right-8" : "-top-3 left-8"} rot={i % 2 ? 6 : -5} />}
                <p className="border-b border-dashed border-ink/40 pb-2 text-[0.75rem] font-extrabold lg:text-[0.68rem] uppercase tracking-[0.14em] text-ink-soft">
                  Customer review {n.job}
                </p>
                <p className={`mt-3 ${hand ? "hand text-[1.7rem]" : "text-[1.02rem] leading-relaxed"}`}>{n.text}</p>
                              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
