"use client";

import React from "react";
import Image from "next/image";

/**
 * Maps common color name strings to Tailwind swatch classes.
 */
function getColorDotClass(colorName) {
  const lower = String(colorName || "").toLowerCase();
  if (lower.includes("black")) return "bg-black border border-white/20";
  if (lower.includes("white")) return "bg-white border border-gray-300";
  if (lower.includes("blue") || lower.includes("navy") || lower.includes("denim")) return "bg-blue-600";
  if (lower.includes("red") || lower.includes("crimson") || lower.includes("maroon")) return "bg-rose-600";
  if (lower.includes("green") || lower.includes("olive")) return "bg-emerald-600";
  if (lower.includes("yellow") || lower.includes("gold")) return "bg-amber-400";
  if (lower.includes("beige") || lower.includes("cream") || lower.includes("tan") || lower.includes("khaki")) return "bg-amber-200 border border-black/20";
  if (lower.includes("brown")) return "bg-amber-900";
  if (lower.includes("grey") || lower.includes("gray") || lower.includes("charcoal")) return "bg-gray-500";
  if (lower.includes("pink")) return "bg-pink-500";
  if (lower.includes("purple") || lower.includes("violet")) return "bg-purple-600";
  if (lower.includes("orange")) return "bg-orange-500";
  return "bg-gray-400";
}

