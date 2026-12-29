"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Check, Copy, Download, FileText, Mail } from "lucide-react";
import { EXPERIENCE, PROFILE, STATS } from "@/data/portfolio";
import { CountUpMetric, EDITORIAL_EASE, KineticDivider } from "./MotionPrimitives";

export function AboutAndExperience() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const portraitRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: portraitRef,
    offset: ["start end", "end start"],
  });
  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [24, -24]
  );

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
    <div className="mx-auto w-full max-w-[1360px]">
      <KineticDivider
        id="about"
        eyebrow="About"
        label="A bit about me"
      />

      {/* About Spread */}
      <section className="grid grid-cols-1 items-center gap-12 px-6 pb-16 sm:px-10 lg:grid-cols-12 lg:gap-14">
        <div
          ref={portraitRef}
          className="relative mx-auto w-full max-w-[380px] lg:col-span-5 lg:max-w-none"
        >
          <motion.div
            style={{ y: portraitY }}
            className="relative aspect-[3/4] w-full overflow-hidden rounded-xl"
          >
            <Image
              src={PROFILE.portrait}
              alt={`${PROFILE.fullName}, video editor portrait`}
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F4F4F0] via-[#F4F4F0]/75 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F4F4F0]/80 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#F4F4F0]/80 to-transparent"
            />
          </motion.div>
        </div>

        <div className="lg:col-span-7">
          <h3 className="text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#141413]">
            {PROFILE.fullName} — {PROFILE.roleLine}
          </h3>

          <div className="mt-6 max-w-xl space-y-4 text-[16px] leading-[1.7] text-[#35332F]">
            <p>{PROFILE.bioPrimary}</p>
            <p className="text-[#4A4844]">{PROFILE.bioSecondary}</p>
          </div>

          <div className="mt-8 grid max-w-xl grid-cols-1 gap-5 border-t border-[#141413]/12 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-[#706D67]">Based in</p>
              <p className="mt-1 text-sm font-semibold text-[#141413]">
                {PROFILE.location}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#706D67]">Training</p>
              <p className="mt-1 text-sm font-semibold text-[#141413]">
                {PROFILE.education}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs font-semibold text-[#706D67]">Direct contact</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-[#141413]/16 bg-white px-4 py-2 text-sm font-medium text-[#141413] transition-colors hover:border-[#141413]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                  <span>{copied ? "Email copied" : PROFILE.email}</span>
                  {!copied && <Copy className="h-3.5 w-3.5 text-[#706D67]" />}
                </button>
                <span className="text-sm text-[#5C5954]">{PROFILE.phone}</span>
              </div>
            </div>

            <div className="sm:col-span-2">
              <p className="text-xs font-semibold text-[#706D67]">Resume</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.resumeViewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#141413]/20 bg-white px-4 py-2 text-sm font-semibold text-[#141413] transition-colors hover:border-[#141413]"
                >
                  <FileText className="h-4 w-4" />
                  <span>View resume</span>
                </a>
                <a
                  href={PROFILE.resumePdfUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-4 py-2 text-sm font-semibold text-[#F4F4F0] transition-transform hover:scale-[1.02]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean editorial stats row */}
      <div className="mx-6 grid grid-cols-2 border-y border-[#141413]/12 sm:mx-10 sm:grid-cols-4">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: idx * 0.06, duration: 0.45, ease: EDITORIAL_EASE }}
            className="py-8 pr-6"
          >
            <p className="font-display text-4xl font-extrabold tracking-[-0.035em] text-[#141413] sm:text-5xl">
              <CountUpMetric value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-1.5 text-sm text-[#5C5954]">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Work Experience */}
      <section className="mx-auto grid grid-cols-1 gap-10 px-6 pb-24 pt-20 sm:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="text-2xl font-extrabold tracking-[-0.03em] text-[#141413] sm:text-3xl lg:sticky lg:top-24">
            Work experience
          </h3>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5C5954] lg:sticky lg:top-36">
            Four years across studios, creator agencies, and independent client work.
          </p>
        </div>

        <div className="divide-y divide-[#141413]/10 lg:col-span-8">
          {EXPERIENCE.map((item, i) => (
            <motion.article
              key={item.company}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: EDITORIAL_EASE }}
              className="py-6 first:pt-0"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h4 className="text-xl font-bold tracking-[-0.02em] text-[#141413]">
                  {item.company}
                </h4>
                <span className="text-xs font-medium text-[#706D67]">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#4A4844]">
                {item.role}
              </p>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#4A4844]">
                {item.summary}
              </p>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}
