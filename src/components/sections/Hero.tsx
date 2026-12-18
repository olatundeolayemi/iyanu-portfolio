"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SplitText, Magnetic, Reveal } from "@/components/ui";
import { profile, stats } from "@/data/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 md:pt-44">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-lime/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 top-60 h-96 w-96 rounded-full bg-cyan/20 blur-[120px]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:grid-cols-[1.15fr_0.85fr] md:px-8">
        <div>
          <Reveal>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-lime" />
              <span className="text-[10px] font-medium tracking-[0.3em] text-paper/50">PORTFOLIO · 2026</span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-paper/80">
              <span className="h-2 w-2 animate-pulse rounded-full bg-lime" />
              Lagos, Nigeria · Available for work
            </p>
          </Reveal>

          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl">
            <SplitText text="I turn messy early ideas into" />
            <br />
            <span className="relative inline-block">
              <SplitText text="products people" delay={0.15} />
            </span>{" "}
            <span className="relative inline-block text-lime">
              <SplitText text="actually use." delay={0.25} />
              <motion.span
                className="absolute -bottom-1 left-0 h-2 w-full origin-left rounded-full bg-lime/60"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.9, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </h1>

          <Reveal delay={0.35}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/65 md:text-lg">
              {profile.role} with 4 years shipping dashboards, workflow tools, and interfaces across entertainment,
              education, and business operations.
            </p>
          </Reveal>

          <Reveal delay={0.45}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Magnetic className="w-full sm:w-auto">
                <Link href="/work" className="block w-full rounded-full bg-lime px-7 py-3.5 text-center text-sm font-semibold text-ink transition hover:bg-paper sm:inline-block sm:w-auto">
                  View Work →
                </Link>
              </Magnetic>
              <Magnetic className="w-full sm:w-auto">
                <Link href="#contact" className="block w-full rounded-full border border-white/15 px-7 py-3.5 text-center text-sm font-semibold text-paper transition hover:border-lime hover:text-lime sm:inline-block sm:w-auto">
                  Let&apos;s Talk
                </Link>
              </Magnetic>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-square">
            <motion.div
              className="absolute inset-0 rounded-full border border-dashed border-lime/40"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute -inset-2 sm:-inset-4 rounded-full border border-cyan/25"
              animate={{ rotate: -360 }}
              transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
            />
            {/* Soft lime halo that breathes behind the portrait */}
            <motion.div
              aria-hidden
              className="absolute inset-10 rounded-full bg-lime/15 blur-3xl"
              animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.95, 1.05, 0.95] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-6 overflow-hidden rounded-full border border-white/10 bg-ink-soft">
              <Image
                src="/images/iyanu.png"
                alt={`${profile.name} portrait`}
                fill
                priority
                sizes="(max-width: 768px) 80vw, 420px"
                className="object-cover"
              />
              {/* Inner vignette so the lens ring reads against any photo */}
              <div aria-hidden className="absolute inset-0 rounded-full shadow-[inset_0_0_60px_rgba(11,11,15,0.65)]" />
            </div>
            {/* Third ring: slow counter-rotating lens ring over the portrait edge */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-8 rounded-full border border-cyan/20"
              style={{ borderTopColor: "rgba(63,184,196,0.55)" }}
              animate={{ rotate: -360 }}
              transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
            />
            {/* Orbiting orb: the parent rotates, the dot rides the outer ring with a comet tail */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute left-1/2 top-0 block h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime shadow-[0_0_14px_3px_rgba(198,242,78,0.75)]" />
              <span className="absolute left-1/2 top-0 block h-px w-10 -translate-x-full -translate-y-1/2 bg-gradient-to-l from-lime/70 to-transparent" />
            </motion.div>
            {/* Cardinal tick marks: an instrument-dial feel */}
            {[0, 90, 180, 270].map((deg) => (
              <span
                key={deg}
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-full w-px"
                style={{ transform: `translate(-50%, -50%) rotate(${deg}deg)` }}
              >
                <span className="absolute left-0 top-0 h-2.5 w-px bg-paper/30" />
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.5}>
        <div className="mx-auto mt-20 grid max-w-7xl grid-cols-2 gap-3 px-5 sm:gap-6 md:grid-cols-4 md:px-8">
          {stats.map((s) => (
            <div key={s.label} className="card-hover group rounded-2xl border border-white/8 bg-white/[0.03] p-4 sm:p-5">
              <p className="flex items-start gap-1.5 font-display text-2xl font-semibold text-lime sm:text-3xl md:text-4xl">
                {s.value}
                <span aria-hidden className="mt-1 text-xs text-lime/70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:text-sm">↗</span>
              </p>
              <p className="mt-1 text-xs text-paper/60 sm:text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
