"use client";
import { useEffect, useRef } from "react";

/**
 * 2px reading-progress bar pinned to the top of the viewport.
 * Progress is measured against the nearest enclosing <article>, so it reaches
 * 100% at the end of the post rather than at the bottom of the footer.
 * Updates are rAF-throttled and written straight to the DOM — no re-renders.
 */
export function ReadingProgress() {
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const bar = barRef.current;
    if (!track || !bar) return;
    const target = track.closest("article") ?? document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 1;
      bar.style.transform = `scaleX(${progress})`;
      track.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={trackRef}
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-0.5 bg-white/5"
    >
      <div
        ref={barRef}
        className="h-full origin-left bg-lime shadow-[0_0_10px_rgba(198,242,78,0.7)]"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
