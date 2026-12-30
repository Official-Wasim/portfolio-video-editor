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
 * so the continuous graph-paper grid shows seamlessly right through every tear.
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
 * Exact reference Image 3 band:
 * - Organic ripped graph-paper top & bottom transitions
 * - Deep crumpled matte-black paper background
 * - Curved/tilted sweeping white display text: FOLIO  [red-halo portrait]  2026
 * - Red jagged sticker halo + chest-up portrait breaking dramatically UP over the top tear!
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
    prefersReduced ? ["0%", "0%"] : ["-5%", "5%"]
  );
  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [18, -16]
  );

  return (
    <section
      ref={ref}
      aria-label="Portfolio 2026 featured banner"
      className="relative z-10 w-full overflow-x-clip bg-transparent"
    >
      {/* Top organic torn paper edge */}
      <TornPaperEdge src="/assets/torn-top-1.png" className="-mb-[2px]" />

      <div className="bg-crumpled-dark relative flex min-h-[340px] w-full items-end justify-center overflow-visible sm:min-h-[430px]">
        {/* Sweeping white FOLIO  ·  2026 display text curving subtly behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <motion.div
            style={{ x: marqueeX }}
            className="flex min-w-max -rotate-2 items-center gap-[clamp(11rem,23vw,23rem)] whitespace-nowrap font-display text-[clamp(4.4rem,12vw,10.5rem)] font-black uppercase leading-none tracking-[-0.04em] text-[#F7F7F3]"
          >
            <span>FOLIO</span>
            <span>2026</span>
          </motion.div>
        </div>

        {/* Red-halo portrait cutout peeking dramatically up past the top ripped paper edge */}
        <motion.div
          style={{ y: portraitY }}
          className="relative z-30 -mb-2 -mt-36 w-[300px] sm:-mb-3 sm:-mt-48 sm:w-[410px] md:-mt-56 md:w-[460px]"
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

      {/* Bottom organic torn paper edge */}
      <TornPaperEdge src="/assets/torn-bottom-1.png" className="-mt-[2px]" />
    </section>
  );
}
