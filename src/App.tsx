import { useEffect, useState } from "react";
import { Loader } from "@/components/sections/Loader";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { TestimonialsSectionWrapper } from "@/components/sections/TestimonialsSection";
import { Footer } from "@/components/sections/Footer";
import { NavBar } from "@/components/ui/nav-bar";
import { SocialDock } from "@/components/ui/social-dock";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <Loader />;

  return (
    <>
      <NavBar brand="DamaraLabs" />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ServicesSection />
        <SkillsSection />
        <TestimonialsSectionWrapper />
      </main>
      <Footer brand="DamaraLabs" />
      <SocialDock />
    </>
  );
}

export default App;
