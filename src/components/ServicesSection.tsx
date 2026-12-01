import { AppWindow, ArrowUpRight, Gauge, LayoutTemplate } from "lucide-react";
import { WHATSAPP_URL } from "@/constants/contact";
import type { Dictionary } from "@/i18n/config";
import Section from "./ui/Section";

const icons = { landing: LayoutTemplate, webapps: AppWindow, performance: Gauge } as const;

export default function ServicesSection({
  dict,
  cta,
}: {
  dict: Dictionary["services"];
  cta: Dictionary["servicesCta"];
}) {
  const keys = Object.keys(icons) as (keyof typeof icons)[];
  return (
    <Section id="services" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle}>
      <div className="grid gap-6 md:grid-cols-3">
        {keys.map((key) => {
          const Icon = icons[key];
          const item = dict.items[key];
          return (
            <article key={key} className="rounded-xl border border-line bg-white p-6 transition-colors hover:border-accent/40 md:p-7">
              <Icon size={26} strokeWidth={1.5} className="text-accent" />
              <h3 className="mt-5 text-xl md:text-2xl">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{item.description}</p>
            </article>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 md:flex-row md:items-center">
        <div>
          <h3 className="text-xl md:text-2xl">{cta.title}</h3>
          <p className="mt-1 text-ink-2">{cta.text}</p>
        </div>
        {WHATSAPP_URL && (
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-5 py-3 font-medium text-paper transition-colors hover:bg-ink"
          >
            {cta.button}
            <ArrowUpRight size={16} className="rtl:-scale-x-100" />
          </a>
        )}
      </div>
    </Section>
  );
}
