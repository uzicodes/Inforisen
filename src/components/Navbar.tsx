"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { Lock, Sun, Moon, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "API", href: "#api" },
  { label: "Updates", href: "#updates" },
  { label: "Affiliates", href: "#affiliates" },
  { label: "Blog", href: "#blog" },
];

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const glassOpacity = useTransform(scrollY, [0, 80], [0, 0.16]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 h-[88px] bg-[#1B1718]/90 backdrop-blur-md border-b border-white/[0.06]"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-black/60 backdrop-blur-[8px]"
        style={{ opacity: glassOpacity }}
      />
      {/* Subtle 4% Figma glass sheen layered over the dark base */}
      <div className="relative z-10 w-full h-full bg-white/[0.04]">
        <div className="max-w-[1400px] mx-auto h-full px-5 sm:px-8 2xl:px-0 py-[28px] flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="#home"
            className="font-logo font-extrabold text-[24px] leading-[29px] text-white hover:opacity-90 transition-opacity shrink-0"
          >
            Inforisen
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-[36px] h-[21px]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-sans text-[14px] font-normal leading-[150%] flex items-center text-[#F7F2F2]/90 hover:text-[#FF8A3D] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions: Sign Up + Theme Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-[20px] h-[32px] shrink-0">
            <Link
              href="#signup"
              className="flex items-center gap-[6px] h-[21px] text-[#F7F2F2] hover:text-[#FF8A3D] transition-colors group whitespace-nowrap"
            >
              <Lock className="w-4 h-4 text-[#F7F2F2] group-hover:text-[#FF8A3D] transition-colors stroke-[1.5]" />
              <span className="font-sans font-semibold text-[14px] leading-[150%] flex items-center">
                Sign Up
              </span>
            </Link>

            {/* Dark-Tuned Pill Theme Toggle (62x32px) */}
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setIsDark(!isDark)}
              className="relative w-[62px] h-[32px] rounded-[100px] bg-[#2B2627] border border-white/15 p-[2px] flex items-center transition-colors cursor-pointer overflow-hidden shadow-inner"
            >
              <span
                className={`absolute inset-0 transition-opacity duration-300 ${
                  isDark
                    ? "bg-gradient-to-r from-[#1A1617] via-[#2C221E] to-[#4A2E1B] opacity-100"
                    : "bg-gradient-to-r from-[#D8E2EA] to-[#F7F2F2] opacity-100"
                }`}
              />
              <motion.span
                animate={{ x: isDark ? 30 : 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 32 }}
                className={`absolute left-[3px] top-[3px] z-10 w-[26px] h-[26px] rounded-full flex items-center justify-center shadow-[0px_4px_10px_rgba(0,0,0,0.4)] ${
                  isDark
                    ? "bg-gradient-to-br from-[#FFCA61] via-[#FF9C4D] to-[#FF793E] text-[#231F20]"
                    : "bg-[#231F20] text-[#FFCA61]"
                }`}
              >
                {isDark ? (
                  <Sun className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Moon className="w-3.5 h-3.5 fill-current" />
                )}
              </motion.span>
            </button>

            {/* Mobile Hamburger */}
            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-[#F7F2F2] hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0 }}
            style={{ transformOrigin: "top" }}
            className="relative z-20 lg:hidden bg-[#1B1718]/95 backdrop-blur-xl border-b border-[#8F542E]/40 overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-sans text-[15px] font-medium text-[#F7F2F2] hover:text-[#FF8A3D] py-1 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}