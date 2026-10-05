"use client";

import React from "react";
import Image from "next/image";
import { EDITORIAL_ASSETS } from "./data/analyzerData";

export default function AnalyzerHero() {
  return (
    <section
      aria-label="AI Outfit Analyzer Hero"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2 pb-10 relative"
    >
      {/* Hero Left: Typography & Value Proposition */}
      <div className="lg:col-span-7 flex flex-col items-start z-10">
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#12141A] border border-brand-red/35 shadow-[0_0_12px_rgba(255,31,56,0.15)] mb-6">
          <svg className="w-3.5 h-3.5 text-brand-red" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
          </svg>
          <span className="text-[11px] font-bold tracking-wider text-brand-red uppercase">
            AI-POWERED FASHION ANALYZER
          </span>
        </div>

        {/* Main Display Heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-space font-black tracking-tight leading-[1.05] uppercase mb-6">
          <span className="text-white block">AI OUTFIT</span>
          <span className="bg-gradient-to-r from-brand-red via-[#ff3b53] to-brand-crimson bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(229,25,75,0.35)] block">
            ANALYZER
          </span>
        </h1>

        {/* Hero Subtitle & Description */}
        <p className="text-base sm:text-lg text-gray-300 max-w-xl font-normal leading-relaxed mb-6">
          Upload your outfit photo and get a detailed AI analysis of your style, colors, fit, and more.
        </p>

        {/* Feature bullet metadata */}
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-400 font-medium">
          <span className="hover:text-gray-200 transition-colors">Powered by Gemini Vision</span>
          <span className="text-brand-red font-bold">•</span>
          <span className="hover:text-gray-200 transition-colors">Smart insights</span>
          <span className="text-brand-red font-bold">•</span>
          <span className="hover:text-gray-200 transition-colors">Better style decisions</span>
        </div>
      </div>

      {/* Hero Right: Editorial Visual Model Frame with Neon Red Accents */}
      <div className="lg:col-span-5 relative flex justify-center lg:justify-end items-center">
        {/* Outer Glowing Container Frame */}
        <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] rounded-3xl overflow-visible">
          {/* Neon Red Glowing Border Box Behind Visual */}
          <div className="absolute -inset-1 rounded-3xl border-2 border-brand-red/90 opacity-90 shadow-[0_0_30px_rgba(229,25,75,0.6)] -rotate-1 pointer-events-none" />

          {/* Fashion Editorial Photo */}
          <div className="relative w-full h-full rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
            <Image
              src={EDITORIAL_ASSETS.heroVisual}
              alt="High-fashion model in black jacket and sunglasses with neon atmospheric lighting"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover object-center filter brightness-95 contrast-105"
            />
            {/* Dark subtle overlay at bottom for smooth blending */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Floating Glass Badge: ANALYSIS IN SECONDS */}
          <div className="absolute -right-2 sm:-right-6 top-1/2 -translate-y-1/2 bg-[#0C0E14]/90 backdrop-blur-md border border-brand-red/40 px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-2xl shadow-2xl shadow-red-950/50 flex items-center gap-3 z-20">
            <div className="w-7 h-7 rounded-full bg-brand-red/15 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-brand-red" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-[11px] font-extrabold tracking-wider text-white uppercase leading-tight">
                ANALYSIS
              </p>
              <p className="text-[10px] font-bold text-brand-red tracking-wider uppercase leading-tight">
                IN SECONDS
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
