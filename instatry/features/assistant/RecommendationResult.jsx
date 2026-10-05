"use client";

import React, { useState } from "react";

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copied" : "Copy recommendation"}
      title={copied ? "Copied" : "Copy"}
      className="inline-flex items-center justify-center p-1.5 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer rounded-lg hover:bg-white/10"
    >
      {copied ? (
        <svg
          className="w-4 h-4 text-emerald-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
            d="M5 13l4 4L19 7"
          />
        </svg>
      ) : (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
      )}
    </button>
  );
}

export default function RecommendationResult({
  result = [],
  imageUrl = null,
  className = "",
}) {
  const recommendationsList = Array.isArray(result) ? result : [result];

  if (recommendationsList.length === 0) {
    return null;
  }

  return (
    <div className={`w-full space-y-4 ${className}`}>
      {/* Optional User Reference Image Preview Thumbnail */}
      {imageUrl && (
        <div className="flex items-center gap-3 p-3 bg-[#11131c]/60 border border-white/10 rounded-2xl max-w-fit mb-2">
          <div className="w-12 h-12 rounded-xl overflow-hidden bg-black/40 border border-white/10 flex-shrink-0">
            <img
              src={imageUrl}
              alt="Reference outfit"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="pr-2">
            <span className="text-[11px] font-semibold text-[#ff2a4b] uppercase tracking-wider block">
              Reference Style
            </span>
            <span className="text-xs text-slate-300">
              Recommendations inspired by attached outfit
            </span>
          </div>
        </div>
      )}

      {/* Render 1 or more Recommendation Cards */}
      {recommendationsList.map((rec, index) => {
        const copyContent = `${rec.title}\n\n${rec.description}\n\nITEMS:\n${(rec.items || [])
          .map((item) => `• ${item.name}${item.color ? ` (${item.color})` : ""}`)
          .join("\n")}\n\nSTYLING TIPS:\n${(rec.stylingTips || [])
          .map((tip) => `• ${tip}`)
          .join("\n")}`;

        return (
          <div
            key={index}
            className="w-full bg-[#11131c]/90 border border-white/10 hover:border-[#ff2a4b]/30 rounded-2xl p-5 sm:p-6 shadow-xl backdrop-blur-md transition-all duration-200 space-y-5"
          >
            {/* Card Header: Badge & Title */}
            <div className="flex items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ff2a4b]/15 border border-[#ff2a4b]/30 text-[#ff4d6d] text-[11px] font-semibold uppercase tracking-wider">
                  <svg
                    className="w-3 h-3 fill-current"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l2.4 7.6H22l-6.2 4.5 2.4 7.6-6.2-4.5-6.2 4.5 2.4-7.6L2 9.6h7.6z" />
                  </svg>
                  {recommendationsList.length > 1
                    ? `Look ${index + 1}`
                    : "Recommended Look"}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {rec.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {rec.description}
                </p>
              </div>

              <CopyButton text={copyContent} />
            </div>

            {/* Items Grid / List */}
            {rec.items && rec.items.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff2a4b]" />
                  Curated Outfit Items
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {rec.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="bg-[#171a26]/80 border border-white/[0.06] rounded-xl p-3 flex flex-col justify-between gap-1 hover:border-white/15 transition-all"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-white leading-snug">
                          {item.name}
                        </span>
                        {item.category && (
                          <span className="text-[10px] font-mono text-[#ff4d6d] bg-[#ff2a4b]/10 border border-[#ff2a4b]/20 px-2 py-0.5 rounded-md uppercase tracking-wider flex-shrink-0">
                            {item.category}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-400 mt-1 pt-1 border-t border-white/[0.04]">
                        {item.color && (
                          <span className="text-slate-300 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                            {item.color}
                          </span>
                        )}
                        {item.description && (
                          <span className="text-slate-400 text-[11.5px] line-clamp-1 italic">
                            {item.description}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Styling Tips */}
            {rec.stylingTips && rec.stylingTips.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-white/[0.06]">
                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Styling Tips
                </h4>
                <ul className="space-y-1.5">
                  {rec.stylingTips.map((tip, tipIdx) => (
                    <li
                      key={tipIdx}
                      className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-200 leading-relaxed"
                    >
                      <span className="text-[#ff2a4b] mt-1 font-bold text-xs">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Suitable For Chips */}
            {rec.suitableFor && rec.suitableFor.length > 0 && (
              <div className="pt-2 border-t border-white/[0.06] flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">
                  Suitable For:
                </span>
                {rec.suitableFor.map((occasion, occIdx) => (
                  <span
                    key={occIdx}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-slate-200 text-xs font-medium"
                  >
                    {occasion}
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
