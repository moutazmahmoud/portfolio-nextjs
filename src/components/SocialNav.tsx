import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  WHATSAPP_URL,
} from "@/constants/contact";

const linkClass =
  "grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:-translate-y-0.5 hover:border-[#9857D3] hover:text-white";

export default function SocialNav() {
  return (
    <div className="flex items-center gap-3 justify-center mt-8">
      {/* WhatsApp (hidden until WHATSAPP_NUMBER is set) */}
      {WHATSAPP_URL && (
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className={linkClass}
        >
          <MessageCircle size={22} />
        </a>
      )}

      {/* GitHub */}
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className={linkClass}
      >
        <Github size={22} />
      </a>

      {/* LinkedIn */}
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className={linkClass}
      >
        <Linkedin size={22} />
      </a>

      {/* Email */}
      <a href={`mailto:${EMAIL}`} aria-label="Email" className={linkClass}>
        <Mail size={22} />
      </a>
    </div>
  );
}
