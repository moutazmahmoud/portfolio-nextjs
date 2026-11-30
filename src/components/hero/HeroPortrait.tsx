"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

/**
 * The avatar sits in a glowing ring with a purple glass laptop held in front of the
 * lower half of the face, so only the hair and eyes peek over it. Hover (mouse) or
 * tap (touch) slides the laptop down and away, revealing the full face.
 * With reduced motion the laptop is not shown at all (`motion-reduce:hidden`).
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
  const spring = { type: "spring" as const, stiffness: 160, damping: 17 };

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
        className="group relative h-64 w-64 cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#c084fc] sm:h-72 sm:w-72 md:h-[22rem] md:w-[22rem]"
      >
        {/* Glow + rings */}
        <motion.span
          aria-hidden
          className="absolute inset-4 rounded-full bg-[#7127BA] blur-3xl"
          animate={{ opacity: open ? 0.8 : 0.45, scale: open ? 1.1 : 1 }}
          transition={spring}
        />
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full border"
          animate={{
            borderColor: open ? "rgba(192,132,252,0.75)" : "rgba(152,87,211,0.3)",
            boxShadow: open
              ? "0 0 70px -4px rgba(192,132,252,0.7), inset 0 0 44px -10px rgba(192,132,252,0.55)"
              : "0 0 24px -8px rgba(192,132,252,0.25), inset 0 0 0px 0px rgba(192,132,252,0)",
          }}
          transition={{ duration: 0.4 }}
        />

        {/* Avatar disc: circular mask, soft fade into the background at the bottom */}
        <span
          aria-hidden
          className="absolute inset-[5%] overflow-hidden rounded-full border border-white/10 bg-[radial-gradient(circle_at_50%_35%,#3b1670_0%,#1f0b3d_55%,#11071f_100%)]"
        >
          <Image
            src="/avatar.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 352px, 288px"
            className="object-cover [mask-image:linear-gradient(to_bottom,#000_70%,transparent_100%)]"
          />
        </span>

        {/* Laptop held in front of the lower face */}
        <motion.span
          aria-hidden
          initial={false}
          animate={
            open
              ? { y: "95%", rotate: -7, scale: 0.9, opacity: 0 }
              : { y: "0%", rotate: 0, scale: 1, opacity: 1 }
          }
          transition={{ ...spring, opacity: { duration: 0.35, delay: open ? 0.12 : 0 } }}
          style={{ originX: 0.5, originY: 1 }}
          className="pointer-events-none absolute left-[17%] top-[54%] w-[66%] drop-shadow-[0_18px_30px_rgba(17,7,31,0.75)] motion-reduce:hidden"
        >
          <svg viewBox="0 0 200 124" className="block w-full overflow-visible">
            <defs>
              <linearGradient id="pp-lid" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#5b21b6" />
                <stop offset="0.5" stopColor="#2e1065" />
                <stop offset="1" stopColor="#170a2e" />
              </linearGradient>
              <linearGradient id="pp-glass" x1="0" y1="0" x2="0.9" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
                <stop offset="0.4" stopColor="#ffffff" stopOpacity="0.04" />
                <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="pp-base" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#4c1d95" />
                <stop offset="1" stopColor="#1e0b3a" />
              </linearGradient>
              <radialGradient id="pp-halo" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#c084fc" stopOpacity="0.55" />
                <stop offset="1" stopColor="#c084fc" stopOpacity="0" />
              </radialGradient>
              <filter id="pp-neon" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.4" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Lid (back side facing the viewer) */}
            <rect x="14" y="2" width="172" height="110" rx="11" fill="url(#pp-lid)" />
            <rect x="14" y="2" width="172" height="110" rx="11" fill="url(#pp-glass)" />
            <rect
              x="14.5"
              y="2.5"
              width="171"
              height="109"
              rx="10.5"
              fill="none"
              stroke="#c084fc"
              strokeOpacity="0.7"
            />
            <path d="M26 6 H174" stroke="#ffffff" strokeOpacity="0.35" strokeLinecap="round" />

            {/* Glowing </> logo */}
            <circle cx="100" cy="55" r="30" fill="url(#pp-halo)" />
            <g filter="url(#pp-neon)" fontFamily="var(--font-jetbrains), monospace" fontWeight="700">
              <text x="100" y="64" textAnchor="middle" fontSize="26" fill="#f3e8ff" direction="ltr">
                {"</>"}
              </text>
            </g>

            {/* Thin keyboard base */}
            <path d="M2 112 H198 L192 121 Q190 123 186 123 H14 Q10 123 8 121 Z" fill="url(#pp-base)" />
            <path d="M2 112 H198" stroke="#a78bfa" strokeOpacity="0.8" />
            <rect x="86" y="112" width="28" height="3.5" rx="1.75" fill="#11071f" opacity="0.6" />
          </svg>
        </motion.span>

        {/* Wave bubble */}
        <motion.span
          aria-hidden
          initial={false}
          animate={{ opacity: open ? 1 : 0, scale: open ? 1 : 0.6, y: open ? 0 : 10 }}
          transition={spring}
          className="absolute top-4 end-0 rounded-2xl rounded-be-sm border border-white/15 bg-[#1A0B2E]/90 px-3 py-1.5 text-sm font-semibold shadow-lg backdrop-blur md:top-6 md:end-2"
        >
          {wave}
        </motion.span>
      </motion.button>
      <span className="mt-3 font-mono text-xs text-white/40 rtl:font-sans rtl:text-sm">{hint}</span>
    </div>
  );
}
