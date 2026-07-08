import { SocialIcons } from "@/components/ui/social-icons";

export function SocialDock() {
  return (
    <div
      data-theme="nav"
      className="hidden md:block fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
    >
      <SocialIcons tooltipPosition="top" />
    </div>
  );
}
