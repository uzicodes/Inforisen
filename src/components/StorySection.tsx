import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import MotionCTA from "@/components/MotionCTA";

export default function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="relative isolate min-h-[705px] w-full overflow-hidden bg-black"
    >
      <Image
        src="/payment/rectangle_bg.svg"
        alt=""
        aria-hidden="true"
        width={1920}
        height={705}
        unoptimized
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[705px] w-[1920px] max-w-none -translate-x-1/2"
      />

      <div className="relative z-10 mx-auto grid min-h-[705px] w-full max-w-[1400px] grid-cols-1 items-center gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_580px] lg:px-0 lg:py-0">
        <div className="flex max-w-[620px] flex-col items-start gap-8">
          <div className="flex flex-col items-start gap-4">
            <span className="inline-flex h-7 items-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 font-sans text-[12px] font-semibold leading-4 tracking-[0.15em] text-[#FF8A3D]">
              Our Story
            </span>

            <h2
              id="story-heading"
              className="font-mono text-[30px] font-medium leading-[140%] tracking-[-0.04em] text-[#F7F2F2] sm:text-[40px]"
            >
              We Make Social Growth
              <span className="block text-[#FF8A3D]">
                Simple, Fast, and Reliable
              </span>
            </h2>

            <p className="max-w-[590px] font-sans text-[15px] font-medium leading-[170%] text-[#D2D2D2] sm:text-base">
              Inforisen is built to help creators, brands, and agencies turn
              social media momentum into measurable growth. From one campaign
              to thousands of orders, our SMM panel gives you the tools,
              payment flexibility, and support to grow with confidence.
            </p>
          </div>

          <MotionCTA
            href="#signup"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-xl px-7 font-sans text-base font-semibold leading-[150%] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
          >
            Create An Account
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </MotionCTA>
        </div>

        <div className="relative flex min-h-[350px] items-center justify-center lg:min-h-[580px]">
          <div
            aria-hidden="true"
            className="absolute h-[420px] w-[420px] rounded-full bg-[#FF8A3D]/[0.08] blur-[90px]"
          />
          <Image
            src="/payment/bitcoin.svg"
            alt="Bitcoin payment"
            width={600}
            height={580}
            unoptimized
            className="relative z-10 h-auto w-[min(580px,100%)] object-contain"
          />
        </div>
      </div>
    </section>
  );
}
