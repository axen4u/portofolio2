import { FooterGlow } from "@/components/ui/footer-glow";

export function Footer({ brand = "Portfolio" }: { brand?: string }) {
  return <FooterGlow brand={brand} />;
}
