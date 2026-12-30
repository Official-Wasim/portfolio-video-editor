"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Link2,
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
  "Reels & Shorts Pack",
  "Motion Titles & Edit",
  "Music / Event Recap",
];

const BUDGET_OPTIONS = [
  "Under $500",
  "$500 – $1.5k",
  "$1.5k – $3k",
  "$3k+ Monthly",
];

/**
 * Clean, practical Contact & Project Inquiry section styled with the
 * portfolio's tactile border + crimson offset shadow aesthetic.
 */
export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [deadline, setDeadline] = useState("");
  const [footageUrl, setFootageUrl] = useState("");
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
    setDeadline("");
    setFootageUrl("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-[1360px] scroll-mt-20 px-6 pb-24 pt-10 sm:px-10 sm:pb-32 sm:pt-14"
    >
      <div className="border-t border-[#141413]/12 pt-16 sm:pt-20">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: Human intro & direct contact details */}
          <div className="lg:col-span-5">
            <SelectionBox className="bg-white text-[11px] font-bold uppercase tracking-[0.08em] text-[#E61D24]">
              Get in Touch
            </SelectionBox>

            <h2 className="mt-5 font-display text-[clamp(2.4rem,4.8vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#141413]">
              Let&apos;s work together.
            </h2>

            <p className="mt-4 max-w-sm text-base leading-relaxed text-[#4A4844]">
              Share a quick note about your video, timeline, and any footage links. I reply personally—usually the same day.
            </p>

            {/* Availability pill */}
            <div className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#141413]/12 bg-white px-4 py-2 text-xs font-semibold text-[#141413] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              {PROFILE.availability}
            </div>

            <div className="mt-8 space-y-4 border-t border-[#141413]/10 pt-7 text-sm">
              <button
                type="button"
                onClick={handleCopy}
                className="group flex w-full max-w-sm items-center justify-between rounded-lg border border-[#141413]/12 bg-white px-4 py-3 text-left transition-colors hover:border-[#141413]"
              >
                <span className="flex items-center gap-3 font-semibold text-[#141413]">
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

              <div className="flex items-center gap-3 px-1 text-[#3E3C38]">
                <Phone className="h-4 w-4 text-[#706D67]" />
                <span>{PROFILE.phone}</span>
              </div>
              <div className="flex items-center gap-3 px-1 text-[#3E3C38]">
                <Clock className="h-4 w-4 text-[#706D67]" />
                <span>{PROFILE.turnaround}</span>
              </div>
              <div className="flex items-center gap-3 px-1 text-[#3E3C38]">
                <MapPin className="h-4 w-4 text-[#706D67]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Crisp framed project inquiry card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="relative lg:col-span-7"
          >
            {/* Corner transform handles matching the Hero & Showreel motif */}
            <span className="pointer-events-none absolute -left-[4px] -top-[4px] z-20 h-2.5 w-2.5 border-2 border-[#E61D24] bg-white" />
            <span className="pointer-events-none absolute -right-[4px] -top-[4px] z-20 h-2.5 w-2.5 border-2 border-[#E61D24] bg-white" />
            <span className="pointer-events-none absolute -bottom-[4px] -left-[4px] z-20 h-2.5 w-2.5 border-2 border-[#E61D24] bg-white" />
            <span className="pointer-events-none absolute -bottom-[4px] -right-[4px] z-20 h-2.5 w-2.5 border-2 border-[#E61D24] bg-white" />

            <div className="rounded-xl border-2 border-[#141413] bg-white p-6 shadow-[8px_8px_0px_#E61D24] sm:p-9">
              {submitted ? (
                <div className="flex min-h-[380px] flex-col items-start justify-center">
                  <CheckCircle2 className="h-11 w-11 text-emerald-600" />
                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#141413] sm:text-3xl">
                    Thanks{name ? `, ${name}` : ""} — inquiry sent.
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4A4844]">
                    I&apos;ll reply to{" "}
                    <strong className="text-[#141413]">{email || "your email"}</strong>{" "}
                    with availability and next steps.
                  </p>

                  <dl className="mt-6 w-full max-w-md space-y-2 rounded-lg border border-[#141413]/10 bg-[#F5F1EA] p-4 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#706D67]">Project</dt>
                      <dd className="font-semibold text-[#141413]">{projectType}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#706D67]">Budget</dt>
                      <dd className="font-semibold text-[#141413]">{budget}</dd>
                    </div>
                    {deadline && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#706D67]">Target deadline</dt>
                        <dd className="font-semibold text-[#141413]">{deadline}</dd>
                      </div>
                    )}
                  </dl>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-6 rounded-full border border-[#141413]/20 px-5 py-2 text-xs font-semibold text-[#141413] transition-colors hover:border-[#141413]"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                        Name *
                      </span>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 w-full rounded-lg border border-[#141413]/18 bg-[#F9F7F3] px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8A82] outline-none transition-all focus:border-[#141413] focus:bg-white focus:ring-2 focus:ring-[#141413]/10"
                      />
                    </label>

                    <label className="block">
                      <span className="text-xs font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                        Email *
                      </span>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@brand.com"
                        className="mt-2 w-full rounded-lg border border-[#141413]/18 bg-[#F9F7F3] px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8A82] outline-none transition-all focus:border-[#141413] focus:bg-white focus:ring-2 focus:ring-[#141413]/10"
                      />
                    </label>
                  </div>

                  {/* Project Type Pills */}
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                      What are we editing?
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((type) => {
                        const active = projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setProjectType(type)}
                            className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                              active
                                ? "bg-[#141413] text-[#F5F1EA] shadow-sm"
                                : "border border-[#141413]/15 bg-[#F9F7F3] text-[#3E3C38] hover:border-[#141413]"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Budget Selector */}
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                      Estimated budget
                    </span>
                    <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {BUDGET_OPTIONS.map((option) => {
                        const active = budget === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setBudget(option)}
                            className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition-all ${
                              active
                                ? "border-[#E61D24] bg-[#E61D24] text-white shadow-sm"
                                : "border-[#141413]/15 bg-[#F9F7F3] text-[#3E3C38] hover:border-[#141413]"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Deadline & Optional Footage Link */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                        Target deadline
                      </span>
                      <input
                        type="text"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                        placeholder="e.g. Next Friday, or ongoing"
                        className="mt-2 w-full rounded-lg border border-[#141413]/18 bg-[#F9F7F3] px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8A82] outline-none transition-all focus:border-[#141413] focus:bg-white focus:ring-2 focus:ring-[#141413]/10"
                      />
                    </label>

                    <label className="block">
                      <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                        <Link2 className="h-3.5 w-3.5 text-[#706D67]" />
                        Footage / Reference link
                      </span>
                      <input
                        type="url"
                        value={footageUrl}
                        onChange={(e) => setFootageUrl(e.target.value)}
                        placeholder="Drive, Dropbox, or Frame.io URL"
                        className="mt-2 w-full rounded-lg border border-[#141413]/18 bg-[#F9F7F3] px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8A82] outline-none transition-all focus:border-[#141413] focus:bg-white focus:ring-2 focus:ring-[#141413]/10"
                      />
                    </label>
                  </div>

                  {/* Project Details */}
                  <label className="block">
                    <span className="text-xs font-bold uppercase tracking-[0.05em] text-[#4A4844]">
                      Project details *
                    </span>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the video, rough length, style references, or anything else helpful..."
                      className="mt-2 w-full resize-none rounded-lg border border-[#141413]/18 bg-[#F9F7F3] px-4 py-3 text-sm text-[#141413] placeholder:text-[#8E8A82] outline-none transition-all focus:border-[#141413] focus:bg-white focus:ring-2 focus:ring-[#141413]/10"
                    />
                  </label>

                  {/* Submit CTA */}
                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141413] px-7 py-3.5 text-sm font-semibold text-[#F5F1EA] transition-all hover:scale-[1.02] hover:bg-[#E61D24] active:scale-[0.98]"
                    >
                      <span>Send project inquiry</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <p className="text-xs text-[#706D67]">
                      Replies usually within 12 hours.
                    </p>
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
