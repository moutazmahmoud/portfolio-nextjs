import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import type { ProjectMeta } from "@/constants/projects";
import type { Dictionary } from "@/i18n/config";
import { BeforeAfterSketch, SmallSketch } from "./ProjectVisual";

type WorkDict = Dictionary["work"];

type ProjectCardProps = {
  project: ProjectMeta;
  text: WorkDict["items"][keyof WorkDict["items"]];
  labels: WorkDict;
};

/** Problem → Solution → Result, read in the page's direction. */
function CaseSteps({ text, labels, compact }: Omit<ProjectCardProps, "project"> & { compact?: boolean }) {
  const steps = [
    { label: labels.problem, body: text.problem },
    { label: labels.solution, body: text.solution },
    { label: labels.result, body: text.result },
  ];
  return (
    <dl className={`grid ${compact ? "gap-4" : "gap-6 md:grid-cols-3 md:gap-8"}`}>
      {steps.map((s, i) => (
        <div key={s.label} className={compact ? "" : "border-t border-line pt-4"}>
          <dt className="flex items-center gap-2 text-sm font-semibold text-accent">
            <span className="font-display text-base text-ink-3">{String(i + 1).padStart(2, "0")}</span>
            {s.label}
            {i < 2 && !compact && (
              <span aria-hidden className="hidden text-ink-3 md:inline rtl:-scale-x-100">
                →
              </span>
            )}
          </dt>
          <dd className={`mt-1.5 leading-relaxed ${i === 2 ? "text-ink" : "text-ink-2"} ${compact ? "text-sm" : ""}`}>
            {s.body}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Links({ project, labels }: { project: ProjectMeta; labels: WorkDict }) {
  if (!project.liveUrl && !project.githubUrl) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-5 text-sm font-medium">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-accent underline-offset-4 hover:underline"
        >
          {labels.live}
          <ArrowUpRight size={15} className="rtl:-scale-x-100" />
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-ink-2 underline-offset-4 hover:text-accent hover:underline"
        >
          <Github size={15} />
          {labels.code}
        </a>
      )}
    </div>
  );
}

function Tag({ project, labels }: { project: ProjectMeta; labels: WorkDict }) {
  if (project.kind !== "concept") return null;
  return (
    <span className="mb-3 inline-block rounded border border-ink/20 px-2 py-0.5 text-xs text-ink-2">{labels.concept}</span>
  );
}

/** Large case study: before/after sketch beside the story, then the three steps. */
export function FeaturedProjectCard({ project, text, labels }: ProjectCardProps) {
  return (
    <article className="border-t border-ink/80 pt-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          <Tag project={project} labels={labels} />
          <h3 className="text-2xl md:text-4xl">{text.title}</h3>
          <p className="mt-4 max-w-xl text-ink-2 md:text-lg">{text.description}</p>
          {project.tech && (
            <p dir="ltr" className="mt-4 text-sm text-ink-3 rtl:text-end">
              {project.tech.join(" · ")}
            </p>
          )}
          <Links project={project} labels={labels} />
        </div>
        <BeforeAfterSketch project={project.key} before={labels.before} after={labels.after} />
      </div>
      <div className="mt-10">
        <CaseSteps text={text} labels={labels} />
      </div>
    </article>
  );
}

/** Compact card for the "more projects" grid. */
export function CompactProjectCard({ project, text, labels }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-line bg-white p-5 transition-colors hover:border-accent/40 md:p-6">
      <div className="overflow-hidden rounded-lg border border-line bg-paper-2">
        {project.image ? (
          <Image
            src={project.image}
            alt={text.title}
            width={1280}
            height={720}
            sizes="(min-width: 768px) 500px, 100vw"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        ) : (
          <SmallSketch project={project.key} />
        )}
      </div>
      <h3 className="mt-5 text-xl md:text-2xl">{text.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-2">{text.description}</p>
      {project.tech && (
        <p dir="ltr" className="mt-2 text-xs text-ink-3 rtl:text-end">
          {project.tech.join(" · ")}
        </p>
      )}
      <div className="mt-5 border-t border-line pt-5">
        <CaseSteps text={text} labels={labels} compact />
      </div>
      <div className="mt-auto">
        <Links project={project} labels={labels} />
      </div>
    </article>
  );
}
