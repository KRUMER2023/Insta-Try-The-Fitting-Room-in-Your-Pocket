"use client";

import React from "react";

export default function TryOnGenerateButton({ onClick, disabled, loading }) {
  return (
    <section className="flex flex-col items-center justify-center py-4 sm:py-6 mb-8 text-center">
      {/* Main Glowing CTA Button */}
      <button
        type="button"
        onClick={onClick}
        disabled={disabled || loading}
        className={`inline-flex items-center justify-between gap-6 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-base sm:text-lg font-space font-bold tracking-wider text-white bg-gradient-to-r from-brand-red to-brand-crimson hover:brightness-110 active:scale-[0.99] transition-all border border-white/20 shadow-[0_0_30px_-5px_rgba(229,25,75,0.6)] ${
          disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"
        }`}
      >
        <span className="tracking-widest">
          {loading ? "CREATING YOUR TRY-ON..." : "GENERATE TRY-ON"}
        </span>
        <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/20 flex items-center justify-center text-base sm:text-lg leading-none font-extrabold text-white shrink-0">
          {loading ? (
            <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
          ) : (
            "→"
          )}
        </span>
      </button>

      {/* Credits Indicator */}
      <div className="flex items-center gap-1.5 mt-3.5 text-xs text-gray-400 font-medium tracking-wide">
        <span className="text-brand-red">⚡</span>
        <span>Uses 10 credits</span>
      </div>
    </section>
  );
}
