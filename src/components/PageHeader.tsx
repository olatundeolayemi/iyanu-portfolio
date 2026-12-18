import Link from "next/link";
import { Reveal } from "@/components/ui";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="mx-auto max-w-7xl px-5 pb-10 pt-36 md:px-8">
      <Reveal>
        <Link href="/" className="text-xs font-semibold uppercase tracking-widest text-paper/50 hover:text-lime">
          ← Home
        </Link>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-lime">{eyebrow}</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-7xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-paper/65">{children}</div>}
      </Reveal>
    </header>
  );
}
