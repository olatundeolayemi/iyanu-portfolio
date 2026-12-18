import { SectionHeading, Reveal, Magnetic } from "@/components/ui";
import { contactLinks } from "@/data/site";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-28 md:px-8">
      <SectionHeading eyebrow="Contact" title="Let's build something." />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {contactLinks.map((c, i) => (
          <Reveal key={c.label} delay={i * 0.07}>
            <Magnetic>
              <a
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-lime/50 hover:bg-lime/5"
              >
                <p className="font-display text-2xl font-semibold">{c.label}</p>
                <p className="mt-2 text-sm text-paper/55">{c.desc}</p>
                <span className="mt-5 inline-block text-lime">↗</span>
              </a>
            </Magnetic>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
