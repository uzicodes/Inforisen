import Image from "next/image";
import AmbientGlow from "@/components/AmbientGlow";
import ScrollReveal from "@/components/ScrollReveal";

const socialLinks = [
  { label: "Facebook", image: "/hero/facebook.svg" },
  { label: "Instagram", image: "/hero/instagram.svg" },
  { label: "LinkedIn", image: "/hero/linkedin.svg" },
  { label: "X", image: "/hero/x.svg" },
  { label: "TikTok", image: "/hero/tiktok.svg" },
  { label: "Telegram", image: "/smm/telegram.svg" },
];

const footerColumns = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "#home" },
      { label: "Services", href: "#services" },
      { label: "Sign Up", href: "#signup" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "API", href: "#key-features" },
      { label: "Payment Method", href: "#payment-methods" },
      { label: "Blog", href: "#blog" },
      { label: "Tutorial Video", href: "#how-to-use-heading" },
    ],
  },
  {
    title: "Our Services",
    links: [
      { label: "Facebook SMM Panel", href: "#services" },
      { label: "Youtube SMM Channel", href: "#services" },
      { label: "TikTok SMM Channel", href: "#services" },
      { label: "X(Twitter) SMM Channel", href: "#services" },
      { label: "Telegram SMM Channel", href: "#services" },
      { label: "Spotify SMM Channel", href: "#services" },
    ],
  },
  {
    title: "Service Area",
    links: [
      { label: "SMM Panel BD", href: "#country-provider" },
      { label: "SMM Panel UK", href: "#country-provider" },
      { label: "SMM Panel India", href: "#country-provider" },
      { label: "SMM Panel Indonesia", href: "#country-provider" },
      { label: "SMM Panel Thailand", href: "#country-provider" },
      { label: "SMM Panel Pakistan", href: "#country-provider" },
    ],
  },
];

function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-sans text-sm font-semibold leading-[150%] text-[#FF8A3D] sm:text-base">
        {title}
      </h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="font-sans text-xs font-normal leading-5 text-[#D2D2D2] transition-colors hover:text-[#FF8A3D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8A3D] sm:text-sm"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative isolate min-h-[1133px] w-full overflow-hidden bg-[#050403] px-5 pt-20 sm:px-8 sm:pt-[120px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <AmbientGlow
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 55% at 50% 100%, rgba(255,247,237,0.42) 0%, rgba(255,224,98,0.2) 12%, rgba(255,138,61,0.12) 34%, transparent 70%), radial-gradient(ellipse 80% 75% at 50% 100%, rgba(255,138,61,0.1) 0%, transparent 72%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-10 sm:gap-12">
        <ScrollReveal
          variant="up"
          className="flex flex-col justify-between gap-8 border-b border-[#8F542E]/60 pb-6 lg:min-h-[147px] lg:flex-row lg:items-center"
        >
          <div className="flex w-full max-w-[480px] flex-col items-start gap-4">
            <a
              href="#home"
              aria-label="Inforisen home"
              className="font-logo text-[42px] font-medium leading-none text-transparent drop-shadow-[0_0_3px_rgba(255,138,61,0.7)] sm:text-[48px]"
              style={{ WebkitTextStroke: "1px rgba(255,138,61,0.8)" }}
            >
              Inforisen
            </a>
            <p className="font-sans text-xs font-normal leading-[150%] text-[#D2D2D2] sm:text-sm">
              We are the World&apos;s best and cheapest wholesale SMM Panel
              services provider. All of our panels are cost-effective and
              genuine, with no bots or fake content.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <h2 className="font-sans text-sm font-medium leading-6 text-[#FF8A3D]">
              Follow Us On Social Media
            </h2>
            <div
              role="list"
              aria-label="Social media"
              className="flex items-center gap-2"
            >
              {socialLinks.map((social) => (
                <span
                  key={social.label}
                  role="img"
                  aria-label={social.label}
                  className="flex size-10 items-center justify-center rounded-lg bg-[#231F20]"
                >
                  <Image
                    src={social.image}
                    alt=""
                    aria-hidden="true"
                    width={20}
                    height={20}
                    unoptimized
                    className="size-5 object-contain"
                  />
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-[minmax(220px,1.5fr)_minmax(110px,0.75fr)_minmax(110px,0.75fr)_minmax(170px,1fr)_minmax(150px,0.9fr)] lg:gap-8">
          <ScrollReveal
            variant="up"
            className="col-span-2 flex flex-col gap-5 sm:col-span-1 lg:col-span-1"
          >
            <div>
              <h3 className="font-sans text-sm font-semibold leading-[150%] text-[#FF8A3D] sm:text-base">
                Address
              </h3>
              <p className="mt-3 max-w-[254px] font-sans text-xs font-normal leading-5 text-[#D2D2D2] sm:text-sm">
                Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh
              </p>
            </div>
            <div>
              <h3 className="font-sans text-sm font-semibold leading-[150%] text-[#FF8A3D] sm:text-base">
                Email
              </h3>
              <a
                href="mailto:info@dummy.com"
                className="mt-3 inline-block font-sans text-xs font-normal leading-5 text-[#D2D2D2] hover:text-[#FF8A3D] sm:text-sm"
              >
                info@dummy.com
              </a>
            </div>
          </ScrollReveal>

          {footerColumns.map((column, index) => (
            <ScrollReveal
              key={column.title}
              variant="up"
              delay={(index + 1) * 0.07}
            >
              <FooterLinkColumn title={column.title} links={column.links} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal
          variant="clip"
          className="flex flex-col gap-4 border-t border-white/[0.08] py-5 lg:flex-row lg:items-center lg:justify-between"
        >
          <p className="font-sans text-[10px] font-normal leading-[150%] text-[#F7F2F2] sm:text-xs">
            © Copyright 2025 Inforisen | Owned and Operated by IT OPM | Trade
            License (TRAD/CHTG/00123/2025)
          </p>
          <div className="flex items-center gap-5 font-sans text-[10px] leading-[150%] text-[#F7F2F2] sm:text-xs">
            <span>Privacy Policy</span>
            <span>Terms &amp; Conditions</span>
          </div>
        </ScrollReveal>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[364px] overflow-hidden"
      >
        <AmbientGlow
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 42% 52% at 50% 100%, rgba(255,247,237,0.72) 0%, rgba(255,224,98,0.32) 20%, rgba(255,138,61,0.18) 48%, transparent 78%)",
          }}
        />
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap font-logo text-[clamp(72px,15vw,260px)] font-extrabold leading-[0.95] tracking-[-0.06em] text-transparent drop-shadow-[0_0_8px_rgba(255,138,61,0.6)]"
          style={{ WebkitTextStroke: "1px rgba(255,190,115,0.72)" }}
        >
          Inforisen
        </div>
        <div className="absolute inset-x-0 top-[34%] flex flex-col">
          {Array.from({ length: 6 }, (_, index) => (
            <span
              key={index}
              className="h-10 border-t border-white/[0.08] bg-white/[0.035] shadow-[inset_0_4px_4px_rgba(255,255,255,0.12)]"
            />
          ))}
        </div>
      </div>
    </footer>
  );
}
