"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

type MotionCTAProps = {
  children: ReactNode;
  href: string;
  className?: string;
};

export default function MotionCTA({
  children,
  className = "",
  href,
}: MotionCTAProps) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.025, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      className={`btn-orange-glow ${className}`}
    >
      {children}
    </motion.a>
  );
}
