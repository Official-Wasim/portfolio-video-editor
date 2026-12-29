"use client";

import React from "react";
import { Printer } from "lucide-react";

export function ResumePrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full border border-[#141413]/20 bg-white px-4 py-2 text-xs font-semibold text-[#141413] transition-colors hover:border-[#141413]"
    >
      <Printer className="h-3.5 w-3.5" />
      <span>Print</span>
    </button>
  );
}
