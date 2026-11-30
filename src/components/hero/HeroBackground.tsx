"use client";

import { useEffect, useRef } from "react";

/**
 * Dot grid + slowly drifting purple "mesh" blobs. Pure CSS animation (transform only),
 * paused while the hero is off-screen. Reduced motion stops the drift (globals.css).
 */
export default function HeroBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.dataset.paused = entry.isIntersecting ? "false" : "true";
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className="hero-bg pointer-events-none absolute inset-0 overflow-hidden">
      <div className="mesh mesh-a" />
      <div className="mesh mesh-b" />
      <div className="mesh mesh-c" />
      <div className="absolute inset-0 bg-dots" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#11071f]" />
    </div>
  );
}
