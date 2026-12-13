"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "motion/react";
import AnimatedCounter from "@/components/AnimatedCounter";
import {
  Lock,
  ArrowUpRight,
  User,
  KeyRound,
  Users,
  Headphones,
  Layers,
  ClipboardCheck,
  Package,
  Ticket,
  Sparkles,
} from "lucide-react";
import HeroPlatformMarquee from "@/components/HeroPlatformMarquee";

const SOCIAL_ICONS = [
  { name: "Facebook", src: "/hero/facebook.svg", width: 80, height: 80 },
  { name: "Instagram", src: "/hero/instagram.svg", width: 80, height: 80 },
  { name: "LinkedIn", src: "/hero/linkedin.svg", width: 80, height: 80 },
  { name: "Spotify", src: "/hero/spotify.svg", width: 81, height: 80 },
  { name: "X", src: "/hero/x.svg", width: 79, height: 80 },
  { name: "TikTok", src: "/hero/tiktok.svg", width: 79, height: 80 },
];

const STATS_ROW_1 = [
  { label: "Active Users", value: "25,400+", icon: Users, flipped: false },
  { label: "24/7 Support", value: "99.8%", icon: Headphones, flipped: true },
  { label: "Services", value: "4,562+", icon: Layers, flipped: false },
  { label: "Orders", value: "2.4M+", icon: ClipboardCheck, flipped: true },
];

const STATS_ROW_2 = [
  { label: "Starting Price", value: "$0.01/1K", icon: Package, flipped: false },
  { label: "Tickets", value: "18,900+", icon: Ticket, flipped: true },
];

