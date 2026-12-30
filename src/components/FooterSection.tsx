"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { AsteriskMark } from "./Marks";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { StarburstIcon, TornPaperEdge } from "./ZineElements";

/**
 * Clean, modern crumpled black-paper Footer matching the torn dark bands above.
 */
export function FooterSection() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="w-full overflow-x-clip bg-transparent">
      {/* Seamless top organic ripped-paper edge transitioning into crumpled dark paper */}
      <TornPaperEdge src="/assets/torn-top-2.png" className="-mb-[2px]" />

      <footer className="bg-crumpled-dark overflow-hidden text-[#F5F1EA]">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-6 px-6 pt-14 text-sm text-white/70 sm:flex-row sm:px-10 sm:pt-16"
        >
          <div className="group flex items-center gap-2.5 text-white">
            <AsteriskMark className="spin-slow h-4 w-4 transition-colors duration-300 group-hover:text-[#E61D24]" />
            <span className="font-display text-base font-bold">{PROFILE.fullName}</span>
            <span className="text-xs text-white/45">© 2026</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium">
            <a
              href={PROFILE.resumeViewUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative py-1 text-white/75 transition-colors hover:text-white"
            >
              <span>Resume</span>
              <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-right scale-x-0 bg-[#E61D24] transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
            </a>
            {PROFILE.socials.slice(0, 4).map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="group relative py-1 text-white/75 transition-colors hover:text-white"
              >
                <span>{s.label}</span>
                <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-right scale-x-0 bg-[#E61D24] transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group relative py-1 text-xs font-semibold text-white"
            >
              <span>{PROFILE.email}</span>
              <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#E61D24] transition-transform duration-300 group-hover:scale-x-100" />
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#E61D24] hover:bg-[#E61D24]"
            >
              <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>

        {/* Subtle slow kinetic wordmark marquee along bottom dark fold */}
        <div
          aria-hidden="true"
          className="mt-12 select-none overflow-hidden border-t border-white/10 pb-20 pt-8 sm:pb-16"
        >
          <div className="marquee-track items-center gap-10" data-paused={prefersReduced ? "true" : "false"}>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="flex items-center gap-10 whitespace-nowrap font-display text-[clamp(2.6rem,6.4vw,5.2rem)] font-black uppercase leading-none tracking-[-0.04em] text-white/[0.11]"
              >
                <span>{PROFILE.fullName}</span>
                <StarburstIcon className="h-8 w-8 sm:h-11 sm:w-11" color="rgba(230,29,36,0.45)" />
                <span>Video Editor</span>
                <StarburstIcon className="h-8 w-8 sm:h-11 sm:w-11" color="rgba(255,255,255,0.18)" />
              </span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
