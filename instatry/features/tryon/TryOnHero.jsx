"use client";

import React from "react";

export default function TryOnHero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-2 pb-10">
      {/* Left Column: Copy & Value Proposition */}
      <div className="lg:col-span-6 space-y-6">
        {/* Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-red/40 bg-brand-red/10 text-xs font-medium tracking-wider text-brand-red">
          <span className="text-xs">✦</span>
          <span>AI-POWERED FASHION EXPERIENCE</span>
        </div>

        {/* Hero Heading */}
        <div className="space-y-1">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-space font-extrabold tracking-tight text-white leading-none">
            AI VIRTUAL
          </h1>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-space font-extrabold tracking-tight text-brand-red drop-shadow-[0_0_25px_rgba(229,25,75,0.45)] leading-none">
            TRY-ON
          </h1>
        </div>

        {/* Subtitles */}
        <div className="space-y-2 pt-2 text-base sm:text-lg">
          <p className="text-gray-200 font-medium">
            See yourself in the outfit before you wear it.
          </p>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-lg">
            Upload your photo and a garment image to create an AI-powered virtual try-on.
          </p>
        </div>
      </div>

      {/* Right Column: Hero Fashion Visual with Neon Portal */}
      <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
        <div className="relative w-full max-w-[420px] aspect-[4/5] flex items-center justify-center">
          {/* Glowing Rectangular Neon Frame */}
          <div className="absolute inset-6 sm:inset-8 rounded-2xl border-2 border-brand-red shadow-[0_0_25px_rgba(229,25,75,0.5),inset_0_0_15px_rgba(229,25,75,0.25)] rotate-[-1deg] pointer-events-none z-10" />

          {/* Hero Visual Container */}
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl z-0 bg-gradient-to-b from-[#12131C] via-[#0C0D14] to-[#05060A] border border-white/10 flex items-center justify-center group">
            {/* Fashion Hero Photo */}
            <img
              src="/Landing_Page_Hero_Section_Flex_image2.jpeg"
              alt="InstaTry AI Virtual Try-On Model"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />

            {/* Dark gradient vignettes for depth integration */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#05060A]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#05060A]/30 via-transparent to-[#05060A]/30 pointer-events-none" />
          </div>

          {/* Floating Badge: "100% AI POWERED" */}
          <div className="absolute right-[-8px] sm:right-[-16px] top-1/3 z-20 px-3.5 sm:px-4 py-2 rounded-xl bg-[#0F1015]/90 border border-white/15 backdrop-blur-md shadow-xl flex items-center gap-2.5 text-xs font-semibold tracking-wide text-white">
            <div>
              <div className="text-[11px] leading-tight text-gray-300">100%</div>
              <div className="text-[10px] leading-tight text-gray-400 uppercase tracking-widest font-mono">
                AI POWERED
              </div>
            </div>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-red shadow-[0_0_8px_#E5194B]" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
