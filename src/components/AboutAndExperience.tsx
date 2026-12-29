"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Download, FileText, Mail } from "lucide-react";
import { EXPERIENCE, PROFILE, STATS } from "@/data/portfolio";
import { ToolBadge, type ToolKey } from "./Marks";
import { CountUpMetric, EDITORIAL_EASE } from "./MotionPrimitives";
import { InkStamp, MaskingTape } from "./ZineDetails";

const SKILL_TOOLS: { key: ToolKey; name: string }[] = [
  { key: "pr", name: "Premiere Pro" },
  { key: "ae", name: "After Effects" },
  { key: "resolve", name: "DaVinci Resolve" },
  { key: "ps", name: "Photoshop" },
  { key: "au", name: "Audition" },
  { key: "bl", name: "Blender 3D" },
];

export function AboutAndExperience() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="about"
      className="mx-auto w-full max-w-[1360px] scroll-mt-20 px-6 py-20 sm:px-10 sm:py-28"
    >
      {/* Two-column editorial spread inspired by the reference: HELLO + Education | SKILLS 3x2 + EXPERIENCE */}
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
        {/* LEFT: HELLO + Bio + Education + Resume/Contact */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="flex flex-col justify-between lg:col-span-6"
        >
          <div>
            {/* Portrait + HELLO lockup */}
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end">
              <div className="relative w-36 shrink-0 sm:w-44">
                <MaskingTape className="-top-2.5 left-1/2 -translate-x-1/2" rotate={-8} />
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border-2 border-[#141413] bg-white shadow-[7px_7px_0px_#E61D24]">
                  <Image
                    src={PROFILE.portrait}
                    alt={`${PROFILE.fullName}, video editor portrait`}
                    fill
                    sizes="(max-width: 640px) 144px, 176px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div>
                <h2 className="font-display text-[clamp(3rem,6vw,4.8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#141413]">
                  HELLO
                </h2>
                <p className="mt-3 text-base font-bold text-[#141413]">
                  I&apos;m {PROFILE.fullName}.
                </p>
                <p className="mt-0.5 text-sm text-[#5C5954]">
                  {PROFILE.roleLine}
                </p>
              </div>
            </div>

            <div className="mt-6 max-w-lg space-y-4 text-[15px] leading-[1.7] text-[#2D2B28] sm:text-base">
              <p>
                Editing has never just been moving clips around for me. It&apos;s how I turn raw moments into something people want to watch all the way through.
              </p>
              <p>
                I like work that feels calm, sharp, and intentional—whether it&apos;s a commercial launch, a YouTube documentary, a live music set, or a quick reel for social media.
              </p>
              <p className="text-[#4A4844]">
                I&apos;m based in Mumbai and work remotely with creators, agencies, and brands around the world.
              </p>
            </div>

            {/* Clean inline resume & copy-email links */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumeViewUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#141413]/20 bg-white px-4 py-2 text-xs font-semibold text-[#141413] transition-colors hover:border-[#141413]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>View resume</span>
              </a>
              <a
                href={PROFILE.resumePdfUrl}
                download
                className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-4 py-2 text-xs font-semibold text-[#F2F2EE] transition-transform hover:scale-[1.03]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#141413]/15 bg-white/70 px-3.5 py-2 text-xs font-medium text-[#3E3C38] hover:border-[#141413] hover:text-[#141413]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <Mail className="h-3.5 w-3.5" />
                )}
                <span>{copied ? "Copied!" : PROFILE.email}</span>
                {!copied && <Copy className="h-3 w-3 text-[#706D67]" />}
              </button>
            </div>
          </div>

          {/* EDUCATION block matching reference left-bottom placement */}
          <div className="mt-14 pt-2">
            <h3 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold uppercase leading-none tracking-[-0.03em] text-[#141413]">
              EDUCATION
            </h3>
            <p className="mt-4 text-base font-bold text-[#141413]">
              Diploma in Film Editing &amp; Post-Production
            </p>
            <p className="mt-1 text-sm text-[#4A4844]">
              Whistling Woods International | 2020 – 2022
            </p>
          </div>
        </motion.div>

        {/* RIGHT: SKILLS 3x2 icon grid + EXPERIENCE chronological list */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
          className="lg:col-span-6 lg:pl-8"
        >
          {/* SKILLS */}
          <div>
            <h3 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold uppercase leading-none tracking-[-0.03em] text-[#141413]">
              SKILLS
            </h3>

            <div className="mt-6 grid max-w-xs grid-cols-3 gap-4 sm:gap-5">
              {SKILL_TOOLS.map((tool, i) => (
                <motion.div
                  key={tool.key}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.05, duration: 0.35, ease: EDITORIAL_EASE }}
                  whileHover={prefersReduced ? undefined : { y: -4, rotate: i % 2 === 0 ? -3 : 3 }}
                  className="flex flex-col items-start gap-2"
                >
                  <ToolBadge tool={tool.key} />
                  <span className="text-[11px] font-medium text-[#5C5954]">
                    {tool.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* EXPERIENCE */}
          <div className="mt-14">
            <div className="flex items-center gap-3">
              <h3 className="font-display text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold uppercase leading-none tracking-[-0.03em] text-[#141413]">
                EXPERIENCE
              </h3>
              <InkStamp label="4+ Years" rotate={-6} />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-7 sm:grid-cols-2">
              {EXPERIENCE.map((item) => (
                <article key={item.company}>
                  <p className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#141413]">
                    {item.period}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#141413]">
                    {item.role}
                  </p>
                  <p className="mt-0.5 text-sm text-[#5C5954]">
                    {item.company}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Compact editorial stats row below */}
      <div className="mt-20 grid grid-cols-2 border-y border-[#141413]/12 sm:grid-cols-4">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: idx * 0.06, duration: 0.45, ease: EDITORIAL_EASE }}
            className="py-7 pr-6"
          >
            <p className="font-display text-3xl font-extrabold tracking-[-0.035em] text-[#141413] sm:text-4xl">
              <CountUpMetric value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-1 text-sm text-[#5C5954]">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
