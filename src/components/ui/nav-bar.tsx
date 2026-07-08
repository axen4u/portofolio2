import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { MobileNav } from "@/components/ui/mobile-nav";

const links = [
  { label: "Home", href: "#hero" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Testimonials", href: "#testimonials" },
];

export function NavBar({ brand = "Portfolio" }: { brand?: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        data-theme="nav"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        className={cn(
          "hidden md:flex fixed left-1/2 -translate-x-1/2 z-50 items-center gap-8",
          "bg-bg-elevated/70 backdrop-blur-xl border border-border-subtle",
          "shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
          "transition-all duration-500 ease-out",
          scrolled
            ? "top-4 rounded-full px-5 py-2.5"
            : "top-6 rounded-full px-7 py-3"
        )}
      >
        <a
          href="#hero"
          className="font-display text-xl tracking-tight text-fg-primary"
        >
          {brand}
        </a>
        <span className="h-5 w-px bg-border-subtle" aria-hidden />
        <nav className="flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-fg-muted hover:text-accent-primary transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </motion.header>

      <MobileNav links={links} brand={brand} />
    </>
  );
}
