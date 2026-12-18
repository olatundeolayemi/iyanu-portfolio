import { SectionHeading, Reveal } from "@/components/ui";
import { now } from "@/data/site";

export function Now() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <SectionHeading eyebrow={now.heading} title="What I'm doing right now" />
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {now.items.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.08} className="h-full">
            <div className="card-hover h-full rounded-2xl border border-white/8 bg-white/[0.03] p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-lime">{item.label}</p>
              <p className="mt-3 text-sm leading-relaxed text-paper/75">{item.value}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
