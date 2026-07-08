import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function Hero({
  eyebrow = "Innovate Without Limits",
  title,
  subtitle,
  ctaLabel = "Explore Now",
  ctaHref = "#",
}: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const radialY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const radialScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative mx-auto w-full pt-40 pb-40 px-6 text-center md:px-8 min-h-dvh overflow-hidden bg-bg-base"
    >
      {/* Grid BG */}
      <div
        className="absolute -z-10 inset-0 opacity-80 h-[600px] w-full bg-[size:6rem_5rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border-subtle) 1px, transparent 1px)",
        }}
      />

      {/* Radial Accent — parallax pulled up on scroll */}
      <motion.div
        id="hero-radial"
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        style={{
          y: radialY,
          scale: radialScale,
          background:
            "radial-gradient(closest-side, var(--color-bg-base) 82%, var(--color-accent-primary))",
        }}
        className="absolute left-1/2 top-[calc(100%-90px)] lg:top-[calc(100%-150px)] h-[500px] w-[700px] md:h-[500px] md:w-[1100px] lg:h-[750px] lg:w-[140%] -translate-x-1/2 rounded-[100%] pointer-events-none"
      />

      {/* Content — parallax fade & drift as user scrolls */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10"
      >
        {/* Eyebrow */}
        {eyebrow && (
          <motion.a
            href="#"
            className="group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span
              className="text-sm text-fg-muted font-body mx-auto px-5 py-2 bg-linear-to-tr from-zinc-300/5 via-gray-400/5 to-transparent border-2 border-border-subtle rounded-3xl w-fit tracking-tight uppercase flex items-center justify-center"
            >
              {eyebrow}
              <ChevronRight className="inline w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </motion.a>
        )}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
          className="text-balance bg-clip-text py-6 text-5xl font-display leading-none tracking-tighter text-transparent sm:text-6xl md:text-7xl lg:text-8xl"
          style={{
            backgroundImage:
              "linear-gradient(to bottom right, var(--color-fg-primary) 30%, rgba(255,255,255,0.4))",
          }}
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.35 }}
          className="mb-12 text-balance text-lg tracking-tight text-fg-muted md:text-xl"
        >
          {subtitle}
        </motion.p>

        {/* CTA */}
        {ctaLabel && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            className="flex justify-center"
          >
            <Button
              asChild
              className="mt-[-20px] w-fit md:w-52 z-20 tracking-tighter text-center text-lg h-12 px-6"
            >
              <a href={ctaHref}>{ctaLabel}</a>
            </Button>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
