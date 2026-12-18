import { ReactNode } from "react";

export function Marquee({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <div className="animate-marquee flex min-w-full shrink-0 items-center gap-8 pr-8">
        {children}
        {children}
      </div>
    </div>
  );
}
