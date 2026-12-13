import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const advantages = [
  {
    title: "High-Quality Engagements",
    image: "/advantages/1.svg",
    description:
      "Support your campaigns with reliable engagement services designed to strengthen visibility and build momentum across social platforms.",
  },
  {
    title: "Wide Range of Services",
    image: "/advantages/2.svg",
    description:
      "Explore services across major social platforms, organized to help you find the right option for every campaign.",
  },
  {
    title: "User-Friendly Dashboard",
    image: "/advantages/3.svg",
    description:
      "Manage services, funds, and order progress from a straightforward dashboard. Find what you need without a complicated workflow.",
  },
  {
    title: "Cost-Effective SMM Services (From $0.01)",
    image: "/advantages/4.svg",
    description:
      "Choose from services starting at $0.01, with flexible options to help plan campaigns around your goals and budget.",
  },
  {
    title: "10+ Payment Methods",
    image: "/advantages/5.svg",
    description:
      "Add balance using familiar international and local payment options, then get back to managing your campaigns.",
  },
  {
    title: "Orders Start in 1 Minute",
    image: "/advantages/6.svg",
    description:
      "Get campaigns moving quickly with services designed for fast starts. Track each order from your dashboard as it progresses.",
  },
  {
    title: "Avg. Response Under 5 Minutes (24/7 Support)",
    image: "/advantages/7.svg",
    description:
      "Have a question about an order? Our support team is available around the clock, with an average response time under five minutes.",
  },
  {
    title: "Refund Opportunity",
    image: "/advantages/8.svg",
    description:
      "If an order does not complete as expected, contact our team to review the issue and available resolution options.",
  },
  {
    title: "Country-Specific Services",
    image: "/advantages/9.svg",
    description:
      "Find services tailored to your target locations and align your campaigns with the audiences you want to reach.",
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

export default function AdvantagesSection() {
  return (
    <section
      id="advantages"
      aria-labelledby="advantages-heading"
      className="relative isolate w-full overflow-hidden bg-black px-5 py-20 sm:px-8"
    >
      <Image
        src="/advantages/background.svg"
        alt=""
        aria-hidden="true"
        width={1920}
        height={1870}
        unoptimized
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[1870px] w-[1920px] max-w-none -translate-x-1/2"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center gap-[60px]">
        <header className="flex w-full max-w-[885px] flex-col items-center gap-2 text-center">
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
              The key Power
            </span>
          </div>

          <div className="flex w-full flex-col items-center gap-4">
            <h2
              id="advantages-heading"
              className="font-mono text-[24px] font-medium leading-[140%] tracking-[-0.04em] text-[#F7F2F2] sm:text-[28px]"
            >
              Advantages of Using Our Top SMM Panels Services
            </h2>
            <p className="max-w-[800px] font-sans text-sm font-medium leading-[150%] text-[#D2D2D2]">
              Discover the benefits that make managing social media campaigns
              simpler, more flexible, and more efficient.
            </p>
          </div>
        </header>

        <div className="grid w-full grid-cols-1 gap-[30px] md:grid-cols-2 xl:grid-cols-3">
          {advantages.map((advantage, index) => (
            <ScrollReveal
              as="article"
              key={advantage.title}
              variant={index % 2 === 0 ? "left" : "right"}
              delay={index * 0.06}
              className="motion-card flex min-h-[370px] flex-col items-start gap-8 rounded-[20px] border border-[#8F542E]/40 bg-[linear-gradient(180deg,#010101_20.03%,#FF8A3D_293.36%)] p-8 transition-colors hover:border-[#8F542E]"
            >
              <Image
                src={advantage.image}
                alt=""
                aria-hidden="true"
                width={80}
                height={80}
                unoptimized
                className="h-20 w-20 shrink-0"
              />
              <div className="flex flex-col items-start gap-2">
                <h3 className="font-sans text-xl font-semibold leading-[150%] text-[#FF8A3D]">
                  {advantage.title}
                </h3>
                <p className="font-sans text-sm font-medium leading-[150%] text-[#D2D2D2]">
                  {advantage.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
