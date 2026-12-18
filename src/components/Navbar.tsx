"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navigation } from "@/data/site";
import { Magnetic } from "@/components/ui";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Hash links (e.g. "/#about") are section anchors and are never highlighted.
  const isActive = (href: string) =>
    !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 120);
      setScrolled(y >= 20);
      setLastY(y);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -90 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled ? "border-white/5 bg-ink/70 backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link href="/" className="flex items-center gap-3 font-display text-lg font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-sm font-bold text-ink">IO</span>
            <span className="hidden sm:block md:hidden lg:block">Iyanu Olayemi</span>
          </Link>
          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1.5 backdrop-blur-xl md:flex">
            {navigation.map((n) => {
              const active = isActive(n.href);
              return (
                <li key={n.label}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] transition hover:bg-lime hover:text-ink lg:px-3 lg:text-sm xl:px-4 ${
                      active ? "bg-lime text-ink" : "text-paper/70"
                    }`}
                  >
                    {n.label}
                    {active && <span aria-hidden className="ml-1 inline-block h-1 w-1 rounded-full bg-ink" />}
                  </Link>
                </li>
              );
            })}
            <li className="ml-1 flex items-center gap-2 border-l border-white/10 pl-3 pr-2" title="Open to work">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              <span className="hidden text-[11px] font-medium text-paper/60 lg:inline">Open to work</span>
            </li>
          </ul>
          <div className="flex items-center gap-3">
            <Magnetic className="hidden md:flex">
              <Link href="/resume" className="inline-flex overflow-hidden rounded-full bg-lime text-sm font-semibold text-ink">
                <span className="px-5 py-2.5">Resume</span>
                <span aria-hidden className="bg-white/20 px-3 py-2.5">↗</span>
              </Link>
            </Magnetic>
            <button
              aria-label="Toggle menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 md:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3.5 w-5">
                <span className={`absolute left-0 h-0.5 w-5 bg-paper transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-0.5 w-5 bg-paper transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink pt-24 md:hidden"
          >
            <ul className="flex flex-col gap-2 px-5">
              {navigation.map((n, i) => (
                <motion.li
                  key={n.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                >
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/10 py-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl"
                  >
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
