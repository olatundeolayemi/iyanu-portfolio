"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/ui";
import { blogPosts } from "@/data/site";
import { blogContent } from "@/data/blog";

export default function BlogPage() {
  const tagCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of blogPosts) for (const t of p.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
    return Array.from(counts.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, []);
  const [active, setActive] = useState<string>("All");
  const featured = active === "All" ? blogPosts[0] : null;
  const posts = active === "All" ? blogPosts.slice(1) : blogPosts.filter((p) => p.tags.includes(active));

  return (
    <>
      <PageHeader eyebrow="Blog" title="Thoughts & insights">
        Thoughts, tips, and insights from my development journey.
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 pb-10 md:px-8">
        <div className="flex flex-wrap gap-2">
          {[["All", blogPosts.length] as const, ...tagCounts].map(([t, count]) => {
            const isActive = active === t;
            const clearable = isActive && t !== "All";
            return (
              <button
                key={t}
                type="button"
                onClick={() => setActive(clearable ? "All" : t)}
                aria-pressed={isActive}
                aria-label={clearable ? `Clear ${t} filter` : undefined}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium transition ${
                  isActive ? "border-lime bg-lime text-ink" : "border-white/10 text-paper/65 hover:border-lime/50 hover:text-paper"
                }`}
              >
                {t}
                <span className={isActive ? "text-ink/60" : "text-paper/35"}>· {count}</span>
                {clearable && <span aria-hidden className="-mr-1 ml-0.5 text-sm leading-none">×</span>}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 pb-28 md:grid-cols-2 md:px-8">
        {featured && (
          <Reveal className="md:col-span-2">
            <Link
              href={`/blog/${featured.slug}`}
              className="card-hover group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/8 bg-white/[0.03] p-6 pt-16 sm:p-8 sm:pt-16 md:p-12 md:pt-20"
            >
              {/* Ambient glow + oversized ghost numeral for an editorial cover feel */}
              <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lime/10 opacity-60 blur-3xl transition-opacity duration-700 group-hover:opacity-100" />
              <span aria-hidden className="pointer-events-none absolute -bottom-8 right-4 select-none font-display text-[6rem] font-semibold leading-none text-white/[0.04] sm:text-[8rem] md:text-[12rem]">
                01
              </span>
              <span className="absolute left-4 top-4 rounded-full bg-lime px-3 py-1 text-[10px] font-semibold tracking-widest text-ink">FEATURED</span>
              <span className="relative w-fit rounded-full border border-white/10 px-3 py-1 text-[11px] text-paper/55">
                {featured.date} · {blogContent[featured.slug]?.readTime}
              </span>
              <h2 className="relative mt-5 max-w-4xl break-words font-display text-3xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-lime md:text-5xl">
                {featured.title}
              </h2>
              <p className="relative mt-4 max-w-2xl leading-relaxed text-paper/65">{featured.excerpt}</p>
              <div className="relative mt-6 flex flex-wrap gap-2">
                {featured.tags.map((t) => (
                  <span key={t} className="whitespace-nowrap rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-paper/60">{t}</span>
                ))}
              </div>
              <span className="relative mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink">
                Read article
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </Link>
          </Reveal>
        )}

        {posts.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 4) * 0.06} className="h-full">
            <Link
              href={`/blog/${p.slug}`}
              className="card-hover group flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.03] p-6 hover:border-lime/50 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <span className="font-display text-4xl font-semibold leading-none text-white/10 transition-colors duration-500 group-hover:text-lime/30 sm:text-5xl">
                  {String(i + (featured ? 2 : 1)).padStart(2, "0")}
                </span>
                <span className="whitespace-nowrap rounded-full border border-white/10 px-3 py-1 text-[11px] text-paper/55">
                  {p.date} · {blogContent[p.slug]?.readTime}
                </span>
              </div>
              <h2 className="mt-5 break-words font-display text-2xl font-semibold leading-snug transition-colors group-hover:text-lime">{p.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-paper/65">{p.excerpt}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="whitespace-nowrap rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-paper/60">{t}</span>
                ))}
              </div>
              <span className="mt-6 text-sm font-semibold text-lime group-hover:underline">Read article →</span>
            </Link>
          </Reveal>
        ))}
      </section>
    </>
  );
}
