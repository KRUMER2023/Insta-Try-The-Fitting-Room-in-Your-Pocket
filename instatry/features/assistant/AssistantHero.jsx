import React from "react";
import { ASSISTANT_CONTENT } from "./data/assistantData";

export default function AssistantHero() {
  const { hero } = ASSISTANT_CONTENT;

  return (
    <section className="flex flex-col items-center justify-center text-center max-w-5xl mx-auto w-full pt-4 sm:pt-8 md:pt-12">
      {/* Glowing 4-Point AI Star Icon */}
      <div className="mb-7 relative flex items-center justify-center">
        {/* Primary 4-pointed radiant star */}
        <svg
          className="w-14 h-14 text-[#ff2a4b] drop-shadow-[0_0_16px_rgba(255,42,75,0.9)] drop-shadow-[0_0_35px_rgba(255,51,102,0.5)]"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
        </svg>

        {/* Secondary tiny accompanying sparkle star */}
        <svg
          className="w-4 h-4 text-[#ff5379] drop-shadow-[0_0_16px_rgba(255,42,75,0.9)] drop-shadow-[0_0_35px_rgba(255,51,102,0.5)] absolute -top-1 -right-3"
          fill="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
        </svg>
      </div>

      {/* Main Hero Heading */}
      <h1 className="text-4xl sm:text-5xl md:text-[54px] font-extrabold tracking-tight mb-4">
        <span className="text-white">{hero.titleWhite}</span>
        <span className="text-[#ff2a4b] tracking-tight">{hero.titleAccent}</span>
      </h1>

      {/* Subheading */}
      <p className="text-white text-lg sm:text-[19px] font-semibold tracking-normal mb-2.5">
        {hero.subtitle}
      </p>

      {/* Descriptive Copy */}
      <p className="text-slate-400 text-sm sm:text-[14px] leading-relaxed max-w-2xl font-normal px-4">
        {hero.descriptionLine1}
        <br className="hidden sm:inline" />{" "}
        {hero.descriptionLine2}
      </p>
    </section>
  );
}
