"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { projects } from "@/data/site";
import { Reveal } from "@/components/ui";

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

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-28 md:grid-cols-[1fr_200px] md:px-8">
      <div className="space-y-8">
        {projects.map((p, i) => (
          <Reveal key={p.title}>
            <article id={`project-${i}`} className="group grid gap-6 rounded-3xl border border-white/8 bg-white/[0.03] p-6 md:grid-cols-[1fr_1fr] md:p-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                <Image src={p.image} alt={p.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="font-display text-5xl font-semibold text-white/10">0{i + 1}</p>
                <h2 className="mt-2 font-display text-3xl font-semibold">{p.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">{p.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-paper/60">{t}</span>
                  ))}
                </div>
                <a href={p.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-fit rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-paper">
                  View project →
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <aside className="hidden md:block">
        <ul className="sticky top-28 space-y-3 text-sm">
          {projects.map((p, i) => (
            <li key={p.title}>
              <a href={`#project-${i}`} className={`block border-l-2 pl-3 transition ${active === i ? "border-lime text-lime" : "border-white/10 text-paper/50 hover:text-paper"}`}>
                {p.title}
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
