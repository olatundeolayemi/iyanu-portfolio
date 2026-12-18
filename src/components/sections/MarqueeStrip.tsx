import { Marquee } from "@/components/ui";

const items = [
  "REACT", "NEXT.JS", "TYPESCRIPT", "NODE.JS", "NESTJS", "TAILWIND",
  "POSTGRESQL", "DOCKER", "REACT QUERY", "AI-ASSISTED WORKFLOWS",
];

export function MarqueeStrip() {
  return (
    <div className="border-y border-white/10 bg-ink-soft py-5">
      <Marquee>
        {items.map((i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-xl font-semibold tracking-tight text-paper/80 md:text-2xl">
            {i} <span className="text-lime">✦</span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}
