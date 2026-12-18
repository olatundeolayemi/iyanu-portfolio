import Link from "next/link";
import { navigation, socials, profile } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight">{profile.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/60">
              Full-stack developer crafting exceptional web experiences with modern technologies.
            </p>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-lime">Navigate</p>
            <ul className="space-y-2 text-sm text-paper/70">
              {navigation.map((n) => (
                <li key={n.label}><Link href={n.href} className="transition hover:text-lime">{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-lime">Connect</p>
            <ul className="space-y-2 text-sm text-paper/70">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="transition hover:text-lime">{s.label} →</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-paper/50 sm:flex-row">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p>Built with Next.js & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
