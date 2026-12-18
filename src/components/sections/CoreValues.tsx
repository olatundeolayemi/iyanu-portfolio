import { SectionHeading, Reveal } from "@/components/ui";
import { coreValues } from "@/data/site";

export function CoreValues() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
      <SectionHeading eyebrow="Principles" title="Core Values" />
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {coreValues.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.08} className="h-full">
            <div className="card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-6">
              {/* Hover glow that blooms from the icon corner */}
              <span
                aria-hidden
                className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-lime/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />
              <span aria-hidden className="absolute right-5 top-4 font-display text-2xl font-semibold text-white/10 transition-colors duration-500 group-hover:text-lime/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative w-fit origin-bottom-left text-3xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-110">
                {v.icon}
              </div>
              <h3 className="relative mt-4 font-display text-xl font-semibold">{v.title}</h3>
              <p className="relative mt-2 flex-1 text-sm leading-relaxed text-paper/60">{v.desc}</p>
              <div aria-hidden className="relative mt-6 flex gap-1.5">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="h-1 w-1 rounded-full bg-white/20 transition-all duration-300 group-hover:w-4 group-hover:bg-lime"
                    style={{ transitionDelay: `${d * 70}ms` }}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
