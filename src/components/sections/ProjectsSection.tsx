import { ZoomParallax } from "@/components/ui/zoom-parallax";

const parallaxImages = [
  {
    src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1600&auto=format&fit=crop",
    alt: "Neon Tokyo — illuminated streets of Shinjuku",
  },
  {
    src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=1600&auto=format&fit=crop",
    alt: "Nordic Silence — minimalist Icelandic coast",
  },
  {
    src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=1600&auto=format&fit=crop",
    alt: "Sahara Echoes — golden dunes",
  },
  {
    src: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1600&auto=format&fit=crop",
    alt: "Cyber Future — AI meets humanity",
  },
  {
    src: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=1600&auto=format&fit=crop",
    alt: "Deep Ocean — alien beauty of the trench",
  },
  {
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop",
    alt: "Modern architecture",
  },
  {
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1600&auto=format&fit=crop",
    alt: "Forest trees and sunlight",
  },
];

export function ProjectsSection() {
  return (
    <section
      data-theme="projects"
      id="projects"
      className="relative z-10 w-full bg-bg-base text-fg-primary"
    >
      <div className="relative flex flex-col items-center px-4 pt-20 pb-12 text-center md:pt-24">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 -top-20 h-[60vmin] w-[60vmin] -translate-x-1/2 rounded-full bg-accent-primary/10 blur-3xl"
        />
        <h2 className="font-display text-4xl tracking-tighter text-fg-primary md:text-6xl">
          Featured Work
        </h2>
        <p className="mt-3 max-w-md text-fg-muted">
          Scroll to explore selected works in motion.
        </p>
      </div>

      <ZoomParallax images={parallaxImages} />
    </section>
  );
}
