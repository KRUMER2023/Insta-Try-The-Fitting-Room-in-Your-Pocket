"use client";

import React from "react";

export default function TryOnUpgrade() {
  return (
    <section className="relative rounded-2xl overflow-hidden border border-brand-red/30 bg-gradient-to-r from-red-950/80 via-[#100407] to-red-950/70 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_0_30px_rgba(229,25,75,0.15)]">
      {/* Background Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(229,25,75,0.15)_0%,transparent_60%)] pointer-events-none" />

      {/* Left Text Content with Crown Icon */}
      <div className="relative z-10 flex items-start gap-4">
        <div className="p-2.5 rounded-xl bg-brand-red/20 text-brand-red border border-brand-red/40 shrink-0 text-xl flex items-center justify-center">
          👑
        </div>
        <div className="space-y-1 text-left">
          <h3 className="text-base sm:text-lg font-space font-bold tracking-wider text-white uppercase">
            UNLOCK MORE TRY-ONS
          </h3>
          <p className="text-xs sm:text-sm font-inter text-gray-300 max-w-xl">
            Upgrade for more credits, priority processing and premium features.
          </p>
        </div>
      </div>

      {/* Right Upgrade Button */}
      <div className="relative z-10 shrink-0 w-full md:w-auto">
        <button
          type="button"
          className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-space font-bold tracking-wider text-white bg-brand-red hover:brightness-110 transition-all shadow-[0_0_18px_rgba(229,25,75,0.6)] cursor-pointer"
        >
          <span>UPGRADE NOW</span>
          <span>→</span>
        </button>
      </div>
    </section>
  );
}
