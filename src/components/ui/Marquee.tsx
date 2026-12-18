import type { ReactNode } from "react";

export interface MarqueeProps {
  children: ReactNode;
  className?: string;
}

export function Marquee({ children, className }: MarqueeProps) {
  return (
    <div className={["group flex overflow-hidden", className].filter(Boolean).join(" ")}>
      <div className="flex w-max shrink-0 animate-marquee group-hover:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
