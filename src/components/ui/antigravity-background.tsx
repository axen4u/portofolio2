import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  swayDistance: number;
}

export function AntigravityBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const items = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 6 + 4, // 4px to 10px
      duration: Math.random() * 10 + 12, // 12s to 22s
      delay: Math.random() * -15, // Negative delay so some start half-way up
      swayDuration: Math.random() * 4 + 3, // 3s to 7s sway
      swayDistance: Math.random() * 30 + 15, // 15px to 45px sway
    }));
    setParticles(items);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-accent-primary"
          style={{
            left: p.left,
            bottom: "-20px",
            width: p.size,
            height: p.size,
            opacity: 0.15,
            filter: "blur(1px)",
          }}
          animate={{
            y: ["0px", "-110vh"],
            x: [0, p.swayDistance, -p.swayDistance, 0],
          }}
          transition={{
            y: {
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "linear",
            },
            x: {
              duration: p.swayDuration,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        />
      ))}
    </div>
  );
}
