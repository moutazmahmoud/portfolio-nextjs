import { AppWindow, ArrowUpRight, Gauge, LayoutTemplate, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/constants/contact";
import type { Dictionary } from "@/i18n/config";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import SpotlightCard from "./ui/SpotlightCard";

const card =
  "group h-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-6 md:p-8 transition duration-300 hover:-translate-y-1 hover:border-white/20";

function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-[#7127BA]/30 text-[#e9d5ff] shadow-[0_0_30px_-8px_rgba(168,85,247,0.8)]">
      {children}
    </div>
  );
}

/* --- Micro illustrations (pure markup, decorative) --- */

function BrowserSketch() {
  return (
    <div aria-hidden dir="ltr" className="mt-8 rounded-2xl border border-white/10 bg-[#0d0618]/80 p-3 shadow-2xl shadow-black/40 transition duration-500 group-hover:-translate-y-1">
      <div className="flex gap-1.5">
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
        <span className="h-2 w-2 rounded-full bg-white/25" />
      </div>
      <div className="mt-4 grid grid-cols-5 gap-3">
        <div className="col-span-3 space-y-2">
          <div className="h-3 w-4/5 rounded-full bg-gradient-to-r from-[#c084fc] to-[#7127BA]" />
          <div className="h-2 w-full rounded-full bg-white/15" />
          <div className="h-2 w-3/4 rounded-full bg-white/10" />
          <div className="mt-3 h-6 w-24 rounded-lg bg-[#7127BA] shadow-[0_0_20px_-4px_rgba(168,85,247,0.9)]" />
        </div>
        <div className="col-span-2 rounded-xl bg-gradient-to-br from-[#7127BA]/60 to-[#c026d3]/30" />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-12 rounded-lg border border-white/5 bg-white/[0.04]" />
        ))}
      </div>
    </div>
  );
}

function DashboardSketch() {
  const bars = [40, 65, 35, 80, 55, 90, 70];
  return (
    <div aria-hidden dir="ltr" className="mt-6 flex h-24 items-end gap-2 rounded-2xl border border-white/10 bg-[#0d0618]/70 p-3">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-md bg-gradient-to-t from-[#7127BA] to-[#c084fc] opacity-80 transition-all duration-500 group-hover:opacity-100"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

function GaugeSketch() {
  return (
    <svg aria-hidden viewBox="0 0 120 64" className="mt-6 w-36">
      <path d="M10 60 A50 50 0 0 1 110 60" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" strokeLinecap="round" />
      <path
        d="M10 60 A50 50 0 0 1 110 60"
        fill="none"
        stroke="url(#gauge)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray="157"
        className="gauge-arc"
      />
      <defs>
        <linearGradient id="gauge" x1="0" x2="1">
          <stop offset="0" stopColor="#f472b6" />
          <stop offset="1" stopColor="#4ade80" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function ServicesSection({
  dict,
  cta,
}: {
  dict: Dictionary["services"];
  cta: Dictionary["servicesCta"];
}) {
  const s = dict.items;
  return (
    <Section
      id="services"
      eyebrow={dict.eyebrow}
      title={dict.title}
      subtitle={dict.subtitle}
      variant="aurora"
    >
      <div className="grid gap-5 md:grid-cols-4 md:grid-rows-[auto_auto]">
        {/* Large 2x2 */}
        <Reveal className="md:col-span-2 md:row-span-2">
          <SpotlightCard className={card}>
            <IconBadge>
              <LayoutTemplate size={24} />
            </IconBadge>
            <h3 className="mt-6 text-2xl font-bold md:text-3xl">{s.landing.title}</h3>
            <p className="mt-3 max-w-md text-white/60">{s.landing.description}</p>
            <BrowserSketch />
          </SpotlightCard>
        </Reveal>

        {/* Wide 2x1 */}
        <Reveal className="md:col-span-2" delay={0.08}>
          <SpotlightCard className={card}>
            <div className="flex items-start gap-4">
              <IconBadge>
                <AppWindow size={24} />
              </IconBadge>
              <div>
                <h3 className="text-xl font-bold md:text-2xl">{s.webapps.title}</h3>
                <p className="mt-2 text-sm text-white/60 md:text-base">{s.webapps.description}</p>
              </div>
            </div>
            <DashboardSketch />
          </SpotlightCard>
        </Reveal>

        {/* 1x1 */}
        <Reveal delay={0.16}>
          <SpotlightCard className={card}>
            <IconBadge>
              <Gauge size={24} />
            </IconBadge>
            <h3 className="mt-5 text-lg font-bold md:text-xl">{s.performance.title}</h3>
            <p className="mt-2 text-sm text-white/60">{s.performance.description}</p>
            <GaugeSketch />
          </SpotlightCard>
        </Reveal>

        {/* 1x1 CTA */}
        <Reveal delay={0.24}>
          <SpotlightCard className="group flex h-full flex-col justify-between rounded-3xl border border-[#9857D3]/50 bg-gradient-to-br from-[#7127BA] to-[#38126D] p-6 transition duration-300 hover:-translate-y-1 md:p-8">
            <div>
              <h3 className="text-lg font-bold md:text-xl">{cta.title}</h3>
              <p className="mt-2 text-sm text-white/75">{cta.text}</p>
            </div>
            {WHATSAPP_URL && (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#38126D] transition hover:bg-[#f3e8ff]"
              >
                <MessageCircle size={16} />
                {cta.button}
                <ArrowUpRight size={16} className="rtl:-scale-x-100" />
              </a>
            )}
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}
