"use client";

import type { CSSProperties, ReactNode } from "react";
import { motion } from "motion/react";

const revealVariants = {
  up: {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -36 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 36 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 },
  },
  clip: {
    hidden: { opacity: 0, clipPath: "inset(0 0 99.9% 0)" },
    visible: { opacity: 1, clipPath: "inset(0 0 0% 0)" },
  },
  flipUp: {
    hidden: { opacity: 0, y: 32, rotateX: 12 },
    visible: { opacity: 1, y: 0, rotateX: 0 },
  },
  rotate: {
    hidden: { opacity: 0, y: 24, rotate: -1.5 },
    visible: { opacity: 1, y: 0, rotate: 0 },
  },
} as const;

type RevealVariant = keyof typeof revealVariants;
type RevealTag = "div" | "article" | "figure" | "li" | "section";

type ScrollRevealProps = {
  as?: RevealTag;
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  variant?: RevealVariant;
  style?: CSSProperties;
  ariaLabel?: string;
};

export default function ScrollReveal({
  as = "div",
  children,
  className,
  delay = 0,
  duration = 0.65,
  variant = "up",
  style,
  ariaLabel,
}: ScrollRevealProps) {
  const Element = {
    article: motion.article,
    div: motion.div,
    figure: motion.figure,
    li: motion.li,
    section: motion.section,
  }[as];
  const selectedVariant = revealVariants[variant];

  return (
    <Element
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: variant === "clip" ? 0 : 0.2 }}
      variants={selectedVariant}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      style={style}
      aria-label={ariaLabel}
    >
      {children}
    </Element>
  );
}
