import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const features = [
  {
    title: "API Integration",
    image: "/key_features/api.svg",
    description:
      "Our REST API connects your account with your own website, app, or automation tools. Create and manage orders programmatically, check delivery status, and keep your workflow synchronized without switching dashboards. It helps developers and resellers handle high-volume campaigns more efficiently while keeping everyday operations simple.",
  },
  {
    title: "Mass Order",
    image: "/key_features/massorder.svg",
    description:
      "Save time when you need to run several campaigns at once. Submit multiple service links and quantities in a single request to organize repeat work quickly, reduce manual entry, and manage larger batches from one place.",
  },
  {
    title: "Drip Feed System",
    image: "/key_features/clock.svg",
    description:
      "Choose the total quantity and delivery interval, then let the system send your order gradually over time. Drip feed spreads delivery across a campaign rather than starting everything at once, giving you more control over pacing. Adjust the schedule to suit your goals and manage ongoing orders from your dashboard.",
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

export default function KeyFeaturesSection({
  sectionId = "key-features",
}: {
  sectionId?: string;
}) {
  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-heading`}
      className="relative isolate min-h-[914px] w-full overflow-hidden bg-black px-5 pt-[200px] pb-[79px] sm:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[300px] top-[314px] z-0 h-[600px] w-[600px] rounded-full bg-[#FF8A3D]/[0.15] blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[300px] top-0 z-0 h-[600px] w-[600px] rounded-full bg-[#FF8A3D]/[0.15] blur-[100px]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center gap-[60px]">
        <header className="flex w-full max-w-[885px] flex-col items-center gap-2 text-center">
          <div
            aria-hidden="true"
            className="flex flex-col items-center gap-2"
          >
            <div className="flex items-center justify-center gap-[2px] text-[#D2D2D2]">
              <FourPointStar size={10} />
              <FourPointStar size={20} />
              <FourPointStar size={30} />
              <FourPointStar size={20} />
              <FourPointStar size={10} />
            </div>
            <span className="inline-flex h-7 items-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 font-sans text-[12px] font-semibold leading-4 tracking-[0.15em] text-[#FF8A3D]">
              Key Features
            </span>
          </div>

          <div className="flex w-full flex-col items-center gap-4">
            <h2
              id={`${sectionId}-heading`}
              className="font-mono text-[28px] font-medium leading-[140%] tracking-[-0.04em] text-[#F7F2F2]"
            >
              Key Features of Our SMM Panel
            </h2>
            <p className="min-h-[42px] max-w-[575px] font-sans text-sm font-medium leading-[150%] text-[#D2D2D2]">
              Discover the tools designed to make social media marketing easier,
              faster, and more efficient.
            </p>
          </div>
        </header>

        <div className="grid w-full grid-cols-1 gap-[31px] md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <ScrollReveal
              as="article"
              key={feature.title}
              variant={index % 2 === 0 ? "left" : "right"}
              delay={index * 0.08}
              className="motion-card group relative isolate flex min-h-[361px] flex-col overflow-hidden rounded-[20px] border-4 border-[#8F542E] bg-[#231F20] p-8 shadow-[0_4px_4px_rgba(0,0,0,0.25)] transition-colors hover:border-[#8F542E]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(70.15%_105.63%_at_11.4%_2.57%,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_85.75%)]"
              />
              <div className="relative z-10 flex flex-col items-start gap-8">
                <div className="group/icon relative isolate flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-[#8F542E] bg-[#231F20] shadow-[inset_16px_12px_9px_2px_rgba(255,255,255,0.1)] transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(70.15%_105.63%_at_11.4%_2.57%,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0)_85.75%)]"
                  />
                  <Image
                    src={feature.image}
                    alt=""
                    aria-hidden="true"
                    width={80}
                    height={80}
                    unoptimized
                    className="relative z-10 h-16 w-16 object-contain"
                  />
                </div>

                <div className="flex w-full flex-col items-start gap-2">
                  <h3 className="font-sans text-xl font-semibold leading-[150%] text-[#FF8A3D]">
                    {feature.title}
                  </h3>
                  <p className="font-sans text-sm font-medium leading-[150%] text-[#D2D2D2]">
                    {feature.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div
          aria-hidden="true"
          className="flex h-[14px] items-center gap-6 text-[#F7F2F2]"
        >
          <ChevronLeft className="h-[14px] w-[14px] stroke-2" />
          <span className="h-1 w-[30px] rounded-xl bg-[#FF8A3D]" />
          <ChevronRight className="h-[14px] w-[14px] stroke-2 text-[#FF8A3D]" />
        </div>
      </div>
    </section>
  );
}
