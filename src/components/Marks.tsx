"use client";

import React from "react";

export function AsteriskMark({
  className = "w-5 h-5",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1.5L13.3 8.8L20 5L15 10.7L22.5 12L15 13.3L20 19L13.3 15.2L12 22.5L10.7 15.2L4 19L9 13.3L1.5 12L9 10.7L4 5L10.7 8.8L12 1.5Z"
        fill={color}
      />
    </svg>
  );
}

export function CrosshairMark({
  className = "w-5 h-5",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5V21.5M2.5 12H21.5"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Geometric solid-black editor monogram inspired by the Behance QD mark,
 * subtly blending a film lens circle, cut frame D/blade, and play-dot seam.
 */
export function EditorMonogram({
  className = "w-28 h-24",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 132 108"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Left solid optical circle */}
      <circle cx="40" cy="48" r="36" fill="#0B0B0B" />
      {/* Center subtle film-gate notch */}
      <path
        d="M40 34L54 48L40 62V34Z"
        fill="#F3F3EF"
      />
      {/* Right cut-frame semicircle block */}
      <path
        d="M78 12H86C106.987 12 124 28.1177 124 48C124 67.8823 106.987 84 86 84H78V12Z"
        fill="#0B0B0B"
      />
      {/* Signature square registration dot below the seam */}
      <rect x="65" y="88" width="12" height="12" rx="1" fill="#0B0B0B" />
    </svg>
  );
}

export type ToolKey = "pr" | "ae" | "resolve" | "ps" | "bl" | "au";

export function ToolBadge({
  tool,
  className = "",
}: {
  tool: ToolKey;
  className?: string;
}) {
  if (tool === "pr") {
    return (
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-[#9999FF]/30 bg-[#00005B] shadow-[0_14px_30px_rgba(0,0,91,0.28)] sm:h-16 sm:w-16 ${className}`}
        title="Adobe Premiere Pro"
      >
        <span className="font-sans text-xl font-extrabold tracking-tight text-[#9999FF] sm:text-2xl">
          Pr
        </span>
      </div>
    );
  }
  if (tool === "ae") {
    return (
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D291FF]/30 bg-[#1B0036] shadow-[0_14px_30px_rgba(27,0,54,0.28)] sm:h-16 sm:w-16 ${className}`}
        title="Adobe After Effects"
      >
        <span className="font-sans text-xl font-extrabold tracking-tight text-[#D291FF] sm:text-2xl">
          Ae
        </span>
      </div>
    );
  }
  if (tool === "ps") {
    return (
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-[#31A8FF]/30 bg-[#001E36] shadow-[0_14px_30px_rgba(0,30,54,0.28)] sm:h-16 sm:w-16 ${className}`}
        title="Adobe Photoshop"
      >
        <span className="font-sans text-xl font-extrabold tracking-tight text-[#31A8FF] sm:text-2xl">
          Ps
        </span>
      </div>
    );
  }
  if (tool === "au") {
    return (
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00E4BB]/30 bg-[#001E26] shadow-[0_14px_30px_rgba(0,30,38,0.28)] sm:h-16 sm:w-16 ${className}`}
        title="Adobe Audition"
      >
        <span className="font-sans text-xl font-extrabold tracking-tight text-[#00E4BB] sm:text-2xl">
          Au
        </span>
      </div>
    );
  }
  if (tool === "bl") {
    return (
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-black/10 bg-[#171717] shadow-[0_14px_30px_rgba(0,0,0,0.22)] sm:h-16 sm:w-16 ${className}`}
        title="Blender 3D"
      >
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="8" fill="#F5792A" />
          <circle cx="20" cy="20" r="4.2" fill="#171717" />
          <circle cx="20" cy="20" r="2.2" fill="#268BD2" />
          <path
            d="M8 14L17 14M6 21L13 18.5M14 9L20.5 12.5"
            stroke="#F5792A"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }
  // DaVinci Resolve tricolor wheel
  return (
    <div
      className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-black/10 bg-[#141414] shadow-[0_14px_30px_rgba(0,0,0,0.26)] sm:h-16 sm:w-16 ${className}`}
      title="DaVinci Resolve"
    >
      <svg viewBox="0 0 36 36" className="h-9 w-9" fill="none" aria-hidden="true">
        <circle cx="18" cy="11.5" r="5.6" fill="#2ECC71" />
        <circle cx="12" cy="21.5" r="5.6" fill="#3498DB" />
        <circle cx="24" cy="21.5" r="5.6" fill="#E74C3C" />
        <circle cx="18" cy="18" r="2.6" fill="#141414" />
      </svg>
    </div>
  );
}
