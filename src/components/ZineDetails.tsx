"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_EASE } from "./MotionPrimitives";

/**
 * Translucent slightly-tilted masking tape strip for polaroids & portrait corners.
 */
export function MaskingTape({
  className = "",
  rotate = -12,
}: {
  className?: string;
  rotate?: number;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`pointer-events-none absolute z-30 h-5 w-16 border border-[#D8D3C4]/80 bg-[#F7F3E3]/80 shadow-[0_2px_6px_rgba(0,0,0,0.08)] backdrop-blur-[1px] ${className}`}
    />
  );
}

/**
 * Crisp retro ink stamp badge ("FINAL CUT", "ASSEMBLY", "4K 24FPS").
 */
export function InkStamp({
  label,
  className = "",
  color = "#E61D24",
  rotate = -8,
}: {
  label: string;
  className?: string;
  color?: string;
  rotate?: number;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ color, borderColor: color, transform: `rotate(${rotate}deg)` }}
      className={`pointer-events-none inline-block rounded-[3px] border-2 border-dashed px-2.5 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-[0.14em] opacity-85 ${className}`}
    >
      {label}
    </span>
  );
}

/**
 * Hand-drawn crimson SVG underline that draws itself on scroll entry.
 */
export function HandUnderline({
  className = "",
  color = "#E61D24",
}: {
  className?: string;
  color?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 260 18"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none h-auto w-full ${className}`}
    >
      <motion.path
        d="M3 13 C 58 4, 152 3, 257 10"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
      />
    </svg>
  );
}

const BTS_POLAROIDS = [
  {
    src: "/assets/showreel-hero.jpg",
    caption: "Night shoot prep — city avenue",
    tag: "4K 24FPS",
    rotate: -2.2,
  },
  {
    src: "/assets/longform-doc.jpg",
    caption: "Warm window light documentary cut",
    tag: "STORY CUT",
    rotate: 1.8,
  },
  {
    src: "/assets/grade-street.jpg",
    caption: "Night street whip-pan sequence",
    tag: "MATCH CUT",
    rotate: -1.4,
  },
  {
    src: "/assets/longform-music.jpg",
    caption: "Multi-cam live show sync",
    tag: "FINAL CUT",
    rotate: 2.1,
  },
];

/**
 * Tactile horizontal Polaroid behind-the-scenes strip pinned with masking tape.
 */
export function BehindTheScenesStrip() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Behind the scenes frames"
      className="mx-auto w-full max-w-[1360px] px-6 pb-24 pt-6 sm:px-10 sm:pb-28 sm:pt-8"
    >
      <div className="mb-10 flex flex-col justify-between gap-3 border-t border-[#141413]/12 pt-14 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#E61D24]">
            Cutting Room Notes
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-[-0.03em] text-[#141413] sm:text-3xl">
            Frames from the process
          </h2>
        </div>
        <InkStamp label="Raw to final" rotate={-4} className="w-fit" />
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {BTS_POLAROIDS.map((shot, idx) => (
          <motion.figure
            key={shot.caption}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: idx * 0.06, duration: 0.45, ease: EDITORIAL_EASE }}
            whileHover={prefersReduced ? undefined : { y: -6, rotate: 0 }}
            style={prefersReduced ? undefined : { rotate: `${shot.rotate}deg` }}
            className="relative bg-white p-3 pb-6 shadow-[0_14px_30px_rgba(0,0,0,0.09)] ring-1 ring-[#141413]/10 transition-shadow hover:shadow-[0_18px_36px_rgba(0,0,0,0.14)]"
          >
            <MaskingTape
              className="-top-2.5 left-1/2 -translate-x-1/2"
              rotate={idx % 2 === 0 ? -5 : 6}
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141413]">
              <Image
                src={shot.src}
                alt={shot.caption}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 23vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3.5 flex items-center justify-between gap-2 px-0.5">
              <span className="text-xs font-medium text-[#3A3834]">
                {shot.caption}
              </span>
              <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.06em] text-[#E61D24]">
                {shot.tag}
              </span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
