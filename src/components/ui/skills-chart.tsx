import NumberFlow from "@number-flow/react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const css = `
.candy-bg {
  background-color: color-mix(in srgb, var(--candy-bg-color) 50%, transparent);
  background-image: linear-gradient(
    135deg,
    var(--candy-bg-color) 25%,
    transparent 25.5%,
    transparent 50%,
    var(--candy-bg-color) 50.5%,
    var(--candy-bg-color) 75%,
    transparent 75.5%,
    transparent
  );
  background-size: 10px 10px;
}`;

export interface Skill {
  name: string;
  value: number;
  logo: string;
  level?: 1 | 2 | 3 | 4;
  highlight?: boolean;
}

interface SkillsChartProps {
  title?: string;
  subtitle?: string;
  skills: Skill[];
}

export const SkillsChart = ({
  title = "Skills & Tools",
  subtitle = "The stack behind the work. Proficiency level across my daily drivers.",
  skills,
}: SkillsChartProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });

  return (
    <section className="py-32">
      <style>{css}</style>
      <div className="container mx-auto">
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
            className="w-full font-display text-5xl lg:text-6xl tracking-tighter"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ amount: 0.5 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="my-4 tracking-tight text-fg-muted lg:px-15 lg:text-lg"
          >
            {subtitle}
          </motion.p>
        </motion.div>

        <div
          ref={ref}
          className="relative mx-auto mt-28 flex h-112 max-w-4xl items-center justify-center gap-2"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                type: "spring",
                damping: 12,
              }}
              className="h-full w-full"
            >
              <BarChart
                value={skill.value}
                level={skill.level}
                label={skill.name}
                logo={skill.logo}
                highlight={skill.highlight}
                delay={index * 0.15}
                inView={inView}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BarChart = ({
  value,
  level,
  label,
  logo,
  highlight = false,
  delay = 0,
  inView = false,
}: {
  value: number;
  level?: 1 | 2 | 3 | 4;
  label: string;
  logo: string;
  highlight?: boolean;
  delay?: number;
  inView?: boolean;
}) => {
  const getLevelLabel = (lvl?: number) => {
    switch (lvl) {
      case 4: return "Expert";
      case 3: return "Advanced";
      case 2: return "Intermediate";
      case 1: return "Learning";
      default:
        if (value >= 90) return "Expert";
        if (value >= 75) return "Advanced";
        if (value >= 50) return "Intermediate";
        return "Learning";
    }
  };

  const style = {
    label: getLevelLabel(level),
    color: highlight ? "bg-accent-primary" : "bg-neutral-700",
    text: highlight ? "text-accent-on" : "text-white",
  };

  const barClass = style.color;
  const textColor = style.text;

  return (
    <motion.div
      whileHover={{ scale: 1.04, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative h-full w-full cursor-pointer"
    >
      {/* Proficiency Level Badge (Visible on hover) */}
      <motion.div
        className={cn(
          "absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest z-40 opacity-0 group-hover:opacity-100 transition-opacity",
          style.color,
          style.text
        )}
      >
        {style.label}
      </motion.div>

      {/* Floating logo */}
      <motion.img
        src={`https://cdn.simpleicons.org/${logo}`}
        alt={label}
        className="absolute -top-20 left-1/2 -translate-x-1/2 size-10 z-30"
        initial={{ opacity: 0, scale: 0.5, y: -10 }}
        animate={
          inView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.5, y: -10 }
        }
        transition={{ delay: delay + 0.4, type: "spring", damping: 10 }}
        whileHover={{ scale: 1.2, rotate: 8 }}
      />

      {/* Bar container */}
      <div className="candy-bg relative h-full w-full overflow-hidden rounded-[40px]">
        {/* Growing bar */}
        <motion.div
          initial={{ height: 0 }}
          animate={inView ? { height: `${value}%` } : { height: 0 }}
          transition={{
            duration: 1.2,
            type: "spring",
            damping: 18,
            stiffness: 80,
            delay: delay + 0.2,
          }}
          className={cn(
            "absolute bottom-0 mt-auto w-full rounded-[40px] p-3",
            barClass,
            textColor,
          )}
        >
          {/* Value pill with count-up */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
            }
            transition={{ delay: delay + 0.9, type: "spring", damping: 15 }}
            className="relative flex h-15 w-full items-center justify-center gap-2 rounded-full bg-white/20 tracking-tighter"
          >
            <NumberFlow value={inView ? value : 0} suffix="%" />
          </motion.div>

          {/* Shimmer overlay on highlight bar */}
          {highlight && (
            <motion.div
              className="absolute inset-0 rounded-[40px] overflow-hidden pointer-events-none"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: delay + 1.4, duration: 0.5 }}
            >
              <motion.div
                className="absolute inset-y-0 w-1/3 bg-linear-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: "-100%" }}
                animate={inView ? { x: "400%" } : { x: "-100%" }}
                transition={{
                  delay: delay + 1.6,
                  duration: 1.8,
                  repeat: Infinity,
                  repeatDelay: 3,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* "main stack" tooltip for highlight */}
      <motion.div
        initial={{ height: 0 }}
        animate={inView ? { height: `${value}%` } : { height: 0 }}
        transition={{
          duration: 1.2,
          type: "spring",
          damping: 18,
          stiffness: 80,
          delay: delay + 0.2,
        }}
        className="absolute bottom-0 w-full pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          animate={
            inView && highlight
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 10, scale: 0.8 }
          }
          transition={{
            delay: delay + 1.2,
            type: "spring",
            damping: 15,
          }}
          className="absolute -top-6 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-accent-primary px-2 py-1 text-accent-on text-xs whitespace-nowrap"
        >
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-bg-base bg-accent-primary"
          />
          <svg
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-accent-primary"
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3.83855 8.41381C4.43827 9.45255 5.93756 9.45255 6.53728 8.41381L9.65582 3.01233C10.2555 1.97359 9.50589 0.675159 8.30646 0.675159H2.06937C0.869935 0.675159 0.120287 1.97359 0.720006 3.01233L3.83855 8.41381Z"
              fill="currentColor"
            />
          </svg>
          main stack
        </motion.div>
      </motion.div>

      {/* Label with fade-in */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ delay: delay + 1.1, duration: 0.5 }}
        className="mx-auto mt-2 w-fit tracking-tight text-fg-muted/80 text-sm font-medium"
      >
        {label}
      </motion.p>
    </motion.div>
  );
};
