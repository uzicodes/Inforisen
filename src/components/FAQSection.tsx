"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const questions = [
  {
    question: "How do I get started with Inforisen?",
    answer:
      "Create an account, add funds, choose a service, then enter your target link and quantity. You can follow each order's delivery status from your dashboard.",
  },
  {
    question: "Which platforms and services are available?",
    answer:
      "Services are available for Facebook, Instagram, YouTube, LinkedIn, X, TikTok, Telegram, Spotify, SoundCloud, Threads, Discord, Shopee, and website traffic.",
  },
  {
    question: "What payment methods can I use?",
    answer:
      "Payment options include Visa, Mastercard, American Express, UnionPay, Nexus Pay, bKash, Nagad, and Upay. Available methods can depend on your location.",
  },
  {
    question: "How soon will my order start?",
    answer:
      "Start times depend on the service and order. The panel notes that small orders can start within one minute, and you can track live delivery status from your dashboard.",
  },
  {
    question: "Can I target services to a specific country?",
    answer:
      "Country-specific services are available for audiences in the United States, United Kingdom, India, and Bangladesh. Check the country section for more details.",
  },
  {
    question: "When is customer support available?",
    answer:
      "Support is available 24/7. Inforisen lists an average response time under five minutes.",
  },
];

export default function FAQSection() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative isolate min-h-[889px] w-full overflow-hidden bg-black"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-[889px] w-[1920px] max-w-none"
        style={{
          backgroundImage:
            "linear-gradient(0deg, rgba(0, 0, 0, 0.45), rgba(0, 0, 0, 0.45)), url('/country_provider/neon.svg')",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "1920px 889px",
          transform: "translateX(-50%) scaleX(-1)",
        }}
      />

      <div className="relative z-10 mx-auto grid min-h-[889px] w-full max-w-[1400px] grid-cols-1 items-center gap-12 px-5 pb-20 pt-[128px] sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 2xl:px-0">
        <motion.header
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          whileInView={{ clipPath: "inset(0 0 0% 0)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-5"
        >
          <span className="inline-flex items-center rounded-[8px] border border-[#8F542E] bg-[#231F20]/90 px-4 py-[6px] font-sans text-[12px] font-semibold leading-4 tracking-[0.15em] text-[#FF8A3D]">
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="font-mono text-[28px] font-medium leading-[140%] tracking-[-0.04em] text-[#F7F2F2] sm:text-[36px]"
          >
            Frequently Asked
            <span className="block text-[#FF8A3D]">Questions</span>
          </h2>
          <p className="max-w-[420px] font-sans text-sm font-medium leading-[160%] text-[#D2D2D2]">
            Find quick answers about getting started, services, payments, and
            managing your orders with Inforisen.
          </p>
        </motion.header>

        <div className="flex w-full flex-col gap-3">
          {questions.map((item, index) => {
            const isOpen = openQuestion === index;
            const answerId = `faq-answer-${index}`;

            return (
              <motion.article
                key={item.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`overflow-hidden rounded-xl border transition-colors ${
                  isOpen
                    ? "border-[#8F542E]/80 bg-[#111111]/90"
                    : "border-white/[0.12] bg-[#111111]/75 hover:border-[#8F542E]/60"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() =>
                      setOpenQuestion(isOpen ? null : index)
                    }
                    className="flex min-h-[64px] w-full items-center justify-between gap-5 px-5 py-4 text-left font-sans text-sm font-semibold leading-[150%] text-[#F7F2F2] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#FF8A3D] sm:px-6 sm:text-base"
                  >
                    {item.question}
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 22 }}
                      className="flex shrink-0"
                    >
                      <ChevronDown className="size-5 text-[#FF8A3D]" />
                    </motion.span>
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-hidden={!isOpen}
                  className="overflow-hidden"
                >
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.2 },
                        }}
                        className="px-5 pb-5 font-sans text-sm font-medium leading-[160%] text-[#D2D2D2] sm:px-6"
                      >
                        {item.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
