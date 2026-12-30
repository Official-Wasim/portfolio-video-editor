"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

/**
 * Sharp 10-point zine starburst glyph.
 */
export function StarburstIcon({
  className = "w-8 h-8",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 0L22.9 13.5L34.1 5.9L26.5 17.1L40 20L26.5 22.9L34.1 34.1L22.9 26.5L20 40L17.1 26.5L5.9 34.1L13.5 22.9L0 20L13.5 17.1L5.9 5.9L17.1 13.5L20 0Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * The 3 iconic white editorial glyphs inside the dark ribbon marquee.
 */
function WhiteGlyphTrio() {
  return (
    <span className="inline-flex shrink-0 items-center gap-3 text-[#F7F7F3] sm:gap-4" aria-hidden="true">
      <svg viewBox="0 0 36 36" fill="currentColor" className="h-9 w-9 sm:h-12 sm:w-12 md:h-14 md:w-14">
        <path d="M18 0l2.8 11.2L30.7 5.3l-5.9 9.9L36 18l-11.2 2.8 5.9 9.9-9.9-5.9L18 36l-2.8-11.2-9.9 5.9 5.9-9.9L0 18l11.2-2.8-5.9-9.9 9.9 5.9L18 0z" />
      </svg>
      <svg viewBox="0 0 36 36" fill="currentColor" className="h-9 w-9 sm:h-12 sm:w-12 md:h-14 md:w-14">
        <path d="M18 1C19.8 11.2 24.8 16.2 35 18C24.8 19.8 19.8 24.8 18 35C16.2 24.8 11.2 19.8 1 18C11.2 16.2 16.2 11.2 18 1Z" />
      </svg>
      <svg viewBox="0 0 36 36" fill="currentColor" className="h-9 w-9 sm:h-12 sm:w-12 md:h-14 md:w-14">
        <circle cx="18" cy="9.8" r="6.2" />
        <circle cx="18" cy="26.2" r="6.2" />
        <circle cx="9.8" cy="18" r="6.2" />
        <circle cx="26.2" cy="18" r="6.2" />
        <rect x="13" y="13" width="10" height="10" />
      </svg>
    </span>
  );
}

/**
 * Real organic hand-ripped paper edge PNG with transparent background
 * so the continuous background pattern shows seamlessly right through every tear.
 */
export function TornPaperEdge({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-14 w-full overflow-hidden sm:h-[76px] md:h-[90px] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        className="block h-full w-full select-none object-fill"
      />
    </div>
  );
}

/**
 * Playful transform selection bounding box (Premiere / After Effects / Photoshop handles).
 */
export function SelectionBox({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`relative inline-flex items-center border border-[#E61D24] px-2.5 py-1 ${className}`}
    >
      <span className="pointer-events-none absolute -left-[3.5px] -top-[3.5px] h-[6px] w-[6px] border border-[#E61D24] bg-white" />
      <span className="pointer-events-none absolute -right-[3.5px] -top-[3.5px] h-[6px] w-[6px] border border-[#E61D24] bg-white" />
      <span className="pointer-events-none absolute -bottom-[3.5px] -left-[3.5px] h-[6px] w-[6px] border border-[#E61D24] bg-white" />
      <span className="pointer-events-none absolute -bottom-[3.5px] -right-[3.5px] h-[6px] w-[6px] border border-[#E61D24] bg-white" />
      {children}
    </span>
  );
}

/**
 * EXACT reference stacking order:
 *   z-10 : Top torn-paper edge (standing portrait above flows straight onto it)
 *   z-20 : Dark crumpled band + continuous italic white marquee with ✸ ✦ ♣ glyphs
 *   z-25 : Red-halo portrait cutout rising UP ABOVE the top torn paper edge
 *   z-30 : Bottom torn-paper edge (#F5F1EA) overlapping cleanly IN FRONT of the bottom shoulders!
 */
export function CreatorCutoutBand() {
  const prefersReduced = useReducedMotion();

  const words = [
    "VIDEO EDITOR",
    "COLORIST",
    "STORYTELLER",
    "VIDEO EDITOR",
    "COLORIST",
    "STORYTELLER",
  ];

  return (
    <section
      aria-label="Featured editor banner"
      className="relative z-10 w-full overflow-x-clip bg-transparent"
    >
      {/* Top organic torn paper edge (z-0 so portrait in dark container cleanly rises ABOVE it!) */}
      <TornPaperEdge src="/assets/torn-top-1.png" className="z-0 -mb-[2px]" />

      {/* Dark crumpled full-bleed center band — shorter height so head overflows cleanly into the upper section! */}
      <div className="bg-crumpled-dark relative z-20 flex h-[210px] w-full items-end justify-center overflow-visible sm:h-[250px] md:h-[275px]">
        {/* Continuous italic white marquee ribbon — rotate the outer viewport-wide wrapper so a 6000px track never drifts vertically! */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center overflow-hidden"
        >
          <div className="w-full -rotate-[1.5deg]">
            <div
              className="marquee-track items-center gap-8 sm:gap-12"
              data-paused={prefersReduced ? "true" : "false"}
            >
              {words.map((word, i) => (
                <span
                  key={`${word}-${i}`}
                  className="flex shrink-0 items-center gap-8 sm:gap-12"
                >
                  <span className="whitespace-nowrap font-display text-[clamp(3.8rem,8.5vw,7.4rem)] font-black italic uppercase leading-none tracking-[-0.04em] text-[#F7F7F3]">
                    {word}
                  </span>
                  <WhiteGlyphTrio />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Red-halo portrait cutout rising dramatically ABOVE the top tear & tucked BEHIND the bottom tear! */}
        <motion.div
          initial={prefersReduced ? false : { y: 18, opacity: 0.9 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          style={{ clipPath: "inset(0 0 28px 0)" }}
          className="relative z-20 -mt-36 mb-0 w-[290px] sm:-mt-44 sm:w-[390px] md:-mt-52 md:w-[445px]"
        >
          <Image
            src="/assets/portrait-red-cutout.png"
            alt={`${PROFILE.fullName} portrait cutout`}
            width={608}
            height={593}
            priority
            className="h-auto w-full select-none"
          />
        </motion.div>
      </div>

      {/* Bottom torn-paper cover using live .bg-graph-paper + alpha mask so dots & grid blend 100% seamlessly! */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-30 -mt-14 h-16 w-full sm:-mt-[76px] sm:h-[82px] md:-mt-[88px] md:h-[94px]"
      >
        <div
          className="bg-graph-paper absolute inset-0"
          style={{
            WebkitMaskImage: 'url("/assets/torn-bottom-mask.png")',
            maskImage: 'url("/assets/torn-bottom-mask.png")',
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/torn-bottom-lip.png"
          alt=""
          className="relative z-10 block h-full w-full select-none object-fill"
        />
      </div>
    </section>
  );
}
