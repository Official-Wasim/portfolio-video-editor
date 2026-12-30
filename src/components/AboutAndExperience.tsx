"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, Download, FileText, Mail } from "lucide-react";
import { EXPERIENCE, PROFILE } from "@/data/portfolio";
import { ToolBadge, type ToolKey } from "./Marks";
import { EDITORIAL_EASE } from "./MotionPrimitives";

const SKILL_TOOLS: { key: ToolKey; name: string }[] = [
  { key: "pr", name: "Premiere Pro" },
  { key: "ae", name: "After Effects" },
  { key: "resolve", name: "DaVinci Resolve" },
  { key: "ps", name: "Photoshop" },
  { key: "au", name: "Audition" },
  { key: "bl", name: "Blender 3D" },
];

/**
 * Exact 3-column reference About spread (Image 2):
 *  Left: Full-body standing cutout photo framed in red transform bounding box w/ 8 square handles
 *  Middle: HELLO + Bio + Education (+ Resume & email actions)
 *  Right: SKILLS (3x2 icons) + EXPERIENCE
 */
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
      className="relative z-20 mx-auto w-full max-w-[1360px] scroll-mt-20 px-6 pb-16 pt-6 sm:px-10 sm:pb-20 sm:pt-10"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
        {/* LEFT COLUMN: Standing cutout photo inside full 8-handle red transform bounding box */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="relative mx-auto w-full max-w-[290px] lg:col-span-3 lg:mx-0 lg:max-w-none"
        >
          <div className="relative border-[1.5px] border-[#9E1B20] bg-[#F2F2EE]/30 p-1.5">
            {/* 8 Photoshop/Premiere transform selection handles */}
            <span className="pointer-events-none absolute -left-[5px] -top-[5px] z-20 h-2.5 w-2.5 border border-[#9E1B20] bg-white" />
            <span className="pointer-events-none absolute -top-[5px] left-1/2 z-20 h-2.5 w-2.5 -translate-x-1/2 border border-[#9E1B20] bg-white" />
            <span className="pointer-events-none absolute -right-[5px] -top-[5px] z-20 h-2.5 w-2.5 border border-[#9E1B20] bg-white" />
            <span className="pointer-events-none absolute -left-[5px] top-1/2 z-20 h-2.5 w-2.5 -translate-y-1/2 border border-[#9E1B20] bg-white" />
            <span className="pointer-events-none absolute -right-[5px] top-1/2 z-20 h-2.5 w-2.5 -translate-y-1/2 border border-[#9E1B20] bg-white" />
            <span className="pointer-events-none absolute -bottom-[5px] -left-[5px] z-20 h-2.5 w-2.5 border border-[#9E1B20] bg-white" />
            <span className="pointer-events-none absolute -bottom-[5px] left-1/2 z-20 h-2.5 w-2.5 -translate-x-1/2 border border-[#9E1B20] bg-white" />
            <span className="pointer-events-none absolute -bottom-[5px] -right-[5px] z-20 h-2.5 w-2.5 border border-[#9E1B20] bg-white" />

            <div className="relative aspect-[3/4.6] w-full overflow-hidden">
              <Image
                src="/assets/about-standing.jpg"
                alt={`${PROFILE.fullName} full-body editorial portrait`}
                fill
                sizes="(max-width: 1024px) 290px, 24vw"
                className="object-cover object-center mix-blend-multiply"
              />
            </div>
          </div>
        </motion.div>

        {/* MIDDLE COLUMN: HELLO + Bio + EDUCATION + quick resume/contact links */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EDITORIAL_EASE }}
          className="lg:col-span-5 lg:px-4"
        >
          <h2 className="font-display text-[clamp(3.2rem,6vw,5.2rem)] font-black uppercase leading-[0.86] tracking-[-0.045em] text-[#141413]">
            HELLO
          </h2>

          <p className="mt-5 text-sm font-bold text-[#141413] sm:text-base">
            Hi, I&apos;m {PROFILE.fullName}.
          </p>

          <div className="mt-4 space-y-4 text-[14px] leading-[1.65] text-[#2D2B28] sm:text-[15px]">
            <p>
              Editing has never felt like just moving clips around to me. It&apos;s how I turn raw footage into something people want to watch all the way through.
            </p>
            <p>
              I&apos;ve always been drawn to edits that feel sharp, calm, and intentional—whether that&apos;s a commercial spot, a YouTube documentary, a live music set, or a fast reel. They all tell stories in their own way.
            </p>
            <p className="text-[#4A4844]">
              Right now I&apos;m based in Mumbai working remotely with brands and creators who trust me to bring their stories to life.
            </p>
          </div>

          <div className="mt-10">
            <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-black uppercase leading-none tracking-[-0.03em] text-[#141413]">
              EDUCATION
            </h3>
            <p className="mt-3 text-sm font-bold text-[#141413] sm:text-[15px]">
              Diploma in Film Editing &amp; Post-Production
            </p>
            <p className="mt-1 text-xs text-[#4A4844] sm:text-sm">
              Whistling Woods International | 2020 – 2022
            </p>
          </div>

          {/* Subtle compact Resume & Email controls */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.resumeViewUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#141413]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#141413] transition-colors hover:border-[#141413]"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>View resume</span>
            </a>
            <a
              href={PROFILE.resumePdfUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-3.5 py-1.5 text-xs font-semibold text-[#F2F2EE] transition-transform hover:scale-[1.03]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#141413]/15 bg-white/75 px-3 py-1.5 text-xs font-medium text-[#3E3C38] hover:border-[#141413]"
            >
              {copied ? (
                <Check className="h-3 w-3 text-emerald-600" />
              ) : (
                <Mail className="h-3 w-3" />
              )}
              <span>{copied ? "Copied!" : PROFILE.email}</span>
              {!copied && <Copy className="h-3 w-3 text-[#706D67]" />}
            </button>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: SKILLS 3x2 + EXPERIENCE stacked cleanly */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.12, ease: EDITORIAL_EASE }}
          className="lg:col-span-4 lg:pl-4"
        >
          <div>
            <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-black uppercase leading-none tracking-[-0.03em] text-[#141413]">
              SKILLS
            </h3>

            <div className="mt-5 grid max-w-[240px] grid-cols-3 gap-3.5">
              {SKILL_TOOLS.map((tool, i) => (
                <motion.div
                  key={tool.key}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: i * 0.05, duration: 0.35, ease: EDITORIAL_EASE }}
                  whileHover={prefersReduced ? undefined : { y: -4, rotate: i % 2 === 0 ? -3 : 3 }}
                  title={tool.name}
                  className="flex flex-col items-center"
                >
                  <ToolBadge tool={tool.key} />
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h3 className="font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-black uppercase leading-none tracking-[-0.03em] text-[#141413]">
              EXPERIENCE
            </h3>

            <div className="mt-5 space-y-5">
              {EXPERIENCE.slice(0, 3).map((item) => (
                <article key={item.company}>
                  <p className="font-display text-base font-extrabold tracking-[-0.02em] text-[#141413]">
                    {item.period}
                  </p>
                  <p className="text-xs font-bold text-[#141413] sm:text-[13px]">
                    {item.role}
                  </p>
                  <p className="text-xs text-[#5C5954]">{item.company}</p>
                </article>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
