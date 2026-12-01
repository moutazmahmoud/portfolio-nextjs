import type { Dictionary } from "@/i18n/config";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

/** "How I work": five numbered steps, a horizontal timeline on desktop, vertical on mobile. */
export default function ProcessSection({ dict }: { dict: Dictionary["process"] }) {
  return (
    <Section id="process" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} glow="end">
      <ol className="relative grid gap-4 md:grid-cols-5 md:gap-5">
        {/* Connecting line behind the step numbers */}
        <span
          aria-hidden
          className="absolute inset-y-6 start-6 w-px bg-gradient-to-b from-[#c084fc]/60 via-[#7127BA]/40 to-transparent md:inset-x-6 md:inset-y-auto md:top-6 md:h-px md:w-auto md:bg-gradient-to-r rtl:md:bg-gradient-to-l"
        />
        {dict.steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.07} className="h-full">
            <li className="relative flex h-full gap-4 md:flex-col md:gap-5">
              <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[#9857D3]/60 bg-[#1A0B2E] font-mono text-sm font-bold text-[#e9d5ff] shadow-[0_0_30px_-8px_rgba(168,85,247,0.8)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex-1 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-5 transition duration-300 hover:border-white/20">
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{step.text}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
