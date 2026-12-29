"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import {
  LONG_FORM_FILMS,
  SHOWREEL_CHAPTERS,
  SHOWREEL_ITEM,
  type MediaItem,
} from "@/data/portfolio";
import { EDITORIAL_EASE, ScrollScaleStage } from "./MotionPrimitives";
import { SelectionBox, StarburstIcon } from "./ZineElements";

export function ShowreelSection({
  onSelectMedia,
}: {
  onSelectMedia: (item: MediaItem, list?: MediaItem[]) => void;
}) {
  const prefersReduced = useReducedMotion();
  const [chapterIdx, setChapterIdx] = useState(0);
  const activeChapter = SHOWREEL_CHAPTERS[chapterIdx];
  const allFilms = [SHOWREEL_ITEM, ...LONG_FORM_FILMS];

  const [leadFilm, secondFilm, thirdFilm] = LONG_FORM_FILMS;

  return (
    <section
      id="showreel"
      className="relative mx-auto w-full max-w-[1360px] scroll-mt-20 px-6 py-24 sm:px-10 sm:py-32"
    >
      {/* Creative bold editorial header */}
      <div className="mb-12 flex flex-col justify-between gap-6 border-b-2 border-[#141413] pb-7 md:flex-row md:items-end">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <SelectionBox className="bg-white text-[11px] font-bold uppercase tracking-[0.08em] text-[#E61D24]">
              Selected Work
            </SelectionBox>
            <span className="text-xs font-semibold text-[#5C5954]">
              2024 – 2026
            </span>
          </div>

          <h2 className="flex flex-wrap items-center gap-3 font-display text-[clamp(2.5rem,5.4vw,4.4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-[#141413]">
            <span>SHOWREEL</span>
            <StarburstIcon
              className="h-8 w-8 text-[#E61D24] sm:h-11 sm:w-11"
              color="#E61D24"
            />
            <span className="text-[#6B6862]">&amp; FILMS</span>
          </h2>
        </div>

        <p className="max-w-sm text-[15px] leading-relaxed text-[#4A4844]">
          Start with the 90-second reel, then jump into full commercials, documentaries, and live music edits below.
        </p>
      </div>

      {/* Main Showreel 2026 Stage — tactile offset shadow + crisp corner handles */}
      <ScrollScaleStage>
        <div className="relative">
          {/* Corner transform handles framing the showreel */}
          <span className="pointer-events-none absolute -left-[5px] -top-[5px] z-20 h-3 w-3 border-2 border-[#E61D24] bg-white" />
          <span className="pointer-events-none absolute -right-[5px] -top-[5px] z-20 h-3 w-3 border-2 border-[#E61D24] bg-white" />
          <span className="pointer-events-none absolute -bottom-[5px] -left-[5px] z-20 h-3 w-3 border-2 border-[#E61D24] bg-white" />
          <span className="pointer-events-none absolute -bottom-[5px] -right-[5px] z-20 h-3 w-3 border-2 border-[#E61D24] bg-white" />

          <div
            role="button"
            tabIndex={0}
            onClick={() => onSelectMedia(SHOWREEL_ITEM, allFilms)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectMedia(SHOWREEL_ITEM, allFilms);
              }
            }}
            data-cursor="Play Reel"
            className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden border-2 border-[#141413] bg-[#0E0E0E] text-[#F4F4F0] shadow-[10px_10px_0px_#141413] transition-transform duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[14px_14px_0px_#E61D24]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.image}
                initial={prefersReduced ? false : { opacity: 0.25, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={activeChapter.image}
                  alt={activeChapter.label}
                  fill
                  sizes="(max-width: 1360px) 100vw, 1300px"
                  className="ken-burns-active object-cover opacity-90"
                />
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/35" />

            {/* Top cinema frame strip */}
            <div className="relative z-10 flex items-center justify-between p-4 sm:p-7">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#E61D24] px-3 py-1 text-xs font-bold uppercase tracking-[0.06em] text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                {SHOWREEL_ITEM.duration}
              </span>
              <span className="hidden rounded-full bg-black/55 px-3.5 py-1 text-xs font-medium text-white/90 backdrop-blur-sm sm:inline-block">
                {SHOWREEL_ITEM.metrics}
              </span>
            </div>

            {/* Bold center Play button */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <motion.span
                whileHover={{ scale: 1.1 }}
                className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white bg-[#E61D24] text-white shadow-[0_14px_36px_rgba(230,29,36,0.45)] transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24"
              >
                <Play className="ml-1 h-7 w-7 fill-current sm:h-9 sm:w-9" />
              </motion.span>
            </div>

            {/* Bottom title & live waveform */}
            <div className="absolute inset-x-5 bottom-5 z-10 flex flex-col gap-3 sm:inset-x-8 sm:bottom-7 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/75">
                  Now previewing · {activeChapter.label} ({activeChapter.time})
                </p>
                <h3 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-[-0.03em] sm:text-5xl">
                  {SHOWREEL_ITEM.title}
                </h3>
              </div>

              <div className="flex h-7 items-end gap-1.5" aria-hidden="true">
                {[0.4, 0.9, 0.35, 0.85, 1, 0.55, 0.8, 0.45, 0.92, 0.6].map((h, i) => (
                  <span
                    key={i}
                    className="eq-bar w-[3px] rounded-full bg-white"
                    style={{
                      height: `${h * 24}px`,
                      animationDelay: `${i * 0.08}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollScaleStage>

      {/* Interactive Film-Contact-Sheet Chapter Switcher (replaces plain underline tabs) */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {SHOWREEL_CHAPTERS.map((chap, idx) => {
          const active = idx === chapterIdx;
          return (
            <button
              key={chap.label}
              type="button"
              onMouseEnter={() => setChapterIdx(idx)}
              onClick={() => setChapterIdx(idx)}
              className={`group relative overflow-hidden rounded-lg border-2 text-left transition-all duration-200 ${
                active
                  ? "border-[#E61D24] bg-[#141413] text-white shadow-[5px_5px_0px_#E61D24]"
                  : "border-[#141413]/15 bg-white text-[#141413] hover:border-[#141413]"
              }`}
            >
              <div className="relative aspect-[16/7] w-full overflow-hidden">
                <Image
                  src={chap.image}
                  alt={chap.label}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                    active ? "opacity-95" : "opacity-65 grayscale group-hover:grayscale-0"
                  }`}
                />
                <span className="absolute left-2 top-2 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <div className="flex items-center justify-between px-3 py-2.5 text-xs font-bold">
                <span className="uppercase tracking-[0.04em]">{chap.label}</span>
                <span className={`tabular-nums ${active ? "text-[#F87171]" : "text-[#706D67]"}`}>
                  {chap.time}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Creative Staggered Editorial Showcase for the 3 Longer Films */}
      <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Card 01 — Lead Widescreen Showcase */}
        <motion.button
          type="button"
          onClick={() => onSelectMedia(leadFilm, allFilms)}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          whileHover={prefersReduced ? undefined : { y: -6, rotate: 0 }}
          data-cursor="Watch"
          className="group relative flex flex-col text-left lg:col-span-7 lg:-rotate-[0.6deg]"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-[#141413] bg-[#141413] shadow-[9px_9px_0px_#141413] transition-shadow duration-300 group-hover:shadow-[12px_12px_0px_#E61D24]">
            <Image
              src={leadFilm.image}
              alt={leadFilm.title}
              fill
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

            <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[#141413]">
              01 · {leadFilm.category}
            </span>
            <span className="absolute right-4 top-4 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white tabular-nums backdrop-blur-sm">
              {leadFilm.duration}
            </span>

            {/* Bottom hover progress scrubber */}
            <span className="absolute bottom-0 left-0 h-1 w-0 bg-[#E61D24] transition-all duration-700 ease-out group-hover:w-full" />

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
              <div>
                <p className="text-xs font-semibold text-white/80">
                  {leadFilm.client} · {leadFilm.year}
                </p>
                <h4 className="mt-1 font-display text-3xl font-extrabold uppercase leading-none tracking-[-0.03em] sm:text-4xl">
                  {leadFilm.title}
                </h4>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E61D24] text-white transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-2 px-1 sm:flex-row sm:items-center">
            <p className="max-w-lg text-[15px] leading-relaxed text-[#3E3C38]">
              {leadFilm.subtitle}
            </p>
            <SelectionBox className="w-fit shrink-0 bg-white text-[11px] font-bold text-[#141413]">
              {leadFilm.metrics}
            </SelectionBox>
          </div>
        </motion.button>

        {/* Cards 02 & 03 — Staggered Right Column Pairing */}
        <div className="flex flex-col gap-10 lg:col-span-5 lg:mt-10">
          {[secondFilm, thirdFilm].map((film, idx) => (
            <motion.button
              key={film.id}
              type="button"
              onClick={() => onSelectMedia(film, allFilms)}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.1, duration: 0.55, ease: EDITORIAL_EASE }}
              whileHover={prefersReduced ? undefined : { y: -5, rotate: 0 }}
              data-cursor="Watch"
              className={`group flex flex-col text-left ${
                idx === 0 ? "lg:rotate-[0.8deg]" : "lg:-rotate-[0.5deg]"
              }`}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border-2 border-[#141413] bg-[#141413] shadow-[7px_7px_0px_#141413] transition-shadow duration-300 group-hover:shadow-[10px_10px_0px_#E61D24]">
                <Image
                  src={film.image}
                  alt={film.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

                <span className="absolute left-3.5 top-3.5 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-[#141413]">
                  0{idx + 2} · {film.category}
                </span>
                <span className="absolute right-3.5 top-3.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-semibold text-white tabular-nums backdrop-blur-sm">
                  {film.duration}
                </span>

                <span className="absolute bottom-0 left-0 h-1 w-0 bg-[#E61D24] transition-all duration-700 ease-out group-hover:w-full" />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[11px] font-semibold text-white/80">
                      {film.client}
                    </p>
                    <h4 className="font-display text-2xl font-extrabold uppercase leading-none tracking-[-0.025em]">
                      {film.title}
                    </h4>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#141413] transition-all duration-300 group-hover:bg-[#E61D24] group-hover:text-white group-hover:rotate-12">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-3 px-1">
                <p className="text-sm text-[#4A4844]">{film.subtitle}</p>
                <span className="shrink-0 text-xs font-bold text-[#141413]">
                  {film.metrics}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
