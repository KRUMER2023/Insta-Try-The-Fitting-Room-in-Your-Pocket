"use client";

import React from "react";
import { TRY_ON_TIPS } from "./data/tryOnData";

function TipIcon({ name }) {
  const iconClass = "w-4 h-4 text-gray-300";

  switch (name) {
    case "user":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "sun":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "moon":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "image":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "check":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export default function TryOnResult({ resultImage, loading, error, onRetry }) {
  const handleDownload = () => {
    if (!resultImage) return;
    const link = document.createElement("a");
    link.href = resultImage;
    link.download = `instatry-look-${Date.now()}.png`;
    link.target = "_blank";
    link.rel = "noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="bg-[#0C0D12]/85 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 mb-12 sm:mb-14">
      {/* Header Label */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-brand-red text-base font-bold">✦</span>
        <h2 className="text-sm sm:text-base font-space font-bold tracking-wider text-white uppercase">
          YOUR TRY-ON RESULT
        </h2>
      </div>

      {/* Content Split: Preview Canvas vs. Best Practice Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Sub-panel: Result Stage */}
        <div className="lg:col-span-8 rounded-xl border border-white/10 p-6 sm:p-12 flex flex-col items-center justify-center text-center relative overflow-hidden bg-gradient-to-b from-black/40 via-red-950/15 to-black/60 min-h-[360px]">
          {/* Subtle Crimson Light Streak SVG */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 600 300">
              <path d="M-50 250 C 150 180, 300 280, 650 150" stroke="#E5194B" strokeOpacity="0.4" strokeWidth="1.5" />
              <path d="M-50 280 C 200 150, 400 260, 650 100" stroke="#E5194B" strokeOpacity="0.2" strokeWidth="0.8" />
            </svg>
          </div>

          {loading ? (
            <div className="relative z-10 flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 rounded-full border-2 border-brand-red border-t-transparent animate-spin flex items-center justify-center shadow-[0_0_20px_rgba(229,25,75,0.4)]" />
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-space font-bold text-white tracking-wide">
                  Creating your try-on...
                </h3>
                <p className="text-xs sm:text-sm font-inter text-gray-400">
                  AI is fitting the garment to your photo.
                </p>
              </div>
            </div>
          ) : error ? (
            <div className="relative z-10 flex flex-col items-center justify-center max-w-md space-y-3">
              <div className="w-14 h-14 rounded-full bg-red-900/30 border border-brand-red/50 flex items-center justify-center text-brand-red text-2xl font-bold">
                ⚠️
              </div>
              <h3 className="text-base sm:text-lg font-space font-bold text-white tracking-wide">
                Try-On Generation Failed
              </h3>
              <p className="text-xs sm:text-sm font-inter text-gray-300">
                {error}
              </p>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="px-5 py-2 rounded-full bg-brand-red hover:brightness-110 text-xs font-semibold text-white transition mt-2 cursor-pointer"
                >
                  Try Again
                </button>
              )}
            </div>
          ) : resultImage ? (
            <div className="relative z-10 flex flex-col items-center w-full max-w-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resultImage}
                alt="Generated Try-On Result"
                className="w-full h-auto max-h-[400px] object-cover rounded-xl border border-white/20 shadow-2xl"
              />
              <div className="flex items-center gap-3 mt-4">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition cursor-pointer border border-white/15"
                >
                  Download
                </button>
                <button
                  type="button"
                  className="px-5 py-2.5 rounded-full bg-brand-red hover:brightness-110 text-xs font-semibold text-white transition cursor-pointer shadow-[0_0_12px_rgba(229,25,75,0.4)]"
                >
                  Save to Collection
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Wireframe Minimalist Hanger Icon */}
              <div className="w-20 h-20 rounded-full border border-white/10 bg-white/[0.02] flex items-center justify-center text-gray-400 mb-6 shadow-inner relative z-10">
                <svg className="w-10 h-10 stroke-gray-400 stroke-1" fill="none" viewBox="0 0 24 24">
                  <path d="M12 4a2.5 2.5 0 00-2.5 2.5c0 .93.52 1.74 1.28 2.15L3.5 13.5A2 2 0 005 16.5h14a2 2 0 001.5-3L13.22 8.65A2.5 2.5 0 0014.5 6.5 2.5 2.5 0 0012 4z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Empty State Copy */}
              <div className="relative z-10 max-w-sm space-y-1.5">
                <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
                  Your AI try-on will appear here
                </h3>
                <p className="text-xs sm:text-sm text-gray-400">
                  Upload your photo and garment, then click generate.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Right Sub-panel: Tips For Best Results */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8 flex flex-col justify-center">
          {/* Section Title */}
          <div className="flex items-center gap-2.5 mb-6 text-white font-bold text-sm tracking-wider uppercase">
            <span className="text-brand-red text-base">💡</span>
            <span>TIPS FOR BEST RESULTS</span>
          </div>

          {/* Tips List */}
          <ul className="space-y-4 text-xs sm:text-sm text-gray-300">
            {TRY_ON_TIPS.map((tip) => (
              <li key={tip.id} className="flex items-center gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-gray-300">
                  <TipIcon name={tip.icon} />
                </div>
                <span className="leading-snug">{tip.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
