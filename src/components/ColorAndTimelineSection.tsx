"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MoveHorizontal, Pause, Play } from "lucide-react";
import { COLOR_GRADE_SCENES, TIMELINE_TRACKS } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { TornPaperEdge } from "./ZineElements";

export function ColorAndTimelineSection() {
  const prefersReduced = useReducedMotion();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const [playhead, setPlayhead] = useState(26);
  const [timelinePlaying, setTimelinePlaying] = useState(!prefersReduced);
  const [selectedClip, setSelectedClip] = useState({
    name: "Main Grade",
    note: "Balanced shadows, natural skin, clean highlights.",
    track: "Color & Look",
  });

  useEffect(() => {
    if (!timelinePlaying || prefersReduced) return;
    const id = window.setInterval(() => {
      setPlayhead((p) => (p >= 98 ? 0 : +(p + 0.35).toFixed(2)));
    }, 38);
    return () => window.clearInterval(id);
  }, [timelinePlaying, prefersReduced]);

  const activeScene = COLOR_GRADE_SCENES[sceneIdx];

  const updateSplit = (clientX: number, rect: DOMRect) => {
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section
      id="color-craft"
      className="w-full scroll-mt-16 bg-transparent text-[#F4F4F0]"
    >
      <TornPaperEdge src="/assets/torn-top-1.png" className="-mb-[2px]" />
      <div className="bg-crumpled-dark py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10">
        <div className="mb-10 flex flex-col gap-6 border-b border-white/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/50">
              Color &amp; Edit
            </p>
            <h2 className="mt-2 text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
              Before and after
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/65">
              Drag the bar to compare raw camera footage with the finished color grade.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {COLOR_GRADE_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => setSceneIdx(idx)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  idx === sceneIdx
                    ? "bg-[#F4F4F0] text-[#141413]"
                    : "border border-white/20 text-white/75 hover:border-white hover:text-white"
                }`}
              >
                {scene.label}
              </button>
            ))}
          </div>
        </div>

        <div
          data-cursor="Drag"
          className="relative aspect-[16/9] w-full touch-none select-none overflow-hidden rounded-xl bg-black"
          onPointerDown={(e) => {
            setIsDragging(true);
            e.currentTarget.setPointerCapture(e.pointerId);
            updateSplit(e.clientX, e.currentTarget.getBoundingClientRect());
          }}
          onPointerMove={(e) => {
            if (!isDragging) return;
            updateSplit(e.clientX, e.currentTarget.getBoundingClientRect());
          }}
          onPointerUp={() => setIsDragging(false)}
          onPointerCancel={() => setIsDragging(false)}
        >
          <Image
            src={activeScene.image}
            alt={`${activeScene.label} graded`}
            fill
            sizes="(max-width: 1360px) 100vw, 1280px"
            className="pointer-events-none object-cover contrast-[1.16] saturate-[1.24]"
          />

          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
          >
            <Image
              src={activeScene.image}
              alt={`${activeScene.label} raw`}
              fill
              sizes="(max-width: 1360px) 100vw, 1280px"
              className="object-cover brightness-[1.08] contrast-[0.68] saturate-[0.34] sepia-[0.08]"
            />
          </div>

          <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
            Raw
          </span>
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#141413]">
            Graded
          </span>

          <div
            className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-[0_0_20px_rgba(255,255,255,0.6)]"
            style={{ left: `${splitPct}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-[#141413]/90 text-white shadow-xl backdrop-blur-sm">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 text-sm text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="font-medium text-white">{activeScene.camera}</span> — {activeScene.notes}
          </p>
          <input
            type="range"
            min={4}
            max={96}
            value={Math.round(splitPct)}
            onChange={(e) => setSplitPct(Number(e.target.value))}
            aria-label="Adjust before and after color comparison"
            className="w-36 accent-white"
          />
        </div>

        {/* Sleek minimal timeline peek */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="mt-14 border-t border-white/12 pt-10"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setTimelinePlaying((p) => !p)}
                aria-label={timelinePlaying ? "Pause timeline" : "Play timeline"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#141413]"
              >
                {timelinePlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-current" />
                )}
              </button>
              <div>
                <p className="text-sm font-semibold text-white">Inside the timeline</p>
                <p className="text-xs text-white/55">Click any clip to see what it does</p>
              </div>
            </div>

            <div className="text-left text-xs sm:text-right">
              <p className="font-semibold text-white">
                {selectedClip.track} · {selectedClip.name}
              </p>
              <p className="text-white/60">{selectedClip.note}</p>
            </div>
          </div>

          <div
            className="relative overflow-x-auto pb-2"
            onPointerMove={(e) => {
              if (e.buttons === 1) {
                const rect = e.currentTarget.getBoundingClientRect();
                setPlayhead(Math.max(0, Math.min(99, ((e.clientX - rect.left) / rect.width) * 100)));
              }
            }}
          >
            <div className="relative min-w-[660px] space-y-2.5">
              {TIMELINE_TRACKS.map((track) => (
                <div key={track.id} className="grid grid-cols-[115px_1fr] items-center gap-3">
                  <span className="text-xs font-medium text-white/60">{track.label}</span>
                  <div className="relative h-9 rounded-md bg-white/[0.06]">
                    {track.clips.map((clip) => (
                      <button
                        key={clip.name}
                        type="button"
                        onClick={() =>
                          setSelectedClip({
                            name: clip.name,
                            note: clip.note,
                            track: track.label,
                          })
                        }
                        style={{
                          left: `${clip.start}%`,
                          width: `${clip.width}%`,
                          backgroundColor: track.color,
                        }}
                        className="absolute inset-y-1 flex items-center truncate rounded px-2.5 text-left text-[11px] font-medium text-white transition-all hover:brightness-125"
                      >
                        {clip.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div
                className="pointer-events-none absolute bottom-0 top-0 z-10 ml-[127px] w-[2px] bg-[#EF4444]"
                style={{ left: `calc((100% - 127px) * ${playhead / 100})` }}
              >
                <span className="absolute -left-1.5 -top-1.5 h-3 w-3 rotate-45 bg-[#EF4444]" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      </div>
      <TornPaperEdge src="/assets/torn-bottom-1.png" className="-mt-[2px]" />
    </section>
  );
}
