"use client";

import React from "react";
import { HOW_IT_WORKS_STEPS } from "./data/analyzerData";

export default function AnalyzerHowItWorks() {
  return (
    <div className="flex flex-col justify-between h-full border-t lg:border-t-0 lg:border-l border-[#1A1C24] pt-8 lg:pt-0 lg:pl-10">
      <div>
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-7">
          <svg className="w-4 h-4 text-brand-red" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
          </svg>
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-white">
            HOW IT WORKS
          </h2>
        </div>

        {/* 5-Step Connected Timeline */}
        <div className="relative space-y-6 pl-2" aria-label="Analysis Process Steps">
          {/* Vertical Connecting Line */}
          <div className="absolute top-3 bottom-5 left-[23px] w-[2px] bg-[#1E222D]" />

          {HOW_IT_WORKS_STEPS.map((item) => (
            <div key={item.step} className="relative flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-brand-red text-white font-black text-xs flex items-center justify-center flex-shrink-0 z-10 shadow-[0_0_12px_rgba(229,25,75,0.6)]">
                {item.step}
              </div>
              <div className="pt-0.5">
                <h3 className="text-sm font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Trust Card: Powered by Gemini Vision */}
      <div className="mt-8 p-4 rounded-2xl bg-[#0E1119] border border-[#1F2433] flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3.5">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold text-white">Powered by Gemini Vision</p>
            <p className="text-[11px] text-gray-400">Advanced AI. Real fashion insights.</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-blue-400/80">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0L14 7L21 9L15 13L16 20L10 16L4 19L5 12L0 8L7 7L12 0Z" />
          </svg>
          <svg className="w-2.5 h-2.5 opacity-60" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0L14 7L21 9L15 13L16 20L10 16L4 19L5 12L0 8L7 7L12 0Z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
