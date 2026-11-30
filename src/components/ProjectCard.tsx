import { ArrowUpRight, Github } from "lucide-react";
import type { ProjectMeta } from "@/constants/projects";
import type { Dictionary } from "@/i18n/config";
import Reveal from "./ui/Reveal";
import ScrollShot from "./ui/ScrollShot";
import TiltCard from "./ui/TiltCard";

type WorkDict = Dictionary["work"];

type ProjectCardProps = {
  project: ProjectMeta;
  text: WorkDict["items"][keyof WorkDict["items"]];
  labels: WorkDict;
  reverse?: boolean;
};

export const ProjectCard = ({ project, text, labels, reverse }: ProjectCardProps) => {
  const caseStudy = [
    { label: labels.problem, body: text.problem },
    { label: labels.solution, body: text.solution },
    { label: labels.result, body: text.result },
  ].filter((item) => item.body);

  return (
    <Reveal>
      <TiltCard>
      <article className="group glow-hover rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.015] p-5 md:p-8 backdrop-blur-sm hover:border-[#9857D3]/50">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Framed screenshot */}
          <div className={reverse ? "md:order-last" : ""}>
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#38126D]/60 via-[#1A0B2E] to-[#251043]/60 p-2 md:p-3 shadow-2xl shadow-black/40">
              <div className="mb-2 flex items-center gap-1.5 px-1" aria-hidden dir="ltr">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
                <span className="ms-3 h-5 flex-1 truncate rounded-md bg-white/5 px-2 font-mono text-[10px] leading-5 text-white/40">
                  {project.liveUrl.replace("https://", "")}
                </span>
              </div>
              <ScrollShot src={project.image} alt={text.title} />
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-sm font-semibold text-[#9857D3]">{labels.featured}</p>
            <h3 className="mt-2 text-2xl md:text-3xl font-bold text-[#E6E9F8]">
              {text.title}
            </h3>
            <p className="mt-4 text-base text-white/65 leading-relaxed">
              {text.description}
            </p>

            {project.tech && project.tech.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" dir="ltr">
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-[#693B93] bg-[#2C1250]/70 px-3 py-1 text-xs font-medium text-white/85"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-hover inline-flex items-center gap-2 rounded-xl bg-[#7127BA] px-4 py-2.5 text-sm font-semibold hover:bg-[#8235d1]"
              >
                {labels.live}
                <ArrowUpRight size={16} className="rtl:-scale-x-100" />
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:border-[#9857D3] hover:bg-white/5"
              >
                <Github size={16} />
                {labels.code}
              </a>
            </div>
          </div>
        </div>

        {/* Problem / Solution / Result */}
        {caseStudy.length > 0 && (
          <dl className="mt-8 grid gap-3 md:grid-cols-3">
            {caseStudy.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/5 bg-white/[0.04] p-4"
              >
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#9857D3]">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-white/75">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </article>
      </TiltCard>
    </Reveal>
  );
};
