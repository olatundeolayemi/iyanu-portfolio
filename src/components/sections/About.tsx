import { SectionHeading, Reveal } from "@/components/ui";
import { profile, impactHighlights } from "@/data/site";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8">
      <SectionHeading eyebrow="About" title="Product-minded engineering" />
      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_1fr] md:gap-14">
        <Reveal>
          <div className="max-w-prose">
            <p className="mb-4 text-[10px] font-semibold tracking-[0.3em] text-lime">THE SHORT VERSION</p>
            <p className="text-base leading-relaxed text-paper/75 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-lime sm:text-lg sm:first-letter:text-6xl">
              {profile.summary}
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-[10px] tracking-[0.3em] text-paper/40">WHY</span>
            <span className="h-px flex-1 bg-white/10" />
          </div>
          <ol className="mt-6 space-y-3">
            {impactHighlights.map((h, i) => (
              <li
                key={h}
                className="card-hover group grid grid-cols-[2.25rem_1px_1fr] gap-4 rounded-xl border border-white/8 bg-white/[0.03] p-4 sm:grid-cols-[2.75rem_1px_1fr]"
              >
                <span className="font-display text-2xl font-semibold leading-none text-white/10 transition-colors duration-500 group-hover:text-lime/60 sm:text-3xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden className="w-px self-stretch bg-gradient-to-b from-lime via-lime/40 to-transparent" />
                <span className="break-words text-sm leading-relaxed text-paper/70 transition-colors group-hover:text-paper/90">{h}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
