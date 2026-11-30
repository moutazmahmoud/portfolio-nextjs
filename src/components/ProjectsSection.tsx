import React from "react";

import { ProjectCard } from "./ProjectCard";
import { projects } from "@/constants/projects";

const ProjectsSection: React.FC = () => {
  return (
    <section className="container mx-auto px-4 mt-24 md:mt-32 scroll-mt-20" id="work">
      <h2 className="text-3xl md:text-[40px]">Selected work</h2>
      <div className="flex flex-col gap-16 mt-10">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
