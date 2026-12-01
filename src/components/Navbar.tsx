"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/i18n/config";
import Logo from "./Logo";

const sectionIds = ["work", "services", "about", "contact"] as const;

type NavbarProps = { dict: Dictionary["nav"]; lang: Locale; brand: string };

export default function Navbar({ dict, lang, brand }: NavbarProps) {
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
    ["home", ...sectionIds, "experience", "process", "after-launch"].forEach((id) => {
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
    <nav className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <Link href={`/${lang}`} aria-label={dict.logoLabel} className="shrink-0">
          <Logo text={brand} />
        </Link>

        <div className="flex min-w-0 items-center gap-1 sm:gap-4">
          <div className="hidden items-center gap-5 text-sm sm:flex">
            {sectionIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current === id ? "true" : undefined}
                className={`transition-colors ${
                  current === id ? "text-accent underline underline-offset-8" : "text-ink-2 hover:text-accent"
                }`}
              >
                {dict[id]}
              </a>
            ))}
          </div>
          <a href="#work" className="px-2 text-sm text-ink-2 hover:text-accent sm:hidden">
            {dict.work}
          </a>
          <a href="#contact" className="px-2 text-sm text-ink-2 hover:text-accent sm:hidden">
            {dict.contact}
          </a>
          <Link
            href={`/${otherLang}`}
            aria-label={dict.switchAria}
            hrefLang={otherLang}
            className="shrink-0 rounded-md border border-line px-2.5 py-1 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {dict.switchLabel}
          </Link>
        </div>
      </div>
    </nav>
  );
}
