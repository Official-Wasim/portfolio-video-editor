"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CLIENTS, TESTIMONIALS, type ClientBrand } from "@/data/portfolio";
import { EDITORIAL_EASE, KineticDivider } from "./MotionPrimitives";

function MiniPlatformBadge({ url }: { url: string }) {
  const isYouTube = url.includes("youtube.com");

  return (
    <span
      className={`absolute bottom-0.5 right-0.5 z-20 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#F2F2EE] text-white shadow-sm ${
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
      initial={prefersReduced ? false : { opacity: 0, y: 16, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.05, duration: 0.42, ease: EDITORIAL_EASE }}
      whileHover={prefersReduced ? undefined : { y: -6, scale: 1.05 }}
      whileTap={prefersReduced ? undefined : { scale: 0.95 }}
      className="group flex shrink-0 snap-center flex-col items-center gap-2.5 text-center focus:outline-none"
    >
      {/* Animated Instagram-style circular story ring */}
      <div className="relative h-24 w-24 sm:h-[104px] sm:w-[104px]">
        <div
          aria-hidden="true"
          className={`story-ring-bg story-ring-spin absolute inset-0 rounded-full transition-shadow duration-300 ${
            isActive ? "shadow-[0_10px_28px_rgba(230,29,36,0.28)]" : ""
          }`}
          style={{ animationDelay: `${-index * 1.1}s` }}
        />

        {/* Crisp inner white/paper separator */}
        <div className="absolute inset-[3.5px] rounded-full bg-[#F2F2EE] p-[3px]">
          <div
            className="flex h-full w-full items-center justify-center rounded-full text-white shadow-inner transition-transform duration-300 group-hover:scale-[1.03]"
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

      {/* Handle right below circle (exact IG Stories look) */}
      <div className="max-w-[120px]">
        <p className="truncate text-xs font-semibold text-[#141413] transition-colors group-hover:text-[#E61D24]">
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
    <section className="mx-auto w-full max-w-[1360px] pb-24">
      <KineticDivider
        id="clients"
        eyebrow="Clients"
        label="Brands & creators I've worked with"
        subtitle="Tap any circle to open their profile."
      />

      <div className="px-6 sm:px-10">
        {/* Animated Instagram Stories Circular Row */}
        <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-3 sm:gap-6 lg:grid lg:grid-cols-8 lg:gap-4 lg:overflow-visible">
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

        {/* Clean animated spotlight bar revealing work summary for hovered/focused client */}
        <div className="mt-6 min-h-[60px] border-y border-[#141413]/12 py-4">
          <AnimatePresence mode="wait">
            <motion.a
              key={activeClient.id}
              href={activeClient.profileUrl}
              target="_blank"
              rel="noreferrer"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="group flex flex-col justify-between gap-2 text-sm sm:flex-row sm:items-center"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="font-display font-bold text-[#141413]">
                  {activeClient.name}
                </span>
                <span className="text-[#9A9690]">·</span>
                <span className="text-[#4A4844]">{activeClient.deliverables}</span>
                <span className="text-[#9A9690]">·</span>
                <span className="font-semibold text-[#141413]">
                  {activeClient.result}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#E61D24] group-hover:underline">
                <span>Visit {activeClient.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </motion.a>
          </AnimatePresence>
        </div>

        {/* Clean airy pull-quotes */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {TESTIMONIALS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: idx * 0.07, duration: 0.45, ease: EDITORIAL_EASE }}
              className="border-t border-[#141413]/20 pt-6"
            >
              <blockquote className="text-[17px] leading-[1.6] text-[#141413]">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm text-[#5C5954]">
                <strong className="font-semibold text-[#141413]">{item.author}</strong>,{" "}
                {item.role} at {item.company}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
