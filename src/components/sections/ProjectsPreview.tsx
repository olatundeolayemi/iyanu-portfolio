import Image from "next/image";
import Link from "next/link";
import { SectionHeading, Reveal } from "@/components/ui";
import { projects } from "@/data/site";

export function ProjectsPreview() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <SectionHeading eyebrow="Selected Work" title="Products & build-outs" />
      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className="h-full">
            <Link
              href={p.href}
              className="card-hover group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-1 before:origin-left before:scale-x-0 before:bg-lime before:transition-transform before:duration-500 hover:before:scale-x-100"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                {/* Bottom fade so the image melts into the card body */}
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
                <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-2.5 py-1 text-[10px] tracking-widest text-lime backdrop-blur">
                  0{i + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="whitespace-nowrap rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-paper/60">{t}</span>
                  ))}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold transition-colors group-hover:text-lime">{p.title}</h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-paper/60">{p.blurb}</p>
                <span className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-lime">
                  <span className="link-underline">Read more</span>
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
                <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-paper/40">
                  Case study on /work
                </p>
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