export default function HeroSection() {
  const [showSignInForm, setShowSignInForm] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);
  const heroVisualY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <div className="relative w-full overflow-hidden bg-[#231F20]">
      {/* =========================================================
          1. HERO SECTION (960px desktop height)
         ========================================================= */}
      <section
        ref={heroRef}
        id="home"
        className="relative flex min-h-[960px] w-full items-center justify-center isolate pb-16 pt-[120px] lg:pt-[96px]"
      >
        {/* Background Layer (bg) */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {/* Base Primary Black */}
          <div className="absolute inset-0 bg-[#231F20]" />

          {/* Dotted Globe Vector (public/hero/globe.svg: 1260x753) */}
          <div className="absolute left-1/2 -translate-x-[calc(50%+5px)] top-[207px] w-[900px] sm:w-[1100px] lg:w-[1260px] max-w-none pointer-events-none">
            <Image
              src="/hero/globe.svg"
              alt=""
              width={1260}
              height={753}
              unoptimized
              className="w-full h-auto"
            />
          </div>

          {/* Glowing Orange Arch Ring (Ellipse 1113) */}
          <div
            className="absolute w-[900px] h-[900px] lg:w-[1440px] lg:h-[1440px] rounded-full left-1/2 -translate-x-1/2 top-[160px] lg:top-[127px] opacity-60"
            style={{
              background:
                "linear-gradient(180deg, #231F20 0%, rgba(35, 31, 32, 0) 40%)",
              boxShadow: "0px 0px 80px 16px #FF8A3D",
            }}
          />

          {/* 9 Frosted Vertical Glass Pillars (Rectangles 34624819..34624834) */}
          <div className="hidden md:flex justify-between max-w-[1404px] mx-auto h-full px-4">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div
                key={idx}
                className="w-[84px] h-full opacity-65 backdrop-blur-[5px]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 0, 0, 0.1) 0%, rgba(102, 102, 102, 0.02) 100%)",
                }}
              />
            ))}
          </div>

          {/* Bottom Fade Gradient (Gradient 6) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(35, 31, 32, 0) 43.65%, #231F20 90.47%)",
            }}
          />
        </div>

        {/* Hero Foreground Container (max-w-1400px) */}
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-12 px-5 sm:px-8 lg:flex-row lg:gap-4 xl:px-0"
        >
          {/* Left Column: Hero Content (654px) */}
          <motion.div
            className="w-full lg:w-[654px] flex flex-col items-start gap-[36px] lg:gap-[48px]"
          >
            {/* Title + Subtext */}
            <div className="flex flex-col items-start gap-[16px]">
              {/* Pill Tag */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-[16px] py-[6px]"
              >
                <span className="font-sans font-semibold text-[12px] leading-[16px] tracking-[0.15em] text-[#FF8A3D] uppercase">
                  World&apos;s #1 SMM PANEL
                </span>
              </motion.div>

              {/* Hero Display Headline (Poetsen One 48px) */}
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display font-normal text-[36px] leading-[120%] text-[#F7F2F2] sm:text-[44px] lg:text-[48px]"
                >
                  World&apos;s Best and Cheapest SMM Panel Services Provider
                </motion.h1>
              </div>

              {/* Subtext */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-w-[577px] flex-col gap-[8px]"
              >
                <p className="font-sans font-medium text-[15px] sm:text-[16px] leading-[160%] text-[#D2D2D2]">
                  4,562+ services across 12 platforms. 2.4M+ orders delivered.
                  Starting at $0.01/1K. Orders begin in 1 minute.
                </p>
                <p className="font-sans font-medium text-[15px] sm:text-[16px] leading-[160%] text-[#D2D2D2]">
                  Special Offer: Deposit $100 and get a{" "}
                  <span className="text-[#FF8A3D] font-semibold">5% Bonus</span>{" "}
                  instantly.
                </p>
              </motion.div>
            </div>

            {/* Interactive CTA Buttons OR Expandable Inline Sign-In Form from Figma */}
            <motion.div
              id="signup"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <div className="flex flex-wrap items-center gap-[12px]">
                <motion.button
                  whileHover={{ scale: 1.025, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                  type="button"
                  aria-expanded={showSignInForm}
                  aria-controls="sign-in-form"
                  onClick={() => setShowSignInForm((prev) => !prev)}
                  className="btn-orange-glow h-[56px] px-[24px] min-w-[206px] rounded-[12px] flex items-center justify-center gap-[8px] cursor-pointer"
                >
                  <Lock className="w-4 h-4 text-[#F7F2F2] stroke-[1.75]" />
                  <span className="font-sans font-semibold text-[16px] leading-[150%] text-[#F7F2F2]">
                    {showSignInForm ? "Close Sign In" : "Sign In"}
                  </span>
                </motion.button>

                <motion.a
                  whileHover={{ scale: 1.025, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                  href="#signup"
                  className="h-[56px] px-[24px] min-w-[200px] rounded-[12px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-[#8F542E] flex items-center justify-center transition-colors"
                >
                  <span className="font-sans font-semibold text-[16px] leading-[150%] text-[#F7F2F2]">
                    Create An Account
                  </span>
                </motion.a>
              </div>

              {/* Hidden Figma Sign-In Drawer (Reveals smoothly on click) */}
              <AnimatePresence>
                {showSignInForm && (
                  <motion.form
                    id="sign-in-form"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    onSubmit={(e) => e.preventDefault()}
                    className="overflow-hidden max-w-[572px]"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
                      <label className="h-[56px] px-[20px] rounded-[12px] bg-[#231F20] border border-[#8F542E] flex items-center gap-[10px] focus-within:border-[#FF8A3D]">
                        <User className="w-5 h-5 text-[#FF8A3D] shrink-0" />
                        <input
                          type="text"
                          placeholder="Username"
                          className="w-full bg-transparent text-[16px] text-[#F7F2F2] placeholder-[#D2D2D2]/70 focus:outline-none"
                        />
                      </label>

                      <label className="h-[56px] px-[20px] rounded-[12px] bg-[#231F20] border border-[#8F542E] flex items-center gap-[10px] focus-within:border-[#FF8A3D]">
                        <KeyRound className="w-5 h-5 text-[#FF8A3D] shrink-0" />
                        <input
                          type="password"
                          placeholder="Password"
                          className="w-full bg-transparent text-[16px] text-[#F7F2F2] placeholder-[#D2D2D2]/70 focus:outline-none"
                        />
                      </label>

                      <button
                        type="button"
                        className="h-[56px] px-[20px] rounded-[12px] bg-[#231F20] border border-[#8F542E] hover:border-[#FF8A3D] flex items-center justify-center gap-[12px] transition-colors cursor-pointer"
                      >
                        <span className="w-6 h-6 rounded-full bg-white text-[#231F20] font-bold text-sm flex items-center justify-center">
                          G
                        </span>
                        <span className="font-sans font-medium text-[15px] text-[#D2D2D2]">
                          Sign in with Google
                        </span>
                      </button>

                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.025, y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 400, damping: 24 }}
                        className="btn-orange-glow h-[56px] px-[24px] rounded-[12px] font-sans font-semibold text-[16px] text-[#F7F2F2] cursor-pointer"
                      >
                        Login Now
                      </motion.button>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[14px]">
                      <p className="text-[#D2D2D2]">
                        Don&apos;t have an account?{" "}
                        <a
                          href="#signup"
                          className="font-bold text-[#FF8A3D] underline"
                        >
                          Sign up
                        </a>
                      </p>
                      <a
                        href="#forgot"
                        className="font-medium text-[#FF8A3D] underline"
                      >
                        Forgot password?
                      </a>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* Right Column: Hero Visual Composition (730px x 754px) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: "easeOut" }}
            style={{ y: heroVisualY }}
            className="relative w-full max-w-[730px] h-[520px] sm:h-[660px] lg:h-[754px] max-h-[754px] flex items-center justify-center"
          >
            {/* Glowing Orange Sphere Backdrop (Ellipse 2: 511x511px at left:167px, top:200px) */}
            <div
              className="absolute w-[300px] h-[300px] sm:w-[440px] sm:h-[440px] lg:w-[511px] lg:h-[511px] rounded-full top-[110px] lg:top-[200px] lg:left-[167px] z-0"
              style={{
                background:
                  "linear-gradient(140.14deg, #EF4B07 15.05%, #C63508 114.99%)",
                boxShadow: "0px 0px 79px rgba(229, 74, 20, 0.8)",
              }}
            />

            {/* Floating Tilted Whiteboard Card (Behind left of character: z-10) */}
            <motion.div
              animate={{ y: [0, 8, 0], rotate: [0, 2.38, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 top-[265px] sm:top-[320px] lg:left-0 lg:top-[399px] w-[165px] sm:w-[240px] lg:w-[324px] z-10 pointer-events-none"
            >
              <Image
                src="/hero/white_board.svg"
                alt="Campaign board"
                width={324}
                height={249}
                unoptimized
                className="w-full h-auto object-contain"
              />
            </motion.div>

            {/* Main Character Cutout (In front of whiteboard: z-20) */}
            <div className="relative lg:absolute lg:left-[182px] lg:top-0 z-20 w-[300px] sm:w-[420px] lg:w-[510px] -mt-6 lg:mt-0 pointer-events-none flex items-center justify-center">
              <Image
                src="/hero/character.svg"
                alt="Inforisen SMM Creator"
                width={510}
                height={601}
                preload
                unoptimized
                className="w-full h-auto object-contain"
              />
            </div>

            {/* 3D Bar Graph Layer (Over character on right hand: z-30) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-0 sm:right-4 lg:right-auto lg:left-[292px] top-[155px] sm:top-[185px] lg:top-[211px] w-[225px] sm:w-[340px] lg:w-[438px] z-30 pointer-events-none"
            >
              <Image
                src="/hero/bar_graph.svg"
                alt="Growth analytics"
                width={438}
                height={503}
                unoptimized
                className="w-full h-auto object-contain"
              />
            </motion.div>

            {/* Floating Inforisen Glass Pill (smmfollowom / Frame 1) */}
            <div className="absolute bottom-[105px] sm:bottom-[115px] lg:bottom-auto lg:left-[274px] lg:top-[578px] lg:w-[319px] z-40">
              <div className="absolute inset-0 bg-[#FF8A3D] opacity-20 blur-[10px] rounded-[20px]" />
              <div className="relative px-[28px] py-[14px] sm:py-[20px] rounded-[20px] bg-white/[0.04] backdrop-blur-md border border-white/[0.08] flex items-center justify-center">
                <span className="font-logo font-bold text-[22px] sm:text-[28px] leading-none tracking-[0.02em] text-[#F7F2F2]">
                  Inforisen
                </span>
              </div>
            </div>

            <HeroPlatformMarquee
              platforms={SOCIAL_ICONS}
              className="lg:bottom-auto lg:left-[152px] lg:top-[626px]"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* =========================================================
          2. #1 GLOBAL GROWTH PLATFORM™ BAND
         ========================================================= */}
      <section className="relative w-full min-h-[395px] py-16 lg:py-[80px] flex items-center justify-center bg-[#000000] isolate">
        {/* Decorative Scattered Sparkles (star layer) */}
        <div className="pointer-events-none absolute inset-0 max-w-[1667px] mx-auto opacity-50 overflow-hidden">
          <Sparkles className="absolute left-[14%] top-[28%] w-4 h-4 text-[#FF8A3D]" />
          <Sparkles className="absolute left-[7%] bottom-[12%] w-5 h-5 text-[#FF8A3D]" />
          <Sparkles className="absolute left-[29%] bottom-[16%] w-12 h-12 text-[#FF8A3D]" />
          <Sparkles className="absolute left-[44%] top-[55%] w-7 h-7 text-[#FF8A3D]" />
          <Sparkles className="absolute right-[32%] bottom-[22%] w-7 h-7 text-[#FF8A3D]" />
          <Sparkles className="absolute right-[15%] top-[50%] w-4 h-4 text-[#FF8A3D]" />
        </div>

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 2xl:px-0 flex flex-col lg:flex-row items-start lg:items-center justify-center lg:justify-between gap-10 lg:gap-16 xl:gap-[231px]">
          {/* Left Column (585px) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:max-w-[585px] flex flex-col items-start gap-[16px]"
          >
            <div className="inline-flex items-center px-[16px] py-[6px] rounded-[8px] bg-[#231F20] border border-[#8F542E]">
              <span className="font-sans font-semibold text-[12px] leading-[16px] tracking-[0.15em] text-[#FF8A3D]">
                Global Leader in SMM
              </span>
            </div>

            <div className="flex flex-col gap-[8px]">
              <h2 className="font-mono font-semibold text-[28px] sm:text-[36px] leading-[133%] tracking-[-0.04em] text-[#FF8A3D]">
                #1 Global Growth Platform™
              </h2>
              <p className="font-mono font-medium text-[24px] sm:text-[32px] leading-[140%] tracking-[-0.04em] text-[#F7F2F2]">
                Join us today, and let&apos;s take your social media expertise to
                the next level!
              </p>
            </div>
          </motion.div>

          {/* Right Column (584px) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="w-full lg:max-w-[584px] flex flex-col items-start gap-[24px]"
          >
            <p className="font-sans font-medium text-[16px] leading-[150%] text-[#D2D2D2]">
              We started as a wholesale SMM panel built for resellers. We grew
              into a platform trusted by creators, agencies, and brands across
              20+ countries, with one dashboard, fast delivery, and pricing
              that actually leaves room for profit.
            </p>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              href="#footer"
              className="btn-orange-glow h-[56px] px-[28px] rounded-[12px] inline-flex items-center justify-center gap-[8px]"
            >
              <span className="font-sans font-semibold text-[16px] leading-[150%] text-[#F7F2F2]">
                Get In Touch
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#F7F2F2] stroke-[2]" />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          3. COUNTER STATS SECTION (4 + 2 Staggered Cards)
         ========================================================= */}
      <section className="relative w-full pt-8 pb-20 lg:pb-[60px] bg-[#000000] isolate">
        {/* Star 3 (Left) & Star 2 (Right) Ambient Orange Side Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[380px] lg:left-[calc(50%-335.925px-864.74px)] top-[0.15px] w-[671.85px] h-[723.09px] opacity-50 blur-[50px]"
          style={{
            transform: "matrix(0, -1, -1, 0, 0, 0)",
          }}
        >
          <svg
            viewBox="0 0 672 723"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M336 0C368 245 480 510 672 723H0C192 510 304 245 336 0Z"
              fill="#FF8A3D"
            />
          </svg>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[380px] lg:right-auto lg:left-[calc(50%-335.925px+812.93px)] top-[0.15px] w-[671.85px] h-[723.09px] opacity-50 blur-[50px]"
          style={{
            transform: "rotate(-90deg)",
          }}
        >
          <svg
            viewBox="0 0 672 723"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
          >
            <path
              d="M336 0C368 245 480 510 672 723H0C192 510 304 245 336 0Z"
              fill="#FF8A3D"
            />
          </svg>
        </div>

        <div className="relative z-10 w-full max-w-[1401px] mx-auto px-5 sm:px-8 xl:px-0 flex flex-col items-center gap-[60px]">
          {/* Cards Container */}
          <div className="w-full flex flex-col items-center gap-[31px]">
            {/* Row 1: 4 Cards */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[31px]">
              {STATS_ROW_1.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    whileHover={{ y: -6 }}
                    className={`${
                      stat.flipped
                        ? "stat-card-surface-flipped"
                        : "stat-card-surface"
                    } h-[186px] rounded-[12px] flex flex-col items-center justify-center p-6 text-center transition-transform`}
                  >
                    <Icon className="w-[46px] h-[46px] text-[#FF8A3D] mb-[18px] stroke-[1.75]" />
                    <span className="font-sans font-medium text-[14px] leading-[18px] text-[#D2D2D2] capitalize mb-[4px]">
                      {stat.label}
                    </span>
                    <span className="font-sans font-semibold text-[28px] leading-[36px] text-[#FF8A3D]">
                      <AnimatedCounter value={stat.value} />
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Row 2: 2 Centered Cards (685px total width on desktop) */}
            <div className="w-full max-w-[685px] grid grid-cols-1 sm:grid-cols-2 gap-[31px]">
              {STATS_ROW_2.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.3 + idx * 0.08 }}
                    whileHover={{ y: -6 }}
                    className={`${
                      stat.flipped
                        ? "stat-card-surface-flipped"
                        : "stat-card-surface"
                    } h-[186px] rounded-[12px] flex flex-col items-center justify-center p-6 text-center transition-transform`}
                  >
                    <Icon className="w-[46px] h-[46px] text-[#FF8A3D] mb-[18px] stroke-[1.75]" />
                    <span className="font-sans font-medium text-[14px] leading-[18px] text-[#D2D2D2] capitalize mb-[4px]">
                      {stat.label}
                    </span>
                    <span className="font-sans font-semibold text-[28px] leading-[36px] text-[#FF8A3D]">
                      <AnimatedCounter value={stat.value} />
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Bottom CTA Button (280px x 56px) */}
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
            href="#services"
            className="btn-orange-glow w-full max-w-[280px] h-[56px] px-[24px] rounded-[12px] inline-flex items-center justify-center gap-[8px]"
          >
            <span className="font-sans font-semibold text-[16px] leading-[150%] text-[#F7F2F2]">
              Starting Prices
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#F7F2F2] stroke-[2]" />
          </motion.a>
        </div>
      </section>
    </div>
  );
}