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
};

const glowPosition = {
  start: "-start-40 top-10",
  end: "-end-40 top-1/3",
  center: "start-1/2 -translate-x-1/2 rtl:translate-x-1/2 top-0",
  none: "hidden",
};

export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  glow = "none",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-20 py-24 md:py-32 ${className}`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute h-80 w-80 md:h-[28rem] md:w-[28rem] rounded-full bg-[#7127BA]/20 blur-3xl ${glowPosition[glow]}`}
      />
      <div className="container relative mx-auto px-5">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[#9857D3] uppercase">
            <span className="h-px w-8 bg-[#9857D3]" />
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-base md:text-lg text-white/60">{subtitle}</p>
          )}
        </Reveal>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
