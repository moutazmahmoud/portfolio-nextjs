import { Sparkles } from "lucide-react";
import type { Dictionary } from "@/i18n/config";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const skillGroups = [
  { key: "frontend", skills: ["React", "Next.js", "TypeScript", "Elm", "Tailwind CSS"] },
  { key: "backend", skills: ["Node.js", "Express", "MongoDB"] },
  { key: "mobile", skills: ["React Native"] },
] as const;

export default function AboutSection({ dict }: { dict: Dictionary["about"] }) {
  return (
    <Section
      id="about"
      eyebrow={dict.eyebrow}
      title={dict.title}
      subtitle={dict.subtitle}
      glow="end"
      variant="dots"
    >
      <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
        <div className="space-y-5 text-base md:text-lg leading-relaxed text-white/70 lg:col-span-3">
          {dict.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p>{p}</p>
            </Reveal>
          ))}
          <Reveal>
            <div className="flex gap-4 rounded-e-2xl border-s-4 border-[#9857D3] bg-[#7127BA]/15 p-5 text-white/85">
              <Sparkles className="mt-1 shrink-0 text-[#c084fc]" size={20} />
              <p>{dict.callout}</p>
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-2" delay={0.1}>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
            <h3 className="text-xl font-bold">{dict.skillsTitle}</h3>
            <div className="mt-5 space-y-6">
              {skillGroups.map((group) => (
                <div key={group.key}>
                  <h4 className="text-sm font-semibold text-[#9857D3]">
                    {dict.groups[group.key]}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2" dir="ltr">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="cursor-default rounded-full border border-[#693B93] bg-[#2C1250]/70 px-3 py-1.5 text-sm text-white/85 transition hover:-translate-y-0.5 hover:border-[#c084fc] hover:bg-[#7127BA]/40"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
