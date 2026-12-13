"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, ArrowUpRight, LockKeyhole } from "lucide-react";

const steps = [
  {
    numeral: "I",
    title: "Sign Up",
    description:
      "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    action: "Sign Up Now",
    href: "#signup",
    primary: true,
  },
  {
    numeral: "II",
    title: "Add Funds",
    description:
      "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    action: "Check Payment Methods",
    href: "#payment-methods",
  },
  {
    numeral: "III",
    title: "Browse Our Services",
    description:
      "4,562+ services across 12 platforms — find the right service for your campaign.",
    action: "Check Our Service",
    href: "#services",
  },
  {
    numeral: "IV",
    title: "Place Your Order",
    description:
      "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    action: "Sign Up Now",
    href: "#signup",
  },
  {
    numeral: "V",
    title: "Get Result",
    description:
      "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    action: "Sign Up Now",
    href: "#signup",
  },
];

const sparkleSizes = [10, 20, 30, 20, 10];
const pulseLocations = [
  { x: 386.9, y: 328.2 },
  { x: 452.2, y: 261.6 },
  { x: 719.3, y: 188 },
  { x: 934.7, y: 277.6 },
  { x: 1054.9, y: 480.1 },
];

function FourPointStar({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 0 14.8 9.2 24 12l-9.2 2.8L12 24l-2.8-9.2L0 12l9.2-2.8L12 0Z" />
    </svg>
  );
}

