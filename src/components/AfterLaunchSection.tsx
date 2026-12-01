import { ArrowUpRight, FileText, KeyRound, MessageCircle, Wrench } from "lucide-react";
import { WHATSAPP_URL } from "@/constants/contact";
import type { Dictionary } from "@/i18n/config";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import SpotlightCard from "./ui/SpotlightCard";

const icons = {
  ownership: KeyRound,
  support: Wrench,
  agreement: FileText,
  direct: MessageCircle,
} as const;

/** "After launch": answers the usual worries about hiring a single developer. */
export default function AfterLaunchSection({ dict }: { dict: Dictionary["afterLaunch"] }) {
  const keys = Object.keys(icons) as (keyof typeof icons)[];
  return (
    <Section id="after-launch" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle} variant="panel">
      <div className="grid gap-5 sm:grid-cols-2">
        {keys.map((key, i) => {
          const Icon = icons[key];
          const item = dict.items[key];
          return (
            <Reveal key={key} delay={i * 0.06} className="h-full">
              <SpotlightCard className="flex h-full gap-5 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 md:p-8">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-[#7127BA]/30 text-[#e9d5ff] shadow-[0_0_30px_-8px_rgba(168,85,247,0.8)]">
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="text-lg font-bold md:text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60 md:text-base">{item.text}</p>
                  {key === "direct" && WHATSAPP_URL && (
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c084fc] hover:text-[#e9d5ff]"
                    >
                      {dict.whatsapp}
                      <ArrowUpRight size={15} className="rtl:-scale-x-100" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
