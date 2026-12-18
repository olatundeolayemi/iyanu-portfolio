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

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-[1.15fr_0.85fr] md:px-8">
        <div>
          <Reveal>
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
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link href="/work" className="rounded-full bg-lime px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-paper">
                  View Work →
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="#contact" className="rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-paper transition hover:border-lime hover:text-lime">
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
            <div className="absolute inset-6 overflow-hidden rounded-full border border-white/10 bg-ink-soft">
              <Image
                src="/images/iyanu.png"
                alt={`${profile.name} portrait`}
                fill
                priority
                sizes="(max-width: 768px) 80vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.5}>
        <div className="mx-auto mt-20 grid max-w-7xl grid-cols-2 gap-6 px-5 md:grid-cols-4 md:px-8">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5">
              <p className="font-display text-3xl font-semibold text-lime md:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-paper/60">{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
