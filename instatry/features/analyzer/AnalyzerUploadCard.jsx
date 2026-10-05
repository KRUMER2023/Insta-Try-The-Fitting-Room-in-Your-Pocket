"use client";

import React, { useRef } from "react";
import Image from "next/image";

export default function AnalyzerUploadCard({
  selectedFile,
  previewUrl,
  onFileSelect,
  onFileRemove,
  onAnalyze,
  isAnalyzing = false,
  error = null,
  onRetry = null,
  usageInfo = null,
}) {
  const [isDragOver, setIsDragOver] = React.useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (file) => {
    if (!file) return;
    if (onFileSelect) {
      onFileSelect(file);
    }
  };

  const onFileInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFileChange(file);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileChange(file);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const hasImage = Boolean(previewUrl);
  const fileSizeLabel = selectedFile
    ? `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB`
    : "2.4 MB";
  const fileNameLabel = selectedFile ? selectedFile.name : "outfit_photo.jpg";

  const remainingCredits = usageInfo?.remaining ?? 5;
  const limitCount = usageInfo?.limit ?? 5;

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        {/* Section Sub-Header */}
        <div className="flex items-start gap-3.5 mb-6">
          <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red flex-shrink-0 mt-0.5">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white tracking-wide uppercase">
              1. UPLOAD YOUR OUTFIT
            </h2>
            <p className="text-sm text-gray-400 mt-0.5">
              Add a clear photo of your outfit. You can upload a selfie, mirror photo, or full-body shot.
            </p>
          </div>
        </div>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={onFileInputChange}
          className="hidden"
          aria-label="Upload outfit photo"
        />

        {/* Drag & Drop Upload Container */}
        <div
          onClick={triggerFileInput}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={onDrop}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              triggerFileInput();
            }
          }}
          className={`w-full rounded-2xl border-2 border-dashed ${
            isDragOver
              ? "border-brand-red bg-brand-red/5"
              : "border-[#232733] hover:border-brand-red/50 bg-[#07080B]/70"
          } py-9 px-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 group`}
        >
          {/* Upload Cloud Neon Icon */}
          <div className="w-13 h-13 rounded-2xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red mb-3 group-hover:scale-105 transition-transform duration-200 shadow-[0_0_15px_rgba(229,25,75,0.2)]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.9"
              />
            </svg>
          </div>
          <h3 className="text-base font-bold text-white mb-1">
            {hasImage && selectedFile ? "Change uploaded image" : "Drag & drop your image here"}
          </h3>
          <p className="text-xs text-gray-400 mb-2">
            or <span className="text-brand-red group-hover:underline font-semibold">click to browse</span>
          </p>
          <span className="text-[11px] font-semibold text-gray-500 tracking-wide uppercase">
            JPG, PNG, WEBP (Max 10MB)
          </span>
        </div>

        {/* Uploaded Image Preview Box */}
        {hasImage && (
          <div className="mt-5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
              IMAGE PREVIEW
            </span>
            <div className="w-full bg-[#0E1017] border border-[#1E222D] rounded-2xl p-3 flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3.5">
                {/* Thumbnail */}
                <div className="w-16 h-20 rounded-xl overflow-hidden bg-black flex-shrink-0 border border-white/10 relative">
                  <Image
                    src={previewUrl}
                    alt="Uploaded outfit preview"
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>
                {/* File info */}
                <div className="flex flex-col text-left">
                  <div className="flex items-center gap-1.5 mb-1">
                    <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                      <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          d="M5 13l4 4L19 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="3"
                        />
                      </svg>
                    </div>
                    <span className="text-xs font-semibold text-emerald-400">
                      Image ready for AI analysis
                    </span>
                  </div>
                  <span className="text-sm font-bold text-white truncate max-w-[180px] sm:max-w-[260px]">
                    {fileNameLabel}
                  </span>
                  <span className="text-xs text-gray-400">{fileSizeLabel}</span>
                </div>
              </div>

              {/* Remove Button */}
              {onFileRemove && (
                <button
                  type="button"
                  onClick={onFileRemove}
                  disabled={isAnalyzing}
                  className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                  title="Remove image"
                  aria-label="Remove image"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M6 18L18 6M6 6l12 12"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Error Alert Banner */}
        {error && (
          <div className="mt-4 p-3.5 rounded-2xl bg-rose-950/40 border border-rose-500/40 flex items-start gap-3 text-left">
            <svg
              className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            <div className="flex-1">
              <p className="text-xs font-semibold text-rose-300">{error}</p>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="mt-1.5 text-xs font-bold text-white hover:underline cursor-pointer flex items-center gap-1"
                >
                  <span>Retry Analysis</span>
                  <span>→</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Primary CTA Button & Usage Info */}
      <div className="mt-7 pt-2">
        <button
          type="button"
          onClick={onAnalyze}
          disabled={!hasImage || isAnalyzing}
          className="w-full py-4 px-6 rounded-2xl text-base font-extrabold uppercase tracking-wide text-white bg-gradient-to-r from-brand-red via-[#ff2945] to-brand-crimson hover:brightness-110 shadow-[0_0_25px_rgba(229,25,75,0.45)] hover:shadow-[0_0_35px_rgba(229,25,75,0.65)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
        >
          {isAnalyzing ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                />
              </svg>
              <span>ANALYZING WITH GEMINI...</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
              </svg>
              <span>ANALYZE OUTFIT</span>
              <svg className="w-4 h-4 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                />
              </svg>
            </>
          )}
        </button>

        {/* Usage Info metadata */}
        <div className="flex items-center justify-center gap-2 mt-3 text-xs text-gray-400">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-red shadow-[0_0_6px_#E5194B]" />
          {usageInfo?.isAdmin || usageInfo?.unlimited ? (
            <span>
              Admin Testing Mode: <strong className="text-emerald-400 font-bold">Unlimited AI Usage</strong>
            </span>
          ) : (
            <>
              <span>Uses 1 credit</span>
              <span>•</span>
              <span>
                Daily credits remaining: <strong className="text-white">{remainingCredits}/{limitCount}</strong>
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
