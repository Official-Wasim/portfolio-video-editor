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
 * Concave inward-curved panoramic white text ribbon (sits higher at left/right edges,
 * dips gently down behind the portrait like a subtle 3D cylinder wrap).
 */
/**
 * 3D concave panoramic marquee (curves forward on right & left edges and recedes
 * into the backside behind the portrait, scrolling right -> middle -> left).
 */
function CurvedInwardMarquee({ paused }: { paused: boolean }) {
  const items = [
    "VIDEO EDITOR",
    "COLORIST",
    "STORYTELLER",
    "VIDEO EDITOR",
    "COLORIST",
    "STORYTELLER",
  ];

  const track = (
    <div
      className="marquee-track items-center gap-10 sm:gap-14"
      data-paused={paused ? "true" : "false"}
    >
      {items.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="flex shrink-0 items-center gap-10 sm:gap-14"
        >
          <span className="whitespace-nowrap font-display text-[clamp(4.2rem,9.5vw,8.6rem)] font-black italic uppercase leading-none tracking-[-0.04em] text-[#F7F7F3]">
            {word}
          </span>
          <span className="inline-flex shrink-0 items-center gap-3 text-[#F7F7F3]" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="currentColor" className="h-9 w-9 sm:h-12 sm:w-12">
              <path d="M18 0l2.8 11.2L30.7 5.3l-5.9 9.9L36 18l-11.2 2.8 5.9 9.9-9.9-5.9L18 36l-2.8-11.2-9.9 5.9 5.9-9.9L0 18l11.2-2.8-5.9-9.9 9.9 5.9L18 0z" />
            </svg>
            <svg viewBox="0 0 36 36" fill="currentColor" className="h-9 w-9 sm:h-12 sm:w-12">
              <path d="M18 1C19.8 11.2 24.8 16.2 35 18C24.8 19.8 19.8 24.8 18 35C16.2 24.8 11.2 19.8 1 18C11.2 16.2 16.2 11.2 18 1Z" />
            </svg>
            <svg viewBox="0 0 36 36" fill="currentColor" className="h-9 w-9 sm:h-12 sm:w-12">
              <circle cx="18" cy="9.8" r="6.2" />
              <circle cx="18" cy="26.2" r="6.2" />
              <circle cx="9.8" cy="18" r="6.2" />
              <circle cx="26.2" cy="18" r="6.2" />
              <rect x="13" y="13" width="10" height="10" />
            </svg>
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center overflow-hidden"
    >
      {/* Left wing: perspective directly on parent so Chromium preserves true 3D depth! */}
      <div
        className="relative flex h-full w-1/2 items-center"
        style={{ perspective: "320px", perspectiveOrigin: "right center" }}
      >
        <div
          className="flex h-full w-[200%] items-center"
          style={{
            transform: "translateZ(-60px) rotateY(28deg) scale(1.02)",
            transformOrigin: "right center",
          }}
        >
          {track}
        </div>
      </div>

      {/* Right wing: mirrors inward toward center backside */}
      <div
        className="relative flex h-full w-1/2 items-center"
        style={{ perspective: "320px", perspectiveOrigin: "left center" }}
      >
        <div
          className="flex h-full w-[200%] -translate-x-1/2 items-center"
          style={{
            transform: "translateZ(-60px) rotateY(-28deg) scale(1.02)",
            transformOrigin: "left center",
          }}
        >
          {track}
        </div>
      </div>
    </div>
  );
}

/**
 * EXACT reference stacking order:
 *   z-0  : Top torn-paper edge
 *   z-20 : Dark crumpled band + inward-curved panoramic white text & ✸ ✦ ♣ glyphs
 *   z-20 : Red-halo portrait cutout rising UP ABOVE the top torn paper edge
 *   z-30 : Bottom torn-paper edge (live masked .bg-graph-paper) tucked in front of bottom shoulders
 */
export function CreatorCutoutBand() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Featured editor banner"
      className="relative z-10 w-full overflow-x-clip bg-transparent"
    >
      {/* Top organic torn paper edge (z-0 so portrait in dark container cleanly rises ABOVE it!) */}
      <TornPaperEdge src="/assets/torn-top-1.png" className="z-0 -mb-[2px]" />

      {/* Dark crumpled full-bleed center band — shorter height so head overflows cleanly into the upper section! */}
      <div className="bg-crumpled-dark relative z-20 flex h-[210px] w-full items-end justify-center overflow-visible sm:h-[250px] md:h-[275px]">
        {/* Inward-curved panoramic marquee ribbon dipping down behind the portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <CurvedInwardMarquee paused={Boolean(prefersReduced)} />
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
