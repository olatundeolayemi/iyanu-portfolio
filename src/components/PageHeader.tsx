import Link from "next/link";
import { Reveal } from "@/components/ui";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="mx-auto max-w-7xl px-5 pb-10 pt-32 sm:pt-36 md:px-8">
      <Reveal>
        <Link href="/" className="text-xs font-semibold uppercase tracking-widest text-paper/50 hover:text-lime">
          ← Home
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-lime">{eyebrow}</p>
        {/* Plumb line: draws down from the eyebrow and lands on a glowing node above the title */}
        <span aria-hidden className="relative ml-px mt-3 block h-12 w-px">
          <span className="animate-draw-down absolute inset-0 bg-gradient-to-b from-lime/10 to-lime/60" />
          <span className="absolute -bottom-1 -left-[2.5px] h-1.5 w-1.5 rounded-full bg-lime shadow-[0_0_10px_2px_rgba(198,242,78,0.6)]" />
        </span>
        <h1 className="mt-4 break-words font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-7xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-paper/65">{children}</div>}
      </Reveal>
    </header>
  );
}
