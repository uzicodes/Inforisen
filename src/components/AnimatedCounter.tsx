"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

export default function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.8 });
  const prefersReducedMotion = useReducedMotion();
  const count = useMotionValue(0);
  const match = value.match(/^([^0-9]*)([\d,]+(?:\.\d+)?)(.*)$/);
  const prefix = match?.[1] ?? "";
  const numericText = match?.[2] ?? "0";
  const suffix = match?.[3] ?? "";
  const target = Number(numericText.replace(/,/g, ""));
  const decimalPlaces = numericText.includes(".")
    ? numericText.length - numericText.indexOf(".") - 1
    : 0;
  const display = useTransform(count, (current) => {
    const formatted = current.toLocaleString("en-US", {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces,
    });
    return `${prefix}${formatted}${suffix}`;
  });

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      count.set(target);
      return;
    }

    const controls = animate(count, target, {
      duration: 1.35,
      ease: [0.16, 1, 0.3, 1],
    });
    return () => controls.stop();
  }, [count, isInView, prefersReducedMotion, target]);

  return (
    <motion.span ref={ref} aria-label={value}>
      {display}
    </motion.span>
  );
}
