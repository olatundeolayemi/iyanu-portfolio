import { SectionHeading, Reveal } from "@/components/ui";
import { profile, impactHighlights } from "@/data/site";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8">
      <SectionHeading eyebrow="About" title="Product-minded engineering" />
      <div className="mt-12 grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-paper/75">{profile.summary}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="space-y-4">
            {impactHighlights.map((h) => (
              <li key={h} className="flex gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-4 text-sm leading-relaxed text-paper/70">
                <span className="mt-0.5 text-lime">✦</span>
                {h}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
