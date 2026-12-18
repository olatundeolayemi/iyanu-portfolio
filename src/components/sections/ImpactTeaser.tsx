import Image from "next/image";
import Link from "next/link";
import { SectionHeading, Reveal } from "@/components/ui";
import { impact } from "@/data/site";

export function ImpactTeaser() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <SectionHeading eyebrow="Beyond Code" title="Teaching, mentoring, impact" />
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {impact.map((item, i) => (
          <Reveal key={item.org} delay={i * 0.1}>
            <div className="h-full rounded-2xl border border-white/8 bg-white/[0.03] p-7">
              <div className="flex items-center gap-4">
                <div className="relative h-14 w-14 overflow-hidden rounded-xl border border-white/10 bg-white p-1">
                  <Image src={item.logo} alt={item.org} fill sizes="56px" className="object-contain p-1" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold">{item.org}</h3>
                  <p className="text-sm text-paper/55">{item.role} · {item.period}</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-paper/65">{item.description.slice(0, 220)}…</p>
              <blockquote className="mt-5 border-l-2 border-lime pl-4 text-sm italic text-paper/70">“{item.quote}”</blockquote>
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
