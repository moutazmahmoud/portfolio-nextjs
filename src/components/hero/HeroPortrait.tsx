"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/**
 * Layered portrait: the top of the memoji (hair + eyes, /me-head.png) sits over an
 * illustrated lower face, and an SVG laptop covers the lower half. Hover (mouse) or
 * tap (touch) slides the laptop down and reveals the smile.
 * Coordinates use the original Me.png size (258 x 259).
 */
export default function HeroPortrait({
  alt,
  hint,
  wave,
}: {
  alt: string;
  hint: string;
  wave: string;
}) {
  const [open, setOpen] = useState(false);
  const spring = { type: "spring" as const, stiffness: 170, damping: 18 };

  return (
    <div className="relative mx-auto flex flex-col items-center">
      <motion.button
        type="button"
        aria-label={alt}
        aria-pressed={open}
        onHoverStart={() => setOpen(true)}
        onHoverEnd={() => setOpen(false)}
        onTap={(e) => {
          // Mouse users already toggle with hover; taps (touch/pen/keyboard) toggle here.
          if ((e as PointerEvent).pointerType !== "mouse") setOpen((v) => !v);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((v) => !v);
          }
        }}
        className="relative grid h-60 w-60 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#c084fc] md:h-[22rem] md:w-[22rem]"
      >
        {/* Glow + rings */}
        <motion.span
          aria-hidden
          className="absolute inset-4 rounded-full bg-[#7127BA] blur-3xl"
          animate={{ opacity: open ? 0.75 : 0.45, scale: open ? 1.08 : 1 }}
          transition={spring}
        />
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full border"
          animate={{
            borderColor: open ? "rgba(192,132,252,0.7)" : "rgba(152,87,211,0.25)",
            boxShadow: open
              ? "0 0 60px -6px rgba(192,132,252,0.65), inset 0 0 40px -10px rgba(192,132,252,0.5)"
              : "0 0 0px 0px rgba(192,132,252,0)",
          }}
          transition={{ duration: 0.4 }}
        />
        <span aria-hidden className="absolute inset-6 rounded-full border border-white/5" />

        <svg
          viewBox="0 0 258 259"
          className="relative w-[82%] overflow-visible drop-shadow-[0_24px_40px_rgba(113,39,186,0.45)]"
          aria-hidden
        >
          <defs>
            <linearGradient id="skin" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#E9BFA0" />
              <stop offset="0.35" stopColor="#FCD9BF" />
              <stop offset="0.65" stopColor="#FCD9BF" />
              <stop offset="1" stopColor="#E9BFA0" />
            </linearGradient>
            <linearGradient id="lid" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#4c1d95" />
              <stop offset="0.55" stopColor="#2a1052" />
              <stop offset="1" stopColor="#170a2e" />
            </linearGradient>
            <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
              <stop offset="0.45" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <filter id="neon" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Shoulders + neck */}
          <path d="M34 259 C40 226 78 212 108 213 L150 213 C180 212 218 226 224 259 Z" fill="#1d1233" />
          <path d="M108 213 L150 213 L146 222 Q129 230 112 222 Z" fill="#2d1b4e" />
          <rect x="110" y="186" width="38" height="32" rx="10" fill="#E2B595" />

          {/* Lower face (hidden behind the laptop until it slides away) */}
          <ellipse cx="74" cy="128" rx="9" ry="13" fill="#EDC2A3" />
          <ellipse cx="185" cy="128" rx="9" ry="13" fill="#EDC2A3" />
          <path d="M77 118 C77 172 99 204 129 204 C159 204 181 172 181 118 Z" fill="url(#skin)" />
          <ellipse cx="97" cy="160" rx="10" ry="6" fill="#f59f9a" opacity="0.28" />
          <ellipse cx="161" cy="160" rx="10" ry="6" fill="#f59f9a" opacity="0.28" />
          <path d="M123 150 Q129 156 135 150" stroke="#D29F7F" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M108 168 Q129 194 150 168 Q129 174 108 168 Z" fill="#6b2430" />
          <path d="M111 169.5 Q129 174.5 147 169.5 L145.5 173 Q129 178 112.5 173 Z" fill="#fff" />
          <path d="M118 182 Q129 186 140 182" stroke="#e07f86" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />

          {/* Top of the real memoji */}
          <image href="/me-head.png" x="0" y="0" width="258" height="259" />

          {/* Laptop */}
          <motion.g
            initial={false}
            animate={{ y: open ? 86 : 0, rotate: open ? -3 : 0 }}
            transition={spring}
            style={{ originX: "129px", originY: "215px" }}
          >
            <rect x="52" y="136" width="154" height="80" rx="10" fill="url(#lid)" stroke="#a855f7" strokeOpacity="0.65" />
            <rect x="52" y="136" width="154" height="80" rx="10" fill="url(#glass)" />
            <g filter="url(#neon)" fontFamily="var(--font-jetbrains), monospace" fontWeight="700">
              <text x="129" y="183" textAnchor="middle" fontSize="22" fill="#e9d5ff" direction="ltr">
                {"</>"}
              </text>
            </g>
            <rect x="66" y="196" width="36" height="3" rx="1.5" fill="#c084fc" opacity="0.5" />
            <rect x="106" y="196" width="22" height="3" rx="1.5" fill="#60a5fa" opacity="0.45" />
            <rect x="66" y="202" width="20" height="3" rx="1.5" fill="#f472b6" opacity="0.4" />
            <rect x="36" y="214" width="186" height="8" rx="4" fill="#2c1250" stroke="#7c3aed" strokeOpacity="0.6" />
          </motion.g>
        </svg>

        {/* Wave bubble */}
        <motion.span
          aria-hidden
          initial={false}
          animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.6, y: open ? 0 : 10 }}
          transition={spring}
          className="absolute top-6 end-0 rounded-2xl rounded-be-sm border border-white/15 bg-[#1A0B2E]/90 px-3 py-1.5 text-sm font-semibold shadow-lg backdrop-blur md:end-2"
        >
          {wave}
        </motion.span>
      </motion.button>
      <span className="mt-2 font-mono text-xs text-white/40 rtl:font-sans rtl:text-sm">{hint}</span>
    </div>
  );
}
