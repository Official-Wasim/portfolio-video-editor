"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { PROFILE } from "@/data/portfolio";

/**
 * Sharp 10-point zine starburst (matches the white star glyph in the reference band).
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
 * REAL organic hand-ripped paper edge PNG with transparent top/bottom so the
 * continuous graph-paper grid shows seamlessly RIGHT through every jagged fiber tear!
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
      className={`pointer-events-none relative z-20 h-14 w-full overflow-hidden sm:h-[76px] md:h-[90px] ${className}`}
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
 * SIGNATURE SHOWSTOPPER BAND:
 * - Seamless transparent organic ripped-paper PNGs exposing the live graph-paper grid
 * - Deep crumpled charcoal-black full-bleed center band
 * - Sweeping slightly-tilted white scroll-linked marquee + starbursts
 * - True transparent chest-up cutout portrait with sharp jagged crimson-red (#E61D24) halo
 *   breaking dynamically UP past the torn paper edge!
 */
export function CreatorCutoutBand() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const marqueeX = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["-10%", "8%"]
  );
  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [22, -20]
  );

  return (
    <section
      ref={ref}
      aria-label="Featured editor banner"
      className="relative w-full overflow-x-clip bg-transparent"
    >
      {/* Top organic torn paper edge — transparent above so graph grid continues uninterrupted! */}
      <TornPaperEdge src="/assets/torn-top-1.png" className="-mb-[2px]" />

      <div className="bg-crumpled-dark relative flex min-h-[340px] w-full items-end justify-center overflow-visible sm:min-h-[420px]">
        {/* Decorative transform bounding box accent */}
        <div className="pointer-events-none absolute left-6 top-4 z-30 hidden sm:block lg:left-14">
          <SelectionBox className="bg-[#F2F2EE] text-[10px] font-bold uppercase tracking-[0.08em] text-[#141413] shadow-md">
            {PROFILE.roleLine}
          </SelectionBox>
        </div>

        {/* Massive sweeping tilted white display marquee behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center overflow-hidden"
        >
          <motion.div
            style={{ x: marqueeX }}
            className="flex min-w-max -rotate-2 items-center gap-8 whitespace-nowrap font-display text-[clamp(4.4rem,13vw,11rem)] font-extrabold uppercase leading-none tracking-[-0.04em] text-[#F7F7F3] sm:gap-12"
          >
            <span>EDITOR</span>
            <StarburstIcon className="h-12 w-12 shrink-0 sm:h-20 sm:w-20" color="#F7F7F3" />
            <span>STORYTELLER</span>
            <StarburstIcon className="h-12 w-12 shrink-0 sm:h-20 sm:w-20" color="#F7F7F3" />
            <span>COLORIST</span>
            <StarburstIcon className="h-12 w-12 shrink-0 sm:h-20 sm:w-20" color="#F7F7F3" />
            <span>EDITOR</span>
          </motion.div>
        </div>

        {/* True transparent chest-up cutout portrait breaking out past the top tear! */}
        <motion.div
          style={{ y: portraitY }}
          className="relative z-30 -mb-6 -mt-20 w-[290px] sm:-mb-9 sm:-mt-28 sm:w-[400px] md:w-[440px]"
        >
          <Image
            src="/assets/portrait-red-cutout.png"
            alt={`${PROFILE.fullName} portrait cutout`}
            width={608}
            height={593}
            priority
            className="h-auto w-full select-none drop-shadow-[0_24px_38px_rgba(0,0,0,0.45)]"
          />
        </motion.div>
      </div>

      {/* Bottom organic torn paper edge — transparent below so graph grid continues uninterrupted! */}
      <TornPaperEdge src="/assets/torn-bottom-1.png" className="-mt-[2px]" />
    </section>
  );
}
