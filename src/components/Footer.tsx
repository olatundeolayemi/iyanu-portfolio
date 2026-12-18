import Link from "next/link";
import { Marquee } from "@/components/ui";
import { navigation, socials, profile, contactLinks } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-gradient-to-b from-ink to-ink-soft">
      <div className="border-y border-white/10 py-5">
        <Marquee>
          {[0, 1].map((k) => (
            <span key={k} className="flex items-center gap-8 whitespace-nowrap font-display text-xl text-paper/30 sm:text-2xl">
              Let&apos;s build something <span className="text-lime">✦</span>
              Iyanu Olayemi <span className="text-lime">✦</span>
              Open to work <span className="text-lime">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl md:text-7xl">
              Let&apos;s build
              <br />
              <span className="text-lime">something</span>
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/60">{profile.shortBio}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 px-4 py-1.5 text-xs text-paper/70 hover:border-lime hover:text-lime"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-lime">Navigate</p>
            <ul className="space-y-2 text-sm">
              {navigation.map((n, i) => (
                <li key={n.label}>
                  <Link href={n.href} className="group flex items-baseline gap-3 text-paper/70 hover:text-lime">
                    <span className="font-display text-xs text-white/25">{String(i + 1).padStart(2, "0")}</span>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-lime">Contact</p>
            <ul className="space-y-3 text-sm">
              {contactLinks.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="block text-paper/70 hover:text-lime"
                  >
                    <span className="block font-semibold text-paper">{c.label}</span>
                    <span className="block text-xs text-paper/45">{c.desc}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-paper/50 sm:flex-row">
          <p>© 2026 {profile.name}. All rights reserved.</p>
          <p>Built with Next.js & Framer Motion</p>
          <a href="#" className="mt-2 rounded-full border border-white/10 px-4 py-1.5 hover:border-lime hover:text-lime sm:mt-0">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
