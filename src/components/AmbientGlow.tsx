"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function AmbientGlow({
  className,
  style,
}: {
  className: string;
  style?: CSSProperties;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: reducedMotion ? 0.7 : 0, scale: reducedMotion ? 1 : 0.96 }}
      whileInView={
        reducedMotion
          ? { opacity: 0.7, scale: 1 }
          : { opacity: [0.55, 0.9, 0.55], scale: [0.97, 1.03, 0.97] }
      }
      viewport={{ once: true }}
      transition={{
        duration: 8,
        repeat: reducedMotion ? 0 : Infinity,
        ease: "easeInOut",
      }}
      className={className}
      style={style}
    />
  );
}
