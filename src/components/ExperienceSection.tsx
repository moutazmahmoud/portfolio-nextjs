import Image from "next/image";
import { experiences } from "@/constants/experience";
import type { Dictionary } from "@/i18n/config";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

export default function ExperienceSection({
  dict,
}: {
  dict: Dictionary["experience"];
}) {
  return (
    <Section
      id="experience"
      eyebrow={dict.eyebrow}
      title={dict.title}
      subtitle={dict.subtitle}
      glow="start"
      variant="panel"
    >
      <ol className="relative ms-3 max-w-3xl border-s border-[#693B93]/60">
        {experiences.map(({ key, icon }, index) => {
          const item = dict.items[key];
          return (
            <li key={key} className="relative ps-8 md:ps-10 pb-10 last:pb-0">
              <span
                aria-hidden
                className="absolute -start-[9px] top-6 h-4 w-4 rounded-full bg-[#9857D3] ring-4 ring-[#11071f]"
              />
              <Reveal delay={index * 0.08}>
                <div className="glow-hover rounded-2xl border border-white/10 bg-gradient-to-br from-[#251043]/80 to-[#130428]/80 p-5 md:p-6 hover:-translate-y-0.5 hover:border-[#9857D3]/50">
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 p-2">
                      <Image
                        src={icon}
                        alt=""
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="inline-block rounded-full bg-[#7127BA]/25 px-2.5 py-0.5 text-xs font-medium text-[#d8b4fe]">
                        {item.date}
                      </span>
                      <h3 className="mt-2 text-lg md:text-xl font-bold">{item.role}</h3>
                      <p className="text-sm text-white/50">{item.company}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm md:text-base leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
