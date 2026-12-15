"use client";

import React from "react";
import Link from "next/link";

export default function SiteBanner() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="relative z-[60] w-full bg-gradient-to-r from-[#1A0B12] via-[#160B10] to-[#1A0B12] border-b border-brand-red/35 text-gray-200 px-4 py-2.5 shadow-[0_4px_20px_rgba(229,25,75,0.12)]"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center sm:text-left text-xs sm:text-[13px] leading-snug">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-red/20 text-brand-red border border-brand-red/40 flex-shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
          Notice
        </span>

        <p className="text-gray-200">
          <strong className="text-white font-semibold">Virtual Try-On is currently unavailable</strong>{" "}
          due to AI model constraints. {" "}
          <strong className="text-white font-semibold">Dashboard has been removed And Collection page is Pulled Down.</strong><br />
          You can still use the{" "}
          <Link
            href="/instatry/assistant"
            className="text-brand-red hover:text-rose-400 underline underline-offset-2 font-semibold transition-colors"
          >
            AI Assistant (Chat, Analyzer &amp; Recommendations)
          </Link>
          .{" "}
          <span className="text-gray-400">
            Active development has concluded — this site will transition to view-only mode over time.
          </span>
        </p>
      </div>
    </div>
  );
}
