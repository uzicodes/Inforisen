"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "motion/react";
import { Lock, Sun, Moon, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "API", href: "#key-features" },
  { label: "Updates", href: "#blog-posts" },
  { label: "Affiliates", href: "#affiliate-child-panel" },
  { label: "Blog", href: "#blog" },
];

export default function Navbar() {
  const [isDark, setIsDark] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const { scrollY } = useScroll();
  const glassOpacity = useTransform(scrollY, [0, 64], [0, 1]);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) =>
      document.getElementById(item.href.slice(1)),
    ).filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );
        const section = visibleSections[0]?.target;
        if (section instanceof HTMLElement) {
          setActiveHref(`#${section.id}`);
        }
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 h-[88px] bg-transparent"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-2 bottom-2 rounded-[20px] border border-[#8F542E]/40 bg-[rgba(35,31,32,0.82)] shadow-[0_12px_36px_rgba(0,0,0,0.22)] backdrop-blur-[12px]"
        style={{ opacity: glassOpacity }}
      />
      <div className="relative z-10 h-full w-full">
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
                onClick={() => setActiveHref(item.href)}
                aria-current={activeHref === item.href ? "location" : undefined}
                className="relative flex items-center whitespace-nowrap font-sans text-[14px] font-normal leading-[150%] text-[#F7F2F2]/90 transition-colors hover:text-[#FF8A3D]"
              >
                <span className="relative z-10">{item.label}</span>
                {activeHref === item.href && (
                  <motion.span
                    layoutId="nav-pill"
                    aria-hidden="true"
                    className="absolute -bottom-[14px] left-0 right-0 h-[2px] rounded-full bg-[#FF8A3D] shadow-[0_0_10px_rgba(255,138,61,0.7)]"
                    transition={{ type: "spring", stiffness: 500, damping: 36 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Right Actions: Sign Up + Theme Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-[20px] h-[32px] shrink-0">
            <motion.a
              href="#signup"
              whileHover={{ scale: 1.025, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
              className="flex items-center gap-[6px] h-[21px] text-[#F7F2F2] hover:text-[#FF8A3D] transition-colors group whitespace-nowrap"
            >
              <Lock className="w-4 h-4 text-[#F7F2F2] group-hover:text-[#FF8A3D] transition-colors stroke-[1.5]" />
              <span className="font-sans font-semibold text-[14px] leading-[150%] flex items-center">
                Sign Up
              </span>
            </motion.a>

            {/* Dark-Tuned Pill Theme Toggle (62x32px) */}
            <motion.button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setIsDark(!isDark)}
              whileTap={{ scale: 0.95 }}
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
            </motion.button>

            {/* Mobile Hamburger */}
            <motion.button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.92 }}
              className="lg:hidden p-2 rounded-lg text-[#F7F2F2] hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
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
                  onClick={() => {
                    setActiveHref(item.href);
                    setMobileOpen(false);
                  }}
                  aria-current={activeHref === item.href ? "location" : undefined}
                  className="relative flex items-center justify-between py-1 font-sans text-[15px] font-medium text-[#F7F2F2] transition-colors hover:text-[#FF8A3D]"
                >
                  {item.label}
                  {activeHref === item.href && (
                    <motion.span
                      layoutId="nav-pill"
                      aria-hidden="true"
                      className="h-[2px] w-6 rounded-full bg-[#FF8A3D]"
                      transition={{ type: "spring", stiffness: 500, damping: 36 }}
                    />
                  )}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}