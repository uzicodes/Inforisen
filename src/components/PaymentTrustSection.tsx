import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const verifiedByPay = [
  "visa",
  "mastercard",
  "amex",
  "tap",
  "bkash",
  "rocket",
  "nagad",
  "upay",
  "ok",
  "islamic",
  "mtb",
  "dmoney",
  "mcash",
  "city",
  "union",
  "nexus",
];

const epsPayments = [
  "visa",
  "mastercard",
  "amex",
  "tap",
  "bkash",
  "rocket",
  "nagad",
  "upay",
  "ok",
  "islamic",
  "mtb",
  "dmoney",
  "mcash",
  "city",
  "union",
  "nexus",
];

function PaymentPanel({
  title,
  mark,
  markClassName,
  methods,
}: {
  title: string;
  mark: string;
  markClassName: string;
  methods: string[];
}) {
  return (
    <div className="motion-card relative rounded-[12px] border border-[#8F542E] bg-black/80 p-3 pt-6 sm:p-4 sm:pt-7">
      <h3 className="absolute -top-[13px] left-7 flex items-center gap-2 bg-black px-2 font-sans text-xs font-semibold text-[#D2D2D2] sm:left-10">
        {title}
        <span className={markClassName}>{mark}</span>
      </h3>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {methods.map((method) => (
          method === "nexus" ? (
            <div
              key={method}
              className="mx-auto flex aspect-[155/100] w-full max-w-[120px] items-center justify-center rounded-lg border border-[#8F542E]/70 bg-black"
            >
              <Image
                src="/payment/nexus.svg"
                alt="Nexus Pay"
                width={46}
                height={44}
                unoptimized
                className="size-8 object-contain"
              />
            </div>
          ) : (
            <Image
              key={method}
              src={`/blog/payment/${method}.svg`}
              alt={`${method} payment`}
              width={155}
              height={100}
              unoptimized
              className="mx-auto h-auto w-full max-w-[120px] object-contain"
            />
          )
        ))}
      </div>
    </div>
  );
}

export default function PaymentTrustSection() {
  return (
    <section
      id="payment-trust"
      aria-label="Accepted payment providers"
      className="w-full bg-black px-5 pb-20 pt-10 sm:px-8"
    >
      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-12">
        <ScrollReveal variant="flipUp">
          <PaymentPanel
            title="Verified by"
            mark="Pay"
            markClassName="font-display text-xl font-bold italic leading-none text-[#7854B8]"
            methods={verifiedByPay}
          />
        </ScrollReveal>
        <ScrollReveal variant="flipUp" delay={0.12}>
          <PaymentPanel
            title="Pay With"
            mark="EPS"
            markClassName="font-sans text-xl font-black italic leading-none tracking-[-0.08em] text-[#F04457]"
            methods={epsPayments}
          />
        </ScrollReveal>
      </div>
    </section>
  );
}
