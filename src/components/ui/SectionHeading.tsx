import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, title, className = "" }: { eyebrow?: string; title: string; className?: string }) {
  return (
    <Reveal className={className}>
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-lime">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl md:text-6xl">
        {title}
        <span className="mt-2 block h-1 w-20 rounded-full bg-lime" />
      </h2>
    </Reveal>
  );
}
