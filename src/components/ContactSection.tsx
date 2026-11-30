import { Download, Mail, MessageCircle } from "lucide-react";
import { CV_URL, HAS_CV } from "@/constants/site";
import { EMAIL, WHATSAPP_URL } from "@/constants/contact";
import type { Dictionary } from "@/i18n/config";
import SocialNav from "./SocialNav";
import Reveal from "./ui/Reveal";

export default function ContactSection({ dict }: { dict: Dictionary["contact"] }) {
  return (
    <section id="contact" className="relative scroll-mt-20 py-24 md:py-32">
      <div className="container mx-auto px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#693B93]/60 bg-gradient-to-br from-[#2C1250] via-[#1A0B2E] to-[#38126D] px-6 py-14 text-center md:px-16 md:py-20">
            <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
            <div aria-hidden className="pointer-events-none absolute -top-24 start-1/2 h-72 w-72 -translate-x-1/2 rtl:translate-x-1/2 rounded-full bg-[#9857D3]/40 blur-3xl" />

            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-wide text-[#c084fc]">
                {dict.eyebrow}
              </p>
              <h2 className="mt-3 text-4xl md:text-6xl font-bold">
                <span className="text-gradient">{dict.title}</span>
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base md:text-lg text-white/70">
                {dict.text}
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {WHATSAPP_URL && (
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-hover inline-flex items-center gap-2 rounded-xl bg-[#7127BA] px-6 py-3.5 font-semibold hover:-translate-y-0.5 hover:bg-[#8235d1]"
                  >
                    <MessageCircle size={18} />
                    {dict.whatsapp}
                  </a>
                )}
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white/90 transition hover:border-[#c084fc] hover:bg-white/5"
                >
                  <Mail size={18} />
                  {dict.email}
                </a>
                {HAS_CV && (
                  <a
                    href={CV_URL}
                    download
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 font-semibold text-white/90 transition hover:border-[#c084fc] hover:bg-white/5"
                  >
                    <Download size={18} />
                    {dict.cv}
                  </a>
                )}
              </div>

              <SocialNav />
            </div>
          </div>
        </Reveal>

        <p className="mt-10 text-center text-sm text-white/40">
          © {new Date().getFullYear()} · {dict.footer}
        </p>
      </div>
    </section>
  );
}
