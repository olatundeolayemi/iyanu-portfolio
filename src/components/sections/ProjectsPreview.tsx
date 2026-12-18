import Image from "next/image";
import Link from "next/link";
import { SectionHeading, Reveal } from "@/components/ui";
import { projects } from "@/data/site";

export function ProjectsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <SectionHeading eyebrow="Selected Work" title="Products & build-outs" />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <Link href={p.href} className="group block overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-paper/60">{t}</span>
                  ))}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-paper/60">{p.blurb}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-lime">Read more →</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/work" className="text-sm font-semibold text-lime hover:underline">View all work →</Link>
      </div>
    </section>
  );
}
