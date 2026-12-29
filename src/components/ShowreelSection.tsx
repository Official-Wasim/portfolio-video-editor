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
import {
  EDITORIAL_EASE,
  KineticDivider,
  ScrollScaleStage,
} from "./MotionPrimitives";

export function ShowreelSection({
  onSelectMedia,
}: {
  onSelectMedia: (item: MediaItem, list?: MediaItem[]) => void;
}) {
  const prefersReduced = useReducedMotion();
  const [chapterIdx, setChapterIdx] = useState(0);
  const activeChapter = SHOWREEL_CHAPTERS[chapterIdx];

  const [leadFilm, ...secondaryFilms] = LONG_FORM_FILMS;

  return (
    <section className="mx-auto w-full max-w-[1360px] pb-24">
      <KineticDivider
        id="showreel"
        eyebrow="Selected Work"
        label="Showreel & longer edits"
      />

      <div className="px-6 sm:px-10">
        {/* Scroll-linked scaling showreel cinema stage */}
        <ScrollScaleStage>
          <div
            role="button"
            tabIndex={0}
            onClick={() => onSelectMedia(SHOWREEL_ITEM, [SHOWREEL_ITEM, ...LONG_FORM_FILMS])}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectMedia(SHOWREEL_ITEM, [SHOWREEL_ITEM, ...LONG_FORM_FILMS]);
              }
            }}
            data-cursor="Play"
            className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl bg-[#141413] text-[#F4F4F0] shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChapter.image}
                initial={prefersReduced ? false : { opacity: 0.3, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.3 }}
                transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={activeChapter.image}
                  alt={activeChapter.label}
                  fill
                  sizes="(max-width: 1360px) 100vw, 1300px"
                  className="ken-burns-active object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#141413] shadow-2xl transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                <Play className="ml-1 h-7 w-7 fill-current" />
              </span>
            </div>

            <div className="absolute inset-x-6 bottom-6 z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium text-white/75">
                  {activeChapter.label} · {activeChapter.time}
                </p>
                <h3 className="mt-1 text-2xl font-bold tracking-[-0.025em] sm:text-4xl">
                  {SHOWREEL_ITEM.title}
                </h3>
              </div>

              <div className="flex h-6 items-end gap-1" aria-hidden="true">
                {[0.45, 0.85, 0.4, 0.9, 1, 0.6, 0.8, 0.35, 0.9].map((h, i) => (
                  <span
                    key={i}
                    className="eq-bar w-[3px] rounded-full bg-white/85"
                    style={{
                      height: `${h * 20}px`,
                      animationDelay: `${i * 0.08}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </ScrollScaleStage>

        {/* Minimal underline chapter selector */}
        <div className="mt-4 flex flex-wrap gap-6 border-b border-[#141413]/10">
          {SHOWREEL_CHAPTERS.map((chap, idx) => {
            const active = idx === chapterIdx;
            return (
              <button
                key={chap.label}
                type="button"
                onClick={() => setChapterIdx(idx)}
                className={`relative pb-3 text-sm font-medium transition-colors ${
                  active ? "text-[#141413]" : "text-[#706D67] hover:text-[#141413]"
                }`}
              >
                <span>{chap.label}</span>
                <span className="ml-1.5 text-xs text-[#9A9690]">{chap.time}</span>
                {active && (
                  <motion.span
                    layoutId="showreel-chapter-line"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#141413]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetric editorial grid: 1 big lead film + 2 clean stacked rows */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.button
            type="button"
            onClick={() => onSelectMedia(leadFilm, [SHOWREEL_ITEM, ...LONG_FORM_FILMS])}
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            data-cursor="Watch"
            className="group text-left lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#141413]">
              <Image
                src={leadFilm.image}
                alt={leadFilm.title}
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                {leadFilm.duration}
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h4 className="text-2xl font-bold tracking-[-0.025em] text-[#141413]">
                {leadFilm.title}
              </h4>
              <span className="shrink-0 text-sm text-[#5C5954]">{leadFilm.metrics}</span>
            </div>
            <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-[#4A4844]">
              {leadFilm.subtitle}
            </p>
          </motion.button>

          <div className="flex flex-col divide-y divide-[#141413]/10 lg:col-span-5">
            {secondaryFilms.map((film, i) => (
              <motion.button
                key={film.id}
                type="button"
                onClick={() => onSelectMedia(film, [SHOWREEL_ITEM, ...LONG_FORM_FILMS])}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: EDITORIAL_EASE }}
                data-cursor="Watch"
                className="group flex flex-col gap-4 py-7 text-left first:pt-0 sm:flex-row sm:items-start lg:flex-col"
              >
                <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-xl bg-[#141413] sm:w-52 lg:w-full">
                  <Image
                    src={film.image}
                    alt={film.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                    {film.duration}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xl font-bold tracking-[-0.02em] text-[#141413]">
                      {film.title}
                    </h4>
                    <ArrowUpRight className="h-4 w-4 text-[#706D67] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#141413]" />
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[#4A4844]">
                    {film.subtitle}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#706D67]">
                    {film.client} · {film.metrics}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
