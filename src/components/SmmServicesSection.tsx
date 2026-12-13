"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface PlatformItem {
  id: string;
  name: string;
  icon: string;
  description: string;
}

const ROW_1_PLATFORMS: PlatformItem[] = [
  {
    id: "Facebook",
    name: "Facebook",
    icon: "/smm/facebook.svg",
    description:
      "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
  },
  {
    id: "Instagram",
    name: "Instagram",
    icon: "/smm/instagram.svg",
    description:
      "Accelerate your Instagram presence with targeted followers, reels views, story engagement, and high-retention likes. Built for creators, brands, and agencies seeking steady organic-style momentum without compromising account safety.",
  },
  {
    id: "YouTube",
    name: "YouTube",
    icon: "/smm/youtube.svg",
    description:
      "Grow your YouTube channel faster with high-retention watch hours, targeted video views, subscribers, and genuine engagement signals designed to help your content rank and qualify for monetization.",
  },
  {
    id: "LinkedIn",
    name: "LinkedIn",
    icon: "/smm/linkedin.svg",
    description:
      "Strengthen your B2B authority and brand credibility on LinkedIn with professional profile followers, post reactions, and targeted company page growth tailored for founders, agencies, and thought leaders.",
  },
  {
    id: "X (Twitter)",
    name: "X (Twitter)",
    icon: "/smm/x.svg",
    description:
      "Amplify your voice on X with instant post impressions, reposts, bookmarks, and active follower growth. Ideal for Web3 communities, news outlets, and brands driving real-time conversations.",
  },
  {
    id: "TikTok",
    name: "TikTok",
    icon: "/smm/tiktok.svg",
    description:
      "Trigger the TikTok For You algorithm with fast, high-retention video views, likes, shares, and follower packages engineered to turn short-form clips into viral brand discovery.",
  },
];

const ROW_2_PLATFORMS: PlatformItem[] = [
  {
    id: "Telegram",
    name: "Telegram",
    icon: "/smm/telegram.svg",
    description:
      "Scale your Telegram channels and community groups effortlessly with instant member additions, post views, and reactions that build immediate social proof for launches and broadcasts.",
  },
  {
    id: "Spotify",
    name: "Spotify",
    icon: "/smm/spotify.svg",
    description:
      "Boost your music discovery on Spotify with geo-targeted streams, monthly listeners, playlist followers, and track saves—helping independent artists and labels gain algorithmic traction.",
  },
  {
    id: "Sound Cloud",
    name: "Sound Cloud",
    icon: "/smm/soundcloud.svg",
    description:
      "Give your SoundCloud tracks the initial push they deserve with fast plays, reposts, likes, and artist followers to stand out in competitive audio feeds.",
  },
  {
    id: "Threads",
    name: "Threads",
    icon: "/smm/threads.svg",
    description:
      "Establish early authority on Threads with targeted followers, post likes, and conversation boosts that carry your brand voice across Meta's fast-growing text network.",
  },
  {
    id: "Discord",
    name: "Discord",
    icon: "/smm/discord.svg",
    description:
      "Populate and energize your Discord server with reliable online and offline members, server boosts, and community engagement tailored for gaming, SaaS, and creator hubs.",
  },
  {
    id: "Traffic",
    name: "Traffic",
    icon: "/smm/traffic.svg",
    description:
      "Drive targeted worldwide or geo-specific website traffic from social, search, and direct referrers to improve analytics signals, landing page testing, and campaign visibility.",
  },
  {
    id: "Shopee",
    name: "Shopee",
    icon: "/smm/shopee.svg",
    description:
      "Increase store trust and product visibility on Shopee with targeted shop followers, product likes, and engagement signals that help convert marketplace browsers into buyers.",
  },
];

const ALL_PLATFORMS = [...ROW_1_PLATFORMS, ...ROW_2_PLATFORMS];

