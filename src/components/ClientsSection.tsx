"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CLIENTS, TESTIMONIALS, type ClientBrand } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { StarburstIcon } from "./ZineElements";

function MiniPlatformBadge({ url }: { url: string }) {
  const isYouTube = url.includes("youtube.com");

  return (
    <span
      className="absolute bottom-0.5 right-0.5 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#E61D24] bg-[#141413] text-white"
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

function StoryCircle({
  client,
  index,
}: {
  client: ClientBrand;
  index: number;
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
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.04, duration: 0.35, ease: EDITORIAL_EASE }}
      whileHover={prefersReduced ? undefined : { y: -5, scale: 1.05 }}
      whileTap={prefersReduced ? undefined : { scale: 0.95 }}
      className="group flex flex-col items-center gap-2.5 text-center focus:outline-none"
    >
      <div className="relative h-24 w-24 sm:h-[104px] sm:w-[104px]">
        <div
          aria-hidden="true"
          className="story-ring-spin absolute inset-0 rounded-full opacity-90 transition-opacity group-hover:opacity-100"
          style={{
            background:
              "conic-gradient(from 0deg, #FFFFFF, #FFE17D, #FFFFFF, rgba(255,255,255,0.35), #FFFFFF)",
            animationDelay: `${-index * 1.1}s`,
          }}
        />
        <div className="absolute inset-[3.5px] rounded-full bg-[#E61D24] p-[3px]">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#141413] font-display text-xl font-extrabold tracking-tight text-white transition-colors duration-200 group-hover:bg-white group-hover:text-[#E61D24]">
            {initials}
          </div>
        </div>
        <MiniPlatformBadge url={client.profileUrl} />
      </div>

      <div className="max-w-[120px]">
        <p className="truncate text-xs font-bold text-white">
          {client.handle}
        </p>
        <p className="truncate text-[11px] text-white/75">{client.name}</p>
      </div>
    </motion.a>
  );
}

/**
 * Standout full-bleed crimson band featuring a fixed, uniform list of circular
 * Instagram-style profile avatars with handles below — zero layout shift or jumping.
 */
export function ClientsSection() {
  return (
    <section
      id="clients"
      className="relative w-full scroll-mt-16 overflow-hidden bg-[#E61D24] py-20 text-white sm:py-24"
    >
      <StarburstIcon
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 opacity-[0.09]"
        color="#FFFFFF"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/25 pb-7 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-white/75">
              Trusted By · 8+ Partners
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.3rem,5vw,4.2rem)] font-black uppercase leading-[0.94] tracking-[-0.04em]">
              Brands &amp; Creators
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-relaxed text-white/85">
            Tap any circle to open their profile directly.
          </p>
        </div>

        {/* Fixed uniform circular profile list with username handles below */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-8">
          {CLIENTS.map((client, idx) => (
            <StoryCircle key={client.id} client={client} index={idx} />
          ))}
        </div>

        {/* Clean 3-column hairline testimonials */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/25 pt-10 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure key={item.id} className="text-white">
              <blockquote className="text-sm leading-relaxed text-white/90">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-xs font-semibold text-white/70">
                {item.author} · {item.company}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
