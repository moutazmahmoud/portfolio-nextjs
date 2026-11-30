
import Image from "next/image";
import { Github, Globe } from "lucide-react";
import { Project } from "@/types/project";

export const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div
      key={project.title}
      className="flex flex-col md:flex-row items-center md:items-start rounded-2xl p-6"
    >
      {/* Left: Text */}
      <div className="flex-1 ml-8 md-w-1/2 md:translate-x-10 z-10">
        <h2 className="text-[#9857D3] poppins-text font-semibold">Featured Project</h2>
        <h3 className="text-4xl font-semibold mb-2 poppins-text text-[34px] leading-12 text-[#CCD6F6]">{project.title}</h3>
        <div className="p-8 mt-4 bg-[rgba(152,87,211,0.27)] rounded-2xl backdrop-blur-xs">
          <p className="text-[#CCD6F6] text-lg">
            {project.description}
          </p>
        </div>

        <div className="flex gap-4 mt-8">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            <Globe size={18} />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-gray-400 px-4 py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            <Github size={18} />
          </a>
        </div>
      </div>

      {/* Right: Image */}
      <div className="w-full md:w-1/2 relative aspect-video rounded-lg overflow-hidden md:-translate-x-10">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
};
