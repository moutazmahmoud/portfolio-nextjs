import { AppWindow, Gauge, LayoutTemplate } from "lucide-react";
import type { Dictionary } from "@/i18n/config";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const services = [
  { key: "landing", Icon: LayoutTemplate },
  { key: "webapps", Icon: AppWindow },
  { key: "performance", Icon: Gauge },
] as const;

export default function ServicesSection({
  dict,
}: {
  dict: Dictionary["services"];
}) {
  return (
    <Section
      id="services"
      eyebrow={dict.eyebrow}
      title={dict.title}
      subtitle={dict.subtitle}
      glow="end"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {services.map(({ key, Icon }, index) => (
          <Reveal key={key} delay={index * 0.1} className="h-full">
            <div className="glow-hover group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm hover:-translate-y-1 hover:border-[#9857D3]/60 hover:bg-white/[0.06]">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#7127BA]/25 text-[#c084fc] transition group-hover:bg-[#7127BA]/40">
                <Icon size={24} />
              </div>
              <h3 className="mt-5 text-xl font-bold">{dict.items[key].title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {dict.items[key].description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
