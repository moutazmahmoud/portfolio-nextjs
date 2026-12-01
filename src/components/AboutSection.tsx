import type { Dictionary } from "@/i18n/config";
import Section from "./ui/Section";

const skillGroups = [
  { key: "frontend", skills: ["React", "Next.js", "TypeScript", "Elm", "Tailwind CSS"] },
  { key: "backend", skills: ["Node.js", "Express", "MongoDB"] },
  { key: "mobile", skills: ["React Native"] },
] as const;

export default function AboutSection({ dict }: { dict: Dictionary["about"] }) {
  return (
    <Section id="about" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} tinted>
      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="space-y-5 text-base leading-relaxed text-ink-2 md:text-lg lg:col-span-3">
          {dict.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <blockquote className="border-s-2 border-accent ps-5 font-display text-xl leading-relaxed text-ink md:text-2xl">
            {dict.callout}
          </blockquote>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-xl md:text-2xl">{dict.skillsTitle}</h3>
          <dl className="mt-4 divide-y divide-line border-y border-line">
            {skillGroups.map((group) => (
              <div key={group.key} className="py-4">
                <dt className="text-sm text-ink-3">{dict.groups[group.key]}</dt>
                <dd dir="ltr" className="mt-1 text-ink rtl:text-end">
                  {group.skills.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
