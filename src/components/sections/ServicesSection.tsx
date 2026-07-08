import { motion } from "framer-motion";
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
} from "@/components/ui/animated-slideshow";

const SLIDES = [
  {
    id: "frontend",
    title: "frontend dev",
    imageUrl:
      "https://images.unsplash.com/photo-1654618977232-a6c6dea9d1e8?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "backend",
    title: "backend dev",
    imageUrl:
      "https://images.unsplash.com/photo-1624996752380-8ec242e0f85d?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "ui-ux",
    title: "ui ux design",
    imageUrl:
      "https://images.unsplash.com/photo-1688733720228-4f7a18681c4f?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "video",
    title: "video editing",
    imageUrl:
      "https://images.unsplash.com/photo-1574717025058-2f8737d2e2b7?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "seo",
    title: "seo optimization",
    imageUrl:
      "https://images.unsplash.com/photo-1726066012698-bb7a3abce786?q=80&w=1600&auto=format&fit=crop",
  },
];

export function ServicesSection() {
  return (
    <section
      data-theme="services"
      id="services"
      className="relative z-20 w-full bg-bg-base text-fg-primary"
    >
      <div className="container mx-auto px-6 py-24 md:px-12 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ amount: 0.5 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full font-display text-5xl tracking-tighter lg:text-6xl"
          >
            Our Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.5 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="my-4 tracking-tight text-fg-muted lg:px-15 lg:text-lg"
          >
            What I can help you ship — from product UI to performance and polish.
          </motion.p>
        </motion.div>

        <HoverSlider className="mt-16">
          <div className="flex flex-wrap items-center justify-evenly gap-10 md:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ amount: 0.3 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="flex flex-col space-y-3 md:space-y-5"
            >
              {SLIDES.map((slide, index) => (
                <TextStaggerHover
                  key={slide.id}
                  index={index}
                  className="cursor-pointer font-display text-3xl font-bold uppercase tracking-tighter transition-colors duration-300 hover:text-accent-primary md:text-5xl"
                  text={slide.title}
                />
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ amount: 0.3 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
              className="aspect-[4/5] w-full max-w-md"
            >
              <HoverSliderImageWrap className="h-full w-full overflow-hidden rounded-xl border border-border-subtle">
                {SLIDES.map((slide, index) => (
                  <HoverSliderImage
                    key={slide.id}
                    index={index}
                    imageUrl={slide.imageUrl}
                    alt={slide.title}
                    className="h-full w-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                ))}
              </HoverSliderImageWrap>
            </motion.div>
          </div>
        </HoverSlider>
      </div>
    </section>
  );
}
