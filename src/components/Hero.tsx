import { ArrowDown, Download, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/constants/contact";
import { CV_URL, HAS_CV } from "@/constants/site";
import type { Dictionary } from "@/i18n/config";
import Reveal from "./ui/Reveal";
import HeroBackground from "./hero/HeroBackground";
import HeroPortrait from "./hero/HeroPortrait";
import TypedWord from "./hero/TypedWord";

export default function Hero({ dict }: { dict: Dictionary["hero"] }) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-61px)] scroll-mt-20 items-center overflow-hidden py-12 md:py-16"
    >
      <HeroBackground />

      <div className="container relative mx-auto grid items-center gap-10 px-5 md:grid-cols-[1.15fr_1fr] md:gap-12">
        {/* Text */}
        <div className="text-center md:text-start">
          <Reveal onMount>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {dict.available}
            </span>
          </Reveal>

          <Reveal onMount delay={0.1}>
            <p className="mt-6 text-base text-white/70 md:text-lg">
              {dict.greeting}{" "}
              <span className="font-semibold text-white">{dict.name}</span>
              <span className="mx-2 text-white/25">/</span>
              <span className="font-mono text-sm text-[#c084fc] md:text-base rtl:font-sans">{dict.role}</span>
            </p>
          </Reveal>

          <Reveal onMount delay={0.2}>
            <h1 className="hero-title mt-4 text-[2.6rem] font-extrabold sm:text-5xl md:text-6xl lg:text-7xl">
              {dict.titlePrefix}{" "}
              <TypedWord words={dict.words} />
              <br />
              <span className="text-white/90">{dict.titleSuffix}</span>
            </h1>
          </Reveal>

          <Reveal onMount delay={0.3}>
            <p className="mx-auto mt-6 max-w-xl text-base text-white/60 md:mx-0 md:text-lg">
              {dict.subtitle}
            </p>
            <p className="mt-3 text-sm text-white/45">
              {dict.currently}{" "}
              <a
                href="https://unlocal.co/home"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#c084fc] hover:underline"
              >
                Unlocal
              </a>
            </p>
          </Reveal>

          <Reveal onMount delay={0.4}>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              {WHATSAPP_URL && (
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow inline-flex items-center gap-2 rounded-xl bg-[#7127BA] px-6 py-3.5 font-semibold text-white"
                >
                  <MessageCircle size={18} />
                  {dict.whatsapp}
                </a>
              )}
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3.5 font-semibold text-white/90 backdrop-blur transition hover:border-[#9857D3] hover:bg-white/5"
              >
                {dict.seeWork}
                <ArrowDown size={16} />
              </a>
              {HAS_CV && (
                <a
                  href={CV_URL}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-semibold text-white/90 transition hover:border-[#9857D3] hover:bg-white/5"
                >
                  <Download size={16} />
                  {dict.cv}
                </a>
              )}
            </div>
          </Reveal>
        </div>

        {/* Portrait: code-editor window with duotone scan reveal */}
        <Reveal onMount delay={0.15} className="order-first md:order-last">
          <HeroPortrait alt={dict.name} hint={dict.portraitHint} wave={dict.wave} />
        </Reveal>
      </div>
    </section>
  );
}
