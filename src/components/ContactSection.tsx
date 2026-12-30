"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, CheckCircle2, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { SelectionBox } from "./ZineElements";

const PROJECT_TYPES = [
  "Brand / Product video",
  "YouTube video",
  "Reels & Shorts",
  "Color grading",
  "Other",
];

/**
 * Dedicated open-canvas Contact inquiry section on the warm dot-matrix background.
 */
export function ContactSection() {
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
    <section
      id="contact"
      className="mx-auto w-full max-w-[1360px] scroll-mt-20 px-6 pb-24 pt-8 sm:px-10 sm:pb-28 sm:pt-12"
    >
      <div className="border-t border-[#141413]/12 pt-16 sm:pt-20">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SelectionBox className="bg-white text-[11px] font-bold uppercase tracking-[0.08em] text-[#E61D24]">
              Get in Touch
            </SelectionBox>

            <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#141413]">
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
                            ? "bg-[#141413] text-[#F5F1EA]"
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
                  className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-7 py-3.5 text-sm font-semibold text-[#F5F1EA] transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  <span>Send message</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
