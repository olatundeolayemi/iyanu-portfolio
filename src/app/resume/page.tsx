"use client";
import Link from "next/link";
import { profile, skills, impactHighlights, experience, projects, education, certifications } from "@/data/site";

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-28 pt-36 print:pt-6 md:px-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link href="/" className="text-xs font-semibold uppercase tracking-widest text-paper/50 hover:text-lime">← Home</Link>
        <button
          onClick={() => window.print()}
          className="rounded-full bg-lime px-6 py-3 text-sm font-semibold text-ink transition hover:bg-paper"
        >
          Download / Print Resume
        </button>
      </div>

      <article className="space-y-8 text-paper">
        <header className="break-words border-b border-white/10 pb-6">
          <h1 className="font-display text-4xl font-semibold tracking-tight">{profile.fullName}</h1>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-lime">{profile.headline}</p>
          <p className="mt-3 text-sm text-paper/65">
            {profile.location} | {profile.phone} | {profile.email}
          </p>
          <p className="mt-1 text-sm text-paper/65">
            Portfolio: v0-olatundeiyanu.vercel.app | GitHub: github.com/olatundeolayemi | LinkedIn: linkedin.com/in/olatunde-olayemi
          </p>
        </header>

        <section>
          <h2 className="mb-3 font-display text-lg font-semibold uppercase tracking-wide text-lime">Professional Summary</h2>
          <p className="text-sm leading-relaxed text-paper/75">{profile.summary}</p>
        </section>

        <section>
          <h2 className="mb-3 font-display text-lg font-semibold uppercase tracking-wide text-lime">Core Stack</h2>
          <div className="space-y-2 text-sm leading-relaxed text-paper/75">
            {Object.entries(skills).map(([k, v]) => (
              <p key={k}><span className="font-semibold text-paper">{k}:</span> {v.join(", ")}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 font-display text-lg font-semibold uppercase tracking-wide text-lime">Selected Impact</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-paper/75">
            {impactHighlights.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </section>

        <section>
          <h2 className="mb-3 font-display text-lg font-semibold uppercase tracking-wide text-lime">Professional Experience</h2>
          <div className="space-y-5">
            {experience.map((e) => (
              <div key={e.role}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">{e.role}</h3>
                  <span className="text-xs text-paper/50">{e.period}</span>
                </div>
                <p className="text-sm text-paper/55">{e.org}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-paper/75">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 font-display text-lg font-semibold uppercase tracking-wide text-lime">Selected Projects</h2>
          <div className="space-y-4">
            {projects.map((p) => (
              <div key={p.title}>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-paper/75">{p.blurb}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 font-display text-lg font-semibold uppercase tracking-wide text-lime">Education</h2>
          <div className="space-y-3 text-sm">
            {education.map((ed) => (
              <div key={ed.title} className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-semibold">{ed.title}</p>
                  <p className="text-paper/60">{ed.org}{ed.note ? ` (${ed.note})` : ""}</p>
                </div>
                <span className="text-xs text-paper/50">{ed.period}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 font-display text-lg font-semibold uppercase tracking-wide text-lime">Certifications & Awards</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-paper/75">
            {certifications.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </section>
      </article>
    </div>
  );
}
