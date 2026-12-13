"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import MotionCTA from "@/components/MotionCTA";

const audiences = [
  {
    title: "Digital Marketing Agencies",
    description:
      "Running campaigns for multiple clients means bulk orders every day. One unreliable SMM panel provider can delay campaigns and damage your reputation. Inforisen gives agencies API integration, wholesale pricing, and a single place to manage orders: more volume, less friction, better margins.",
  },
  {
    title: "E-commerce & Local Businesses",
    description:
      "Build visibility for your products, promotions, and local business pages with campaign services managed from one dashboard.",
  },
  {
    title: "Influencers & Content Creators",
    description:
      "Support your content strategy across social platforms and spend less time managing orders, so you can focus on creating.",
  },
  {
    title: "Musicians & Artists",
    description:
      "Promote your releases and connect your music campaigns with social engagement services from one convenient place.",
  },
  {
    title: "Startups & New Entrepreneurs",
    description:
      "Build early awareness for your brand with flexible services that fit your goals as your business gets started.",
  },
  {
    title: "Non-Profits & Event Organisers",
    description:
      "Help more people discover your cause, fundraiser, or event with social campaigns tailored to your message.",
  },
];

function FourPointStar({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0 14.8 9.2 24 12l-9.2 2.8L12 24l-2.8-9.2L0 12l9.2-2.8L12 0Z" />
    </svg>
  );
}

export default function MarketingSection() {
  const [activeAudience, setActiveAudience] = useState(0);

  return (
    <section
      id="marketing"
      aria-labelledby="marketing-heading"
      className="relative isolate min-h-[932px] w-full overflow-hidden bg-black px-5 py-20 sm:px-8"
    >
      <Image
        src="/advantages/marketing.svg"
        alt=""
        aria-hidden="true"
        width={1920}
        height={932}
        unoptimized
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[932px] w-[1920px] max-w-none -translate-x-1/2 opacity-[0.12]"
      />

      <div className="relative z-10 mx-auto grid min-h-[772px] w-full max-w-[1400px] grid-cols-1 items-center gap-12 xl:grid-cols-[minmax(0,1fr)_685px] xl:gap-[115px]">
        <div className="flex max-w-[600px] flex-col items-start gap-8 xl:mt-[93px] xl:self-start">
          <header className="flex flex-col items-start gap-2">
            <div
              aria-hidden="true"
              className="flex items-center justify-center gap-[2px] text-[#D2D2D2]"
            >
              <FourPointStar size={10} />
              <FourPointStar size={20} />
              <FourPointStar size={30} />
              <FourPointStar size={20} />
              <FourPointStar size={10} />
            </div>
            <span className="inline-flex h-7 items-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 font-sans text-[12px] font-semibold leading-4 tracking-[0.15em] text-[#FF8A3D]">
              Who can benefit
            </span>
            <div className="flex flex-col items-start gap-4">
              <h2
                id="marketing-heading"
                className="font-mono text-[30px] font-medium leading-[140%] tracking-[-0.04em] text-[#FF8A3D] sm:text-[40px]"
              >
                Who Can Benefit
                <span className="block text-[#F7F2F2]">
                  From Our SMM Services?
                </span>
              </h2>
              <p className="max-w-[600px] font-sans text-sm font-medium leading-[150%] text-[#D2D2D2] sm:text-base">
                From solo creators to large agencies, our panel serves anyone
                who needs faster, more reliable social media growth at a price
                that makes sense for their budget.
              </p>
            </div>
          </header>

          <MotionCTA
            href="#signup"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-xl px-7 font-sans text-base font-semibold leading-[150%] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
          >
            Don&apos;t Wait
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </MotionCTA>
        </div>

        <div
          role="group"
          aria-label="Who can benefit from our services"
          className="flex w-full flex-col"
        >
          {audiences.map((audience, index) => {
            const isActive = activeAudience === index;

            return (
              <motion.article
                key={audience.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -2 }}
                className={
                  isActive
                    ? "rounded-[20px] bg-[linear-gradient(180deg,#FF8A3D_0%,#FE6511_100%)] p-6 shadow-[0_24px_32px_rgba(255,138,61,0.2)] sm:p-8"
                    : "border-b border-[#8F542E] py-6"
                }
              >
                <motion.button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActiveAudience(isActive ? -1 : index)}
                  whileTap={{ scale: 0.99 }}
                  className={`flex w-full items-center justify-between gap-5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D] ${
                    isActive ? "text-[#F7F2F2]" : "text-[#D2D2D2]"
                  }`}
                >
                  <span
                    className={
                      isActive
                        ? "font-sans text-lg font-semibold leading-[150%] sm:text-xl"
                        : "font-sans text-base font-semibold leading-[150%] sm:text-lg"
                    }
                  >
                    {audience.title}
                  </span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: isActive ? 0 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 22 }}
                    className={`flex size-7 shrink-0 items-center justify-center rounded-lg ${
                      isActive
                        ? "bg-[#F7F2F2] text-[#FF8A3D]"
                        : "bg-[#FF8A3D] text-[#F7F2F2]"
                    }`}
                  >
                    {isActive ? (
                      <Minus className="size-4" />
                    ) : (
                      <Plus className="size-4" />
                    )}
                  </motion.span>
                </motion.button>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.p
                      key="audience-description"
                      initial={{ opacity: 0, y: 8, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={{ opacity: 0, y: -4, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-4 max-w-[590px] overflow-hidden font-sans text-sm font-medium leading-[150%] text-[#F7F2F2]"
                    >
                      {audience.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
