"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Eye, Heart, Play } from "lucide-react";
import { SOCIAL_REELS, type SocialReel } from "@/data/portfolio";
import { EDITORIAL_EASE, KineticDivider } from "./MotionPrimitives";

type PlatformFilter = "all" | "instagram" | "youtube" | "facebook";

function PlatformIcon({ platform }: { platform: SocialReel["platform"] }) {
  if (platform === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (platform === "youtube") {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.8-.1-1.6-.2-2.4-.2-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2Z" />
    </svg>
  );
}

const LABELS: Record<SocialReel["platform"], string> = {
  instagram: "Instagram",
  youtube: "YouTube Shorts",
  facebook: "Facebook",
};

function SocialCard({ reel, index }: { reel: SocialReel; index: number }) {
  const prefersReduced = useReducedMotion();
  const [embedActive, setEmbedActive] = useState(false);
  const [frameIdx, setFrameIdx] = useState(0);
  const frames = reel.previewFrames?.length ? reel.previewFrames : [reel.image];

  useEffect(() => {
    if (prefersReduced || embedActive || reel.videoUrl) return;
    const id = window.setInterval(() => {
      setFrameIdx((f) => (f + 1) % frames.length);
    }, 3400 + (index % 3) * 400);
    return () => window.clearInterval(id);
  }, [prefersReduced, embedActive, reel.videoUrl, frames.length, index]);

  return (
    <motion.article
      layout
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.05, ease: EDITORIAL_EASE }}
      className="flex min-w-[280px] snap-start flex-col sm:min-w-0"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#141413]">
        {embedActive && reel.embedUrl ? (
          <iframe
            src={reel.embedUrl}
            title={`${reel.creatorName} on ${LABELS[reel.platform]}`}
            className="h-full w-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : reel.videoUrl ? (
          <video
            src={reel.videoUrl}
            poster={reel.image}
            autoPlay
            muted
            loop
            playsInline
            controls
            className="h-full w-full object-cover"
          />
        ) : (
          <>
            <Image
              src={frames[frameIdx]}
              alt={reel.caption}
              fill
              sizes="(max-width: 768px) 80vw, 33vw"
              className="reel-motion-a object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

            <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              <PlatformIcon platform={reel.platform} />
              {LABELS[reel.platform]}
            </span>

            {reel.embedUrl ? (
              <button
                type="button"
                onClick={() => setEmbedActive(true)}
                aria-label={`Play ${LABELS[reel.platform]} reel`}
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-[#141413] shadow-lg transition-transform hover:scale-110">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
              </button>
            ) : (
              <a
                href={reel.postUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="Open"
                aria-label={`Open on ${LABELS[reel.platform]}`}
                className="group absolute inset-0 flex items-center justify-center"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#141413] shadow-lg transition-transform group-hover:scale-110">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
              </a>
            )}

            <div className="pointer-events-none absolute inset-x-3.5 bottom-3.5 flex items-center justify-between text-xs font-medium text-white">
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                {reel.views}
              </span>
              <span className="inline-flex items-center gap-1">
                <Heart className="h-3.5 w-3.5" />
                {reel.likes}
              </span>
            </div>
          </>
        )}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[#2D2B28]">{reel.caption}</p>

      <div className="mt-2.5 flex items-center justify-between text-xs text-[#706D67]">
        <span>
          {reel.handle} · {reel.postedAgo}
        </span>
        <a
          href={reel.postUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-medium text-[#141413] hover:opacity-65"
        >
          <span>Watch</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </motion.article>
  );
}

export function SocialReelsSection() {
  const [filter, setFilter] = useState<PlatformFilter>("all");

  const filtered =
    filter === "all"
      ? SOCIAL_REELS
      : SOCIAL_REELS.filter((r) => r.platform === filter);

  const tabs: { id: PlatformFilter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "instagram", label: "Instagram" },
    { id: "youtube", label: "YouTube Shorts" },
    { id: "facebook", label: "Facebook" },
  ];

  return (
    <section className="mx-auto w-full max-w-[1360px] pb-16">
      <KineticDivider
        id="social-feed"
        eyebrow="Social Feed"
        label="Live on Instagram, YouTube & Facebook"
        subtitle="Recent posts and short edits from my channels."
      />

      {/* Minimal underline filter tabs */}
      <div className="mx-6 mb-10 flex flex-wrap gap-6 border-b border-[#141413]/10 sm:mx-10">
        {tabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`relative pb-3 text-sm font-medium transition-colors ${
                active ? "text-[#141413]" : "text-[#706D67] hover:text-[#141413]"
              }`}
            >
              {tab.label}
              {active && (
                <motion.span
                  layoutId="social-tab-underline"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#141413]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Horizontal scroll-snap on mobile, clean 3-column editorial grid on desktop */}
      <div className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-10 sm:pb-0 lg:grid-cols-3 lg:gap-7">
        {filtered.map((reel, idx) => (
          <SocialCard key={reel.id} reel={reel} index={idx} />
        ))}
      </div>
    </section>
  );
}
