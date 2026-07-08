import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon";
import { SocialIcons } from "@/components/ui/social-icons";

interface NavLink {
  label: string;
  href: string;
}

interface MobileNavProps {
  links: NavLink[];
  brand?: string;
}

export function MobileNav({ links, brand = "Portfolio" }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleLinkClick = () => setOpen(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden fixed top-4 right-4 z-[60] size-12 flex items-center justify-center rounded-full bg-bg-contrast text-fg-inverted shadow-lg"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        <MenuToggleIcon open={open} className="size-7" duration={400} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            data-theme="nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed inset-0 z-50 bg-bg-base text-fg-primary flex flex-col items-center justify-center gap-8 px-6"
          >
            <div className="absolute top-4 left-4 font-display text-2xl tracking-tight">
              {brand}
            </div>

            <nav className="flex flex-col items-center gap-6">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08 }}
                  className="font-display text-5xl tracking-tighter hover:text-accent-primary transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8"
            >
              <SocialIcons tooltipPosition="top" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
