import Image from "next/image";
import { Github, Globe } from "lucide-react";
import { Project } from "@/types/project";

export const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  const caseStudy = [
    { label: "Problem", text: project.problem },
    { label: "Solution", text: project.solution },
    { label: "Result", text: project.result },
  ].filter((item) => item.text);

  return (
    <article className="flex flex-col-reverse md:flex-row items-center md:items-start gap-6 md:gap-0 rounded-2xl">
      {/* Left: Text */}
      <div className="flex-1 w-full md:ml-8 md:w-1/2 md:translate-x-10 z-[1]">
        <h3 className="text-[#9857D3] poppins-text font-semibold">
          Featured Project
        </h3>
        <h4 className="text-2xl md:text-[34px] font-semibold mb-2 poppins-text md:leading-12 text-[#CCD6F6]">
          {project.title}
        </h4>
        <div className="p-6 md:p-8 mt-4 bg-[rgba(152,87,211,0.27)] rounded-2xl backdrop-blur-xs text-[#CCD6F6]">
          <p className="text-base md:text-lg">{project.description}</p>
          {caseStudy.length > 0 && (
            <dl className="mt-4 space-y-3 text-sm md:text-base plus-text">
              {caseStudy.map((item) => (
                <div key={item.label}>
                  <dt className="text-[#9857D3] poppins-text">{item.label}</dt>
                  <dd className="opacity-90">{item.text}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {project.tech && project.tech.length > 0 && (
          <ul className="flex flex-wrap gap-2 mt-4">
            {project.tech.map((t) => (
              <li
                key={t}
                className="bg-[#2C1250] border border-[#693B93] rounded-full px-3 py-1 text-xs md:text-sm plus-text"
              >
                {t}
              </li>
            ))}
          </ul>
        )}

        <div className="flex gap-4 mt-6">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live site`}
            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            <Globe size={18} />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} source code on GitHub`}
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
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-contain"
        />
      </div>
    </article>
  );
};
