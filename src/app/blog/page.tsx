"use client";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/ui";
import { blogPosts } from "@/data/site";

export default function BlogPage() {
  const tags = useMemo(() => Array.from(new Set(blogPosts.flatMap((p) => p.tags))).sort(), []);
  const [active, setActive] = useState<string>("All");
  const posts = active === "All" ? blogPosts : blogPosts.filter((p) => p.tags.includes(active));

  return (
    <>
      <PageHeader eyebrow="Blog" title="Thoughts & insights">
        Thoughts, tips, and insights from my development journey.
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 pb-10 md:px-8">
        <div className="flex flex-wrap gap-2">
          {["All", ...tags].map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                active === t ? "border-lime bg-lime text-ink" : "border-white/10 text-paper/65 hover:border-lime/50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-28 md:grid-cols-2 md:px-8">
        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 4) * 0.06}>
            <article className="flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.03] p-7 transition hover:border-lime/40">
              <p className="text-xs text-paper/45">{p.date}</p>
              <h2 className="mt-2 font-display text-2xl font-semibold leading-snug">{p.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/65">{p.excerpt}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-paper/60">{t}</span>
                ))}
              </div>
              <button className="mt-6 w-fit text-sm font-semibold text-lime hover:underline">Read More →</button>
            </article>
          </Reveal>
        ))}
      </section>
    </>
  );
}
