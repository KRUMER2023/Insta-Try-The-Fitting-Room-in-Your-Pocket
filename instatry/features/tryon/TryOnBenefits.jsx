"use client";

import React from "react";
import { TRY_ON_BENEFITS } from "./data/tryOnData";

function BenefitIcon({ name }) {
  const iconClass = "w-5 h-5 text-brand-red";

  switch (name) {
    case "flask":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "bolt":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "shield":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "share":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export default function TryOnBenefits() {
  return (
    <section className="mb-12 sm:mb-14">
      {/* Section Title */}
      <h2 className="text-base sm:text-lg font-space font-bold tracking-wider text-white uppercase mb-6">
        WHY CHOOSE INSTATRY TRY-ON?
      </h2>

      {/* 4 Column Value Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {TRY_ON_BENEFITS.map((benefit) => (
          <div
            key={benefit.id}
            className="bg-[#0C0D12]/85 backdrop-blur-md p-5 rounded-2xl border border-white/10 hover:border-brand-red/40 transition-all duration-300 group"
          >
            <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red mb-4 group-hover:scale-105 transition-transform">
              <BenefitIcon name={benefit.icon} />
            </div>
            <h3 className="text-sm font-space font-bold text-white uppercase tracking-wider mb-1.5">
              {benefit.title}
            </h3>
            <p className="text-xs font-inter text-gray-400 leading-relaxed">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
