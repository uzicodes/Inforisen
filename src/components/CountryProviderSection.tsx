import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const countries = [
  {
    name: "United States",
    title: "Best SMM Panel in the USA",
    description:
      "YouTube dominates social media growth in the US market, covering subscribers, watch time, views, and live stream services—everything American creators and brands need to grow and monetize faster.",
    flag: "/country_provider/us.svg",
    side: "left",
    position: "top-[27px]",
  },
  {
    name: "India",
    title: "Best SMM Panel in India",
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    flag: "/country_provider/india.svg",
    side: "right",
    position: "top-[211px]",
  },
  {
    name: "Bangladesh",
    title: "Best SMM Panel in Bangladesh",
    description:
      "bKash, Nagad, Rocket, and Upay are all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across major platforms without payment friction.",
    flag: "/country_provider/bd.svg",
    side: "left",
    position: "top-[395px]",
  },
  {
    name: "United Kingdom",
    title: "Best SMM Panel in the UK",
    description:
      "Facebook remains the dominant platform for UK businesses and brands, with page likes, followers, post reactions, live stream views, and ad engagement for UK-based sellers and marketers running active Facebook campaigns.",
    flag: "/country_provider/uk.svg",
    side: "right",
    position: "top-[579px]",
  },
] as const;

const countryFlags = [
  { name: "United States", flag: "/country_provider/us.svg" },
  { name: "India", flag: "/country_provider/india.svg" },
  { name: "Bangladesh", flag: "/country_provider/bd.svg" },
  { name: "United Kingdom", flag: "/country_provider/uk.svg" },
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

function CountryCard({
  country,
  mobile = false,
  className = "",
  delay = 0,
}: {
  country: (typeof countries)[number];
  mobile?: boolean;
  className?: string;
  delay?: number;
}) {
  return (
    <ScrollReveal
      as="article"
      variant={country.side === "left" ? "left" : "right"}
      delay={delay}
      className={`motion-card flex flex-col justify-center gap-3 border border-[#8F542E]/70 bg-[#0B0908]/90 px-6 py-5 sm:px-8 ${
        mobile
          ? "min-h-[170px] w-full rounded-[4px]"
          : "h-[200px] w-[calc(50%_-_120px)] rounded-[4px]"
      } ${className}`}
    >
      <h3 className="font-sans text-base font-semibold leading-[140%] text-[#FF8A3D]">
        {country.title}
      </h3>
      <p className="font-sans text-xs font-medium leading-[150%] text-[#D2D2D2]">
        {country.description}
      </p>
    </ScrollReveal>
  );
}

export default function CountryProviderSection() {
  return (
    <section
      id="country-provider"
      aria-labelledby="country-provider-heading"
      className="relative isolate min-h-0 w-full overflow-hidden bg-black px-5 pb-[120px] pt-[110px] sm:px-8 xl:min-h-[1515px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_70%_85%_at_0%_0%,rgba(125,69,34,0.28),transparent_68%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center">
        <header className="flex w-full max-w-[760px] flex-col items-center gap-2 text-center">
          <div
            aria-hidden="true"
            className="flex items-center justify-center gap-[2px] text-[#D2D2D2]"
          >
            <FourPointStar size={8} />
            <FourPointStar size={14} />
            <FourPointStar size={20} />
            <FourPointStar size={14} />
            <FourPointStar size={8} />
          </div>
          <span className="inline-flex h-7 items-center rounded-[6px] border border-[#8F542E] bg-[#231F20] px-4 font-sans text-[11px] font-semibold leading-4 tracking-[0.12em] text-[#FF8A3D]">
            SMM Panel Provider
          </span>
          <h2
            id="country-provider-heading"
            className="font-mono text-[24px] font-medium leading-[140%] tracking-[-0.04em] text-[#F7F2F2] sm:text-[28px]"
          >
            Best SMM Panel Provider{" "}
            <span className="text-[#FF8A3D]">By Countries</span>
          </h2>
          <p className="max-w-[620px] font-sans text-xs font-medium leading-[150%] text-[#D2D2D2]">
            The best SMM panel provider by country varies based on specific
            needs and preferences, but several stand out in key regions.
          </p>
        </header>

        <div className="relative mt-20 hidden h-[808px] w-full max-w-[1360px] xl:block">
          {countries.map((country, index) => (
            <CountryCard
              key={country.name}
              country={country}
              delay={index * 0.08}
              className={`absolute z-0 ${
                country.side === "left" ? "left-[45px]" : "right-[43px]"
              } ${country.position}`}
            />
          ))}
          <Image
            src="/country_provider/group.svg"
            alt=""
            aria-hidden="true"
            width={518}
            height={808}
            unoptimized
            className="pointer-events-none absolute left-1/2 top-0 z-10 h-[808px] w-[518px] max-w-none -translate-x-1/2"
          />
        </div>

        <div className="relative mt-12 flex w-full max-w-[600px] flex-col gap-5 border-l border-[#8F542E]/70 pl-7 xl:hidden">
          {countries.map((country, index) => (
            <div key={country.name} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[35px] top-8 size-4 rounded-full bg-[#FF8A3D] ring-4 ring-black"
              />
              <CountryCard country={country} mobile delay={index * 0.08} />
            </div>
          ))}
        </div>

        <div className="mt-12 flex w-full max-w-[880px] flex-col items-center gap-4 rounded-[18px] border border-white/[0.04] bg-[linear-gradient(112deg,#171311_0%,#100E0D_100%)] px-6 py-6 text-center sm:px-10">
          <p className="max-w-[780px] font-sans text-xs font-medium leading-[150%] text-[#D2D2D2]">
            These providers excel in their respective countries by offering
            tailored solutions, understanding local dynamics, and delivering
            results that meet the unique needs of businesses and individuals in
            the UK, USA, India, and Bangladesh.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {countryFlags.map((country) => (
              <Image
                key={country.name}
                src={country.flag}
                alt={`${country.name} flag`}
                width={100}
                height={58}
                unoptimized
                className="h-[58px] w-[100px] rounded object-cover"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
