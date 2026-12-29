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
 * Crisp organic ripped/torn paper edge transition between graph-paper light sections
 * and crumpled charcoal-black sections, complete with white inner paper-fiber edge.
 */
export function TornPaperEdge({
  position = "top",
  fill = "#F2F2EE",
  fiberColor = "rgba(255,255,255,0.9)",
  variant = "a",
}: {
  position?: "top" | "bottom";
  fill?: string;
  fiberColor?: string;
  variant?: "a" | "b";
}) {
  const pathA =
    "M0,0 L1440,0 L1440,42 L1412,37 L1388,48 L1356,34 L1328,44 L1296,30 L1264,45 L1238,32 L1204,49 L1176,36 L1144,44 L1112,28 L1082,42 L1054,31 L1018,46 L988,33 L958,50 L924,35 L896,43 L862,27 L832,45 L802,32 L768,48 L738,34 L708,42 L674,26 L644,44 L614,31 L578,49 L548,35 L518,43 L484,28 L452,46 L422,33 L388,47 L356,34 L326,44 L292,27 L262,46 L232,33 L196,49 L166,35 L136,43 L102,28 L72,44 L40,34 L16,46 L0,38 Z";

  const pathB =
    "M0,0 L1440,0 L1440,34 L1416,46 L1382,31 L1350,43 L1318,29 L1284,48 L1254,35 L1220,45 L1188,28 L1154,44 L1124,33 L1090,49 L1058,36 L1024,45 L992,27 L960,44 L926,32 L894,48 L860,34 L828,43 L794,28 L762,47 L730,33 L696,45 L662,29 L630,44 L596,31 L564,49 L530,35 L498,44 L464,28 L432,46 L400,32 L366,48 L334,34 L302,43 L268,27 L236,45 L204,33 L170,48 L138,34 L106,44 L72,29 L40,46 L14,35 L0,42 Z";

  const d = variant === "a" ? pathA : pathB;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative z-20 -my-[1px] h-10 w-full overflow-hidden sm:h-14 ${
        position === "bottom" ? "rotate-180" : ""
      }`}
    >
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.22)]"
      >
        {/* Inner torn white paper fiber rim */}
        <path d={d} fill={fiberColor} transform="translate(0, 5)" />
        {/* Outer ripped paper plane */}
        <path d={d} fill={fill} />
      </svg>
    </div>
  );
}

/**
 * Playful transform selection bounding box (like Premiere / After Effects / Photoshop handles).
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
 * SIGNATURE SHOWSTOPPER BAND (adapted directly from the user's reference image):
 * - Organic ripped graph-paper top & bottom transitions
 * - Deep crumpled charcoal-black full-bleed background
 * - Massive curved/slanted white display ticker + starburst icons behind the subject
 * - Sharp jagged polygonal crimson-red (#E61D24) sticker cutout framing the editor portrait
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
    prefersReduced ? [0, 0] : [26, -24]
  );

  // Scissor-cut polygonal silhouettes mirroring the reference's jagged red sticker halo
  const redStickerClip =
    "polygon(50% 0%, 66% 6%, 76% 14%, 82% 28%, 79% 46%, 86% 62%, 98% 82%, 99% 100%, 1% 100%, 3% 80%, 15% 62%, 21% 45%, 18% 26%, 26% 13%, 36% 5%)";
  const portraitClip =
    "polygon(50% 3%, 64% 8%, 73% 16%, 78% 29%, 75% 46%, 82% 64%, 94% 84%, 95% 100%, 5% 100%, 7% 82%, 18% 64%, 25% 46%, 22% 28%, 29% 16%, 38% 8%)";

  return (
    <section
      ref={ref}
      aria-label="Featured editor banner"
      className="relative w-full overflow-x-clip bg-[#0D0D0D]"
    >
      {/* Top ripped graph-paper edge */}
      <TornPaperEdge position="top" fill="#F2F2EE" variant="a" />

      <div className="bg-crumpled-dark relative flex min-h-[360px] w-full items-center justify-center overflow-hidden py-10 sm:min-h-[440px] sm:py-14">
        {/* Decorative tiny transform bounding box accent (nod to reference top-left cue) */}
        <div className="pointer-events-none absolute left-6 top-6 hidden z-30 sm:block lg:left-14">
          <SelectionBox className="bg-[#F2F2EE] text-[10px] font-bold uppercase tracking-[0.08em] text-[#141413] shadow-lg">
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

        {/* Jagged Crimson-Red Sticker Cutout + Portrait breaking forward */}
        <motion.div
          style={{ y: portraitY }}
          className="relative z-10 mt-6 h-[320px] w-[280px] sm:mt-8 sm:h-[420px] sm:w-[360px]"
        >
          {/* Red jagged outer sticker cutout */}
          <div
            aria-hidden="true"
            style={{ clipPath: redStickerClip }}
            className="absolute -inset-x-3 -top-3 bottom-0 bg-[#E61D24] drop-shadow-[0_18px_36px_rgba(0,0,0,0.55)]"
          />

          {/* Inner clipped portrait */}
          <div
            style={{ clipPath: portraitClip }}
            className="absolute inset-0 overflow-hidden bg-[#181816]"
          >
            <Image
              src={PROFILE.portrait}
              alt={`${PROFILE.fullName} portrait cutout`}
              fill
              sizes="(max-width: 640px) 280px, 360px"
              className="object-cover object-top contrast-[1.06]"
            />
          </div>
        </motion.div>
      </div>

      {/* Bottom ripped graph-paper edge */}
      <TornPaperEdge position="bottom" fill="#F2F2EE" variant="b" />
    </section>
  );
}
