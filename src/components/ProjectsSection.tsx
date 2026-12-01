import { projects } from "@/constants/projects";
import type { Dictionary } from "@/i18n/config";
import { CompactProjectCard, FeaturedProjectCard } from "./ProjectCard";
import Section from "./ui/Section";

export default function ProjectsSection({ dict }: { dict: Dictionary["work"] }) {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <Section id="work" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle}>
      <div className="flex flex-col gap-16 md:gap-20">
        {featured.map((project) => (
          <FeaturedProjectCard key={project.key} project={project} text={dict.items[project.key]} labels={dict} />
        ))}
      </div>

      {rest.length > 0 && (
        <div className="mt-20">
          <h3 className="text-2xl md:text-3xl">{dict.more}</h3>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {rest.map((project) => (
              <CompactProjectCard key={project.key} project={project} text={dict.items[project.key]} labels={dict} />
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}
