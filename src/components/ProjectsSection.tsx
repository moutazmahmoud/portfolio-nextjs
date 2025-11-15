"use client";
import React from "react";
import Image from "next/image";
import { Github, Globe } from "lucide-react";

type Project = {
  title: string;
  description: string;
  image: string;
  liveUrl: string;
  githubUrl: string;
};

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

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div
      key={project.title}
      className="flex flex-col md:flex-row items-center md:items-start gap-6 rounded-2xl p-6 shadow-md"
    >
      {/* Left: Text */}
      <div className="flex-1">
        <h2 className="text-[#9857D3]">Featured Project</h2>
        <h3 className="text-4xl font-semibold mb-2">{project.title}</h3>
        <div className="p-8 mt-4 bg-white/10 rounded-2xl">
          <p className="text-[#CCD6F6]">
            {project.description}
          </p>
        </div>

        <div className="flex gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            <Globe size={18} /> Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            className="flex items-center gap-2 border border-gray-400 px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            <Github size={18} /> Code
          </a>
        </div>
      </div>

      {/* Right: Image */}
      <div className="w-full md:w-1/2 relative aspect-video rounded-lg overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
};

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
