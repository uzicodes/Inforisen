import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import MotionCTA from "@/components/MotionCTA";

const paymentMethods = [
  {
    name: "American Express",
    image: "/payment/amx.svg",
    x: 290,
    y: 92,
    logoWidth: 50,
    logoHeight: 50,
  },
  {
    name: "Mastercard",
    image: "/payment/mastercard.svg",
    x: 1046,
    y: 92,
    logoWidth: 50,
    logoHeight: 30,
  },
  {
    name: "Nexus Pay",
    image: "/payment/nexus.svg",
    x: 659,
    y: 180,
    logoWidth: 50,
    logoHeight: 50,
  },
  {
    name: "bKash",
    image: "/payment/bkash.svg",
    x: 436,
    y: 289,
    logoWidth: 60,
    logoHeight: 27,
  },
  {
    name: "Nagad",
    image: "/payment/nagad.svg",
    x: 882,
    y: 293,
    logoWidth: 60,
    logoHeight: 40,
  },
  {
    name: "Visa",
    image: "/payment/visa.svg",
    x: 124,
    y: 353,
    logoWidth: 60,
    logoHeight: 33,
  },
  {
    name: "Upay",
    image: "/payment/upay.svg",
    x: 1216,
    y: 353,
    logoWidth: 50,
    logoHeight: 50,
  },
  {
    name: "UnionPay",
    image: "/payment/union.svg",
    x: 659,
    y: 428,
    logoWidth: 50,
    logoHeight: 50,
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

export default function PaymentMethodsSection() {
  return (
    <section
      id="payment-methods"
      aria-labelledby="payment-methods-heading"
      className="relative isolate min-h-[843px] w-full overflow-hidden bg-black pt-16 sm:pt-40"
    >
      <header className="relative z-10 mx-auto flex w-full max-w-[885px] flex-col items-center gap-8 px-5 text-center sm:px-8 lg:min-h-[319px] lg:px-0">
        <div className="flex w-full flex-col items-center gap-2">
          <div className="flex w-full flex-col items-center gap-2">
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
              Payment Methods
            </span>
          </div>

          <div className="flex w-full flex-col items-center gap-4">
            <h2
              id="payment-methods-heading"
              className="max-w-[597px] font-mono text-[28px] font-medium leading-[140%] tracking-[-0.04em] text-[#FF8A3D]"
            >
              10+ Payment Methods Available For International User and Local
              Users
            </h2>
            <p className="flex min-h-[63px] max-w-[673px] items-center font-sans text-sm font-medium leading-[150%] text-[#D2D2D2]">
              Add funds with the payment option that works best for you. We
              support trusted international cards and popular local providers.
            </p>
          </div>
        </div>

        <MotionCTA
          href="#signup"
          className="inline-flex h-14 w-[224px] items-center justify-center gap-2 rounded-xl px-7 font-sans text-base font-semibold leading-[150%] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
        >
          Create An Account
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </MotionCTA>
      </header>

      <div className="relative mx-auto h-[524px] w-full max-w-[1400px]">
        <Image
          src="/payment/background.svg"
          alt=""
          aria-hidden="true"
          width={1400}
          height={484}
          unoptimized
          className="pointer-events-none absolute left-1/2 top-[-26px] z-0 max-w-none -translate-x-1/2"
        />

        <ul className="relative z-10 mx-auto grid h-full w-full grid-cols-4 place-items-center gap-x-2 gap-y-8 px-5 py-8 sm:px-8 lg:absolute lg:inset-0 lg:block lg:px-0 lg:py-0">
          {paymentMethods.map((method, index) => (
            <ScrollReveal
              as="li"
              key={method.name}
              ariaLabel={method.name}
              variant="scale"
              delay={index * 0.06}
              className="motion-card relative z-10 flex size-[clamp(52px,5.72vw,80px)] items-center justify-center rounded-full bg-[#E8EBEE] shadow-[5px_5px_10px_rgba(136,150,163,0.4),-4px_-4px_10px_rgba(255,255,255,0.4),inset_5px_5px_5px_#FFFFFF,inset_-5px_-5px_10px_rgba(136,150,163,0.25)] lg:absolute lg:size-20"
              style={{
                left: `${(method.x / 1400) * 100}%`,
                top: `${(method.y / 524) * 100}%`,
              }}
            >
              <Image
                src={method.image}
                alt={method.name}
                width={method.logoWidth}
                height={method.logoHeight}
                unoptimized
                className="h-auto max-h-[62.5%] w-auto max-w-[75%] object-contain"
              />
            </ScrollReveal>
          ))}
        </ul>

        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
          viewBox="0 0 1400 524"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter
              id="payment-methods-dot-glow"
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
            >
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          {[
            [184, 239],
            [386, 159],
            [688, 330],
            [778, 201],
            [823, 448],
            [1059, 289],
            [357, 428],
          ].map(([cx, cy]) => (
            <g key={`${cx}-${cy}`}>
              <circle
                cx={cx}
                cy={cy}
                r="7"
                fill="white"
                fillOpacity=".42"
                filter="url(#payment-methods-dot-glow)"
              />
              <circle cx={cx} cy={cy} r="3" fill="white" />
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
