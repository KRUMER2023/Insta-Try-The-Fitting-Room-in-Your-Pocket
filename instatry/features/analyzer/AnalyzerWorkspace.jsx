"use client";

import React from "react";
import AnalyzerUploadCard from "./AnalyzerUploadCard";
import AnalyzerHowItWorks from "./AnalyzerHowItWorks";

export default function AnalyzerWorkspace({
  selectedFile,
  previewUrl,
  onFileSelect,
  onFileRemove,
  onAnalyze,
  isAnalyzing,
  error,
  onRetry,
  usageInfo,
}) {
  return (
    <section
      aria-label="Outfit Analyzer Workspace"
      className="mt-6 bg-[#0B0C10] border border-[#1A1C24] rounded-3xl p-6 sm:p-9 shadow-2xl relative overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* LEFT COLUMN: Image Upload, Preview & Analyze Action */}
        <div className="lg:col-span-7">
          <AnalyzerUploadCard
            selectedFile={selectedFile}
            previewUrl={previewUrl}
            onFileSelect={onFileSelect}
            onFileRemove={onFileRemove}
            onAnalyze={onAnalyze}
            isAnalyzing={isAnalyzing}
            error={error}
            onRetry={onRetry}
            usageInfo={usageInfo}
          />
        </div>

        {/* RIGHT COLUMN: How It Works & Gemini Vision Trust Card */}
        <div className="lg:col-span-5">
          <AnalyzerHowItWorks />
        </div>
      </div>
    </section>
  );
}
