"use client";

import { MotionConfig } from "framer-motion";

// reducedMotion="user": framer-motion skips transform animations
// when the visitor has "reduce motion" turned on in their OS.
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
