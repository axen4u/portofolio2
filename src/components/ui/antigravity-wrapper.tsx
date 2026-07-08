import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface AntigravityWrapperProps {
  children: React.ReactNode;
  speed?: number; // Speed factor. Higher = shifts upwards faster when scrolling down
  className?: string;
}

export function AntigravityWrapper({ children, speed = 50, className }: AntigravityWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Shift upward as element moves from bottom of screen to top
  // When scrollYProgress is 0 (element starts entering viewport), y is 0
  // When scrollYProgress is 1 (element leaves viewport), y is -speed
  const y = useTransform(scrollYProgress, [0, 1], [0, -speed]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
