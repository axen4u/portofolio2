import { TestimonialCard, type Testimonial } from "@/components/ui/testimonial";
import { AntigravityWrapper } from "@/components/ui/antigravity-wrapper";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const defaultTestimonials: Testimonial[] = [
  {
    type: "user",
    quote:
      "Working with them transformed our product's identity. The attention to motion, color, and detail is next level.",
    name: "Le'mont C.",
    role: "Product Lead, Acme Co.",
    avatarSrc: "https://i.pravatar.cc/150?u=lemont",
    avatarFallback: "LC",
  },
  {
    type: "quote",
    quote:
      "Design is not just what it looks like — design is how it works, how it feels, and how it moves.",
    name: "Design Philosophy",
    role: "",
  },
  {
    type: "user",
    quote:
      "The final product exceeded every expectation. Fast, beautiful, and absolutely unique. Zero generic AI vibes.",
    name: "Christian W.",
    role: "Founder, Studio Nord",
    avatarSrc: "https://i.pravatar.cc/150?u=christian",
    avatarFallback: "CW",
  },
];

export function TestimonialsSectionWrapper() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const speeds = [40, 90, 60];

  return (
    <div
      data-theme="testimonials"
      id="testimonials"
      className="relative z-30 bg-bg-base text-fg-primary"
    >
      <section className="mx-auto w-full max-w-6xl px-6 py-12 md:px-8 md:py-24">
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-display tracking-tighter">
            Words from collaborators
          </h2>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.25 }}
          variants={containerVariants}
        >
          {defaultTestimonials.map((testimonial, index) => {
            const isMiddleItem = index === Math.floor(defaultTestimonials.length / 2);
            return (
              <div
                key={index}
                className={cn(isMiddleItem && "md:col-span-2 lg:col-span-1")}
              >
                <AntigravityWrapper speed={speeds[index % speeds.length]}>
                  <TestimonialCard testimonial={testimonial} />
                </AntigravityWrapper>
              </div>
            );
          })}
        </motion.div>
      </section>
    </div>
  );
}
