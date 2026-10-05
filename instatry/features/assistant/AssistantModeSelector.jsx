"use client";

import React, { useState, useRef, useEffect } from "react";
import { ASSISTANT_MODES } from "./data/assistantData";

function ModeIcon({ modeId, active }) {
  const iconColor = active ? "text-[#ff3366]" : "text-slate-400";

  switch (modeId) {
    case "chat":
      return (
        <svg
          className={`w-4 h-4 ${iconColor} stroke-[2] flex-shrink-0`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "analyze":
      return (
        <svg
          className={`w-4 h-4 ${iconColor} stroke-[1.8] flex-shrink-0`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <rect height="18" rx="2" width="18" x="3" y="3" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "recommend":
      return (
        <svg
          className={`w-4 h-4 ${iconColor} stroke-[1.8] flex-shrink-0`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M12 2l1.8 5.4L19 9.2l-5.2 1.8L12 16.5l-1.8-5.5L5 9.2l5.2-1.8L12 2z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

export default function AssistantModeSelector({
  selectedMode = "chat",
  onSelectMode,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const currentMode =
    ASSISTANT_MODES.find((m) => m.id === selectedMode) || ASSISTANT_MODES[0];

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (modeId) => {
    if (onSelectMode) {
      onSelectMode(modeId);
    }
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={containerRef}>
      {/* Mode Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full border border-[#ff2a4b]/60 bg-[#1e1017]/60 hover:bg-[#ff2a4b]/20 text-slate-200 hover:text-white transition-all text-xs sm:text-[14px] font-medium cursor-pointer"
      >
        <ModeIcon modeId={currentMode.id} active={true} />
        <span>{currentMode.label}</span>
        {/* Down Chevron */}
        <svg
          className={`w-3.5 h-3.5 text-slate-300 stroke-[2.2] ml-0.5 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M19.5 8.25l-7.5 7.5-7.5-7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Dropdown Popup Menu - Opens upward gracefully above the composer */}
      {isOpen && (
        <div
          role="listbox"
          aria-label="Assistant Modes"
          className="absolute bottom-[calc(100%+12px)] right-0 w-[190px] bg-[#11131c] border border-[#ff2a4b]/50 rounded-2xl shadow-[0_12px_35px_rgba(0,0,0,0.9),0_0_15px_rgba(255,42,75,0.2)] p-1.5 backdrop-blur-2xl z-50 flex flex-col gap-1 transition-all"
        >
          {ASSISTANT_MODES.map((mode) => {
            const isSelected = mode.id === selectedMode;

            return (
              <button
                key={mode.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(mode.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all text-[13.5px] font-medium text-left cursor-pointer ${
                  isSelected
                    ? "bg-[#ff2a4b]/20 text-white"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ModeIcon modeId={mode.id} active={isSelected} />
                  <span>{mode.label}</span>
                </div>

                {/* Active Checkmark */}
                {isSelected && (
                  <svg
                    className="w-4 h-4 text-[#ff2a4b] stroke-[2.5]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M4.5 12.75l6 6 9-13.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
