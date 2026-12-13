"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";
import Image from "next/image";
import { motion } from "motion/react";

const clientFeedback =
  "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!";

const testimonials = [
  {
    name: "Emily",
    role: "Social Media Influencer",
    avatar: "/advantages/user2.svg",
  },
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    avatar: "/advantages/user1.svg",
  },
  {
    name: "Emily",
    role: "Social Media Influencer",
    avatar: "/advantages/user2.svg",
  },
  {
    name: "Zin Min Khant",
    role: "Business Owner",
    avatar: "/advantages/user1.svg",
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

export default function ClientFeedbackSection() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [carouselPosition, setCarouselPosition] = useState(1);
  const [hoveredTestimonial, setHoveredTestimonial] = useState<number | null>(
    null,
  );
  const activePairStart = Math.min(carouselPosition, 2);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const cards = Array.from(
      carousel.querySelectorAll<HTMLElement>("[data-feedback-card]"),
    );
    const first = cards[activePairStart];
    const second = cards[activePairStart + 1];
    if (!first || !second) return;

    const pairWidth =
      second.offsetLeft + second.clientWidth - first.offsetLeft;
    const canCenterPair = carousel.clientWidth >= pairWidth;
    const center = canCenterPair
      ? (first.offsetLeft +
          first.clientWidth / 2 +
          second.offsetLeft +
          second.clientWidth / 2) /
        2
      : first.offsetLeft + first.clientWidth / 2;
    const left = center - carousel.clientWidth / 2;

    carousel.scrollTo({
      left: Math.max(0, Math.min(left, carousel.scrollWidth - carousel.clientWidth)),
      behavior: "smooth",
    });
  }, [activePairStart]);

  return (
    <section
      id="client-feedback"
      aria-labelledby="client-feedback-heading"
      className="flex min-h-[732px] w-full flex-col items-center gap-[60px] overflow-hidden bg-black px-5 py-[10px] sm:px-8"
    >
      <div className="flex w-full max-w-[885px] flex-col items-center gap-2 text-center">
        <div className="flex flex-col items-center gap-2">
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
            Testimonial
          </span>
        </div>

        <header className="flex w-full flex-col items-center gap-4">
          <h2
            id="client-feedback-heading"
            className="font-mono text-[24px] font-medium leading-[140%] tracking-[-0.04em] text-[#F7F2F2] sm:text-[28px]"
          >
            Client feedback on our
            <span className="block text-[#FF8A3D]">
              Cheap SMM Panel Services
            </span>
          </h2>
          <p className="max-w-[800px] font-sans text-sm font-medium leading-[150%] text-[#D2D2D2]">
            Nothing speaks louder than the voices of satisfied customers. At
            Inforisen, we pride ourselves on the positive impacts we&apos;ve
            made on our clients.
          </p>
        </header>
      </div>

      <div
        ref={carouselRef}
        className="client-feedback-carousel relative left-1/2 w-screen -translate-x-1/2 overflow-x-auto"
      >
        <div
          className="flex w-max gap-4 px-5 sm:gap-8"
          style={{
            paddingLeft: "max(20px, calc((100vw - 540px) / 2))",
            paddingRight: "max(20px, calc((100vw - 540px) / 2))",
          }}
        >
          {testimonials.map((testimonial, index) => {
            const isVisualClone = index >= 2;
            const opacity =
              hoveredTestimonial === null
                ? index === activePairStart || index === activePairStart + 1
                  ? 1
                  : 0.4
                : hoveredTestimonial === index
                  ? 1
                  : 0.75;

            return (
              <motion.figure
                key={`${testimonial.name}-${index}`}
                data-feedback-card
                aria-hidden={isVisualClone}
                initial={{ opacity: 0, scale: 0.94, y: index % 2 === 0 ? 8 : -8 }}
                whileInView={{ opacity, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                onHoverStart={() => setHoveredTestimonial(index)}
                onHoverEnd={() => setHoveredTestimonial(null)}
                className="flex w-[calc(100vw-40px)] max-w-[540px] shrink-0 flex-col gap-4 transition-opacity duration-300"
              >
                <div className="relative flex min-h-[270px] flex-col items-start gap-5 rounded-[20px] border border-[#8F542E] bg-[linear-gradient(180deg,#151515_0%,#080808_100%)] p-6 sm:p-8">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-[20px] shadow-[0_0_24px_rgba(143,84,46,0.38)] transition-opacity duration-300 ${
                      hoveredTestimonial === index ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <div
                    role="img"
                    aria-label="5 out of 5 stars"
                    className="inline-flex items-center gap-[2px] rounded-md bg-white/[0.08] px-2 py-1 text-[#F7F2F2]"
                  >
                    {Array.from({ length: 5 }, (_, starIndex) => (
                      <Star
                        key={starIndex}
                        aria-hidden="true"
                        className="size-3 fill-current"
                      />
                    ))}
                  </div>

                  <blockquote className="font-sans text-sm font-medium leading-[150%] text-[#D2D2D2]">
                    {clientFeedback}
                  </blockquote>

                  <div
                    aria-hidden="true"
                    className="absolute -bottom-2 left-8 size-4 rotate-45 border-b border-r border-[#8F542E] bg-[#101010]"
                  />
                </div>

                <figcaption className="flex items-center gap-3 px-1">
                  <Image
                    src={testimonial.avatar}
                    alt=""
                    width={74}
                    height={74}
                    unoptimized
                    className="size-10 shrink-0 rounded-full"
                  />
                  <span className="flex flex-col gap-1">
                    <span className="font-sans text-sm font-semibold text-[#FF8A3D]">
                      {testimonial.name}
                    </span>
                    <span className="font-sans text-xs font-medium text-[#D2D2D2]">
                      {testimonial.role}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      <div className="relative w-full max-w-[1480px] px-5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-5 top-1/2 z-20 flex -translate-y-1/2 justify-between"
        >
          {Array.from({ length: 7 }, (_, index) => (
            <span key={index} className="h-2 w-px bg-white/35" />
          ))}
        </div>
        <input
          type="range"
          min={0}
          max={2}
          step={1}
          value={carouselPosition}
          onChange={(event) =>
            setCarouselPosition(Number(event.currentTarget.value))
          }
          aria-label="Choose testimonial cards"
          className="client-feedback-range relative z-10"
          style={{
            background: `linear-gradient(to right, #78D9A5 0%, #FFD187 ${carouselPosition * 50}%, #292929 ${carouselPosition * 50}%, #292929 100%)`,
          }}
        />
      </div>
    </section>
  );
}
