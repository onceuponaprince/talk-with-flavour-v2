"use client";

import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollTracker() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute bottom-0 left-4 right-4 block h-px origin-left bg-lime"
      style={{ scaleX }}
    />
  );
}
