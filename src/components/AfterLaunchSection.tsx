import { ArrowUpRight, FileText, KeyRound, MessageCircle, Wrench } from "lucide-react";
import { WHATSAPP_URL } from "@/constants/contact";
import type { Dictionary } from "@/i18n/config";
import Section from "./ui/Section";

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
    <Section id="after-launch" eyebrow={dict.eyebrow} title={dict.title} subtitle={dict.subtitle}>
      <div className="grid gap-x-12 sm:grid-cols-2">
        {keys.map((key) => {
          const Icon = icons[key];
          const item = dict.items[key];
          return (
            <div key={key} className="flex gap-4 border-t border-line py-7">
              <Icon size={22} strokeWidth={1.6} className="mt-1 shrink-0 text-accent" />
              <div>
                <h3 className="text-lg md:text-xl">{item.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-2">{item.text}</p>
                {key === "direct" && WHATSAPP_URL && (
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
                  >
                    {dict.whatsapp}
                    <ArrowUpRight size={15} className="rtl:-scale-x-100" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
