"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  useVelocity,
} from "motion/react";

type PlatformIcon = {
  name: string;
  src: string;
  width: number;
  height: number;
};

export default function HeroPlatformMarquee({
  platforms,
  className = "",
}: {
  platforms: PlatformIcon[];
  className?: string;
}) {
  const dockRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [cycleWidth, setCycleWidth] = useState(0);
  const x = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  const isInView = useInView(dockRef, { amount: 0.1 });
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const velocityBoost = useTransform(
    scrollVelocity,
    [-1000, 0, 1000],
    [24, 0, 24],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateWidth = () => setCycleWidth(track.scrollWidth / 2);
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [platforms.length]);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || !isInView || cycleWidth <= 0) return;

    const next = x.get() - (12 + velocityBoost.get()) * (delta / 1000);
    x.set(next <= -cycleWidth ? next + cycleWidth : next);
  });

  const renderIcons = (isClone: boolean) =>
    platforms.map((platform) => (
      <motion.div
        key={`${isClone ? "clone-" : ""}${platform.name}`}
        whileHover={isClone ? undefined : { y: -6, scale: 1.08 }}
        transition={{ type: "spring", stiffness: 350, damping: 20 }}
        aria-hidden={isClone ? true : undefined}
        className="relative flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-2xl sm:h-[72px] sm:w-[72px]"
        title={isClone ? undefined : platform.name}
      >
        <Image
          src={platform.src}
          alt={isClone ? "" : platform.name}
          width={platform.width}
          height={platform.height}
          unoptimized
          className="h-full w-full object-contain drop-shadow-lg"
        />
      </motion.div>
    ));

  return (
    <div
      ref={dockRef}
      role="group"
      aria-label="Social media platforms"
      className={`absolute bottom-0 z-40 h-[96px] w-full max-w-[542px] overflow-hidden rounded-[20px] border border-white/[0.08] bg-white/[0.04] px-4 shadow-2xl backdrop-blur-md sm:h-[128px] sm:px-7 ${className}`}
    >
      <motion.div
        ref={trackRef}
        style={{ x }}
        className="flex h-full w-max items-center"
      >
        <div className="flex shrink-0 items-center gap-2 pr-2 sm:gap-8 sm:pr-8">
          {renderIcons(false)}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-2 pr-2 sm:gap-8 sm:pr-8"
        >
          {renderIcons(true)}
        </div>
      </motion.div>
    </div>
  );
}
