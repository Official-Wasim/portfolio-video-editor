"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  AtSign,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { SelectionBox } from "./ZineElements";

const PROJECT_TYPES = [
  "Brand / Product Film",
  "YouTube Video",
  "Reels & Shorts",
  "Motion Titles & Edit",
  "Music / Event Recap",
];

/**
 * Compact, practical Contact form styled with the portfolio's crisp border + crimson offset shadow.
 */
export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [handle, setHandle] = useState("");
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

  const resetForm = () => {
    setSubmitted(false);
    setHandle("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1360px] scroll-mt-20 px-6 pb-20 pt-8 sm:px-10 sm:pb-24 sm:pt-12"
    >
      <div className="border-t border-[#141413]/12 pt-14 sm:pt-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Intro & direct contact details */}
          <div className="lg:col-span-5">
            <SelectionBox className="bg-white text-[11px] font-bold uppercase tracking-[0.08em] text-[#E61D24]">
              Get in Touch
            </SelectionBox>

            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#141413]">
              Let&apos;s work together.
            </h2>

            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#4A4844]">
              Send a quick note about your video. I reply personally—usually the same day.
            </p>

            <div className="mt-6 space-y-3 border-t border-[#141413]/10 pt-6 text-sm">
              <button
                type="button"
                onClick={handleCopy}
                className="group flex w-full max-w-sm items-center justify-between rounded-lg border border-[#141413]/12 bg-white px-4 py-2.5 text-left transition-colors hover:border-[#141413]"
              >
                <span className="flex items-center gap-2.5 font-semibold text-[#141413]">
                  <Mail className="h-4 w-4 text-[#706D67] group-hover:text-[#E61D24]" />
                  {PROFILE.email}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#5C5954]">
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </span>
              </button>

              <div className="flex items-center gap-2.5 px-1 text-[#3E3C38]">
                <Phone className="h-4 w-4 text-[#706D67]" />
                <span>{PROFILE.phone}</span>
              </div>
              <div className="flex items-center gap-2.5 px-1 text-[#3E3C38]">
                <Clock className="h-4 w-4 text-[#706D67]" />
                <span>{PROFILE.turnaround}</span>
              </div>
              <div className="flex items-center gap-2.5 px-1 text-[#3E3C38]">
                <MapPin className="h-4 w-4 text-[#706D67]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Compact framed inquiry card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="relative lg:col-span-7"
          >
            <span className="pointer-events-none absolute -left-[4px] -top-[4px] z-20 h-2.5 w-2.5 border-2 border-[#E61D24] bg-white" />
            <span className="pointer-events-none absolute -right-[4px] -top-[4px] z-20 h-2.5 w-2.5 border-2 border-[#E61D24] bg-white" />
            <span className="pointer-events-none absolute -bottom-[4px] -left-[4px] z-20 h-2.5 w-2.5 border-2 border-[#E61D24] bg-white" />
            <span className="pointer-events-none absolute -bottom-[4px] -right-[4px] z-20 h-2.5 w-2.5 border-2 border-[#E61D24] bg-white" />

            <div className="rounded-xl border-2 border-[#141413] bg-white p-5 shadow-[7px_7px_0px_#E61D24] sm:p-7">
              {submitted ? (
                <div className="flex min-h-[260px] flex-col items-start justify-center">
                  <CheckCircle2 className="h-10 w-10 text-emerald-600" />
                  <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#141413]">
                    Thanks{name ? `, ${name}` : ""} — got it!
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm text-[#4A4844]">
                    I&apos;ll reply to{" "}
                    <strong className="text-[#141413]">{email || "your email"}</strong>{" "}
                    about your <strong className="text-[#141413]">{projectType}</strong> inquiry shortly.
                    {handle ? ` Checked ${handle} too.` : ""}
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-5 rounded-full border border-[#141413]/20 px-4 py-1.5 text-xs font-semibold text-[#141413] hover:border-[#141413]"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                        Name *
                      </span>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-lg border border-[#141413]/18 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E8A82] outline-none transition-all focus:border-[#141413] focus:bg-white focus:ring-2 focus:ring-[#141413]/10"
                      />
                    </label>

                    <label className="block">
                      <span className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                        Email *
                      </span>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-lg border border-[#141413]/18 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E8A82] outline-none transition-all focus:border-[#141413] focus:bg-white focus:ring-2 focus:ring-[#141413]/10"
                      />
                    </label>
                  </div>

                  {/* Profile handle / link */}
                  <label className="block">
                    <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                      <AtSign className="h-3.5 w-3.5 text-[#706D67]" />
                      Profile handle / link
                    </span>
                    <input
                      type="text"
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder="@yourhandle or instagram.com/yourhandle"
                      className="mt-1.5 w-full rounded-lg border border-[#141413]/18 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E8A82] outline-none transition-all focus:border-[#141413] focus:bg-white focus:ring-2 focus:ring-[#141413]/10"
                    />
                  </label>

                  {/* Project Type Pills */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                      Project type
                    </span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {PROJECT_TYPES.map((type) => {
                        const active = projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setProjectType(type)}
                            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                              active
                                ? "bg-[#141413] text-[#F5F1EA]"
                                : "border border-[#141413]/15 bg-[#F9F7F3] text-[#3E3C38] hover:border-[#141413]"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message */}
                  <label className="block">
                    <span className="text-[11px] font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                      Message *
                    </span>
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Quick note about what you're making..."
                      className="mt-1.5 w-full resize-none rounded-lg border border-[#141413]/18 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#141413] placeholder:text-[#8E8A82] outline-none transition-all focus:border-[#141413] focus:bg-white focus:ring-2 focus:ring-[#141413]/10"
                    />
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#141413] px-6 py-3 text-sm font-semibold text-[#F5F1EA] transition-all hover:scale-[1.02] hover:bg-[#E61D24] active:scale-[0.98]"
                    >
                      <span>Send inquiry</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <span className="text-xs text-[#706D67]">
                      Same-day reply
                    </span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
