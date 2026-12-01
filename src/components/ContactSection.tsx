import { Download, Mail, MessageCircle } from "lucide-react";
import { CV_URL, HAS_CV } from "@/constants/site";
import { EMAIL, WHATSAPP_URL } from "@/constants/contact";
import type { Dictionary } from "@/i18n/config";
import SocialNav from "./SocialNav";

export default function ContactSection({ dict }: { dict: Dictionary["contact"] }) {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-accent">{dict.eyebrow}</p>
          <h2 className="mt-3 text-4xl md:text-6xl">{dict.title}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-ink-2 md:text-lg">{dict.text}</p>

          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {WHATSAPP_URL && (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-medium text-paper transition-colors hover:bg-ink"
              >
                <MessageCircle size={18} />
                {dict.whatsapp}
              </a>
            )}
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 rounded-lg border border-ink/20 px-6 py-3 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <Mail size={18} />
              {dict.email}
            </a>
            {HAS_CV && (
              <a
                href={CV_URL}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-ink/20 px-6 py-3 font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Download size={18} />
                {dict.cv}
              </a>
            )}
          </div>

          <SocialNav />
        </div>

        <p className="mt-16 border-t border-line pt-6 text-center text-sm text-ink-3">
          © {new Date().getFullYear()} · {dict.footer}
        </p>
      </div>
    </section>
  );
}
