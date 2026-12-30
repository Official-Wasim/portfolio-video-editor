"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";

/**
 * The 3 iconic solid black editorial glyphs matching the reference:
 * 8-point starburst · 4-point sparkle diamond · 4-leaf clover
 */
export function EditorialGlyphTrio({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 text-[#141413] sm:gap-4 ${className}`}
    >
      {/* 8-point sharp starburst */}
      <svg viewBox="0 0 36 36" fill="currentColor" className="h-7 w-7 sm:h-9 sm:w-9">
        <path d="M18 0l2.8 11.2L30.7 5.3l-5.9 9.9L36 18l-11.2 2.8 5.9 9.9-9.9-5.9L18 36l-2.8-11.2-9.9 5.9 5.9-9.9L0 18l11.2-2.8-5.9-9.9 9.9 5.9L18 0z" />
      </svg>
      {/* 4-point sparkle diamond */}
      <svg viewBox="0 0 36 36" fill="currentColor" className="h-7 w-7 sm:h-9 sm:w-9">
        <path d="M18 1C19.8 11.2 24.8 16.2 35 18C24.8 19.8 19.8 24.8 18 35C16.2 24.8 11.2 19.8 1 18C11.2 16.2 16.2 11.2 18 1Z" />
      </svg>
      {/* Rounded 4-leaf clover */}
      <svg viewBox="0 0 36 36" fill="currentColor" className="h-7 w-7 sm:h-9 sm:w-9">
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
 * Exact reference Hero lockup:
 *   VIDEO EDITOR / STORYTELLER                2026
 *   PORTF   [illustrated B&W head avatar]     LIO
 *                       ↖ Aryan Malik (handwritten)
 *                          ✸ ✦ ♣
 */
export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const lockupY = useTransform(
    scrollY,
    [0, 500],
    prefersReduced ? [0, 0] : [0, 32]
  );

  return (
    <section
      id="hero"
      className="relative flex min-h-[78vh] w-full flex-col items-center justify-center overflow-hidden px-4 pb-10 pt-28 sm:min-h-[84vh] sm:px-10 sm:pb-16 sm:pt-32"
    >
      <motion.div
        style={{ y: lockupY }}
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        className="mx-auto flex w-full max-w-[1220px] flex-col items-center"
      >
        {/* Wordmark lockup grid with top metadata labels */}
        <div className="relative flex w-full flex-col items-center">
          {/* Top labels aligned directly above PORTF and LIO */}
          <div className="mb-1 flex w-full max-w-[1120px] items-center justify-between px-1 text-[10px] font-extrabold uppercase tracking-[0.06em] text-[#141413] sm:mb-2 sm:text-base md:text-lg lg:text-[21px]">
            <span>VIDEO EDITOR / STORYTELLER</span>
            <span>2026</span>
          </div>

          {/* Centerpiece: PORTF [B&W Illustrated Face] LIO */}
          <h1
            aria-label={`Portfolio 2026 — ${PROFILE.fullName}`}
            className="flex w-full max-w-[1120px] items-center justify-center font-display font-black uppercase leading-[0.82] tracking-[-0.045em] text-[#141413]"
          >
            <span className="select-none text-[clamp(3.1rem,11.8vw,10.2rem)]">
              PORTF
            </span>

            {/* Illustrated B&W head replacing the "O" */}
            <motion.span
              whileHover={prefersReduced ? undefined : { rotate: [-2, 3, -2, 0], scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="relative -mx-[0.02em] -my-[0.22em] inline-block h-[clamp(5.2rem,16vw,13.5rem)] w-[clamp(3.6rem,11vw,9.2rem)] shrink-0"
            >
              <Image
                src="/assets/hero-avatar-bw.png"
                alt={`${PROFILE.fullName} illustrated portrait`}
                fill
                priority
                sizes="(max-width: 640px) 90px, 160px"
                className="select-none object-contain object-center"
              />
            </motion.span>

            <span className="select-none text-[clamp(3.1rem,11.8vw,10.2rem)]">
              LIO
            </span>
          </h1>

          {/* Hand-drawn curved arrow + cursive signature beneath the head */}
          <div className="mt-1 flex items-start justify-center pl-[22%] sm:mt-2 sm:pl-[21%]">
            <svg
              viewBox="0 0 64 56"
              fill="none"
              aria-hidden="true"
              className="-mt-1 mr-1 h-9 w-10 shrink-0 text-[#141413] sm:h-12 sm:w-14"
            >
              <motion.path
                d="M58 50 C 24 48, 12 32, 16 6"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: 0.25, ease: EDITORIAL_EASE }}
              />
              <motion.path
                d="M8 14 L16 5 L24 14"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, delay: 0.72, ease: EDITORIAL_EASE }}
              />
            </svg>

            <motion.span
              initial={prefersReduced ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.45 }}
              style={{ fontFamily: "var(--font-script)" }}
              className="mt-5 -rotate-3 text-2xl font-semibold text-[#141413] sm:mt-7 sm:text-4xl"
            >
              {PROFILE.fullName}
            </motion.span>
          </div>
        </div>

        {/* Center 3-glyph divider matching the exact bottom of Image 1 / top of Image 2 */}
        <EditorialGlyphTrio className="mt-10 sm:mt-16" />
      </motion.div>
    </section>
  );
}
