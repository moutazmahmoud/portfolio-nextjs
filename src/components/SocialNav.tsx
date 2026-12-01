import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  WHATSAPP_URL,
} from "@/constants/contact";

const linkClass =
  "grid h-11 w-11 place-items-center rounded-full border border-line text-ink-2 transition-colors hover:border-accent hover:text-accent";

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
          <MessageCircle size={20} strokeWidth={1.6} />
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
        <Github size={20} strokeWidth={1.6} />
      </a>

      {/* LinkedIn */}
      <a
        href={LINKEDIN_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className={linkClass}
      >
        <Linkedin size={20} strokeWidth={1.6} />
      </a>

      {/* Email */}
      <a href={`mailto:${EMAIL}`} aria-label="Email" className={linkClass}>
        <Mail size={20} strokeWidth={1.6} />
      </a>
    </div>
  );
}
