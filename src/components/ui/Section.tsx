type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
  /** Slightly darker paper, so consecutive sections don't blur together. */
  tinted?: boolean;
};

/** Calm paper section: hairline divider, small eyebrow, serif heading. */
export default function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  tinted = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 border-t border-line py-20 md:py-28 ${tinted ? "bg-paper-2" : ""} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-accent">{eyebrow}</p>
          <h2 className="mt-3 text-3xl md:text-5xl">{title}</h2>
          {subtitle && <p className="mt-4 max-w-2xl text-base text-ink-2 md:text-lg">{subtitle}</p>}
        </div>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}
