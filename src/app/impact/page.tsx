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

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 pb-16 md:grid-cols-4 md:px-8">
        {impactStats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] p-6">
              <p className="font-display text-4xl font-semibold text-lime">{s.value}</p>
              <p className="mt-1 text-sm text-paper/60">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-5 pb-28 md:px-8">
        {impact.map((item, i) => (
          <Reveal key={item.org} delay={i * 0.1}>
            <article className="rounded-3xl border border-white/8 bg-white/[0.03] p-7 md:p-10">
              <div className="flex flex-wrap items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-white/10 bg-white p-1">
                  <Image src={item.logo} alt={item.org} fill sizes="64px" className="object-contain p-1" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold md:text-3xl">{item.org}</h2>
                  <p className="text-sm text-paper/55">{item.role} · {item.location} · {item.period}</p>
                </div>
              </div>

              <p className="mt-6 max-w-3xl leading-relaxed text-paper/70">{item.description}</p>

              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-lime">Highlights</p>
                  <ul className="space-y-2.5 text-sm text-paper/70">
                    {item.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                </div>
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-lime">Focus Areas</p>
                  <div className="flex flex-wrap gap-2">
                    {item.focus.map((f) => (
                      <span key={f} className="rounded-full border border-white/10 px-3 py-1 text-xs text-paper/70">{f}</span>
                    ))}
                  </div>
                </div>
              </div>

              <blockquote className="mt-8 border-l-2 border-lime pl-5 font-display text-xl italic text-paper/85">
                “{item.quote}”
              </blockquote>
              <p className="mt-4 text-sm text-paper/55"><span className="font-semibold text-lime">Impact:</span> {item.outcome}</p>

              {item.video && (
                <a href={item.video} target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink transition hover:bg-paper">
                  ▶ Watch Impact Video
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
