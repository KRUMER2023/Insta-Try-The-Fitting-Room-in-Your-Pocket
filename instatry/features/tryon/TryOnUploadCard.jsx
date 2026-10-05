"use client";

import React, { useRef } from "react";

export default function TryOnUploadCard({
  title,
  subtitle,
  icon,
  imagePreview,
  onImageSelect,
  onImageRemove,
  defaultPlaceholderLabel,
}) {
  const fileInputRef = useRef(null);

  const processFile = (file) => {
    if (!file) return;

    // Validate MIME type
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      alert("Please upload a valid JPG, PNG, or WEBP image.");
      return;
    }

    // Validate size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert("Image file size must be less than 10MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      onImageSelect?.(file, reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <div className="bg-[#0C0D12]/85 backdrop-blur-md rounded-2xl p-6 sm:p-7 relative border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between">
      {/* Card Header */}
      <div className="flex items-start gap-3.5 mb-5">
        <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-200 shrink-0">
          {icon === "user" ? (
            <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
            </svg>
          )}
        </div>
        <div>
          <h3 className="text-base font-space font-bold tracking-wider text-white uppercase">{title}</h3>
          <p className="text-xs font-inter text-gray-400 mt-0.5">{subtitle}</p>
        </div>
      </div>

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png, image/jpeg, image/webp"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Upload & Preview Dual Grid Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Dropzone Placeholder */}
        <div
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              fileInputRef.current?.click();
            }
          }}
          className="border-2 border-dashed border-white/15 hover:border-brand-red/60 rounded-xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all bg-white/[0.02] hover:bg-brand-red/[0.02] min-h-[190px] focus:outline-none focus:ring-1 focus:ring-brand-red"
        >
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-brand-red mb-2 bg-brand-red/10">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="text-xs font-bold text-white uppercase tracking-wider">DRAG &amp; DROP</div>
          <div className="text-[11px] text-gray-400 mt-0.5">or click to upload</div>
          <div className="text-[10px] text-gray-400 mt-4 tracking-tight">JPG, PNG, WEBP up to 10MB</div>
        </div>

        {/* Active Uploaded Preview */}
        {imagePreview ? (
          <div className="relative rounded-xl overflow-hidden border border-white/15 group min-h-[190px] bg-black/60 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imagePreview}
              alt={`${title} Preview`}
              className="w-full h-full object-cover object-center max-h-[220px]"
            />

            {/* Delete Button */}
            <button
              type="button"
              onClick={onImageRemove}
              aria-label="Remove image"
              className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/70 hover:bg-brand-red text-white flex items-center justify-center text-xs font-bold backdrop-blur-md transition-colors border border-white/20 cursor-pointer"
            >
              ✕
            </button>

            {/* Replace Button */}
            <div className="absolute inset-x-2 bottom-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-1.5 px-3 rounded-lg bg-black/80 hover:bg-black text-[11px] font-semibold tracking-wider text-white border border-white/20 backdrop-blur-md flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <span>↻</span> REPLACE
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-xl border border-white/10 p-4 flex flex-col items-center justify-center text-center bg-black/30 min-h-[190px]">
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-500 mb-2">
              <svg className="w-5 h-5 stroke-current" fill="none" viewBox="0 0 24 24">
                <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
              </svg>
            </div>
            <span className="text-xs font-medium text-gray-400">
              {defaultPlaceholderLabel || "No image selected"}
            </span>
            <span className="text-[10px] text-gray-500 mt-1">
              Preview will appear here
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
