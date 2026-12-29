"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_SECTIONS, PROFILE } from "@/data/portfolio";
import { AsteriskMark } from "./Marks";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function Navbar({ onHireClick }: { onHireClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id);
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const links = NAV_SECTIONS.filter(
    (s) => s.id !== "hero" && s.id !== "contact"
  );

  const jump = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-300 ${
          scrolled
            ? "border-b border-[#141413]/10 bg-[#F4F4F0]/90 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-6 sm:px-10">
          {/* Brand wordmark */}
          <button
            type="button"
            onClick={() => jump("hero")}
            className="flex items-center gap-2.5 text-sm font-bold tracking-[-0.02em] text-[#141413]"
          >
            <AsteriskMark className="h-4 w-4 text-[#141413]" />
            <span className="font-display text-[15px]">{PROFILE.fullName}</span>
          </button>

          {/* Desktop nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {links.map((item) => {
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jump(item.id)}
                  className={`relative text-[13px] font-medium transition-colors ${
                    active
                      ? "text-[#141413]"
                      : "text-[#5C5954] hover:text-[#141413]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-1.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#E61D24]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onHireClick}
              className="rounded-full bg-[#141413] px-4 py-2 text-[13px] font-semibold text-[#F4F4F0] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Hire Me
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#141413]/15 bg-white/70 text-[#141413] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-[2.5px] w-full origin-left bg-[#E61D24]"
          aria-hidden="true"
        />
      </header>

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="fixed inset-x-0 top-16 z-[59] border-b border-[#141413]/12 bg-[#F4F4F0] px-6 py-6 shadow-lg lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_SECTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jump(item.id)}
                  className={`rounded-md px-3 py-2.5 text-left text-base font-medium transition-colors ${
                    activeId === item.id
                      ? "bg-[#141413] text-[#F4F4F0]"
                      : "text-[#141413] hover:bg-[#EAEAE4]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
