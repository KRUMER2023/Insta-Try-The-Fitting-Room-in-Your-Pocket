"use client";

import React, { useRef } from "react";
import AssistantModeSelector from "./AssistantModeSelector";
import { ASSISTANT_CONTENT } from "./data/assistantData";

export default function AssistantComposer({
  prompt = "",
  onPromptChange,
  selectedImage = null,
  onSelectImage,
  onRemoveImage,
  selectedMode = "chat",
  onSelectMode,
  onSubmit,
  isSending = false,
  className = "",
}) {
  const { composer } = ASSISTANT_CONTENT;
  const fileInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit && !isSending) {
      onSubmit();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && onSelectImage) {
      onSelectImage(file);
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const isSubmitDisabled = isSending || (!prompt.trim() && !selectedImage);

  return (
    <div className={`w-full max-w-[940px] relative mx-auto px-2 sm:px-0 ${className}`}>
      {/* Hidden File Input for Image Attachment */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
      />

      {/* Selected Image Preview Chip */}
      {selectedImage && (
        <div className="mb-3 flex items-center gap-2 max-w-fit bg-[#1a0e16]/90 border border-[#ff2a4b]/40 rounded-xl px-3 py-1.5 shadow-lg backdrop-blur-md animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="w-7 h-7 rounded-lg overflow-hidden bg-black/40 flex items-center justify-center flex-shrink-0">
            {selectedImage.previewUrl ? (
              <img
                src={selectedImage.previewUrl}
                alt="Upload preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <svg
                className="w-4 h-4 text-[#ff2a4b]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            )}
          </div>
          <span className="text-xs text-slate-200 max-w-[160px] sm:max-w-[220px] truncate font-medium">
            {selectedImage.file?.name || "Attached outfit"}
          </span>
          <button
            type="button"
            onClick={onRemoveImage}
            aria-label="Remove attached image"
            className="w-5 h-5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer ml-1"
          >
            <svg
              className="w-3.5 h-3.5 stroke-[2.5]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="w-full min-h-[64px] sm:h-[72px] rounded-full bg-[#11131c]/90 border border-[#ff2a4b]/80 shadow-[0_0_24px_-2px_rgba(255,42,75,0.35),inset_0_0_1px_1px_rgba(255,50,80,0.3)] backdrop-blur-2xl flex items-center justify-between px-2 sm:px-3.5 transition-all"
      >
        {/* Left: Attachment / Add Button */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isSending}
          aria-label="Attach reference image"
          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#1c1e2b] hover:bg-[#252839] text-slate-300 hover:text-white flex items-center justify-center transition-colors flex-shrink-0 ml-0.5 sm:ml-1 cursor-pointer ${
            isSending ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          <svg
            className="w-5 h-5 stroke-[2.2]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 4.5v15m7.5-7.5h-15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Center: Text Input Field */}
        <input
          type="text"
          value={prompt}
          onChange={(e) => onPromptChange && onPromptChange(e.target.value)}
          placeholder={
            selectedMode === "analyze"
              ? selectedImage
                ? "Add specific analysis questions (optional)..."
                : "Attach an outfit photo to analyze..."
              : selectedMode === "recommend"
              ? selectedImage
                ? "Describe desired occasion, style, or upgrades (optional)..."
                : "Ask for outfit recommendations or attach a reference look..."
              : composer.placeholder
          }
          disabled={isSending}
          className="flex-1 bg-transparent border-0 text-slate-100 placeholder-slate-400 focus:ring-0 text-sm sm:text-[15.5px] px-3 sm:px-5 py-2 outline-none font-normal min-w-0 disabled:opacity-60"
        />

        {/* Right Controls: Mode Selector & Send Button */}
        <div className="flex items-center gap-1.5 sm:gap-2 relative flex-shrink-0">
          <AssistantModeSelector
            selectedMode={selectedMode}
            onSelectMode={onSelectMode}
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={isSubmitDisabled}
            aria-label="Send query to fashion assistant"
            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#ff2a4b] hover:bg-[#ff173d] text-white flex items-center justify-center shadow-[0_0_18px_2px_rgba(255,42,75,0.6)] transition-all flex-shrink-0 active:scale-95 cursor-pointer ${
              isSubmitDisabled
                ? "opacity-40 shadow-none cursor-not-allowed active:scale-100"
                : ""
            }`}
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 -rotate-45 translate-x-0.5 -translate-y-0.5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
