"use client";
import React from "react";

import { Project } from "@/types/project";
import { ProjectCard } from "./ProjectCard";



const projects: Project[] = [
  {
    title: "Café Ordering App",
    description:
      "A mobile-friendly café ordering system built with React Native and Express. Users can browse drinks, customize orders, and pick them up at the kiosk.",
    image: "/Notime-app.png",
    liveUrl: "https://cafeapp.vercel.app",
    githubUrl: "https://github.com/moutazmahmoud/cafe-ordering-app",
  },
  {
    title: "Doctor Appointment System",
    description:
      "A full-stack booking platform where patients can schedule, reschedule, or cancel doctor appointments, with a secure admin dashboard and role-based access.",
    image: "/projects/doctor-app.png",
    liveUrl: "https://clinically.vercel.app",
    githubUrl: "https://github.com/moutazmahmoud/doctor-appointment-system",
  },
];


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
