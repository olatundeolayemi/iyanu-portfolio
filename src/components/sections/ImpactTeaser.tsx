import Image from "next/image";
import Link from "next/link";
import { SectionHeading, Reveal } from "@/components/ui";
import { impact } from "@/data/site";

export function ImpactTeaser() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <SectionHeading eyebrow="Beyond Code" title="Teaching, mentoring, impact" />
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {impact.map((item, i) => (
          <Reveal key={item.org} delay={i * 0.1} className="h-full">
            <div className="card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-6 sm:p-7">
              <span aria-hidden className="mb-5 block h-1 w-12 rounded-full bg-lime transition-all duration-500 group-hover:w-20" />
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white p-1">
                  <Image src={item.logo} alt={item.org} fill sizes="56px" className="object-contain p-1" />
                </div>
                <div className="min-w-0">
                  <h3 className="break-words font-display text-xl font-semibold">{item.org}</h3>
                  <p className="text-sm text-paper/55">{item.role} · {item.period}</p>
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-paper/65">{item.description.slice(0, 220)}…</p>
              <blockquote className="relative mt-6 pl-6 text-sm italic leading-relaxed text-paper/75">
                <span aria-hidden className="pointer-events-none absolute -left-1 -top-3 select-none font-display text-5xl not-italic sm:text-6xl leading-none text-lime/40">
                  “
                </span>
                {item.quote}
              </blockquote>
              <Link href="/impact" className="mt-3 inline-block w-fit text-xs font-semibold uppercase tracking-widest text-lime hover:underline">
                Read the full story →
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/impact" className="text-sm font-semibold text-lime hover:underline">See the full impact →</Link>
      </div>
    </section>
  );
}
