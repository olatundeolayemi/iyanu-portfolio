import { SectionHeading, Reveal } from "@/components/ui";
import { experience } from "@/data/site";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8">
      <SectionHeading eyebrow="Experience" title="Where I've shipped" />
      <div className="relative mt-14 space-y-4 md:pl-12">
        {/* Timeline rail: fades from lime (now) into the past */}
        <span
          aria-hidden
          className="absolute bottom-2 left-[7px] top-2 hidden w-px bg-gradient-to-b from-lime/70 via-white/10 to-transparent md:block"
        />
        {experience.map((e, i) => {
          const current = e.period.includes("Present");
          return (
            <Reveal key={e.role} delay={i * 0.06}>
              <article className="card-hover group relative grid grid-cols-1 gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-5 hover:border-lime/30 sm:p-6 md:grid-cols-[220px_1fr] md:p-8">
                {/* Timeline node, centred on the rail (wrapper pl-12 = 48px; rail centre = 7.5px; +1px card border) */}
                <span aria-hidden className="absolute -left-[47.5px] top-9 hidden h-3 w-3 md:block">
                  {current && <span className="absolute inset-0 animate-ping rounded-full bg-lime/60" />}
                  <span className="absolute inset-0 rounded-full bg-lime ring-4 ring-ink transition-transform duration-300 group-hover:scale-125" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-lime">{e.period}</p>
                  <h3 className="mt-2 break-words font-display text-xl font-semibold">{e.role}</h3>
                  <p className="mt-1 inline-flex items-center gap-1 text-sm text-paper/50">
                    {e.org}
                    <span
                      aria-hidden
                      className="translate-y-0.5 text-lime opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      ↗
                    </span>
                  </p>
                </div>
                <ul className="min-w-0 space-y-2.5 break-words text-sm leading-relaxed text-paper/70">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime/70" />
                      <span className="min-w-0">{p}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
