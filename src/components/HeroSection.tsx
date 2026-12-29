"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
import { PROFILE, SHOWREEL_CHAPTERS } from "@/data/portfolio";
import { AsteriskMark, EditorMonogram, ToolBadge, type ToolKey } from "./Marks";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { SelectionBox } from "./ZineElements";
import { HandUnderline } from "./ZineDetails";

const TOOL_ORBIT: { key: ToolKey; x: number; y: number; rotate: number }[] = [
  { key: "pr", x: -135, y: -42, rotate: -10 },
  { key: "ae", x: 135, y: -42, rotate: 9 },
  { key: "resolve", x: 0, y: 108, rotate: -4 },
];

const MARQUEE_WORDS = [
  "Commercials",
  "YouTube Videos",
  "Reels & Shorts",
  "Live Music",
  "Documentaries",
  "Color Grading",
  "Sound Design",
];

export function HeroSection({
  onOpenShowreel,
  onHireClick,
}: {
  onOpenShowreel: () => void;
  onHireClick: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [frameIdx, setFrameIdx] = useState(0);
  const [showTools, setShowTools] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const sx = useSpring(mouseX, { damping: 24, stiffness: 180 });
  const sy = useSpring(mouseY, { damping: 24, stiffness: 180 });
  const tiltX = useTransform(sy, [-0.5, 0.5], [4, -4]);
  const tiltY = useTransform(sx, [-0.5, 0.5], [-5, 5]);

  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 500], prefersReduced ? [0, 0] : [0, 40]);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setFrameIdx((i) => (i + 1) % SHOWREEL_CHAPTERS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - r.left) / r.width - 0.5);
    mouseY.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="hero"
      onPointerMove={handleMove}
      className="bg-graph-paper relative flex min-h-[88vh] w-full flex-col justify-between overflow-hidden pt-24"
    >
      <div className="mx-auto grid w-full max-w-[1360px] flex-1 grid-cols-1 items-center gap-12 px-6 py-10 sm:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: Calm minimal editorial headline */}
        <motion.div style={{ y: textY }} className="lg:col-span-6">
          <SelectionBox className="bg-white/90 text-xs font-semibold text-[#141413]">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#E61D24]" />
            <span>{PROFILE.availability} · {PROFILE.location.split(" (")[0]}</span>
          </SelectionBox>

          <h1 className="mt-5 text-[clamp(2.9rem,6.8vw,5.4rem)] font-extrabold leading-[0.96] tracking-[-0.045em] text-[#141413]">
            Clean cuts,
            <span className="relative block w-fit text-[#75726B]">
              good pacing.
              <HandUnderline className="mt-1 max-w-[360px]" />
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-[1.65] text-[#4A4844] sm:text-lg">
            {PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenShowreel}
              data-cursor="Play"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#141413] px-6 py-3.5 text-sm font-semibold text-[#F4F4F0] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Watch showreel</span>
            </button>

            <button
              type="button"
              onClick={onHireClick}
              className="inline-flex items-center gap-1.5 rounded-full px-5 py-3.5 text-sm font-semibold text-[#141413] underline-offset-4 hover:underline"
            >
              <span>Get in touch</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Right: Interactive 3D-tilt live teaser reel card OR morphing tools view */}
        <div
          className="relative flex flex-col items-center justify-center lg:col-span-6"
          style={{ perspective: 1100 }}
        >
          <AnimatePresence mode="wait">
            {!showTools ? (
              <motion.button
                key="reel-window"
                type="button"
                onClick={onOpenShowreel}
                data-cursor="Watch"
                style={{ rotateX: tiltX, rotateY: tiltY }}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                className="group relative aspect-[16/10] w-full max-w-[600px] overflow-hidden rounded-2xl bg-[#141413] shadow-[0_28px_70px_rgba(0,0,0,0.16)]"
              >
                {SHOWREEL_CHAPTERS.map((chap, idx) => (
                  <motion.div
                    key={chap.image}
                    animate={{ opacity: idx === frameIdx ? 1 : 0 }}
                    transition={{ duration: 0.55 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={chap.image}
                      alt={chap.label}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="ken-burns-active object-cover"
                    />
                  </motion.div>
                ))}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#141413] shadow-xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </div>
                <div className="absolute inset-x-5 bottom-4 flex items-center justify-between text-xs font-medium text-white/90">
                  <span>Showreel 2026</span>
                  <span className="tabular-nums">01:32</span>
                </div>
              </motion.button>
            ) : (
              <motion.div
                key="tools-window"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                className="relative flex aspect-[16/10] w-full max-w-[600px] items-center justify-center rounded-2xl border border-[#141413]/10 bg-[#EAEAE4]"
              >
                <EditorMonogram className="h-24 w-28" />
                {TOOL_ORBIT.map((t) => (
                  <motion.div
                    key={t.key}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1, x: t.x, y: t.y, rotate: t.rotate }}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    className="absolute"
                  >
                    <ToolBadge tool={t.key} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle switcher below teaser */}
          <div className="mt-4 flex items-center gap-4 text-xs font-medium text-[#5C5954]">
            <button
              type="button"
              onClick={() => setShowTools(false)}
              className={!showTools ? "font-semibold text-[#141413] underline underline-offset-4" : "hover:text-[#141413]"}
            >
              Showreel preview
            </button>
            <span className="text-[#C4C0B8]">·</span>
            <button
              type="button"
              onClick={() => setShowTools(true)}
              className={showTools ? "font-semibold text-[#141413] underline underline-offset-4" : "hover:text-[#141413]"}
            >
              Software I use
            </button>
          </div>
        </div>
      </div>

      {/* Subtle hairline marquee ribbon */}
      <div className="overflow-hidden border-t border-[#141413]/10 bg-transparent py-3.5 text-[#3A3834]">
        <div className="marquee-track items-center gap-10" data-paused="false">
          {[...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="flex items-center gap-10 whitespace-nowrap text-xs font-medium tracking-[0.02em]"
            >
              <span>{word}</span>
              <AsteriskMark className="h-2.5 w-2.5 opacity-40" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
