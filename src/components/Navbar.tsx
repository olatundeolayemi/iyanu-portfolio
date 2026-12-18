"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navigation } from "@/data/site";
import { Magnetic } from "@/components/ui";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY && y > 120);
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
        className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/70 backdrop-blur-xl"
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link href="/" className="flex items-center gap-3 font-display text-lg font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-sm font-bold text-ink">IO</span>
            <span className="hidden sm:block">Iyanu Olayemi</span>
          </Link>
          <ul className="hidden items-center gap-7 text-sm text-paper/75 md:flex">
            {navigation.map((n) => (
              <li key={n.label}>
                <Link href={n.href} className="relative transition hover:text-lime">{n.label}</Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <Magnetic className="hidden md:block">
              <Link href="/resume" className="rounded-full bg-lime px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-paper">
                Resume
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
            <ul className="flex flex-col gap-2 px-6">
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
                    className="block border-b border-white/10 py-3 font-display text-3xl font-semibold tracking-tight"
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