export default function AnalyzerResult({
  result,
  imageUrl,
  onReset,
  className = "mt-12",
}) {
  if (!result) return null;

  const score = result.score ?? 75;
  const scorePercent = Math.max(0, Math.min(100, score));

  // Determine score color theme
  let scoreColorClass = "text-brand-red";
  let strokeColorClass = "text-brand-red";
  let verdictBadge = "STRONG LOOK";

  if (score >= 85) {
    scoreColorClass = "text-emerald-400";
    strokeColorClass = "text-emerald-400";
    verdictBadge = "EXCELLENT FIT";
  } else if (score >= 70) {
    scoreColorClass = "text-brand-red";
    strokeColorClass = "text-brand-red";
    verdictBadge = "WELL COORDINATED";
  } else if (score >= 50) {
    scoreColorClass = "text-amber-400";
    strokeColorClass = "text-amber-400";
    verdictBadge = "DECENT POTENTIAL";
  } else {
    scoreColorClass = "text-rose-500";
    strokeColorClass = "text-rose-500";
    verdictBadge = "NEEDS REFINEMENT";
  }

  return (
    <section
      aria-label="AI Outfit Analysis Live Result"
      className={`scroll-mt-24 ${className}`}
      id="analysis-result"
    >
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-red" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-red">
              LIVE AI VERDICT
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
            YOUR OUTFIT ANALYSIS
          </h2>
        </div>

        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all duration-200 cursor-pointer shadow-md hover:scale-105"
          >
            <span>✦ Analyze Another Outfit</span>
          </button>
        )}
      </div>

      {/* Main Analysis Dashboard Card */}
      <div className="bg-[#0B0C10] border border-brand-red/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(229,25,75,0.15)] relative overflow-hidden">
        {/* Ambient Top Glow Line */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-80" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Image Thumbnail & Circular Score Gauge */}
          <div className="lg:col-span-3 flex flex-col items-center">
            {/* Analyzed Image Thumbnail */}
            {imageUrl && (
              <div className="w-full h-48 sm:h-52 rounded-2xl overflow-hidden bg-black border border-white/15 mb-4 relative shadow-xl">
                <Image
                  src={imageUrl}
                  alt="Analyzed look photo"
                  fill
                  sizes="(max-width: 1024px) 100vw, 260px"
                  className="object-cover object-top"
                />
              </div>
            )}

            {/* Score Pill Badge */}
            <div className="w-full bg-[#12141C] border border-[#232736] rounded-2xl p-3.5 flex items-center gap-3.5 shadow-lg">
              {/* Circular Progress Ring */}
              <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
                <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
                  {/* Background Track */}
                  <path
                    className="text-[#202433]"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  {/* Active Percentage Stroke */}
                  <path
                    className={strokeColorClass}
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray={`${scorePercent}, 100`}
                    strokeLinecap="round"
                    strokeWidth="3.5"
                  />
                </svg>
                {/* Center Glowing Dot */}
                <span className="absolute w-2 h-2 rounded-full bg-brand-red shadow-[0_0_8px_#E5194B]" />
              </div>

              {/* Score Text & Verdict */}
              <div>
                <div className="text-xl font-black text-white leading-none">
                  {score} <span className="text-xs font-semibold text-gray-400">/ 100</span>
                </div>
                <div className="text-[10px] font-bold text-gray-400 tracking-wider uppercase mt-1">
                  {verdictBadge}
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Style, Colors & Clothing Items */}
          <div className="lg:col-span-3 space-y-6 border-l-0 lg:border-l border-[#1A1C24] lg:pl-6">
            {/* Style */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-1.5">
                STYLE
              </span>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-brand-red/15 border border-brand-red/30">
                {result.style || "Casual"}
              </span>
            </div>

            {/* Colors */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                DOMINANT COLORS
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {result.colors && result.colors.length > 0 ? (
                  result.colors.map((colorName, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1.5 bg-[#12141A] border border-white/10 px-2.5 py-1 rounded-lg"
                    >
                      <span className={`w-3 h-3 rounded-full ${getColorDotClass(colorName)}`} />
                      <span className="text-xs font-medium text-gray-200">{colorName}</span>
                    </div>
                  ))
                ) : (
                  <span className="text-xs text-gray-400">Neutral</span>
                )}
              </div>
            </div>

            {/* Clothing Items */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-1.5">
                CLOTHING ITEMS DETECTED
              </span>
              <div className="flex flex-wrap gap-1.5">
                {result.clothingItems && result.clothingItems.length > 0 ? (
                  result.clothingItems.map((item, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-gray-300 font-medium"
                    >
                      {item.name || item}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-gray-400">General Outfit</span>
                )}
              </div>
            </div>
          </div>

          {/* Column 3: Strengths & Improvements */}
          <div className="lg:col-span-3 space-y-6 border-l-0 lg:border-l border-[#1A1C24] lg:pl-6">
            {/* Strengths */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 block mb-2">
                WHAT WORKS WELL
              </span>
              <ul className="space-y-2 text-xs text-gray-300">
                {result.strengths && result.strengths.length > 0 ? (
                  result.strengths.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-400 font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <li>Balanced overall composition</li>
                )}
              </ul>
            </div>

            {/* Improvements */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 block mb-2">
                ROOM FOR IMPROVEMENT
              </span>
              <ul className="space-y-2 text-xs text-gray-300">
                {result.improvements && result.improvements.length > 0 ? (
                  result.improvements.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-amber-400 font-bold mt-0.5">⚠</span>
                      <span>{item}</span>
                    </li>
                  ))
                ) : (
                  <li>No major issues identified</li>
                )}
              </ul>
            </div>
          </div>

          {/* Column 4: Suitable Occasions & Suggestions */}
          <div className="lg:col-span-3 space-y-6 border-l-0 lg:border-l border-[#1A1C24] lg:pl-6">
            {/* Occasions */}
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-400 block mb-2">
                BEST OCCASIONS
              </span>
              <div className="flex flex-wrap gap-1.5">
                {result.occasions && result.occasions.length > 0 ? (
                  result.occasions.map((occasion, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 font-medium"
                    >
                      {occasion}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-gray-400">Everyday</span>
                )}
              </div>
            </div>

            {/* Suggestions */}
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-amber-300 text-xs">💡</span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  STYLING SUGGESTIONS
                </span>
              </div>
              <ul className="space-y-2 text-xs text-gray-300">
                {result.suggestions && result.suggestions.length > 0 ? (
                  result.suggestions.map((suggestion, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-gray-500">•</span>
                      <span>{suggestion}</span>
                    </li>
                  ))
                ) : (
                  <li>Keep refining your look</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
