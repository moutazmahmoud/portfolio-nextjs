"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/i18n/config";
import Logo from "./Logo";

const sectionIds = ["home", "work", "services", "about", "contact"] as const;

type NavbarProps = { dict: Dictionary["nav"]; lang: Locale };

export default function Navbar({ dict, lang }: NavbarProps) {
  const [active, setActive] = useState<string>("home");
  const otherLang: Locale = lang === "ar" ? "en" : "ar";

  // Highlight the section currently in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    // Sections without their own nav link highlight their nearest parent link.
    const ids = [...sectionIds, "experience", "process", "after-launch"];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const current =
    active === "experience"
      ? "work"
      : active === "process" || active === "after-launch"
        ? "services"
        : active;

  return (
    <nav className="sticky top-0 z-30 h-[61px] border-b border-white/5 bg-[#11071f]/70 backdrop-blur-xl">
      <div className="container mx-auto flex h-full items-center justify-between gap-3 px-5">
        <Link href={`/${lang}`} className="shrink-0" dir="ltr">
          <Logo label={dict.logoLabel} />
        </Link>

        <div className="flex min-w-0 items-center gap-2">
          <div className="flex items-center gap-0.5 overflow-x-auto whitespace-nowrap text-[13px] sm:gap-1 sm:text-sm [scrollbar-width:none]">
            {sectionIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`rounded-full px-2 py-1.5 transition sm:px-3 ${
                  id === "home" ? "hidden sm:inline-block" : ""
                } ${
                  current === id
                    ? "bg-white/10 text-white"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {dict[id]}
              </a>
            ))}
          </div>
          <Link
            href={`/${otherLang}`}
            aria-label={dict.switchAria}
            hrefLang={otherLang}
            className="shrink-0 rounded-full border border-[#693B93] px-2.5 py-1 text-[13px] sm:px-3 sm:py-1.5 sm:text-sm font-semibold text-white/90 hover:border-[#9857D3] hover:bg-[#7127BA]/20 transition"
          >
            {dict.switchLabel}
          </Link>
        </div>
      </div>
    </nav>
  );
}
