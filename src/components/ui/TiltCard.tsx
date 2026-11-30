"use client";

import { useRef, useState } from "react";
import { FINE_POINTER, useMediaQuery } from "./useMediaQuery";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";

const MAX_TILT = 8; // degrees

/**
 * 3D tilt that follows the mouse, with a soft glare.
 * Off on touch devices and for visitors who prefer reduced motion.
 */
export default function TiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useMediaQuery(`${FINE_POINTER} and (prefers-reduced-motion: no-preference)`);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 160, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_TILT, -MAX_TILT]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_TILT, MAX_TILT]), spring);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(600px circle at ${glareX} ${glareY}, rgba(255,255,255,0.10), transparent 40%)`;
  const [hovering, setHovering] = useState(false);

  return (
    <div style={{ perspective: 1200 }} className={className}>
      <motion.div
        ref={ref}
        onPointerMove={(e) => {
          if (!enabled || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width);
          py.set((e.clientY - r.top) / r.height);
        }}
        onPointerEnter={() => enabled && setHovering(true)}
        onPointerLeave={() => {
          setHovering(false);
          px.set(0.5);
          py.set(0.5);
        }}
        style={enabled ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
        className="group/tilt relative h-full"
        data-hovering={hovering}
      >
        {children}
        {enabled && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{ background: glare, opacity: hovering ? 1 : 0, borderRadius: 24 }}
          />
        )}
      </motion.div>
    </div>
  );
}
