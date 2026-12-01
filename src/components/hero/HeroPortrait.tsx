"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GitBranch } from "lucide-react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { REDUCED_MOTION, useMediaQuery } from "../ui/useMediaQuery";

/**
 * The avatar sits in a small glassy code-editor window. At rest it shows as a purple
 * duotone; a scan line then sweeps top to bottom revealing the true-colour photo
 * (automatically ~1.2s after load, and again on hover / tap). On desktop the window
 * tilts gently toward the cursor. With reduced motion: colour photo, no scan, no tilt.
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
  const reduced = useMediaQuery(REDUCED_MOTION);
  const [active, setActive] = useState(false);

  // 0 = duotone, 1 = fully revealed colour photo.
  const reveal = useMotionValue(0);
  const clip = useMotionTemplate`inset(0 0 ${useTransform(reveal, (v) => (1 - v) * 100)}% 0)`;
  const scanTop = useTransform(reveal, (v) => `${v * 100}%`);
  const scanOpacity = useTransform(reveal, [0, 0.03, 0.94, 1], [0, 1, 1, 0]);
  const running = useRef<ReturnType<typeof animate> | null>(null);

  const scan = useCallback(
    (from = 0, duration = 1.15) => {
      running.current?.stop();
      reveal.set(from);
      running.current = animate(reveal, 1, { duration, ease: [0.45, 0, 0.2, 1] });
    },
    [reveal],
  );

  useEffect(() => {
    if (reduced) {
      running.current?.stop();
      reveal.set(1);
      return;
    }
    const t = setTimeout(() => scan(0), 1200);
    return () => clearTimeout(t);
  }, [reduced, reveal, scan]);

  // Gentle 3D tilt toward the cursor (mouse only).
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ry.set(x * 12);
    rx.set(-y * 10);
  };
  const resetTilt = () => {
    rx.set(0);
    ry.set(0);
  };

  const replay = () => {
    if (!reduced) scan(0.15, 0.85);
  };

  return (
    <div className="relative mx-auto flex flex-col items-center" style={{ perspective: 1100 }}>
      {/* Duotone filter: shadows -> #1A0B2E, highlights -> #C084FC */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="pp-duotone" colorInterpolationFilters="sRGB">
          <feColorMatrix
            type="matrix"
            values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"
          />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.102 0.753" />
            <feFuncG type="table" tableValues="0.043 0.518" />
            <feFuncB type="table" tableValues="0.18 0.988" />
          </feComponentTransfer>
        </filter>
      </svg>

      <motion.div
        animate={reduced ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.button
          type="button"
          aria-label={alt}
          onHoverStart={() => {
            setActive(true);
            replay();
          }}
          onHoverEnd={() => {
            setActive(false);
            resetTilt();
          }}
          onPointerMove={onMove}
          onTap={(e) => {
            if ((e as PointerEvent).pointerType === "mouse") return;
            setActive((v) => !v);
            replay();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActive((v) => !v);
              replay();
            }
          }}
          dir="ltr"
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          className="relative block w-[18.5rem] cursor-pointer rounded-2xl text-start outline-none focus-visible:ring-2 focus-visible:ring-[#c084fc] sm:w-[20rem] md:w-[23rem]"
        >
          {/* Glow behind the window */}
          <motion.span
            aria-hidden
            className="absolute -inset-6 rounded-[2rem] bg-[#7127BA] blur-3xl"
            animate={{ opacity: active ? 0.6 : 0.35 }}
            transition={{ duration: 0.4 }}
          />

          <span className="relative block overflow-hidden rounded-2xl border border-[#9857D3]/45 bg-[#140826]/85 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8),0_0_40px_-12px_rgba(192,132,252,0.55)] backdrop-blur-xl">
            {/* Title bar */}
            <span className="flex items-center gap-3 border-b border-white/[0.07] bg-white/[0.03] px-3.5 py-2.5">
              <span aria-hidden className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/90" />
              </span>
              <span
                dir="ltr"
                className="flex items-center gap-1.5 rounded-md border border-white/10 bg-[#1A0B2E] px-2.5 py-1 font-mono text-[11px] text-white/75"
              >
                <span className="text-[#60a5fa]">⚛</span>
                moutaz.tsx
              </span>
            </span>

            {/* Editor body */}
            <span className="flex">
              {/* Line-number gutter (start side) */}
              <span
                aria-hidden
                className="relative w-8 shrink-0 overflow-hidden border-e border-white/[0.05]"
              >
                <span className="absolute inset-x-0 top-3 flex flex-col items-center gap-[0.32rem] font-mono text-[10px] leading-4 text-white/20">
                  {Array.from({ length: 30 }, (_, i) => (
                    <span key={i}>{i + 1}</span>
                  ))}
                </span>
              </span>

              <span className="block min-w-0 flex-1 p-3 ps-3.5">
                {/* Code lines */}
                <span
                  aria-hidden
                  dir="ltr"
                  className="block whitespace-pre text-left font-mono text-[10.5px] leading-[1.55] md:text-[11.5px]"
                >
                  <span className="block">
                    <span className="text-[#c084fc]">const</span>{" "}
                    <span className="text-[#93c5fd]">dev</span>
                    <span className="text-white/50"> = {"{"} </span>
                    <span className="text-white/70">name</span>
                    <span className="text-white/50">: </span>
                    <span className="text-[#fbbf24]">&quot;Moutaz&quot;</span>
                    <span className="text-white/50">,</span>
                  </span>
                  <span className="block">
                    <span className="text-white/70">{"  "}builds</span>
                    <span className="text-white/50">: [</span>
                    <span className="text-[#fbbf24]">&quot;systems&quot;</span>
                    <span className="text-white/50">, </span>
                    <span className="text-[#fbbf24]">&quot;websites&quot;</span>
                    <span className="text-white/50">] {"}"};</span>
                  </span>
                </span>

                {/* Photo */}
                <span className="relative mt-3 block aspect-square overflow-hidden rounded-xl border border-white/10 bg-[radial-gradient(circle_at_50%_35%,#3b1670_0%,#1f0b3d_60%,#11071f_100%)]">
                  {/* Duotone layer */}
                  <Image
                    src="/avatar.webp"
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 768px) 300px, 240px"
                    className="translate-y-[3%] object-cover [filter:url(#pp-duotone)] [mask-image:linear-gradient(to_bottom,transparent_0%,#000_6%)]"
                  />
                  {/* True-colour layer, revealed top -> bottom */}
                  <motion.span className="absolute inset-0 block" style={{ clipPath: clip }}>
                    <Image
                      src="/avatar.webp"
                      alt=""
                      fill
                      sizes="(min-width: 768px) 300px, 240px"
                      className="translate-y-[3%] object-cover [mask-image:linear-gradient(to_bottom,transparent_0%,#000_6%)]"
                    />
                  </motion.span>
                  {/* Scan line */}
                  <motion.span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 block h-px -translate-y-1/2 bg-[#f5e9ff] shadow-[0_0_12px_3px_rgba(192,132,252,0.9),0_0_36px_8px_rgba(192,132,252,0.45)]"
                    style={{ top: scanTop, opacity: scanOpacity }}
                  />
                  {/* Subtle scanline texture */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 block bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.025)_0px,rgba(255,255,255,0.025)_1px,transparent_1px,transparent_3px)]"
                  />
                </span>
              </span>
            </span>

            {/* Status bar */}
            <span className="flex items-center justify-between gap-2 border-t border-white/[0.07] bg-[#7127BA]/25 px-3.5 py-1.5 text-[11px]">
              <span aria-hidden className="flex items-center gap-3 font-mono text-white/70">
                <span className="flex items-center gap-1">
                  <GitBranch size={11} strokeWidth={2.2} />
                  main
                </span>
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />0 problems
                </span>
              </span>
              <span dir="ltr" aria-hidden className="font-mono text-white/40">
                TSX · UTF-8
              </span>
            </span>
          </span>

          {/* Wave bubble */}
          <motion.span
            aria-hidden
            dir="auto"
            initial={false}
            animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.6, y: active ? 0 : 8 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="absolute -top-4 -right-3 rounded-2xl rounded-br-sm border border-white/15 bg-[#1A0B2E]/95 px-3 py-1.5 text-sm font-semibold shadow-lg backdrop-blur"
            style={{ translateZ: 40 }}
          >
            {wave}
          </motion.span>
        </motion.button>
      </motion.div>
      <span className="mt-4 font-mono text-xs text-white/40 rtl:font-sans rtl:text-sm">{hint}</span>
    </div>
  );
}
