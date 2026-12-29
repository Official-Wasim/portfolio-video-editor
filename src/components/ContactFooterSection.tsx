"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Check, CheckCircle2, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { AsteriskMark } from "./Marks";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { StarburstIcon, TornPaperEdge } from "./ZineElements";

const PROJECT_TYPES = [
  "Brand / Product video",
  "YouTube video",
  "Reels & Shorts",
  "Color grading",
  "Other",
];

export function ContactFooterSection() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="contact" className="w-full scroll-mt-16 bg-transparent">
      <TornPaperEdge src="/assets/torn-contact.png" className="-mb-[2px]" />
      <div className="bg-[#E6E6DF]">
      {/* Open-canvas editorial Contact band */}
      <section className="mx-auto max-w-[1360px] px-6 py-24 sm:px-10 sm:py-32">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#141413]">
              Let&apos;s work together.
            </h2>

            <p className="mt-5 max-w-sm text-base leading-relaxed text-[#4A4844]">
              Send over a short note about what you&apos;re making and when you need it. I usually reply the same day.
            </p>

            <div className="mt-10 space-y-4 text-sm text-[#141413]">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 font-semibold underline decoration-[#141413]/30 underline-offset-4 hover:decoration-[#141413]"
                >
                  <span>{PROFILE.email}</span>
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#706D67]" />
                  )}
                </button>
                {copied && <span className="text-xs text-emerald-700">Copied</span>}
              </div>
              <p className="text-[#4A4844]">{PROFILE.phone}</p>
              <p className="text-[#4A4844]">{PROFILE.turnaround}</p>
              <p className="text-[#4A4844]">{PROFILE.location}</p>
            </div>
          </div>

          {/* Clean minimal bottom-bordered inquiry form */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="lg:col-span-7"
          >
            {submitted ? (
              <div className="flex min-h-[280px] flex-col items-start justify-center border-t border-[#141413]/15 pt-8">
                <CheckCircle2 className="h-9 w-9 text-emerald-700" />
                <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#141413]">
                  Thanks{name ? `, ${name}` : ""}. Got your message.
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4A4844]">
                  I&apos;ll get back to you at <strong className="text-[#141413]">{email || "your email"}</strong> shortly. For anything urgent, email {PROFILE.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="mt-6 text-sm font-semibold text-[#141413] underline underline-offset-4"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-semibold text-[#5C5954]">Name</span>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full border-b border-[#141413]/25 bg-transparent pb-3 text-base text-[#141413] placeholder:text-[#8E8A82] outline-none focus:border-[#141413]"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-[#5C5954]">Email</span>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full border-b border-[#141413]/25 bg-transparent pb-3 text-base text-[#141413] placeholder:text-[#8E8A82] outline-none focus:border-[#141413]"
                    />
                  </label>
                </div>

                <div>
                  <span className="text-xs font-semibold text-[#5C5954]">Project type</span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setProjectType(type)}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                          projectType === type
                            ? "bg-[#141413] text-[#F4F4F0]"
                            : "border border-[#141413]/20 text-[#3E3C38] hover:border-[#141413]"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block">
                  <span className="text-xs font-semibold text-[#5C5954]">Message</span>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="A quick summary of the video, length, and deadline"
                    className="mt-2 w-full resize-none border-b border-[#141413]/25 bg-transparent pb-3 text-base text-[#141413] placeholder:text-[#8E8A82] outline-none focus:border-[#141413]"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-7 py-3.5 text-sm font-semibold text-[#F4F4F0] transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  <span>Send message</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Simple animated Footer */}
      <footer className="overflow-hidden border-t border-[#141413]/12">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-5 px-6 pt-10 text-sm text-[#5C5954] sm:flex-row sm:px-10"
        >
          <div className="group flex items-center gap-2 text-[#141413]">
            <AsteriskMark className="spin-slow h-4 w-4 transition-colors duration-300 group-hover:text-[#E61D24]" />
            <span className="font-display font-bold">{PROFILE.fullName}</span>
            <span className="text-xs text-[#706D67]">© 2026</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium">
            <a
              href={PROFILE.resumeViewUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative py-1 text-[#3E3C38] transition-colors hover:text-[#141413]"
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
                className="group relative py-1 text-[#3E3C38] transition-colors hover:text-[#141413]"
              >
                <span>{s.label}</span>
                <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-right scale-x-0 bg-[#E61D24] transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group relative py-1 text-xs font-semibold text-[#141413]"
            >
              <span>{PROFILE.email}</span>
              <span className="absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#141413] transition-transform duration-300 group-hover:scale-x-100" />
            </a>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="group flex h-8 w-8 items-center justify-center rounded-full border border-[#141413]/20 text-[#141413] transition-colors hover:border-[#141413] hover:bg-[#141413] hover:text-[#F2F2EE]"
            >
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>

        {/* Subtle slow kinetic wordmark marquee along bottom edge */}
        <div
          aria-hidden="true"
          className="mt-8 select-none overflow-hidden pb-20 sm:pb-16"
        >
          <div className="marquee-track items-center gap-10" data-paused="false">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="flex items-center gap-10 whitespace-nowrap font-display text-[clamp(2.4rem,6vw,4.8rem)] font-extrabold uppercase leading-none tracking-[-0.04em] text-[#141413]/[0.07]"
              >
                <span>{PROFILE.fullName}</span>
                <StarburstIcon className="h-7 w-7 sm:h-10 sm:w-10" color="rgba(230,29,36,0.22)" />
                <span>Video Editor</span>
                <StarburstIcon className="h-7 w-7 sm:h-10 sm:w-10" color="rgba(20,20,19,0.12)" />
              </span>
            ))}
          </div>
        </div>
      </footer>
      </div>
    </div>
  );
}
