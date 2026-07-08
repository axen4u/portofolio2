import { Hero } from "@/components/ui/hero-1";
import { AntigravityBackground } from "@/components/ui/antigravity-background";

export function HeroSection() {
  return (
    <section data-theme="hero" id="hero" className="relative overflow-hidden">
      <AntigravityBackground /> {/* Partikel melayang di background layer */}
      <Hero
        title="Frontend Developer building fast, delightful UIs"
        subtitle="I turn designs into pixel-perfect, performant web experiences — React, TypeScript, and a lot of care for the details."
        eyebrow="Frontend Engineer — DamaraLabs"
        ctaLabel="View Projects"
        ctaHref="#projects"
      />
    </section>
  );
}
