import type { Dictionary } from "@/i18n/config";
import Section from "./ui/Section";

/** "How I work": five numbered steps, in a row on desktop and stacked on mobile. */
export default function ProcessSection({ dict }: { dict: Dictionary["process"] }) {
  return (
    <Section id="process" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} tinted>
      <ol className="grid gap-8 md:grid-cols-5 md:gap-6">
        {dict.steps.map((step, i) => (
          <li key={step.title} className="border-t-2 border-ink/80 pt-4">
            <span className="font-display text-3xl text-accent">{i + 1}</span>
            <h3 className="mt-2 text-lg md:text-xl">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
