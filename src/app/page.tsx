import { Hero } from "@/components/sections/Hero";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { About } from "@/components/sections/About";
import { CoreValues } from "@/components/sections/CoreValues";
import { Experience } from "@/components/sections/Experience";
import { ProjectsPreview } from "@/components/sections/ProjectsPreview";
import { ImpactTeaser } from "@/components/sections/ImpactTeaser";
import { Now } from "@/components/sections/Now";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <About />
      <CoreValues />
      <Experience />
      <ProjectsPreview />
      <ImpactTeaser />
      <Now />
      <Contact />
    </>
  );
}
