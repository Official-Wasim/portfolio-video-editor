"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { AsteriskMark, CrosshairMark } from "./Marks";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Brief, crisp opening shutter reveal that settles quickly into the real website.
 */
export function CinemaPreloader({ onComplete }: { onComplete?: () => void }) {
  const prefersReduced = useReducedMotion();
  const [done, setDone] = useState(Boolean(prefersReduced));
  const [progress, setProgress] = useState(prefersReduced ? 100 : 0);

  useEffect(() => {
    if (prefersReduced) {
      onComplete?.();
      return;
    }
    const start = performance.now();
    const duration = 750;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 120);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.58, ease: EDITORIAL_EASE },
          }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#141413] p-6 text-[#F5F1EA] sm:p-10"
          aria-hidden="true"
        >
          {/* Top camera HUD */}
          <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
            <span className="inline-flex items-center gap-2 text-white">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#E61D24]" />
              <span>REC · FAISAL SHAH</span>
            </span>
            <span>24 FPS · 4K</span>
          </div>

          {/* Center viewfinder counter + mini NLE timeline bar */}
          <div className="relative mx-auto flex w-full max-w-md flex-col items-center px-8 py-10">
            <span className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l-2 border-t-2 border-[#E61D24]" />
            <span className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r-2 border-t-2 border-[#E61D24]" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#E61D24]" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#E61D24]" />

            <span className="font-display text-6xl font-black tabular-nums tracking-[-0.05em] text-[#F5F1EA] sm:text-8xl">
              {String(progress).padStart(2, "0")}
              <span className="text-[#E61D24]">%</span>
            </span>

            {/* Live mini timeline filling smoothly with crimson razor playhead */}
            <div className="relative mt-6 w-full rounded bg-white/10 p-1.5">
              <div className="h-2 w-full overflow-hidden rounded-[2px] bg-white/10">
                <div
                  className="h-full bg-[#F5F1EA] transition-[width] duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-1 h-1 w-full overflow-hidden rounded-[2px] bg-white/10">
                <div
                  className="h-full bg-[#22C55E] transition-[width] duration-75"
                  style={{ width: `${Math.min(100, progress * 1.04)}%` }}
                />
              </div>
              <span
                className="absolute bottom-0 top-0 w-[2px] bg-[#E61D24] shadow-[0_0_8px_rgba(230,29,36,0.9)]"
                style={{ left: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom status */}
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
            <span>Loading cuts</span>
            <span>00:00:{String(Math.round((progress / 100) * 24)).padStart(2, "0")}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Clean, readable editorial section header with scroll-linked kinetic tilt & corner marks.
 */
export function KineticDivider({
  id,
  label,
  subtitle,
  eyebrow,
}: {
  id?: string;
  label: string;
  subtitle?: string;
  eyebrow?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const skewX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReduced ? [0, 0, 0] : [-6, 0, 4]
  );
  const rotateCross = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReduced ? [0, 0, 0] : [0, 45, 90]
  );
  const rotateStar = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [0, 150]
  );

  return (
    <div
      id={id}
      ref={ref}
      className="relative mx-auto w-full max-w-[1360px] scroll-mt-20 px-6 pb-10 pt-20 sm:px-10 sm:pt-28"
    >
      <div className="flex items-start justify-between gap-6 border-t border-[#141413]/12 pt-8">
        <div className="max-w-2xl">
          {eyebrow && (
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={isInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#E61D24]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E61D24]" />
              {eyebrow}
            </motion.p>
          )}

          <motion.div style={{ skewX }} className="overflow-hidden">
            <motion.h2
              initial={prefersReduced ? false : { y: "95%", opacity: 0 }}
              animate={isInView ? { y: "0%", opacity: 1 } : undefined}
              transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
              className="text-[clamp(2rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#141413]"
            >
              {label}
            </motion.h2>
          </motion.div>

          {subtitle && (
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.1, ease: EDITORIAL_EASE }}
              className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#4A4844] sm:text-base"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        <div className="hidden items-center gap-3 pt-2 text-[#9A9690] sm:flex">
          <motion.div style={{ rotate: rotateStar }}>
            <AsteriskMark className="h-4 w-4" />
          </motion.div>
          <motion.div style={{ rotate: rotateCross }}>
            <CrosshairMark className="h-4 w-4" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/**
 * Masked display headline reveal.
 */
export function MaskedLines({
  lines,
  className = "",
  delay = 0,
}: {
  lines: string[];
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <div ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={line} className="block overflow-hidden pb-[0.05em]">
          <motion.span
            className="block"
            initial={prefersReduced ? false : { y: "100%" }}
            animate={isInView ? { y: "0%" } : undefined}
            transition={{
              duration: 0.6,
              delay: delay + i * 0.08,
              ease: EDITORIAL_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

/**
 * Scroll-linked scale & vertical entrance wrapper for featured video stages.
 */
export function ScrollScaleStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [1, 1] : [0.94, 1]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [28, 0]
  );

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Scroll-linked vertical parallax offset wrapper for mosaic columns.
 */
export function ParallaxColumn({
  children,
  offset = 20,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [offset, -offset]
  );

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Smooth count-up metric number triggered when scrolled into view.
 */
export function CountUpMetric({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!isInView || prefersReduced) return;
    const start = performance.now();
    const duration = 1100;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, prefersReduced, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/**
 * Compact desktop-only cursor pill sized strictly to its label.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.45 };
  const x = useSpring(-100, springConfig);
  const y = useSpring(-100, springConfig);

  useEffect(() => {
    if (prefersReduced) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      setLabel(target?.getAttribute("data-cursor") ?? null);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [prefersReduced, x, y]);

  if (prefersReduced) return null;

  return (
    <div
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-[100]"
      aria-hidden="true"
    >
      <motion.div
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: label ? 1 : 0.65,
        }}
        transition={{ duration: 0.14, ease: "easeOut" }}
        className="fixed left-0 top-0 inline-flex h-fit w-fit items-center justify-center rounded-full bg-[#141413] text-[#F4F4F0] shadow-[0_8px_24px_rgba(0,0,0,0.22)]"
      >
        {label ? (
          <span className="whitespace-nowrap px-3.5 py-2 text-[11px] font-semibold tracking-[0.04em] leading-none">
            {label}
          </span>
        ) : (
          <span className="block h-3 w-3" />
        )}
      </motion.div>
    </div>
  );
}
