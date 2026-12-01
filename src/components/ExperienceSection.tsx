import { experiences } from "@/constants/experience";
import type { Dictionary } from "@/i18n/config";
import Section from "./ui/Section";

export default function ExperienceSection({ dict }: { dict: Dictionary["experience"] }) {
  return (
    <Section id="experience" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} tinted>
      <ol className="divide-y divide-line border-y border-line">
        {experiences.map(({ key }) => {
          const item = dict.items[key];
          return (
            <li key={key} className="grid gap-2 py-7 md:grid-cols-[10rem_1fr] md:gap-10">
              <p className="text-sm text-ink-3 md:pt-1.5">{item.date}</p>
              <div>
                <h3 className="text-xl md:text-2xl">
                  {item.role}
                  <span className="text-ink-3"> · </span>
                  <span className="text-accent">{item.company}</span>
                </h3>
                <p className="mt-2 max-w-3xl leading-relaxed text-ink-2">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
