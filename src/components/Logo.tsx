"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const draw = { duration: 0.45, ease: [0.65, 0, 0.35, 1] as const };

/**
 * "MM" monogram that redraws itself as "</>" on hover (desktop) or tap (touch).
 * Stroke animations use pathLength, so they collapse to a cross-fade when the
 * visitor prefers reduced motion (MotionConfig reducedMotion="user").
 */
export default function Logo({ label }: { label: string }) {
  const [code, setCode] = useState(false);

  return (
    <motion.span
      role="img"
      aria-label={label}
      className="inline-flex cursor-pointer select-none items-center"
      onHoverStart={() => setCode(true)}
      onHoverEnd={() => setCode(false)}
      onTap={(e) => {
        if ((e as PointerEvent).pointerType !== "mouse") setCode((v) => !v);
      }}
    >
      <svg viewBox="0 0 52 24" className="h-6 w-auto overflow-visible sm:h-7" aria-hidden>
        <defs>
          <linearGradient id="logo-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9d5ff" />
            <stop offset="0.5" stopColor="#c084fc" />
            <stop offset="1" stopColor="#7127BA" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#logo-grad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* M M */}
          {["M3 21 V3 L11 13 L19 3 V21", "M27 21 V3 L35 13 L43 3 V21"].map((d, i) => (
            <motion.path
              key={d}
              d={d}
              initial={false}
              animate={{ pathLength: code ? 0 : 1, opacity: code ? 0 : 1 }}
              transition={{ ...draw, delay: code ? i * 0.05 : 0.25 + i * 0.05 }}
            />
          ))}
          {/* < / > */}
          {["M13 5 L4 12 L13 19", "M27 2 L20 22", "M34 5 L43 12 L34 19"].map((d, i) => (
            <motion.path
              key={d}
              d={d}
              initial={false}
              animate={{ pathLength: code ? 1 : 0, opacity: code ? 1 : 0 }}
              transition={{ ...draw, delay: code ? 0.2 + i * 0.07 : 0 }}
            />
          ))}
        </g>
        {/* Blinking caret */}
        <motion.rect
          x="48"
          y="4"
          width="2.6"
          height="16"
          rx="1"
          fill="#c084fc"
          initial={false}
          animate={code ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }}
          transition={
            code
              ? { duration: 1, repeat: Infinity, times: [0, 0.1, 0.5, 0.6], delay: 0.45 }
              : { duration: 0.15 }
          }
        />
      </svg>
    </motion.span>
  );
}
