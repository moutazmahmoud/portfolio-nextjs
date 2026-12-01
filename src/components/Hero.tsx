import Image from "next/image";
import { ArrowDown, Download, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/constants/contact";
import { CV_URL, HAS_CV } from "@/constants/site";
import type { Dictionary } from "@/i18n/config";
import BeforeAfterSlider from "./hero/BeforeAfterSlider";
import { AfterPanel, BeforePanel } from "./hero/Panels";

export default function Hero({ dict, rtl }: { dict: Dictionary["hero"]; rtl: boolean }) {
  return (
    <section id="home" className="scroll-mt-16 py-12 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/avatar.webp"
              alt={dict.name}
              width={64}
              height={64}
              priority
              className="h-16 w-16 shrink-0 rounded-full border border-line bg-paper-2 object-cover"
            />
            <p className="text-sm leading-snug text-ink-2 md:text-base">
              <span className="font-semibold text-ink">{dict.name}</span>
              <span className="mx-1.5 text-ink-3">·</span>
              {dict.role}
            </p>
          </div>

          <h1 className="mt-7 text-[2.5rem] leading-[1.08] sm:text-5xl lg:text-[3.6rem] rtl:text-[2.1rem] rtl:leading-[1.5] rtl:sm:text-[2.8rem] rtl:lg:text-[3.1rem]">
            {dict.title}
          </h1>

          <p className="mt-6 max-w-xl text-base text-ink-2 md:text-lg">{dict.subtitle}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            {WHATSAPP_URL && (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-medium text-paper transition-colors hover:bg-ink"
              >
                <MessageCircle size={18} />
                {dict.whatsapp}
              </a>
            )}
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-lg border border-ink/20 px-5 py-3 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {dict.seeWork}
              <ArrowDown size={16} />
            </a>
            {HAS_CV && (
              <a
                href={CV_URL}
                download
                className="inline-flex items-center gap-2 px-2 py-3 font-medium text-ink-2 underline-offset-4 hover:text-accent hover:underline"
              >
                <Download size={16} />
                {dict.cv}
              </a>
            )}
          </div>

          <p className="mt-6 flex items-center gap-2 text-sm text-ink-3">
            <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
            {dict.available}
          </p>
        </div>

        <BeforeAfterSlider
          rtl={rtl}
          label={dict.slider.label}
          hint={dict.slider.hint}
          beforeLabel={dict.slider.before}
          afterLabel={dict.slider.after}
          before={<BeforePanel t={dict.slider} />}
          after={<AfterPanel t={dict.slider} />}
        />
      </div>
    </section>
  );
}
