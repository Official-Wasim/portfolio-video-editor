"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";
import { CLIENTS, TESTIMONIALS, type ClientBrand } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { SelectionBox, StarburstIcon } from "./ZineElements";

function MiniPlatformBadge({ url }: { url: string }) {
  const isYouTube = url.includes("youtube.com");

  return (
    <span
      className={`absolute bottom-0.5 right-0.5 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white text-white shadow-sm ${
        isYouTube ? "bg-[#FF0000]" : "bg-[#E61D24]"
      }`}
      aria-hidden="true"
    >
      {isYouTube ? (
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor">
          <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
        </svg>
      )}
    </span>
  );
}

function StoryAvatar({
  client,
  index,
  isActive,
  onFocusClient,
}: {
  client: ClientBrand;
  index: number;
  isActive: boolean;
  onFocusClient: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const initials = client.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  return (
    <motion.a
      href={client.profileUrl}
      target="_blank"
      rel="noreferrer"
      data-cursor="Open"
      onMouseEnter={onFocusClient}
      onFocus={onFocusClient}
      initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.045, duration: 0.4, ease: EDITORIAL_EASE }}
      whileHover={prefersReduced ? undefined : { y: -6, scale: 1.06 }}
      whileTap={prefersReduced ? undefined : { scale: 0.95 }}
      className="group flex shrink-0 snap-center flex-col items-center gap-2.5 text-center focus:outline-none"
    >
      <div className="relative h-[88px] w-[88px] sm:h-[100px] sm:w-[100px]">
        <div
          aria-hidden="true"
          className={`story-ring-bg story-ring-spin absolute inset-0 rounded-full transition-shadow duration-300 ${
            isActive ? "shadow-[0_10px_28px_rgba(230,29,36,0.34)]" : ""
          }`}
          style={{ animationDelay: `${-index * 1.1}s` }}
        />

        <div className="absolute inset-[3.5px] rounded-full bg-white p-[3px]">
          <div
            className="flex h-full w-full items-center justify-center rounded-full text-white shadow-inner transition-transform duration-300 group-hover:scale-[1.04]"
            style={{ backgroundColor: client.accentColor }}
          >
            <span
              className={`text-xl tracking-tight ${
                client.logoStyle === "serif"
                  ? "font-serif font-bold"
                  : client.logoStyle === "italic"
                    ? "font-display font-extrabold italic"
                    : "font-display font-extrabold"
              }`}
            >
              {initials}
            </span>
          </div>
        </div>

        <MiniPlatformBadge url={client.profileUrl} />
      </div>

      <div className="max-w-[116px]">
        <p
          className={`truncate text-xs font-bold transition-colors ${
            isActive ? "text-[#E61D24]" : "text-[#141413] group-hover:text-[#E61D24]"
          }`}
        >
          {client.handle}
        </p>
        <p className="truncate text-[11px] text-[#706D67]">{client.name}</p>
      </div>
    </motion.a>
  );
}

export function ClientsSection() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState(CLIENTS[0].id);
  const activeClient = CLIENTS.find((c) => c.id === activeId) ?? CLIENTS[0];

  return (
    <section
      id="clients"
      className="relative mx-auto w-full max-w-[1360px] scroll-mt-20 px-6 py-20 sm:px-10 sm:py-24"
    >
      {/* Standout editorial header matching Showreel & Films */}
      <div className="mb-10 flex flex-col justify-between gap-5 border-b-2 border-[#141413] pb-6 md:flex-row md:items-end">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <SelectionBox className="bg-white text-[11px] font-bold uppercase tracking-[0.08em] text-[#E61D24]">
              Clients &amp; Creators
            </SelectionBox>
            <span className="rounded-full bg-[#141413] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#F5F1EA]">
              8+ Partners · 42M+ Views
            </span>
          </div>

          <h2 className="flex flex-wrap items-center gap-3 font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-[#141413]">
            <span>BRANDS</span>
            <StarburstIcon
              className="h-7 w-7 sm:h-10 sm:w-10"
              color="#E61D24"
            />
            <span className="text-[#6B6862]">&amp; CREATORS</span>
          </h2>
        </div>

        <p className="max-w-xs text-sm leading-relaxed text-[#4A4844]">
          Tap any circle to open their profile, or hover to see what we edited together.
        </p>
      </div>

      {/* Framed standout Stories showcase box */}
      <div className="relative">
        <span className="pointer-events-none absolute -left-[4px] -top-[4px] z-20 h-3 w-3 border-2 border-[#E61D24] bg-white" />
        <span className="pointer-events-none absolute -right-[4px] -top-[4px] z-20 h-3 w-3 border-2 border-[#E61D24] bg-white" />
        <span className="pointer-events-none absolute -bottom-[4px] -left-[4px] z-20 h-3 w-3 border-2 border-[#E61D24] bg-white" />
        <span className="pointer-events-none absolute -bottom-[4px] -right-[4px] z-20 h-3 w-3 border-2 border-[#E61D24] bg-white" />

        <div className="rounded-2xl border-2 border-[#141413] bg-white p-6 shadow-[9px_9px_0px_#E61D24] sm:p-9">
          {/* Animated Instagram Stories Circular Row */}
          <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-2 sm:gap-6 lg:grid lg:grid-cols-8 lg:gap-3 lg:overflow-visible">
            {CLIENTS.map((client, idx) => (
              <StoryAvatar
                key={client.id}
                client={client}
                index={idx}
                isActive={client.id === activeId}
                onFocusClient={() => setActiveId(client.id)}
              />
            ))}
          </div>

          {/* Bold animated spotlight strip inside the framed box */}
          <div className="mt-6 rounded-xl border border-[#141413]/12 bg-[#141413] px-5 py-4 text-[#F5F1EA] sm:px-6">
            <AnimatePresence mode="wait">
              <motion.a
                key={activeClient.id}
                href={activeClient.profileUrl}
                target="_blank"
                rel="noreferrer"
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-white/90">
                    {activeClient.industry}
                  </span>
                  <span className="font-display text-base font-extrabold text-white">
                    {activeClient.name}
                  </span>
                  <span className="text-white/35">·</span>
                  <span className="text-white/75">{activeClient.deliverables}</span>
                  <span className="text-white/35">·</span>
                  <span className="font-bold text-[#FF6B70]">
                    {activeClient.result}
                  </span>
                </div>

                <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#E61D24] px-4 py-1.5 text-xs font-bold text-white transition-transform group-hover:scale-105">
                  <span>Visit {activeClient.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </motion.a>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Standout Testimonial Cards */}
      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((item, idx) => {
          const initials = item.author
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2);

          return (
            <motion.figure
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.08, duration: 0.45, ease: EDITORIAL_EASE }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="flex flex-col justify-between rounded-xl border-2 border-[#141413]/15 bg-white p-6 transition-all hover:border-[#141413] hover:shadow-[6px_6px_0px_#141413]"
            >
              <div>
                <Quote className="h-6 w-6 text-[#E61D24]" />
                <blockquote className="mt-3 text-[15px] leading-[1.65] text-[#1E1D1B]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-[#141413]/10 pt-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#141413] text-xs font-bold text-[#F5F1EA]">
                  {initials}
                </span>
                <div className="min-w-0 text-xs">
                  <p className="truncate font-bold text-[#141413]">{item.author}</p>
                  <p className="truncate text-[#5C5954]">
                    {item.role}, {item.company}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>
    </section>
  );
}
