"use client";

import { motion } from "framer-motion";

// Slow floating glow behind the hero photo.
export default function HeroBlob() {
  return (
    <>
      <motion.div
        aria-hidden
        className="absolute inset-0 m-auto h-44 w-44 md:h-80 md:w-80 rounded-full bg-[#7127BA]/50 blur-3xl"
        animate={{ y: [0, -18, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -end-4 top-6 h-32 w-32 md:h-40 md:w-40 rounded-full bg-[#c084fc]/30 blur-2xl"
        animate={{ y: [0, 22, 0], x: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}
