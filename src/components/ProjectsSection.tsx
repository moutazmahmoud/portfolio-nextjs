"use client";
import React from "react";

import { Project } from "@/types/project";
import { ProjectCard } from "./ProjectCard";
import { projects } from "@/constants/projects";






const ProjectsSection: React.FC = () => {
  return (
    <section className="container mx-auto px-4 py-16 mt-30" id="projects">
      <div className="flex flex-col gap-12">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
