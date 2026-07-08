import { SkillsChart, type Skill } from "@/components/ui/skills-chart";

const defaultSkills: Skill[] = [
  { name: "React", value: 95, logo: "react", level: 4, highlight: true },
  { name: "TypeScript", value: 85, logo: "typescript", level: 3 },
  { name: "Node.js", value: 65, logo: "nodedotjs", level: 2 },
  { name: "Tailwind CSS", value: 90, logo: "tailwindcss", level: 4 },
];

export function SkillsSection() {
  return (
    <div
      data-theme="skills"
      id="skills"
      className="relative z-20 bg-bg-base text-fg-primary"
    >
      <SkillsChart
        title="Skills & Tools"
        subtitle="The stack behind the work. Proficiency level across my daily drivers."
        skills={defaultSkills}
      />
    </div>
  );
}
