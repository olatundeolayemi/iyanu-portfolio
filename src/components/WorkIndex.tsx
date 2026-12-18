"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { projects } from "@/data/site";
import { Reveal } from "@/components/ui";

function scrollToProject(i: number) {
  const el = document.getElementById(`project-${i}`);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

const caseStudySections = [
  { key: "problem", label: "Problem" },
  { key: "approach", label: "Approach" },
  { key: "hardPart", label: "The hard part" },
  { key: "result", label: "Result" },
  { key: "different", label: "What I’d do differently" },
] as const;

export function WorkIndex() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.id.split("-")[1])); }),
      { rootMargin: "-40% 0px -50% 0px" }
    );
    projects.forEach((_, i) => { const el = document.getElementById(`project-${i}`); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pb-28 md:grid-cols-[1fr_200px] md:px-8">
      <div className="min-w-0 space-y-8">
        {/* Mobile progress: sticky dot bar (top-20 clears the 72px navbar) */}
        <div className="sticky top-20 z-30 mx-auto flex w-fit max-w-full items-center gap-3 rounded-full border border-white/10 bg-ink/70 px-4 py-2 backdrop-blur md:hidden">
          <span className="shrink-0 font-display text-xs tabular-nums text-lime">
            {pad(active + 1)}
            <span className="text-paper/30"> / {pad(projects.length)}</span>
          </span>
          <span aria-hidden className="h-3 w-px shrink-0 bg-white/15" />
          <div className="flex items-center gap-1.5">
            {projects.map((p, i) => (
              <button
                key={p.title}
                type="button"
                onClick={() => scrollToProject(i)}
                aria-label={`Go to ${p.title}`}
                aria-current={active === i ? "true" : undefined}
                className="grid h-6 place-items-center px-0.5"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    active === i ? "w-6 bg-lime" : "w-1.5 bg-white/25"
                  }`}
                />
              </button>
            ))}
          </div>
          <span className="min-w-0 max-w-[9rem] truncate text-[11px] text-paper/60">{projects[active]?.title}</span>
        </div>

        {projects.map((p, i) => (
          <Reveal key={p.title}>
            <article
              id={`project-${i}`}
              className="card-hover group grid scroll-mt-36 grid-cols-1 gap-6 rounded-3xl border border-white/8 bg-white/[0.03] p-5 sm:p-6 md:grid-cols-[1fr_1fr] md:scroll-mt-28 md:p-8"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                <Image src={p.image} alt={p.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-2.5 py-1 text-[10px] tracking-widest text-lime backdrop-blur">
                  0{i + 1}
                </span>
              </div>
              <div className="flex min-w-0 flex-col justify-center">
                <p className="font-display text-4xl font-semibold text-white/10 transition-colors duration-500 group-hover:text-lime/30 sm:text-5xl">0{i + 1}</p>
                <h2 className="mt-2 break-words font-display text-2xl font-semibold sm:text-3xl">{p.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">{p.blurb}</p>

                {/* Case study */}
                <div className="mt-6 space-y-4 break-words text-sm leading-relaxed text-paper/65">
                  {caseStudySections.map((sec) => (
                    <div key={sec.key} id={`project-${i}-${sec.key}`} className="scroll-mt-36 md:scroll-mt-28">
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-lime">{sec.label}</p>
                      <p>{p[sec.key]}</p>
                    </div>
                  ))}
                  {p.relatedPost && (
                    <Link
                      href={`/blog/${p.relatedPost}`}
                      className="group/related mt-4 inline-flex items-center gap-2 text-sm font-semibold text-lime hover:underline"
                    >
                      I wrote about a pattern I used here
                      <span aria-hidden className="transition-transform group-hover/related:translate-x-1">→</span>
                    </Link>
                  )}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="whitespace-nowrap rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-paper/60">{t}</span>
                  ))}
                </div>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-paper sm:w-fit"
                >
                  View project
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <aside className="hidden md:block">
        <div className="sticky top-28">
          <p className="mb-4 text-[10px] font-semibold tracking-[0.3em] text-paper/40">INDEX</p>
          <div className="relative">
            {/* Progress rail that fills as you move through the list */}
            <span aria-hidden className="absolute bottom-0 left-0 top-0 w-0.5 bg-white/10" />
            <span
              aria-hidden
              className="absolute left-0 top-0 w-0.5 bg-lime transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ height: `${((active + 1) / projects.length) * 100}%` }}
            />
            <ul className="space-y-3 text-sm">
              {projects.map((p, i) => (
                <li key={p.title}>
                  <a
                    href={`#project-${i}`}
                    className={`flex gap-2 pl-4 transition ${active === i ? "text-lime" : "text-paper/50 hover:text-paper"}`}
                  >
                    <span className="font-display text-[11px] tabular-nums opacity-60">{pad(i + 1)}</span>
                    <span>{p.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}
