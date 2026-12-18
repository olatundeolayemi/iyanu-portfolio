import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/ui";
import { impact, impactStats } from "@/data/site";

export const metadata = { title: "Impact | Iyanu Olayemi" };

export default function ImpactPage() {
  return (
    <>
      <PageHeader eyebrow="Beyond Code" title="Impact">
        100+ students mentored, 30+ university admissions, 1,000+ tutorial hours — teaching remains central to who I am.
      </PageHeader>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 pb-16 sm:gap-5 md:grid-cols-4 md:px-8">
        {impactStats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="h-full">
            <div className="card-hover h-full rounded-2xl border border-white/8 bg-white/[0.03] p-4 sm:p-6">
              <div className="border-l-2 border-lime pl-3 sm:pl-4">
                <p className="font-display text-2xl font-semibold text-lime sm:text-4xl">{s.value}</p>
                <p className="mt-1 text-xs text-paper/60 sm:text-sm">{s.label}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-5 pb-28 md:px-8">
        {impact.map((item, i) => (
          <Reveal key={item.org} delay={i * 0.1}>
            <article className="group/card relative overflow-hidden rounded-3xl border border-white/8 bg-white/[0.03] p-5 sm:p-7 md:p-10">
              {/* Oversized ghost numeral anchoring each story */}
              <span aria-hidden className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[7rem] font-semibold leading-none text-white/[0.03] sm:text-[10rem] md:-top-10 md:text-[14rem]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span aria-hidden className="relative mb-6 block h-1 w-12 rounded-full bg-lime transition-all duration-500 group-hover/card:w-24" />
              <div className="relative flex flex-wrap items-center gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white p-1">
                  <Image src={item.logo} alt={item.org} fill sizes="64px" className="object-contain p-1" />
                </div>
                <div className="min-w-0">
                  <h2 className="break-words font-display text-2xl font-semibold md:text-3xl">{item.org}</h2>
                  <p className="text-sm text-paper/55">{item.role} · {item.location} · {item.period}</p>
                </div>
              </div>

              {item.heroImage && (
                <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10">
                  <Image
                    src={item.heroImage}
                    alt={`${item.org} — tutorial photo`}
                    fill
                    sizes="(max-width: 768px) 100vw, 900px"
                    className="object-cover"
                  />
                </div>
              )}

              <p className="mt-6 max-w-3xl leading-relaxed text-paper/70">{item.description}</p>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-lime">Highlights</p>
                  <ul className="space-y-2.5 text-sm text-paper/70">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-3">
                        <span aria-hidden className="shrink-0 text-lime">→</span>
                        <span className="min-w-0 break-words">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-lime">Focus Areas</p>
                  <div className="flex flex-wrap gap-2">
                    {item.focus.map((f) => (
                      <span key={f} className="whitespace-nowrap rounded-full border border-white/10 px-3 py-1 text-xs text-paper/70">{f}</span>
                    ))}
                  </div>
                </div>
              </div>

              <blockquote className="relative mt-10 pl-6 font-display text-lg italic leading-snug text-paper/85 sm:pl-8 sm:text-xl">
                <span aria-hidden className="pointer-events-none absolute -left-1 -top-4 select-none font-display text-5xl not-italic leading-none text-lime/40 sm:text-6xl">
                  “
                </span>
                {item.quote}
              </blockquote>
              <p className="mt-4 text-sm text-paper/55"><span className="font-semibold text-lime">Impact:</span> {item.outcome}</p>

              {item.video && (
                <a href={item.video} target="_blank" rel="noreferrer" className="group mt-8 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink transition hover:bg-paper">
                  <span aria-hidden className="inline-block transition-transform duration-300 group-hover:scale-125">▶</span>
                  Watch Impact Video
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