function FourPointStar({
  size,
  className,
}: {
  size: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function SmmServicesSection() {
  const [activeTab, setActiveTab] = useState<string>("Facebook");

  const currentPlatform =
    ALL_PLATFORMS.find((p) => p.id === activeTab) ?? ROW_1_PLATFORMS[0];

  const renderTabButton = (platform: PlatformItem) => {
    const isActive = activeTab === platform.id;
    return (
      <motion.button
        key={platform.id}
        type="button"
        onClick={() => setActiveTab(platform.id)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        aria-pressed={isActive}
        className="relative isolate flex h-[56px] w-full cursor-pointer items-center justify-center gap-[8px] overflow-hidden rounded-[12px] border border-white/[0.06] bg-white/[0.04] px-[16px] py-[12px] transition-all hover:border-[#8F542E]/60 hover:bg-white/[0.08] xl:px-[20px]"
      >
        {isActive && (
          <motion.span
            layoutId="active-service-tab"
            aria-hidden="true"
            className="absolute inset-0 rounded-[12px] bg-[linear-gradient(180deg,#FF8A3D_0%,#FE6511_100%)] shadow-[inset_0_1px_16px_2px_#FFEDDB,inset_0_1px_4px_2px_#FFEDDB]"
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          />
        )}
        <Image
          src={platform.icon}
          alt={platform.name}
          width={24}
          height={24}
          unoptimized
          className="relative z-10 h-6 w-6 shrink-0 object-contain"
        />
        <span className="relative z-10 whitespace-nowrap font-sans text-[15px] font-semibold leading-[150%] text-[#F7F2F2] xl:text-[16px]">
          {platform.name}
        </span>
      </motion.button>
    );
  };

  return (
    <section
      id="services"
      className="relative w-full bg-[#0D0D0D] overflow-hidden py-16 lg:py-[80px] isolate"
    >
      {/* Top Glowing Divider (Div top) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] z-20"
        style={{
          background:
            "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, #FF7700 50%, rgba(0, 0, 0, 0) 100%)",
          filter: "drop-shadow(0px 4px 16px #C8A15D)",
        }}
      />

      {/* Bottom Glowing Divider (Div bottom) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] z-20"
        style={{
          background:
            "linear-gradient(90deg, rgba(0, 0, 0, 0) 0%, #FF7700 50%, rgba(0, 0, 0, 0) 100%)",
          filter: "drop-shadow(0px 4px 16px #C8A15D)",
        }}
      />

      {/* Subtle Background Texture Layer (opacity-20) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(255, 138, 61, 0.25) 0%, transparent 55%), radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 28px 28px",
        }}
      />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 2xl:px-0 flex flex-col items-center gap-10 lg:gap-[48px]">
        {/* Section Header (Text block, centered, max-w-[885px]) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-[885px] mx-auto flex flex-col items-center text-center gap-[16px]"
        >
          {/* Decorative 5-Star Cluster (sparkling: 10px, 20px, 30px, 20px, 10px) */}
          <div className="flex items-center justify-center gap-3 mb-1">
            <FourPointStar size={10} className="text-[#D2D2D2]" />
            <FourPointStar size={20} className="text-[#D2D2D2]" />
            <FourPointStar size={30} className="text-[#FF8A3D]" />
            <FourPointStar size={20} className="text-[#D2D2D2]" />
            <FourPointStar size={10} className="text-[#D2D2D2]" />
          </div>

          {/* Pill Tag */}
          <div className="inline-flex items-center px-[16px] py-[6px] rounded-[8px] bg-[#231F20] border border-[#8F542E]">
            <span className="font-sans font-semibold text-[12px] leading-[16px] tracking-[0.15em] text-[#FF8A3D]">
              SMM Panel Services
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-mono font-medium text-[24px] sm:text-[28px] leading-[140%] tracking-[-0.04em] text-[#F7F2F2]">
            Our Affordable SMM Panel Services for Your Brand Success
          </h2>

          {/* Supporting Paragraph */}
          <p className="max-w-[800px] font-sans font-medium text-[14px] leading-[150%] text-[#D2D2D2]">
            Explore our complete suite of high-retention social media marketing
            services across 13 major platforms—engineered for instant delivery,
            scalable reseller margins, and authentic brand growth.
          </p>
        </motion.div>

        {/* Interactive 2-Row Platform Tabs (13 Platforms Total) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="w-full flex flex-col gap-[16px]"
        >
          {/* Row 1: 6 Tabs */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[16px]">
            {ROW_1_PLATFORMS.map(renderTabButton)}
          </div>

          {/* Row 2: 7 Tabs */}
          <div className="w-full grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-[16px]">
            {ROW_2_PLATFORMS.map(renderTabButton)}
          </div>
        </motion.div>

        {/* Main Feature Showcase Card (img container, min-h-[499px], rounded-[20px]) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -3 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full min-h-[499px] rounded-[20px] bg-white/[0.02] border border-white/[0.07] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12"
        >
          {/* Left Column: Layered 3D Showcase Artwork (~580px) */}
          <div className="relative w-full max-w-[580px] h-[340px] sm:h-[420px] lg:h-[440px] shrink-0 flex items-center justify-center">
            {/* Orange Gradient Backdrop Card */}
            <div
              className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 w-[82%] sm:w-[420px] h-[220px] sm:h-[280px] rounded-[12px] z-0 shadow-2xl"
              style={{
                background:
                  "linear-gradient(90deg, #EF4B07 0%, #FF8A3D 66.54%, #7E2610 131.82%)",
              }}
            />

            {/* Floating Heart (Top-Left) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-2 sm:left-6 top-2 sm:top-4 w-[125px] sm:w-[190px] lg:w-[220px] z-20 pointer-events-none"
            >
              <Image
                src="/smm/heart.svg"
                alt="Social engagement"
                width={247}
                height={247}
                unoptimized
                className="w-full h-auto object-contain"
              />
            </motion.div>

            {/* Main 3D Character with Laptop (Center) */}
            <div className="relative z-10 w-[210px] sm:w-[290px] lg:w-[325px] pointer-events-none flex items-center justify-center">
              <Image
                src="/smm/character.svg"
                alt="SMM Panel Specialist"
                width={325}
                height={467}
                unoptimized
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Rocket (Bottom-Left) */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-0 sm:right-6 bottom-2 sm:bottom-4 w-[95px] sm:w-[135px] lg:w-[161px] z-30 pointer-events-none"
            >
              <Image
                src="/smm/rocket.svg"
                alt="Fast delivery boost"
                width={161}
                height={203}
                unoptimized
                className="w-full h-auto object-contain"
              />
            </motion.div>

            {/* Target Arrow (Bottom-Right) */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-2 sm:left-6 bottom-0 sm:bottom-2 w-[140px] sm:w-[200px] lg:w-[235px] z-20 pointer-events-none"
            >
              <Image
                src="/smm/arrow.svg"
                alt="Targeted reach"
                width={260}
                height={226}
                unoptimized
                className="w-full h-auto object-contain"
              />
            </motion.div>

            {/* Platform 3D Badge (Top-Right): facebook_big.svg for Facebook, glass medallion for other tabs */}
            <AnimatePresence mode="popLayout">
              <motion.div
                key={currentPlatform.id}
                initial={{ opacity: 0, scale: 0.94, rotateX: 12, y: 32 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1000 }}
                className="absolute right-4 sm:right-8 top-2 sm:top-4 z-30 pointer-events-none"
              >
                {currentPlatform.id === "Facebook" ? (
                  <div className="w-[105px] sm:w-[155px] lg:w-[185px]">
                    <Image
                      src="/smm/facebook_big.svg"
                      alt="Facebook"
                      width={199}
                      height={202}
                      unoptimized
                      className="w-full h-auto object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-[96px] h-[96px] sm:w-[132px] sm:h-[132px] rounded-[24px] bg-[#231F20]/80 backdrop-blur-md border border-[#8F542E] shadow-[0_0_40px_rgba(255,138,61,0.35)] flex items-center justify-center p-5">
                    <Image
                      src={currentPlatform.icon}
                      alt={currentPlatform.name}
                      width={64}
                      height={64}
                      unoptimized
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Platform Details (max-w-[600px], gap-[32px]) */}
          <div className="w-full max-w-[600px] flex flex-col items-start">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={currentPlatform.id}
                initial={{ opacity: 0, rotateX: 12, y: 32 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1000 }}
                className="w-full flex flex-col items-start gap-[32px]"
              >
                <div className="flex flex-col items-start gap-[16px]">
                  <h3 className="font-sans font-semibold text-[22px] sm:text-[24px] leading-[150%] text-[#FF8A3D]">
                    Best SMM Panel for {currentPlatform.name}
                  </h3>
                  <p className="font-sans font-medium text-[15px] sm:text-[16px] leading-[150%] text-[#D2D2D2]">
                    {currentPlatform.description}
                  </p>
                </div>

                <motion.a
                  whileHover={{ scale: 1.025, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 24 }}
                  href="#services"
                  className="btn-orange-glow h-[56px] px-[28px] rounded-[12px] inline-flex items-center justify-center gap-[8px]"
                >
                  <span className="font-sans font-semibold text-[16px] leading-[150%] text-[#F7F2F2]">
                    Our {currentPlatform.name} Service
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#F7F2F2] stroke-[2]" />
                </motion.a>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Bottom Section CTA Button */}
        <motion.a
          whileHover={{ scale: 1.025, y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 24 }}
          href="#services"
          className="btn-orange-glow min-w-[298px] h-[56px] px-[28px] rounded-[12px] inline-flex items-center justify-center gap-[8px]"
        >
          <span className="font-sans font-semibold text-[16px] leading-[150%] text-[#F7F2F2]">
            View More Services &amp; Prices
          </span>
          <ArrowUpRight className="w-4 h-4 text-[#F7F2F2] stroke-[2]" />
        </motion.a>
      </div>
    </section>
  );
}
