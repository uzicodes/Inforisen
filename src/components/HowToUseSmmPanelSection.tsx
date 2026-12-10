import { ArrowUpRight, LockKeyhole } from "lucide-react";

const steps = [
  {
    numeral: "I",
    title: "Sign Up",
    description:
      "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
    action: "Sign Up Now",
    href: "#signup",
    primary: true,
  },
  {
    numeral: "II",
    title: "Add Funds",
    description:
      "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
    action: "Check Payment Methods",
    href: "#payment-methods",
  },
  {
    numeral: "III",
    title: "Browse Our Services",
    description:
      "4,562+ services across 12 platforms — find the right service for your campaign.",
    action: "Check Our Service",
    href: "#services",
  },
  {
    numeral: "IV",
    title: "Place Your Order",
    description:
      "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
    action: "Sign Up Now",
    href: "#signup",
  },
  {
    numeral: "V",
    title: "Get Result",
    description:
      "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
    action: "Sign Up Now",
    href: "#signup",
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

export default function HowToUseSmmPanelSection() {
  return (
    <section
      aria-labelledby="how-to-use-heading"
      className="relative isolate w-full overflow-hidden bg-black pt-16 sm:pt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[212px] z-0 h-[1232px] w-[1400px] max-w-none"
        style={{
          backgroundImage: "url('/smm/map.svg')",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          backgroundSize: "1400px 1232px",
          transform: "translateX(-50%) scaleX(-1)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center gap-[60px] px-5 sm:px-8 2xl:px-0">
        <header className="flex w-full max-w-[675px] flex-col items-center gap-2 text-center">
          <div
            aria-hidden="true"
            className="mb-1 flex items-center justify-center gap-[2px] text-[#D2D2D2]"
          >
            <FourPointStar size={10} />
            <FourPointStar size={20} />
            <FourPointStar size={30} />
            <FourPointStar size={20} />
            <FourPointStar size={10} />
          </div>

          <span className="inline-flex items-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 py-[6px] font-sans text-[12px] font-semibold leading-4 tracking-[0.15em] text-[#FF8A3D]">
            How does SMM Panel Work?
          </span>

          <h2
            id="how-to-use-heading"
            className="mt-2 font-mono text-[24px] font-medium leading-[140%] tracking-[-0.04em] text-[#F7F2F2] capitalize sm:text-[28px]"
          >
            Want to start placing orders on our panel? Follow these easy steps.
          </h2>
        </header>

        <ol className="grid w-full list-none grid-cols-1 gap-[60px] p-0 lg:grid-cols-2">
          {steps.map((step) => (
            <li key={step.numeral} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-4 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[4px] bg-[linear-gradient(180deg,#FF8A3D_0%,rgba(254,101,17,0.7)_100%)] font-sans text-sm font-semibold text-white backdrop-blur-[2px]"
              >
                {step.numeral}
              </span>

              <div className="relative flex min-h-[234px] flex-col items-start gap-6 overflow-hidden rounded-[20px] bg-[#231F20] px-8 py-8 sm:px-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(79.32%_79.39%_at_50%_1.84%,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_52.01%)]"
                />
                <div className="relative z-10 flex flex-col items-start gap-3">
                  <h3 className="font-sans text-2xl font-semibold leading-[150%] text-[#F7F2F2]">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm font-medium leading-[150%] text-[#D2D2D2]">
                    {step.description}
                  </p>
                </div>

                <a
                  href={step.href}
                  className={
                    step.primary
                      ? "btn-orange-glow relative z-10 inline-flex h-14 items-center justify-center gap-2 rounded-xl px-7 font-sans text-base font-semibold leading-[150%] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
                      : "relative z-10 inline-flex min-h-14 items-center justify-center rounded-xl border border-[#FF8A3D] px-7 font-sans text-base font-semibold leading-[150%] text-[#FF8A3D] hover:text-[#FFB27F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
                  }
                >
                  {step.primary && (
                    <LockKeyhole aria-hidden="true" className="h-4 w-4" />
                  )}
                  {step.action}
                </a>
              </div>
            </li>
          ))}
        </ol>

        <a
          href="#signup"
          className="btn-orange-glow relative z-30 inline-flex h-14 items-center justify-center gap-2 rounded-xl px-7 font-sans text-base font-semibold leading-[150%] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
        >
          Get Started
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
