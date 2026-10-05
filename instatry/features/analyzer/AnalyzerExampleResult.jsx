"use client";

import React from "react";
import Image from "next/image";
import { EDITORIAL_ASSETS, EXAMPLE_ANALYSIS_DATA } from "./data/analyzerData";

export default function AnalyzerExampleResult() {
  const data = EXAMPLE_ANALYSIS_DATA;

  return (
    <section aria-label="Example Analysis Result Preview" className="mt-14">
      {/* Section Top Title Bar with 'View more examples' */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <svg className="w-4 h-4 text-brand-red" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
            </svg>
            <h2 className="text-sm font-extrabold uppercase tracking-widest text-white">
              EXAMPLE ANALYSIS RESULT
            </h2>
          </div>
          <p className="text-xs text-gray-400">Here&apos;s how your analysis will look:</p>
        </div>
        <a
          href="#examples"
          className="text-xs font-bold text-brand-red hover:text-white inline-flex items-center gap-1 transition-colors"
        >
          <span>View more examples</span>
          <span>→</span>
        </a>
      </div>

      {/* Large Analysis Result Dashboard Card */}
      <div className="bg-[#0B0C10] border border-[#1A1C24] rounded-3xl p-6 sm:p-7 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Col 1: Outfit Thumbnail & Circular Score Card */}
          <div className="lg:col-span-3 flex flex-col items-center">
            {/* Thumbnail Image */}
            <div className="w-full h-44 rounded-2xl overflow-hidden bg-black border border-white/10 mb-4 relative">
              <Image
                src={EDITORIAL_ASSETS.exampleResultThumbnail}
                alt="Analyzed look preview"
                fill
                sizes="(max-width: 1024px) 100vw, 260px"
                className="object-cover object-top"
              />
            </div>

            {/* Score Pill Badge */}
            <div className="w-full bg-[#12141C] border border-[#232736] rounded-2xl p-3 flex items-center gap-3">
              {/* Circular Progress Ring */}
              <div className="relative w-10 h-10 flex-shrink-0 flex items-center justify-center">
                <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                  {/* Background circle */}
                  <path
                    className="text-[#202433]"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  {/* Colored stroke (82%) */}
                  <path
                    className="text-brand-red"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray={`${data.score}, 100`}
                    strokeLinecap="round"
                    strokeWidth="3.5"
                  />
                </svg>
                {/* Center Dot */}
                <span className="absolute w-2 h-2 rounded-full bg-brand-red shadow-[0_0_6px_#E5194B]" />
              </div>
              {/* Score Text */}
              <div>
                <div className="text-base font-black text-white leading-none">
                  {data.score} <span className="text-xs font-semibold text-gray-400">/ {data.maxScore}</span>
                </div>
                <div className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mt-1">
                  {data.scoreLabel}
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Style, Colors, Clothing items */}
          <div className="lg:col-span-3 space-y-5 border-l-0 lg:border-l border-[#1A1C24] lg:pl-6">
            {/* Style */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                STYLE
              </span>
              <p className="text-sm font-bold text-white">{data.style}</p>
            </div>

            {/* Colors */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                COLORS
              </span>
              <div className="flex items-center gap-3">
                {data.colors.map((color) => (
                  <div key={color.name} className="flex items-center gap-1.5">
                    <span className={`w-3.5 h-3.5 rounded-full ${color.dotClass}`} />
                    <span className="text-xs font-medium text-gray-300">{color.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Clothing Items */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-1">
                CLOTHING ITEMS
              </span>
              <p className="text-xs font-medium text-white leading-relaxed">{data.clothingItems}</p>
            </div>
          </div>

          {/* Col 3: What Works & Improvements */}
          <div className="lg:col-span-3 space-y-6 border-l-0 lg:border-l border-[#1A1C24] lg:pl-6">
            {/* What Works */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2.5">
                WHAT WORKS
              </span>
              <ul className="space-y-1.5 text-xs text-gray-300">
                {data.whatWorks.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-brand-red font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Improvements */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2.5">
                IMPROVEMENTS
              </span>
              <ul className="space-y-1.5 text-xs text-gray-300">
                {data.improvements.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold">⚠</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 4: Suitable For & Suggestions */}
          <div className="lg:col-span-3 space-y-6 border-l-0 lg:border-l border-[#1A1C24] lg:pl-6">
            {/* Suitable For */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2.5">
                SUITABLE FOR
              </span>
              <ul className="space-y-1.5 text-xs text-gray-300">
                {data.suitableFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suggestions */}
            <div>
              <div className="flex items-center gap-1.5 mb-2.5">
                <span className="text-amber-400 text-xs">💡</span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  SUGGESTIONS
                </span>
              </div>
              <ul className="space-y-1.5 text-xs text-gray-300">
                {data.suggestions.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-gray-400">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
