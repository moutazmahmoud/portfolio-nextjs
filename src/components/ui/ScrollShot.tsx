"use client";

import { useRef, useState } from "react";
import { FINE_POINTER, useMediaQuery } from "./useMediaQuery";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

/**
 * Screenshot inside a fixed-height frame. If the image is taller than the frame,
 * it scrolls top → bottom: on hover with a mouse, or slowly in a loop on touch
 * screens while visible. Short/wide images are simply shown whole.
 */
export default function ScrollShot({ src, alt }: { src: string; alt: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(0);
  const [hover, setHover] = useState(false);
  const touch = !useMediaQuery(FINE_POINTER, true);
  const inView = useInView(frameRef, { margin: "-20% 0px" });

  const measure = (img: HTMLImageElement) => {
    const frame = frameRef.current;
    if (!frame) return;
    const renderedHeight = (img.naturalHeight / img.naturalWidth) * frame.clientWidth;
    setOverflow(Math.max(0, renderedHeight - frame.clientHeight));
  };

  const scrolling = overflow > 0 && (touch ? inView : hover);
  const duration = Math.max(4, overflow / 60);

  return (
    <div
      ref={frameRef}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#0d0618]"
    >
      {overflow > 0 ? (
        <motion.div
          className="absolute inset-x-0 top-0"
          animate={
            scrolling
              ? { y: [0, -overflow, -overflow, 0] }
              : { y: 0 }
          }
          transition={
            scrolling
              ? { duration: duration * 2 + 2, times: [0, 0.45, 0.55, 1], ease: "easeInOut", repeat: touch ? Infinity : 0 }
              : { duration: 0.8, ease: "easeOut" }
          }
        >
          <Image
            src={src}
            alt={alt}
            width={1200}
            height={2400}
            sizes="(min-width: 768px) 45vw, 100vw"
            className="h-auto w-full"
            onLoad={(e) => measure(e.currentTarget)}
          />
        </motion.div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-contain p-2 transition duration-700 group-hover/tilt:scale-[1.04]"
          onLoad={(e) => measure(e.currentTarget)}
        />
      )}
    </div>
  );
}
