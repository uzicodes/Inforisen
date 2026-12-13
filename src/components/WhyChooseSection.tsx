import Image from "next/image";
import { Star } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const platforms = [
  { name: "Facebook", image: "/advantages/facebook.svg" },
  { name: "Google", image: "/advantages/google.svg" },
  { name: "Trustpilot", image: "/advantages/trustpilot.svg" },
];

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-heading"
      className="relative isolate min-h-[600px] w-full overflow-hidden bg-black px-5 sm:px-8"
    >
      <Image
        src="/advantages/choose.svg"
        alt=""
        aria-hidden="true"
        width={1920}
        height={600}
        unoptimized
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[600px] w-[1920px] max-w-none -translate-x-1/2"
      />

      <div className="relative z-10 mx-auto flex min-h-[600px] w-full max-w-[1400px] flex-col items-center justify-center gap-12 py-16">
        <header className="flex w-full max-w-[885px] flex-col items-center text-center">
          <h2
            id="why-choose-heading"
            className="font-mono text-[28px] font-medium leading-[140%] tracking-[-0.04em] text-[#F7F2F2]"
          >
            Why Users Choose Us?
          </h2>
        </header>

        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
          {platforms.map((platform, index) => (
            <ScrollReveal
              as="article"
              key={platform.name}
              variant={index === 1 ? "scale" : index === 0 ? "left" : "right"}
              delay={index * 0.08}
              className="motion-card group flex min-h-[200px] flex-col items-center justify-center gap-6 rounded-[20px] border border-[#8F542E]/60 bg-[#231F20]/80 px-6 py-8 shadow-[0_12px_40px_rgba(0,0,0,0.25)] transition-colors hover:border-[#8F542E]"
            >
              <Image
                src={platform.image}
                alt={platform.name}
                width={268}
                height={80}
                unoptimized
                className="h-16 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <div
                role="img"
                className="flex items-center gap-1 text-[#FF8A3D]"
                aria-label={`${platform.name} rating: 5 out of 5`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    aria-hidden="true"
                    className="size-5 fill-current"
                  />
                ))}
                <span className="ml-2 font-sans text-sm font-semibold text-[#F7F2F2]">
                  5/5
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
