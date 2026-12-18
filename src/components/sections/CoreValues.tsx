import { SectionHeading, Reveal } from "@/components/ui";
import { coreValues } from "@/data/site";

export function CoreValues() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      <SectionHeading eyebrow="Principles" title="Core Values" />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {coreValues.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.08}>
            <div className="group h-full rounded-2xl border border-white/8 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-lime/40">
              <div className="text-3xl">{v.icon}</div>
              <h3 className="mt-4 font-display text-xl font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/60">{v.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
