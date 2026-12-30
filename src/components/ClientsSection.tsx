"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Quote } from "lucide-react";
import { CLIENTS, TESTIMONIALS, type ClientBrand } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { StarburstIcon } from "./ZineElements";

function MiniPlatformBadge({ url }: { url: string }) {
  const isYouTube = url.includes("youtube.com");

  return (
    <span
      className={`absolute bottom-0.5 right-0.5 z-20 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#E61D24] text-white ${
        isYouTube ? "bg-[#141413]" : "bg-[#141413]"
      }`}
      aria-hidden="true"
    >
      {isYouTube ? (
        <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="currentColor">
          <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="none">
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="2.4" />
          <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="2.4" />
          <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
        </svg>
      )}
    </span>
  );
}

function StoryCircle({
  client,
  index,
  isActive,
  onSelect,
}: {
  client: ClientBrand;
  index: number;
  isActive: boolean;
  onSelect: () => void;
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
      onMouseEnter={onSelect}
      onFocus={onSelect}
      initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.04, duration: 0.35, ease: EDITORIAL_EASE }}
      whileHover={prefersReduced ? undefined : { y: -5, scale: 1.06 }}
      whileTap={prefersReduced ? undefined : { scale: 0.94 }}
      className="group flex flex-col items-center gap-2 text-center focus:outline-none"
    >
      <div className="relative h-20 w-20 sm:h-[88px] sm:w-[88px]">
        {/* Crisp white/gold rotating story ring on red */}
        <div
          aria-hidden="true"
          className={`story-ring-spin absolute inset-0 rounded-full transition-opacity duration-200 ${
            isActive ? "opacity-100" : "opacity-65 group-hover:opacity-100"
          }`}
          style={{
            background: isActive
              ? "conic-gradient(from 0deg, #FFFFFF, #FFE17D, #FFFFFF, #FFE17D, #FFFFFF)"
              : "conic-gradient(from 0deg, rgba(255,255,255,0.9), rgba(255,255,255,0.2), rgba(255,255,255,0.9))",
            animationDelay: `${-index * 1.1}s`,
          }}
        />
        <div className="absolute inset-[3px] rounded-full bg-[#E61D24] p-[3px]">
          <div
            className={`flex h-full w-full items-center justify-center rounded-full font-display text-lg font-extrabold tracking-tight transition-colors duration-200 ${
              isActive
                ? "bg-white text-[#E61D24]"
                : "bg-[#141413] text-white group-hover:bg-white group-hover:text-[#E61D24]"
            }`}
          >
            {initials}
          </div>
        </div>
        <MiniPlatformBadge url={client.profileUrl} />
      </div>

      <span
        className={`max-w-[100px] truncate text-[11px] font-bold transition-colors ${
          isActive ? "text-white" : "text-white/75 group-hover:text-white"
        }`}
      >
        {client.handle}
      </span>
    </motion.a>
  );
}

/**
 * Distinct full-bleed crimson editorial band breaking up the warm cream & matte-black sections.
 */
export function ClientsSection() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState(CLIENTS[0].id);
  const activeClient = CLIENTS.find((c) => c.id === activeId) ?? CLIENTS[0];
  const matchedQuote = TESTIMONIALS.find(
    (t) => t.company.toLowerCase() === activeClient.name.toLowerCase()
  );

  return (
    <section
      id="clients"
      className="relative w-full scroll-mt-16 overflow-hidden bg-[#E61D24] py-20 text-white sm:py-24"
    >
      {/* Subtle oversized background starburst watermark */}
      <StarburstIcon
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 opacity-[0.09]"
        color="#FFFFFF"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 sm:px-10">
        {/* Clean high-contrast top row */}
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
            Hover any story circle to preview the work, or tap to open their profile directly.
          </p>
        </div>

        {/* Asymmetric Split: Featured Client Spotlight | 4x2 Story Circle Cluster */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Clean floating featured client panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeClient.id}
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                className="flex min-h-[260px] flex-col justify-between rounded-2xl bg-[#141413] p-7 text-[#F5F1EA] shadow-[0_24px_56px_rgba(0,0,0,0.28)] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full bg-white/12 px-3 py-1 font-semibold uppercase tracking-[0.06em] text-white/85">
                      {activeClient.industry}
                    </span>
                    <span className="text-white/55">{activeClient.years}</span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-extrabold tracking-[-0.03em] text-white">
                    {activeClient.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/75">
                    {activeClient.deliverables}
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#FFE17D]">
                    {activeClient.result}
                  </p>

                  {matchedQuote && (
                    <div className="mt-5 border-t border-white/12 pt-4">
                      <Quote className="h-4 w-4 text-[#E61D24]" />
                      <p className="mt-2 text-sm leading-relaxed text-white/80">
                        &ldquo;{matchedQuote.quote}&rdquo;
                      </p>
                      <p className="mt-2 text-xs font-semibold text-white/60">
                        — {matchedQuote.author}, {matchedQuote.role}
                      </p>
                    </div>
                  )}
                </div>

                <a
                  href={activeClient.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#141413] transition-transform hover:scale-105"
                >
                  <span>Visit {activeClient.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Interactive 4x2 circular Instagram Stories grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4 lg:col-span-7">
            {CLIENTS.map((client, idx) => (
              <StoryCircle
                key={client.id}
                client={client}
                index={idx}
                isActive={client.id === activeId}
                onSelect={() => setActiveId(client.id)}
              />
            ))}
          </div>
        </div>

        {/* Clean minimal quote strip along bottom */}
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
