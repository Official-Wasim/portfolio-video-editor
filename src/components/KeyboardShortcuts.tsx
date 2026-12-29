"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { Keyboard, X } from "lucide-react";

const SHORTCUTS = [
  { key: "R", desc: "Jump to Showreel" },
  { key: "W", desc: "Jump to Vertical Reels" },
  { key: "C", desc: "Jump to Contact" },
  { key: "H", desc: "Back to top" },
  { key: "Space", desc: "Play / pause preview" },
  { key: "← / →", desc: "Previous / next cut" },
  { key: "?", desc: "Toggle shortcuts" },
];

/**
 * Minimal right-edge scroll timecode (00:00 -> 01:30) + subtle keyboard shortcuts helper.
 * Purely non-blocking, respects typing inside form fields, and stays clear of the WhatsApp FAB.
 */
export function KeyboardAndTimecode() {
  const { scrollYProgress } = useScroll();
  const [tc, setTc] = useState("00:00");
  const [open, setOpen] = useState(false);

  // Convert scroll progress smoothly into 00:00 - 01:30 (90 seconds)
  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      const totalSec = Math.round(Math.max(0, Math.min(1, v)) * 90);
      const mm = String(Math.floor(totalSec / 60)).padStart(2, "0");
      const ss = String(totalSec % 60).padStart(2, "0");
      setTc(`${mm}:${ss}`);
    });
  }, [scrollYProgress]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;
      if (isTyping || e.metaKey || e.ctrlKey || e.altKey) return;

      const modalOpen = Boolean(document.querySelector("dialog[open]"));
      if (modalOpen && e.key !== "?") return;

      const key = e.key.toLowerCase();
      if (key === "?") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      } else if (key === "r") {
        document.getElementById("showreel")?.scrollIntoView({ behavior: "smooth" });
      } else if (key === "w") {
        document.getElementById("autoplay-wall")?.scrollIntoView({ behavior: "smooth" });
      } else if (key === "c") {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      } else if (key === "h") {
        document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {/* Subtle right-edge scroll timecode (desktop only, stays centered away from WhatsApp FAB) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-3 top-1/2 z-[45] hidden -translate-y-1/2 flex-col items-center gap-2 lg:flex"
      >
        <span className="h-10 w-[1px] bg-[#141413]/20" />
        <span className="rounded-full bg-[#141413]/80 px-2 py-1 font-mono text-[10px] font-medium text-[#F2F2EE] tabular-nums backdrop-blur-sm">
          {tc}
        </span>
        <span className="h-10 w-[1px] bg-[#141413]/20" />
      </div>

      {/* Subtle bottom-left keyboard help button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Keyboard shortcuts"
        className="fixed bottom-6 left-6 z-[60] hidden items-center gap-1.5 rounded-full border border-[#141413]/15 bg-white/85 px-3 py-2 text-[11px] font-semibold text-[#3A3834] shadow-sm backdrop-blur-sm transition-colors hover:border-[#141413] hover:text-[#141413] lg:inline-flex"
      >
        <Keyboard className="h-3.5 w-3.5" />
        <span className="font-mono">?</span>
      </button>

      {/* Tiny clean shortcuts card */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-label="Keyboard shortcuts"
            className="fixed bottom-16 left-6 z-[80] w-64 rounded-xl border border-[#141413]/15 bg-white p-4 text-[#141413] shadow-[0_18px_48px_rgba(0,0,0,0.16)]"
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#141413]/10 pb-2">
              <span className="text-xs font-bold uppercase tracking-[0.06em]">
                Shortcuts
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close shortcuts"
                className="rounded p-1 text-[#706D67] hover:bg-black/5 hover:text-[#141413]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <ul className="space-y-2 text-xs">
              {SHORTCUTS.map((s) => (
                <li key={s.key} className="flex items-center justify-between gap-2">
                  <span className="text-[#4A4844]">{s.desc}</span>
                  <kbd className="rounded border border-[#141413]/20 bg-[#F2F2EE] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#141413]">
                    {s.key}
                  </kbd>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
