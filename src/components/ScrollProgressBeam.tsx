"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

export function ScrollProgressBeam() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#34D399] shadow-[0_0_12px_rgba(56,189,248,0.8)]"
      style={{ scaleX: reduceMotion ? scrollYProgress : scaleX }}
    />
  );
}
