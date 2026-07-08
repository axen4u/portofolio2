import { Zap } from "lucide-react";

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

type FooterLink = { label: string; href: string };

type FooterGlowProps = {
  brand?: string;
  description?: string;
  product?: FooterLink[];
  company?: FooterLink[];
  resources?: FooterLink[];
  socials?: { twitter?: string; github?: string; linkedin?: string };
};

const defaultProduct: FooterLink[] = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const defaultCompany: FooterLink[] = [
  { label: "About", href: "#hero" },
  { label: "Process", href: "#projects" },
  { label: "Blog", href: "#" },
  { label: "Contact", href: "#" },
];

const defaultResources: FooterLink[] = [
  { label: "Docs", href: "#" },
  { label: "Community", href: "#" },
  { label: "Support", href: "#" },
  { label: "Security", href: "#" },
];

export function FooterGlow({
  brand = "Portfolio",
  description = "Crafting bold, playful, and high-impact interfaces for modern teams.",
  product = defaultProduct,
  company = defaultCompany,
  resources = defaultResources,
  socials = {},
}: FooterGlowProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      data-theme="projects"
      className="relative z-40 w-full bg-bg-base pt-12 pb-6 text-fg-primary md:pt-20 md:pb-8"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-full select-none">
        <div className="absolute -top-32 left-1/4 h-64 w-64 -translate-x-1/2 rounded-full bg-accent-primary/20 blur-3xl md:-top-48 md:h-96 md:w-96 md:bg-accent-primary/25" />
        <div className="absolute right-1/4 -bottom-24 h-60 w-60 translate-x-1/2 rounded-full bg-accent-primary/15 blur-3xl md:h-80 md:w-80 md:bg-accent-primary/20" />
      </div>

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 md:flex-row md:items-start md:justify-between md:gap-12 lg:px-10">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <a href="#hero" className="mb-3 flex items-center gap-2 md:mb-4">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-primary text-bg-base shadow-md md:h-9 md:w-9">
              <Zap className="h-4 w-4 md:h-5 md:w-5" strokeWidth={2.5} />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-fg-primary md:text-xl">
              {brand}
            </span>
          </a>
          <p className="mb-5 max-w-xs text-sm text-fg-muted md:mb-6">
            {description}
          </p>
          <div className="flex gap-4 text-accent-primary md:mt-2 md:gap-3">
            <a
              href={socials.twitter ?? "#"}
              aria-label="Twitter"
              className="transition hover:text-fg-primary"
            >
              <TwitterIcon className="h-5 w-5" />
            </a>
            <a
              href={socials.github ?? "#"}
              aria-label="GitHub"
              className="transition hover:text-fg-primary"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={socials.linkedin ?? "#"}
              aria-label="LinkedIn"
              className="transition hover:text-fg-primary"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav className="grid w-full grid-cols-3 gap-4 text-left sm:gap-6 md:flex md:w-auto md:gap-9 md:text-left">
          <FooterColumn title="Explore" links={product} />
          <FooterColumn title="Company" links={company} />
          <FooterColumn title="Resources" links={resources} />
        </nav>
      </div>

      <div className="relative z-10 mt-8 px-6 text-center text-xs text-fg-muted md:mt-10">
        <span>
          &copy; {year} {brand}. All rights reserved.
        </span>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div className="min-w-0">
      <div className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-accent-primary md:mb-3 md:text-xs">
        {title}
      </div>
      <ul className="space-y-1.5 md:space-y-2">
        {links.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              className="text-xs text-fg-muted transition hover:text-fg-primary md:text-sm"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
