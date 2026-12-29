"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import {
  AUTOPLAY_WALL_3,
  AUTOPLAY_WALL_5,
  type MediaItem,
} from "@/data/portfolio";
import { TornPaperEdge } from "./ZineElements";

function AutoplayTile({
  item,
  index,
  activeFrame,
  paused,
  onSelect,
}: {
  item: MediaItem;
  index: number;
  activeFrame: number;
  paused: boolean;
  onSelect: () => void;
}) {
  const frames = item.previewFrames?.length ? item.previewFrames : [item.image];
  const captions = item.captionBeats ?? [];
  const frameIdx = activeFrame % frames.length;
  const caption = captions.length ? captions[frameIdx % captions.length] : null;
  const cycleSec = 3.2 + (index % 3) * 0.6;
  const motionClass = index % 2 === 0 ? "reel-motion-a" : "reel-motion-b";

  return (
    <button
      type="button"
      onClick={onSelect}
      data-cursor="Play"
      className="group flex w-full flex-col text-left [contain:layout_style]"
    >
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-[#1B1B19]">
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
          <div className={`relative h-full w-full ${motionClass} ${paused ? "reel-paused" : ""}`}>
            <Image
              src={frames[0]}
              alt={item.title}
              fill
              sizes="(max-width: 1024px) 50vw, 22vw"
              className="object-cover"
            />
            {frames.length > 1 && (
              <Image
                src={frames[1]}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className={`object-cover transition-opacity duration-500 ${
                  frameIdx === 1 ? "opacity-100" : "opacity-0"
                }`}
              />
            )}
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

        {/* Simple play icon on hover */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#141413]">
            <Play className="ml-0.5 h-4 w-4 fill-current" />
          </span>
        </div>

        {/* Pure GPU CSS progress loop bar (zero JS setInterval re-renders!) */}
        <div className="absolute inset-x-3 bottom-3">
          {caption && (
            <p className="font-display text-base font-bold leading-tight text-white drop-shadow sm:text-lg">
              {caption}
            </p>
          )}
          <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/25">
            <div
              className={`reel-progress-bar h-full w-full origin-left bg-white ${
                paused ? "reel-paused" : ""
              }`}
              style={{ animationDuration: `${cycleSec}s` }}
            />
          </div>
        </div>
      </div>

      {/* Clean caption outside the frame */}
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
 * High-performance Vertical Reels Wall:
 * - Zero per-card 90ms JS timers (pure GPU CSS animations for motion & progress bars)
 * - Single shared frame-toggle timer that pauses automatically when scrolled offscreen
 * - Static pre-baked crumpled paper texture (no runtime SVG feTurbulence repaint)
 */
export function AutoplayVideoWall({
  onSelectMedia,
}: {
  onSelectMedia: (item: MediaItem, list?: MediaItem[]) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "200px 0px" });
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);

  const effectivePaused = paused || Boolean(prefersReduced) || !isInView;
  const allReels = [...AUTOPLAY_WALL_5, ...AUTOPLAY_WALL_3];

  // Single lightweight interval switching caption/cut frame every 3.4s ONLY while visible
  useEffect(() => {
    if (effectivePaused) return;
    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % 2);
    }, 3400);
    return () => window.clearInterval(id);
  }, [effectivePaused]);

  return (
    <section
      ref={sectionRef}
      id="autoplay-wall"
      className="w-full scroll-mt-16 bg-transparent text-[#F4F4F0]"
    >
      <TornPaperEdge src="/assets/torn-top-2.png" className="-mb-[2px]" />
      <div className="bg-crumpled-dark py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
          <div className="mb-12 flex flex-col gap-6 border-b border-white/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#E61D24]">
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

          {/* 5-column autoplay row */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {AUTOPLAY_WALL_5.map((item, idx) => (
              <AutoplayTile
                key={item.id}
                item={item}
                index={idx}
                activeFrame={(tick + (idx % 2)) % 2}
                paused={effectivePaused}
                onSelect={() => onSelectMedia(item, allReels)}
              />
            ))}
          </div>

          {/* 3-column staggered vertical showcase (lightweight static offset instead of scroll JS thrash) */}
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {AUTOPLAY_WALL_3.map((item, idx) => (
              <div
                key={item.id}
                className={idx === 1 ? "sm:translate-y-6" : ""}
              >
                <AutoplayTile
                  item={item}
                  index={idx + 5}
                  activeFrame={(tick + (idx % 2)) % 2}
                  paused={effectivePaused}
                  onSelect={() => onSelectMedia(item, allReels)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <TornPaperEdge src="/assets/torn-bottom-2.png" className="-mt-[2px]" />
    </section>
  );
}
