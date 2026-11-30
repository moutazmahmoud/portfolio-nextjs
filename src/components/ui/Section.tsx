import Reveal from "./Reveal";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  /** Where the soft purple glow sits behind the section. */
  glow?: "start" | "end" | "center" | "none";
  /** Background treatment, so consecutive sections don't look identical. */
  variant?: "plain" | "panel" | "dots" | "aurora";
};

const glowPosition = {
  start: "-start-40 top-10",
  end: "-end-40 top-1/3",
  center: "start-1/2 -translate-x-1/2 rtl:translate-x-1/2 top-0",
  none: "hidden",
};

const variantClass = {
  plain: "",
  panel: "section-panel",
  dots: "section-dots",
  aurora: "section-aurora",
};

export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  glow = "none",
  variant = "plain",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 py-24 md:py-32 ${variantClass[variant]} ${className}`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute h-80 w-80 rounded-full bg-[#7127BA]/20 blur-3xl md:h-[28rem] md:w-[28rem] ${glowPosition[glow]}`}
      />
      <div className="container relative mx-auto px-5">
        <Reveal className="max-w-3xl">
          <p className="inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#c084fc] md:text-sm rtl:font-sans rtl:text-sm rtl:tracking-normal rtl:md:text-base">
            <span className="h-px w-10 bg-gradient-to-r from-[#c084fc] to-transparent rtl:bg-gradient-to-l" />
            {eyebrow}
          </p>
          <h2 className="mt-4 text-4xl font-extrabold text-white md:text-6xl">{title}</h2>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-base text-white/55 md:text-xl">{subtitle}</p>
          )}
        </Reveal>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
