import { Reveal } from "./Reveal";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, className }: SectionHeadingProps) {
  return (
    <Reveal className={className}>
      {eyebrow ? (
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-lime">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-4xl font-semibold tracking-tight md:text-6xl">{title}</h2>
      <span className="mt-6 block h-1 w-20 rounded-full bg-lime" aria-hidden="true" />
    </Reveal>
  );
}
