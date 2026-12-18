import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui";
import { ReadingProgress } from "@/components/ReadingProgress";
import { blogPosts, projects } from "@/data/site";
import { blogContent } from "@/data/blog";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: `${post.title} | Iyanu Olayemi`, description: post.excerpt };
}

const chip = "whitespace-nowrap rounded-full border border-white/10 px-3 py-1 text-[11px] text-paper/60";

const middleChapters = ["Idea", "Context", "Method", "Practice", "Insight", "Detail"];
function chapterLabel(i: number, total: number) {
  if (i === 0) return "Intro";
  if (i === total - 1) return "Takeaway";
  return middleChapters[(i - 1) % middleChapters.length];
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();
  const content = blogContent[slug];
  if (!content) notFound();

  const index = blogPosts.findIndex((p) => p.slug === slug);
  const next = blogPosts[(index + 1) % blogPosts.length];
  const relatedProject = projects.find((p) => p.relatedPost === slug);

  return (
    <article className="mx-auto max-w-3xl px-5 pb-28 pt-32 sm:pt-36 md:px-8 lg:grid lg:max-w-6xl lg:grid-cols-[minmax(0,1fr)_200px] lg:gap-16">
      <ReadingProgress />
      <div className="min-w-0 lg:max-w-3xl">
        <Reveal>
          <Link href="/blog" className="text-xs font-semibold uppercase tracking-widest text-paper/50 hover:text-lime">
            ← All posts
          </Link>

          <div className="mt-6 flex flex-wrap gap-2">
            <span className={chip}>{post.date}</span>
            <span className={chip}>{content.readTime}</span>
            <span className={chip}>{content.category}</span>
          </div>

          <h1 className="mt-3 break-words font-display text-4xl font-semibold tracking-tight md:text-6xl">{post.title}</h1>
          <p className="mt-4 text-lg italic leading-relaxed text-paper/70">{post.excerpt}</p>
          <span className="mt-6 block h-1 w-16 rounded-full bg-lime" />
        </Reveal>

        {content.body.map((para, i) => (
          <p
            key={i}
            id={`p-${i}`}
            className={`mt-5 scroll-mt-28 break-words text-base leading-relaxed text-paper/75 transition-shadow duration-500 target:text-paper target:shadow-[-14px_0_0_-12px_var(--color-lime)] ${
              i === 0
                ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-lime sm:first-letter:text-6xl"
                : ""
            }`}
          >
            {para}
          </p>
        ))}

        <div className="mt-10 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span key={t} className="whitespace-nowrap rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-paper/60">{t}</span>
          ))}
        </div>

        {relatedProject && (
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-lime">Related project</p>
            <p className="mt-2 font-display text-lg font-semibold">{relatedProject.title}</p>
            <p className="mt-1 text-sm text-paper/65">This post covers a pattern used in that build.</p>
            <Link href="/work" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-lime hover:underline">
              See the case study →
            </Link>
          </div>
        )}

        <div className="mt-10">
          <Link href="/blog" className="inline-flex rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-paper hover:border-lime hover:text-lime">
            Back to all posts
          </Link>
        </div>

        <Link
          href={`/blog/${next.slug}`}
          className="group mt-12 block rounded-2xl border border-white/8 bg-white/[0.03] p-7 transition hover:border-lime/50"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-lime">Next post →</p>
          <p className="mt-2 font-display text-2xl font-semibold leading-snug transition group-hover:text-lime">{next.title}</p>
        </Link>
      </div>

      <aside className="hidden lg:block" aria-label="Chapters">
        <nav className="sticky top-32">
          <p className="mb-4 text-[10px] font-semibold tracking-[0.3em] text-paper/40">CHAPTERS</p>
          <ol className="space-y-1 border-l border-white/10">
            {content.body.map((_, i) => (
              <li key={i}>
                <a
                  href={`#p-${i}`}
                  className="group -ml-px flex items-baseline gap-2 border-l border-transparent py-1.5 pl-4 text-sm text-paper/50 transition hover:border-lime hover:text-lime"
                >
                  <span className="font-display text-[11px] tabular-nums text-paper/30 transition-colors group-hover:text-lime/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden className="text-paper/20">·</span>
                  {chapterLabel(i, content.body.length)}
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[11px] text-paper/35">{content.readTime} · {content.category}</p>
        </nav>
      </aside>
    </article>
  );
}