function StepCard({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightOpacity = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(255, 138, 61, 0.11), transparent 70%)`;

  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        delay: index * 0.08,
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative"
    >
      <motion.div
        onMouseMove={(event) => {
          if (shouldReduceMotion) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          mouseX.set(event.clientX - bounds.left);
          mouseY.set(event.clientY - bounds.top);
          spotlightOpacity.set(1);
        }}
        onMouseLeave={() => spotlightOpacity.set(0)}
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 340, damping: 26 }}
        className="group relative flex min-h-[234px] flex-col items-start gap-6 overflow-hidden rounded-[20px] border border-transparent bg-[#231F20] px-8 py-8 sm:px-10"
      >
        <motion.span
          initial={{ scale: 0.6 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            type: "spring",
            stiffness: 420,
            damping: 20,
            delay: index * 0.08,
          }}
          className="absolute -left-4 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center"
        >
          <span className="relative flex h-8 w-8 items-center justify-center">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-[4px] bg-[#FF8A3D] opacity-0 shadow-[0_0_16px_rgba(255,138,61,0.55)] transition-opacity duration-200 group-hover:opacity-100"
            />
            <span className="relative flex h-8 w-8 items-center justify-center rounded-[4px] bg-[linear-gradient(180deg,#FF8A3D_0%,rgba(254,101,17,0.7)_100%)] font-sans text-sm font-semibold text-white transition-transform duration-200 group-hover:scale-110">
              {step.numeral}
            </span>
          </span>
        </motion.span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(79.32%_79.39%_at_50%_1.84%,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_52.01%)]"
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{ backgroundImage: spotlight, opacity: spotlightOpacity }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] rounded-[20px] border border-[#8F542E]/70 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />

        <div className="relative z-10 flex flex-col items-start gap-3">
          <h3 className="font-sans text-2xl font-semibold leading-[150%] text-[#F7F2F2]">
            {step.title}
          </h3>
          <p className="font-sans text-sm font-medium leading-[150%] text-[#D2D2D2]">
            {step.description}
          </p>
        </div>

        {step.primary ? (
          <motion.a
            href={step.href}
            whileHover={{ scale: 1.025, y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
            className="btn-orange-glow btn-shimmer group relative z-10 inline-flex h-14 items-center justify-center gap-2 rounded-xl px-7 font-sans text-base font-semibold leading-[150%] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
          >
            <span className="inline-flex transition-transform group-hover:-rotate-6">
              <LockKeyhole aria-hidden="true" className="h-4 w-4" />
            </span>
            <span>{step.action}</span>
          </motion.a>
        ) : (
          <motion.a
            href={step.href}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="group relative z-10 inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-[#FF8A3D] px-7 font-sans text-base font-semibold leading-[150%] text-[#FF8A3D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
          >
            <span className="relative grid">
              <span className="col-start-1 row-start-1">{step.action}</span>
              <span
                aria-hidden="true"
                className="col-start-1 row-start-1 text-[#FFA263] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              >
                {step.action}
              </span>
            </span>
            <span className="inline-flex transition-transform group-hover:translate-x-1">
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </motion.a>
        )}
      </motion.div>
    </motion.li>
  );
}

export default function HowToUseSmmPanelSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const mapY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [-30, 50],
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="how-to-use-heading"
      className="relative isolate w-full overflow-hidden bg-black pt-16 sm:pt-20"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[212px] z-0"
        style={{ y: mapY }}
      >
        <div className="relative left-1/2 h-[1232px] w-[1400px] max-w-none -translate-x-1/2">
          <div
            className="absolute inset-0 -scale-x-100 opacity-10"
            style={{
              backgroundImage: "url('/smm/map.svg')",
              backgroundPosition: "center top",
              backgroundRepeat: "no-repeat",
              backgroundSize: "1400px 1232px",
            }}
          />
          <svg
            className="absolute inset-0 h-full w-full -scale-x-100"
            viewBox="0 0 1400 1232"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {pulseLocations.map((location, index) => (
              <g key={`${location.x}-${location.y}`}>
                <circle
                  cx={location.x}
                  cy={location.y}
                  r="3"
                  fill="#FF7700"
                  opacity="0.9"
                />
                <motion.circle
                  cx={location.x}
                  cy={location.y}
                  r="5"
                  fill="none"
                  stroke="#FF7700"
                  strokeWidth="2"
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "center",
                  }}
                  initial={{
                    opacity: shouldReduceMotion ? 0.35 : 0.9,
                    scale: 1,
                  }}
                  whileInView={
                    shouldReduceMotion
                      ? { opacity: 0.35, scale: 1 }
                      : { opacity: [0.9, 0], scale: [1, 4.4] }
                  }
                  viewport={{ amount: 0.2 }}
                  transition={{
                    duration: 2.8,
                    delay: index * 0.42,
                    repeat: shouldReduceMotion ? 0 : Infinity,
                    ease: "easeOut",
                  }}
                />
              </g>
            ))}
          </svg>
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center gap-[60px] px-5 sm:px-8 2xl:px-0">
        <header className="flex w-full max-w-[675px] flex-col items-center gap-2 text-center">
          <div
            aria-hidden="true"
            className="mb-1 flex items-center justify-center gap-[2px] text-[#D2D2D2]"
          >
            {sparkleSizes.map((size, index) => {
              const delay = Math.abs(index - 2) * 0.1;

              return (
                <motion.span
                  key={`${size}-${index}`}
                  initial={{ scale: 0, rotate: -25 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: "spring",
                    stiffness: 420,
                    damping: 18,
                    delay,
                  }}
                  className="inline-flex origin-center"
                >
                  <motion.span
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0.65, scale: 0.95 }
                    }
                    whileInView={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : {
                            opacity: [0.65, 1, 0.65],
                            scale: [0.95, 1.05, 0.95],
                          }
                    }
                    viewport={{ amount: 0.2 }}
                    transition={{
                      duration: 2.8,
                      repeat: shouldReduceMotion ? 0 : Infinity,
                      ease: "easeInOut",
                      delay: 0.65 + delay,
                    }}
                    className={`inline-flex ${index === 2 ? "text-[#FF8A3D]" : ""}`}
                  >
                    <FourPointStar size={size} />
                  </motion.span>
                </motion.span>
              );
            })}
          </div>

          <motion.span
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 py-[6px] font-sans text-[12px] font-semibold leading-4 tracking-[0.15em] text-[#FF8A3D]"
          >
            How does SMM Panel Work?
          </motion.span>

          <motion.h2
            id="how-to-use-heading"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 font-mono text-[24px] font-medium leading-[140%] tracking-[-0.04em] text-[#F7F2F2] capitalize sm:text-[28px]"
          >
            Want to start placing orders on our panel? Follow these easy steps.
          </motion.h2>
        </header>

        <ol className="grid w-full list-none grid-cols-1 gap-[60px] p-0 lg:grid-cols-2">
          {steps.map((step, index) => (
            <StepCard key={step.numeral} step={step} index={index} />
          ))}
        </ol>

        <motion.a
          href="#signup"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          whileHover={{ scale: 1.025, y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 24 }}
          className="btn-orange-glow btn-shimmer group relative z-30 inline-flex h-14 items-center justify-center gap-2 rounded-xl px-7 font-sans text-base font-semibold leading-[150%] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
        >
          <span>Get Started</span>
          <span className="inline-flex transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </span>
        </motion.a>
      </div>
    </section>
  );
}
