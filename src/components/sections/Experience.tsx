import { SectionHeading, Reveal } from "@/components/ui";
import { experience } from "@/data/site";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8">
      <SectionHeading eyebrow="Experience" title="Where I've shipped" />
      <div className="mt-14 space-y-4">
        {experience.map((e, i) => (
          <Reveal key={e.role} delay={i * 0.06}>
            <article className="group grid gap-4 rounded-2xl border border-white/8 bg-white/[0.02] p-6 transition hover:border-lime/30 md:grid-cols-[220px_1fr] md:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-lime">{e.period}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{e.role}</h3>
                <p className="mt-1 text-sm text-paper/55">{e.org}</p>
              </div>
              <ul className="space-y-2.5 text-sm leading-relaxed text-paper/70">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lime/70" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
