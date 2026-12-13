import Image from "next/image";
import { LockKeyhole } from "lucide-react";
import AmbientGlow from "@/components/AmbientGlow";
import MotionCTA from "@/components/MotionCTA";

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

export default function AffiliateSection() {
  return (
    <section
      id="affiliate-child-panel"
      aria-labelledby="affiliate-heading"
      className="relative isolate min-h-[674px] w-full overflow-hidden bg-black px-5 py-16 sm:px-8 xl:py-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <AmbientGlow
          className="absolute left-[12%] top-[15%] h-[70%] w-[76%] rounded-full blur-[90px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(255,138,61,0.2), rgba(254,101,17,0.08) 48%, transparent 76%)",
          }}
        />
        <div className="absolute left-[calc(50%-42.535px-627.46px)] top-[-360px] h-[843px] w-[85px] rotate-[25.32deg] bg-[linear-gradient(90deg,rgba(255,138,61,0.2)_0%,rgba(255,138,61,0)_100%)] blur-[40px]" />
        <div className="absolute left-[calc(50%-42.535px-627.46px)] top-[-156px] h-[843px] w-[85px] rotate-[25.32deg] bg-[linear-gradient(90deg,rgba(255,138,61,0.2)_0%,rgba(255,138,61,0)_100%)] blur-[40px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center justify-between gap-12 py-8 xl:min-h-[674px] xl:flex-row xl:py-0">
        <div className="flex w-full max-w-[520px] flex-col items-start gap-8">
          <div className="flex w-full flex-col items-start gap-2">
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
              Affiliate &amp; Child Panel
            </span>

            <div className="flex w-full flex-col items-start gap-4">
              <h2
                id="affiliate-heading"
                className="font-mono text-[24px] font-medium leading-[140%] tracking-[-0.04em] text-[#F7F2F2] sm:text-[28px]"
              >
                Want to Earn Money with Affiliate &amp; Child Panel in
                Bangladesh?
              </h2>
              <div className="flex flex-col gap-2 font-sans text-sm font-medium leading-[150%] text-[#D2D2D2]">
                <p>
                  Earn commissions by referring customers to Inforisen, or
                  launch your own child panel and serve clients through our
                  platform. Manage your business and track orders from one
                  place.
                </p>
                <p>
                  Turn your network into a new opportunity with Inforisen.
                </p>
              </div>
            </div>
          </div>

          <MotionCTA
            href="#signup"
            className="inline-flex h-14 items-center justify-center gap-2 rounded-xl px-7 font-sans text-base font-semibold leading-[150%] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
          >
            <LockKeyhole aria-hidden="true" className="h-4 w-4" />
            Sign Up for Free
          </MotionCTA>
        </div>

        <div
          aria-hidden="true"
          className="relative aspect-[557/586] w-full max-w-[557px] shrink-0"
        >
          <Image
            src="/advantages/mask.svg"
            alt=""
            width={419}
            height={419}
            unoptimized
            className="absolute left-[11.85%] top-[13.82%] z-0 h-[71.5%] w-[75.2%]"
          />
          <Image
            src="/advantages/character.svg"
            alt=""
            width={333}
            height={500}
            unoptimized
            className="absolute left-[19.57%] top-0 z-10 h-[85.3%] w-[59.8%] object-contain"
          />
          <Image
            src="/advantages/icon.svg"
            alt=""
            width={264}
            height={264}
            unoptimized
            className="absolute left-[-2.87%] top-[51.88%] z-20 h-[45.1%] w-[47.4%]"
          />
          <Image
            src="/advantages/network.svg"
            alt=""
            width={223}
            height={223}
            unoptimized
            className="absolute left-[56.37%] top-[4.61%] z-20 h-[38.05%] w-[40.04%]"
            style={{ transform: "scaleX(-1)" }}
          />
        </div>
      </div>
    </section>
  );
}
