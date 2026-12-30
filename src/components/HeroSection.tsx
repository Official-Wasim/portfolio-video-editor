"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Clapperboard, Film, Scissors, Volume2 } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";

/**
 * 3 solid editorial glyphs matching the site's visual motif.
 */
export function EditorialGlyphTrio({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 text-[#141413] sm:gap-4 ${className}`}
    >
      <svg viewBox="0 0 36 36" fill="currentColor" className="h-6 w-6 sm:h-8 sm:w-8">
        <path d="M18 0l2.8 11.2L30.7 5.3l-5.9 9.9L36 18l-11.2 2.8 5.9 9.9-9.9-5.9L18 36l-2.8-11.2-9.9 5.9 5.9-9.9L0 18l11.2-2.8-5.9-9.9 9.9 5.9L18 0z" />
      </svg>
      <svg viewBox="0 0 36 36" fill="#E61D24" className="h-6 w-6 sm:h-8 sm:w-8">
        <path d="M18 1C19.8 11.2 24.8 16.2 35 18C24.8 19.8 19.8 24.8 18 35C16.2 24.8 11.2 19.8 1 18C11.2 16.2 16.2 11.2 18 1Z" />
      </svg>
      <svg viewBox="0 0 36 36" fill="currentColor" className="h-6 w-6 sm:h-8 sm:w-8">
        <circle cx="18" cy="9.8" r="6.2" />
        <circle cx="18" cy="26.2" r="6.2" />
        <circle cx="9.8" cy="18" r="6.2" />
        <circle cx="26.2" cy="18" r="6.2" />
        <rect x="13" y="13" width="10" height="10" />
      </svg>
    </div>
  );
}

/**
 * Clean editing-themed Hero with camera viewfinder brackets, ● REC metadata,
 * floating editing props (scissors, clapper, filmstrip, audio), and a mini timeline scrubber.
 */
export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const lockupY = useTransform(
    scrollY,
    [0, 500],
    prefersReduced ? [0, 0] : [0, 28]
  );

  return (
    <section
      id="hero"
      className="relative flex min-h-[82vh] w-full flex-col items-center justify-center overflow-hidden px-4 pb-10 pt-28 sm:min-h-[86vh] sm:px-10 sm:pb-16 sm:pt-32"
    >
      <motion.div
        style={{ y: lockupY }}
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="mx-auto flex w-full max-w-[1220px] flex-col items-center"
      >
        {/* Viewfinder-framed Hero centerpiece */}
        <div className="relative flex w-full max-w-[1140px] flex-col items-center px-4 py-8 sm:px-10 sm:py-12">
          {/* Camera monitor corner brackets */}
          <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[#141413]/45 sm:h-7 sm:w-7" />
          <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[#141413]/45 sm:h-7 sm:w-7" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#141413]/45 sm:h-7 sm:w-7" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#141413]/45 sm:h-7 sm:w-7" />

          {/* Floating minimal editing icons */}
          <motion.div
            aria-hidden="true"
            animate={prefersReduced ? undefined : { y: [0, -6, 0], rotate: [-12, -8, -12] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -left-3 top-1/2 hidden -translate-y-1/2 rounded-xl border border-[#141413]/15 bg-white/90 p-2.5 text-[#141413] shadow-sm md:block"
          >
            <Scissors className="h-5 w-5" />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={prefersReduced ? undefined : { y: [0, 6, 0], rotate: [10, 6, 10] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 rounded-xl border border-[#141413]/15 bg-white/90 p-2.5 text-[#141413] shadow-sm md:block"
          >
            <Clapperboard className="h-5 w-5" />
          </motion.div>

          {/* Subtle camera HUD readout row */}
          <div className="mb-4 flex w-full max-w-[1040px] items-center justify-between px-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5C5954] sm:mb-6 sm:text-xs">
            <span className="inline-flex items-center gap-2 text-[#141413]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E61D24]" />
              <span>REC · 00:00:24:00</span>
            </span>
            <span className="inline-flex items-center gap-3">
              <span className="hidden items-center gap-1 sm:inline-flex">
                <Film className="h-3.5 w-3.5" />
                4K
              </span>
              <span>24 FPS</span>
              <span className="hidden items-center gap-1 sm:inline-flex">
                <Volume2 className="h-3.5 w-3.5" />
                -14 LUFS
              </span>
            </span>
          </div>

          {/* Centerpiece: PORTF [B&W Illustrated Face w/ crimson disc] LIO */}
          <h1
            aria-label={`Portfolio 2026 — ${PROFILE.fullName}`}
            className="flex w-full max-w-[1080px] items-center justify-center font-display font-black uppercase leading-[0.82] tracking-[-0.045em] text-[#141413]"
          >
            <span className="select-none text-[clamp(3rem,11.2vw,9.8rem)]">
              PORTF
            </span>

            <motion.span
              whileHover={prefersReduced ? undefined : { rotate: [-2, 4, -2, 0], scale: 1.06 }}
              transition={{ duration: 0.45 }}
              className="relative -mx-[0.01em] -my-[0.2em] inline-flex h-[clamp(5rem,15vw,12.8rem)] w-[clamp(3.6rem,10.8vw,9rem)] shrink-0 items-center justify-center"
            >
              <span
                aria-hidden="true"
                className="h-[74%] w-[94%] -rotate-6 rounded-full bg-[#E61D24]/90"
              />
              <Image
                src="/assets/hero-avatar-bw.png"
                alt={`${PROFILE.fullName} illustrated portrait`}
                fill
                priority
                sizes="(max-width: 640px) 92px, 160px"
                className="select-none object-contain object-center drop-shadow-[0_10px_18px_rgba(0,0,0,0.16)]"
              />
            </motion.span>

            <span className="select-none text-[clamp(3rem,11.2vw,9.8rem)]">
              LIO
            </span>
          </h1>

          {/* Crimson curved arrow + cursive signature */}
          <div className="mt-1 flex items-start justify-center pl-[20%] sm:mt-2 sm:pl-[19%]">
            <svg
              viewBox="0 0 64 56"
              fill="none"
              aria-hidden="true"
              className="-mt-1 mr-1.5 h-9 w-10 shrink-0 text-[#E61D24] sm:h-11 sm:w-12"
            >
              <motion.path
                d="M58 50 C 24 48, 12 32, 16 6"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: 0.25, ease: EDITORIAL_EASE }}
              />
              <motion.path
                d="M8 14 L16 5 L24 14"
                stroke="currentColor"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, delay: 0.72, ease: EDITORIAL_EASE }}
              />
            </svg>

            <div className="mt-5 -rotate-2 sm:mt-6">
              <span
                style={{ fontFamily: "var(--font-script)" }}
                className="block text-2xl font-bold leading-none text-[#141413] sm:text-4xl"
              >
                {PROFILE.fullName}
              </span>
              <span className="mt-1 block text-[11px] font-medium tracking-[0.02em] text-[#5C5954]">
                video editor · cuts &amp; stories
              </span>
            </div>
          </div>

          {/* Decorative mini NLE timeline bar with sweeping red playhead */}
          <div
            aria-hidden="true"
            className="relative mt-9 w-full max-w-[520px] rounded-md border border-[#141413]/15 bg-[#141413]/95 p-2 shadow-sm sm:mt-11"
          >
            <div className="flex flex-col gap-1">
              {/* Video track */}
              <div className="flex h-2.5 gap-1">
                <span className="w-[24%] rounded-[2px] bg-white/85" />
                <span className="w-[18%] rounded-[2px] bg-[#E61D24]" />
                <span className="w-[34%] rounded-[2px] bg-white/60" />
                <span className="flex-1 rounded-[2px] bg-white/35" />
              </div>
              {/* Audio track */}
              <div className="flex h-1.5 gap-1">
                <span className="w-[45%] rounded-[2px] bg-[#22C55E]/80" />
                <span className="w-[22%] rounded-[2px] bg-[#22C55E]/50" />
                <span className="flex-1 rounded-[2px] bg-[#22C55E]/70" />
              </div>
            </div>

            {/* Animated red razor playhead */}
            <motion.span
              animate={prefersReduced ? undefined : { left: ["6%", "92%", "6%"] }}
              transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-0 top-0 w-[2px] bg-[#E61D24] shadow-[0_0_8px_rgba(230,29,36,0.9)]"
              style={{ left: "34%" }}
            >
              <span className="absolute -left-[4px] -top-[3px] h-2 w-2 rotate-45 bg-[#E61D24]" />
            </motion.span>
          </div>
        </div>

        {/* 3-glyph accent divider */}
        <EditorialGlyphTrio className="mt-8 sm:mt-10" />
      </motion.div>
    </section>
  );
}
