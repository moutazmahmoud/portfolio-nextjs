import { projects } from "@/constants/projects";
import type { Dictionary } from "@/i18n/config";
import { ProjectCard } from "./ProjectCard";
import Section from "./ui/Section";

export default function ProjectsSection({ dict }: { dict: Dictionary["work"] }) {
  return (
    <Section
      id="work"
      eyebrow={dict.eyebrow}
      title={dict.title}
      subtitle={dict.subtitle}
      glow="end"
    >
      <div className="flex flex-col gap-10 md:gap-14">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.key}
            project={project}
            text={dict.items[project.key]}
            labels={dict}
            reverse={index % 2 === 1}
          />
        ))}
      </div>
    </Section>
  );
}
