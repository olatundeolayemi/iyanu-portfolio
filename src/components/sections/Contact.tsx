import { SectionHeading, Reveal, Magnetic } from "@/components/ui";
import { contactLinks } from "@/data/site";

const channelIcon: Record<string, string> = {
  WhatsApp: "💬",
  LinkedIn: "in",
  GitHub: "⌘",
  Gmail: "✉",
};

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-28 md:px-8">
      <Reveal>
        <div className="mb-10 flex items-center gap-4">
          <span className="h-px w-10 bg-lime" />
          <span className="text-[10px] font-semibold tracking-[0.3em] text-paper/50">GET IN TOUCH</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>
      </Reveal>
      <SectionHeading eyebrow="Contact" title="Let's build something." />
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {contactLinks.map((c, i) => {
          const icon = channelIcon[c.label];
          return (
            <Reveal key={c.label} delay={i * 0.07} className="h-full">
              <Magnetic className="h-full">
                <a
                  href={c.href}
                  target={c.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-lime/50"
                >
                  {/* Lime wash that rises from the bottom edge on hover */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-full origin-bottom scale-y-0 bg-gradient-to-t from-lime/15 via-lime/5 to-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                  />
                  <div className="relative">
                    {icon && (
                      <span
                        aria-hidden
                        className="mb-5 grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 font-display text-base font-semibold text-lime transition-colors duration-300 group-hover:border-lime/40 group-hover:bg-lime/10"
                      >
                        {icon}
                      </span>
                    )}
                    <p className="font-display text-2xl font-semibold">{c.label}</p>
                    <p className="mt-2 text-sm text-paper/55">{c.desc}</p>
                  </div>
                  <div className="relative mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-[10px] font-semibold tracking-[0.25em] text-paper/40 transition-colors group-hover:text-paper/70">
                      OPEN CHANNEL
                    </span>
                    <span aria-hidden className="text-lime transition-transform duration-300 group-hover:translate-x-1">↗</span>
                  </div>
                </a>
              </Magnetic>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
