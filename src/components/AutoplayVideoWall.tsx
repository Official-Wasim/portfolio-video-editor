"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import {
  AUTOPLAY_WALL_3,
  AUTOPLAY_WALL_5,
  type MediaItem,
} from "@/data/portfolio";
import { EDITORIAL_EASE, ParallaxColumn } from "./MotionPrimitives";
import { TornPaperEdge } from "./ZineElements";

function AutoplayTile({
  item,
  index,
  paused,
  onSelect,
}: {
  item: MediaItem;
  index: number;
  paused: boolean;
  onSelect: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const frames = item.previewFrames?.length ? item.previewFrames : [item.image];
  const captions = item.captionBeats ?? [];
  const [frameIdx, setFrameIdx] = useState(0);
  const [progress, setProgress] = useState((index * 17) % 85);

  useEffect(() => {
    if (paused || prefersReduced || item.videoUrl) return;
    const cycleMs = 2600 + (index % 3) * 420;
    const tickMs = 90;

    const pTimer = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + (tickMs / cycleMs) * 100));
    }, tickMs);
    const cTimer = window.setInterval(() => {
      setFrameIdx((f) => (f + 1) % frames.length);
    }, cycleMs);

    return () => {
      window.clearInterval(pTimer);
      window.clearInterval(cTimer);
    };
  }, [paused, prefersReduced, item.videoUrl, frames.length, index]);

  const activeCaption = captions.length ? captions[frameIdx % captions.length] : null;
  const motionClass = index % 2 === 0 ? "reel-motion-a" : "reel-motion-b";

  return (
    <button
      type="button"
      onClick={onSelect}
      data-cursor="Play"
      className="group flex w-full flex-col text-left"
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-[#1F1F1D]">
        {item.videoUrl ? (
          <video
            src={item.videoUrl}
            poster={item.image}
            autoPlay={!paused}
            muted
            loop
            playsInline
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <AnimatePresence mode="sync">
            <motion.div
              key={`${item.id}-${frameIdx}`}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0"
            >
              <Image
                src={frames[frameIdx]}
                alt={item.title}
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className={`object-cover ${motionClass} ${paused ? "reel-paused" : ""}`}
              />
            </motion.div>
          </AnimatePresence>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

        {/* Simple play icon on hover */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#141413]">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
        </div>

        {/* Bottom animated line & loop progress bar */}
        <div className="absolute inset-x-3 bottom-3">
          {activeCaption && (
            <p className="font-display text-base font-bold leading-tight text-white drop-shadow sm:text-lg">
              {activeCaption}
            </p>
          )}
          <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/25">
            <div
              className="h-full bg-white transition-[width] duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Clean caption outside the frame (minimal editorial style) */}
      <div className="mt-2.5 flex items-baseline justify-between gap-2 px-0.5">
        <span className="truncate text-sm font-medium text-[#F4F4F0]">
          {item.title}
        </span>
        <span className="shrink-0 text-xs text-white/50">{item.duration}</span>
      </div>
      <p className="px-0.5 text-xs text-white/50">
        {item.client} · {item.metrics}
      </p>
    </button>
  );
}

/**
 * Full-bleed dark band contrasting cleanly with the warm alabaster page sections.
 */
export function AutoplayVideoWall({
  onSelectMedia,
}: {
  onSelectMedia: (item: MediaItem, list?: MediaItem[]) => void;
}) {
  const [paused, setPaused] = useState(false);
  const allReels = [...AUTOPLAY_WALL_5, ...AUTOPLAY_WALL_3];

  return (
    <section
      id="autoplay-wall"
      className="w-full scroll-mt-16 bg-transparent text-[#F4F4F0]"
    >
      <TornPaperEdge src="/assets/torn-top-2.png" className="-mb-[2px]" />
      <div className="bg-crumpled-dark py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
        <div className="mb-12 flex flex-col gap-6 border-b border-white/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/50">
              Short-Form &amp; Motion
            </p>
            <h2 className="mt-2 text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
              Vertical reels wall
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/65">
              A live grid of recent Reels, Shorts, and motion ads playing on mute. Click any video to see the full project note.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Play all</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause all</span>
              </>
            )}
          </button>
        </div>

        {/* 5-column tight autoplay row */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {AUTOPLAY_WALL_5.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.05, duration: 0.45, ease: EDITORIAL_EASE }}
            >
              <AutoplayTile
                item={item}
                index={idx}
                paused={paused}
                onSelect={() => onSelectMedia(item, allReels)}
              />
            </motion.div>
          ))}
        </div>

        {/* 3-column offset parallax vertical showcase */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {AUTOPLAY_WALL_3.map((item, idx) => (
            <ParallaxColumn
              key={item.id}
              offset={idx === 1 ? -18 : 16}
            >
              <AutoplayTile
                item={item}
                index={idx + 5}
                paused={paused}
                onSelect={() => onSelectMedia(item, allReels)}
              />
            </ParallaxColumn>
          ))}
        </div>
      </div>
      </div>
      <TornPaperEdge src="/assets/torn-bottom-2.png" className="-mt-[2px]" />
    </section>
  );
}
