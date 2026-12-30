"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { SelectionBox } from "./ZineElements";
import { InkStamp } from "./ZineDetails";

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
 * Distinct editorial Hero variation:
 * - Selection-box availability eyebrow + crimson EDITION '26 stamp
 * - PORTF [red-accented avatar] LIO wordmark
 * - Red curved arrow + handwritten signature + short descriptor
 * - Quick Watch Showreel / See Reels CTA strip + 3-glyph accent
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
        <div className="relative flex w-full flex-col items-center">
          {/* Top variation row: SelectionBox status + tilted Edition stamp */}
          <div className="mb-4 flex w-full max-w-[1100px] items-center justify-between gap-4 px-1 sm:mb-6">
            <SelectionBox className="bg-white/90 text-[10px] font-bold uppercase tracking-[0.08em] text-[#141413] sm:text-xs">
              <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#E61D24]" />
              <span>Short-Form &amp; Brand Video Editor</span>
            </SelectionBox>

            <InkStamp label="Cut · 2026" rotate={-5} className="bg-white/70 sm:text-xs" />
          </div>

          {/* Centerpiece: PORTF [B&W Illustrated Face w/ subtle red badge backdrop] LIO */}
          <h1
            aria-label={`Portfolio 2026 — ${PROFILE.fullName}`}
            className="flex w-full max-w-[1120px] items-center justify-center font-display font-black uppercase leading-[0.82] tracking-[-0.045em] text-[#141413]"
          >
            <span className="select-none text-[clamp(3.1rem,11.6vw,10rem)]">
              PORTF
            </span>

            <motion.span
              whileHover={prefersReduced ? undefined : { rotate: [-2, 4, -2, 0], scale: 1.06 }}
              transition={{ duration: 0.45 }}
              className="relative -mx-[0.01em] -my-[0.2em] inline-flex h-[clamp(5.2rem,15.5vw,13rem)] w-[clamp(3.7rem,11vw,9.2rem)] shrink-0 items-center justify-center"
            >
              {/* Soft tilted crimson backing disc tying into the banner below */}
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

            <span className="select-none text-[clamp(3.1rem,11.6vw,10rem)]">
              LIO
            </span>
          </h1>

          {/* Crimson curved arrow + cursive signature + tagline */}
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
                cuts that keep people watching
              </span>
            </div>
          </div>
        </div>

        {/* Clean quick action pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10">
          <button
            type="button"
            onClick={() =>
              document.getElementById("showreel")?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#F5F1EA] transition-all hover:scale-[1.03] hover:bg-[#E61D24]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>Watch Showreel</span>
          </button>

          <button
            type="button"
            onClick={() =>
              document.getElementById("autoplay-wall")?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-[#141413]/20 bg-white/80 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#141413] transition-colors hover:border-[#141413]"
          >
            <span>Explore Reels</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 3-glyph accent divider (middle sparkle in crimson) */}
        <EditorialGlyphTrio className="mt-10 sm:mt-12" />
      </motion.div>
    </section>
  );
}
