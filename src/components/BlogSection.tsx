import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import MotionCTA from "@/components/MotionCTA";

const posts = [
  {
    image: "/blog/1.svg",
    category: "Tech Panel",
    topic: "SMM PANEL",
    title: "What Is an SMM Panel? Why Are SMM Panels Important in 2024?",
    description:
      "Learn what an SMM panel is and how social media marketing services can help simplify your campaigns.",
  },
  {
    image: "/blog/2.svg",
    category: "Marketing",
    topic: "TIKTOK",
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand",
    description:
      "Explore TikTok panel services for creators and businesses looking to grow their reach in Thailand.",
  },
  {
    image: "/blog/3.svg",
    category: "SMM Panel",
    topic: "FACEBOOK",
    title:
      "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    description:
      "A practical guide to Facebook SMM panel services and payment options for customers in Bangladesh.",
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

export default function BlogSection() {
  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="relative isolate min-h-[928px] scroll-mt-28 w-full overflow-hidden bg-black px-5 py-10 sm:px-8 lg:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(255,138,61,0.08),transparent_72%)]"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center gap-12 lg:gap-[60px]">
        <header className="flex w-full max-w-[885px] flex-col items-center gap-3 text-center">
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
          <span className="inline-flex h-7 items-center rounded-[8px] border border-[#8F542E] bg-[#231F20] px-4 font-sans text-[12px] font-semibold leading-4 tracking-[0.15em] text-[#FF8A3D]">
            Our Blogs
          </span>
          <h2
            id="blog-heading"
            className="font-mono text-[24px] font-medium leading-[140%] tracking-[-0.04em] text-[#F7F2F2] sm:text-[28px]"
          >
            Recently Posted <span className="text-[#FF8A3D]">Blog</span>
          </h2>
          <p className="max-w-[760px] font-sans text-sm font-medium leading-[150%] text-[#D2D2D2]">
            Stay informed with useful guides about SMM panels, social media
            services, and growing your presence online.
          </p>
        </header>

        <div
          id="blog-posts"
          className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {posts.map((post, index) => (
            <ScrollReveal
              as="article"
              key={post.title}
              variant="flipUp"
              delay={index * 0.09}
              className="motion-card flex min-w-0 flex-col"
            >
              <div className="relative aspect-[446/326] w-full overflow-hidden rounded-[12px]">
                <Image
                  src={post.image}
                  alt=""
                  aria-hidden="true"
                  width={446}
                  height={326}
                  unoptimized
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-3 right-3 rounded-md bg-white px-3 py-1 font-sans text-[11px] font-semibold text-[#FF8A3D]">
                  {post.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col items-start pt-4">
                <p className="font-sans text-[11px] font-semibold tracking-[0.12em] text-[#FF8A3D]">
                  {post.topic}
                </p>
                <h3 className="mt-1 line-clamp-2 font-sans text-base font-semibold leading-[140%] text-[#F7F2F2]">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 font-sans text-xs font-medium leading-[150%] text-[#D2D2D2]">
                  {post.description}
                </p>
                <a
                  href="#blog-posts"
                  className="mt-3 inline-flex items-center gap-1 font-sans text-xs font-semibold text-[#FF8A3D] transition-colors hover:text-[#FFB27F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
                >
                  Read More
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <MotionCTA
          href="#blog-posts"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 font-sans text-sm font-semibold text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8A3D]"
        >
          View All Blog Posts
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </MotionCTA>
      </div>
    </section>
  );
}
