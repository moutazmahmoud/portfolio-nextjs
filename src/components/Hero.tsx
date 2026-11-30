import Image from "next/image";
import { ArrowDown, Download, MessageCircle } from "lucide-react";
import { CV_URL, HAS_CV } from "@/constants/site";
import { WHATSAPP_URL } from "@/constants/contact";
import type { Dictionary } from "@/i18n/config";
import Reveal from "./ui/Reveal";
import HeroBlob from "./ui/HeroBlob";

export default function Hero({ dict }: { dict: Dictionary["hero"] }) {
  return (
    <section id="home" className="relative scroll-mt-20 pt-8 pb-16 md:pt-24 md:pb-28">
      <div className="container mx-auto grid items-center gap-12 px-5 md:grid-cols-[1fr_auto] md:gap-16">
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
            <p className="relative mt-6 inline-block text-base md:text-lg text-white/80">
              {dict.greeting}{" "}
              <span className="font-semibold text-[#9857D3]">{dict.name}</span>
              <Image
                src="/Arrow.png"
                alt=""
                aria-hidden
                width={92}
                height={84}
                className="absolute -end-16 top-2 hidden w-14 h-auto rotate-[100deg] opacity-70 md:block rtl:-scale-x-100 rtl:-rotate-[100deg]"
              />
            </p>
          </Reveal>

          <Reveal onMount delay={0.2}>
            <h1 className="mt-4 text-[2rem] sm:text-4xl md:text-6xl font-bold leading-[1.15] md:leading-[1.1] tracking-tight">
              {dict.titleBefore}
              <span className="text-gradient">{dict.titleHighlight}</span>
              {dict.titleAfter}
            </h1>
          </Reveal>

          <Reveal onMount delay={0.3}>
            <p className="mx-auto mt-6 max-w-xl text-base md:text-lg text-white/60 md:mx-0">
              {dict.subtitle}
            </p>
            <p className="mt-3 text-sm text-white/50">
              {dict.currently}{" "}
              <a
                href="https://unlocal.co/home"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9857D3] hover:underline"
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
                  className="glow-hover inline-flex items-center gap-2 rounded-xl bg-[#7127BA] px-6 py-3.5 font-semibold text-white hover:-translate-y-0.5 hover:bg-[#8235d1]"
                >
                  <MessageCircle size={18} />
                  {dict.whatsapp}
                </a>
              )}
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-semibold text-white/90 transition hover:border-[#9857D3] hover:bg-white/5"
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

        {/* Photo with animated glow */}
        <Reveal onMount delay={0.15} className="order-first md:order-last">
          <div className="relative mx-auto grid h-52 w-52 place-items-center md:h-96 md:w-96">
            <HeroBlob />
            <div aria-hidden className="absolute inset-6 rounded-full border border-[#9857D3]/30" />
            <div aria-hidden className="absolute inset-0 rounded-full border border-white/5" />
            <Image
              src="/Me.png"
              alt={dict.name}
              priority
              width={258}
              height={259}
              className="relative w-36 md:w-72 h-auto drop-shadow-[0_20px_40px_rgba(113,39,186,0.45)]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
