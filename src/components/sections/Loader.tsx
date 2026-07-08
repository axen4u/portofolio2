import { useEffect, useState } from "react";
import { BlurFade } from "../ui/blur-fade";

const LOADING_MESSAGES = [
  "Crafting your experience…",
  "Brewing some coffee…",
  "Optimizing pixels…",
  "Almost there…",
  "Bringing your vision to life…",
];

export function Loader() {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 800); // Change message every 800ms
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      data-theme="loader"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg-base text-fg-primary"
    >
      <div className="flex flex-col items-center gap-6">
        <BlurFade delay={0.1} inView>
          <h1 className="font-display text-5xl sm:text-7xl xl:text-8xl tracking-tighter text-center">
            Welcome <span className="inline-block animate-wave origin-[70%_70%]">👋</span>
          </h1>
        </BlurFade>
        <div className="h-8 flex items-center justify-center">
          <BlurFade key={messageIndex} delay={0} duration={0.4} inView>
            <span className="text-lg sm:text-xl text-fg-primary/70 tracking-tight text-center block">
              {LOADING_MESSAGES[messageIndex]}
            </span>
          </BlurFade>
        </div>
      </div>
    </section>
  );
}
