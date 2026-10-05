"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { useMutation, useAction, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import AppShell from "@/components/layout/AppShell";
import AnalyzerHero from "./AnalyzerHero";
import AnalyzerWorkspace from "./AnalyzerWorkspace";
import AnalyzerFeatureGrid from "./AnalyzerFeatureGrid";
import AnalyzerExampleResult from "./AnalyzerExampleResult";
import AnalyzerResult from "./AnalyzerResult";
import { EDITORIAL_ASSETS } from "./data/analyzerData";

export default function OutfitAnalyzer() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useUser();

  // Local file & preview state
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState(null);

  // Live analysis results
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analysisImage, setAnalysisImage] = useState(null);

  // Convex hooks
  const getOrCreateUser = useMutation(api.users.getOrCreateCurrentUser);
  const generateUploadUrl = useMutation(api.outfitAnalyses.generateUploadUrl);
  const runAnalyzeOutfit = useAction(api.analyzerActions.analyzeOutfit);
  const userUsage = useQuery(api.usage.getUserUsage, { feature: "analyzer" });

  // Clean up any generated blob object URLs
  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleFileSelect = (file) => {
    if (!file) return;
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setError(null);
  };

  const handleFileRemove = () => {
    if (previewUrl && previewUrl.startsWith("blob:")) {
      URL.revokeObjectURL(previewUrl);
    }
    setSelectedFile(null);
    setPreviewUrl(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!isLoaded) return;

    if (!isSignedIn) {
      router.push("/sign-in");
      return;
    }

    let fileToUpload = selectedFile;
    if (!fileToUpload && previewUrl) {
      try {
        const res = await fetch(previewUrl);
        const blob = await res.blob();
        fileToUpload = new File([blob], "outfit_photo.jpg", {
          type: blob.type || "image/jpeg",
        });
      } catch (e) {
        console.warn("Could not convert previewUrl to file:", e);
      }
    }

    if (!fileToUpload) {
      setError("Please select or upload an outfit photo first.");
      return;
    }

    // Pre-check usage limit client-side before upload (bypassed for admins)
    const isAdmin = Boolean(userUsage?.isAdmin || userUsage?.unlimited);
    if (!isAdmin && typeof userUsage?.remaining === "number" && userUsage.remaining <= 0) {
      setError(
        `Daily analysis limit reached (${userUsage.count}/${userUsage.limit} used). Please check back tomorrow or upgrade.`
      );
      return;
    }

    try {
      setIsAnalyzing(true);
      setError(null);

      console.log("[AI Outfit Analyzer] Step 1: Initializing user session...");
      // 1. Ensure Convex user record exists
      await getOrCreateUser();

      console.log("[AI Outfit Analyzer] Step 2: Generating upload endpoint...");
      // 2. Generate presigned upload URL
      const uploadUrl = await generateUploadUrl();

      console.log("[AI Outfit Analyzer] Step 3: Uploading photo to Convex Storage...");
      // 3. Upload image binary to Convex Storage
      const uploadRes = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": fileToUpload.type || "image/jpeg" },
        body: fileToUpload,
      });

      if (!uploadRes.ok) {
        throw new Error("Failed to upload outfit photo to secure storage.");
      }

      const { storageId } = await uploadRes.json();
      if (!storageId) {
        throw new Error("Storage service did not return a valid file ID.");
      }

      console.log("[AI Outfit Analyzer] Step 4: Calling Gemini 3.1 Flash-Lite with storageId:", storageId);
      // 4. Trigger server-side Gemini 3.1 Flash-Lite analysis action
      const actionResult = await runAnalyzeOutfit({ storageId });
      console.log("[AI Outfit Analyzer] Step 5: Action response received:", actionResult);

      if (actionResult && actionResult.success) {
        setAnalysisResult(actionResult.result);
        setAnalysisImage(actionResult.imageUrl || previewUrl);
        setError(null);

        // Smoothly scroll down to the result view
        setTimeout(() => {
          const resultElement = document.getElementById("analysis-result");
          if (resultElement) {
            resultElement.scrollIntoView({ behavior: "smooth" });
          }
        }, 150);
      } else {
        setError(
          actionResult?.error ||
            "Unable to analyze outfit at this time. Please ensure your photo clearly shows clothing and retry."
        );
      }
    } catch (err) {
      console.error("Outfit analysis workflow error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred during outfit analysis."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setAnalysisImage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AppShell>
      {/* 1. Hero Section */}
      <AnalyzerHero />

      {/* 2. Workspace: Upload Zone + How It Works Timeline */}
      <AnalyzerWorkspace
        selectedFile={selectedFile}
        previewUrl={previewUrl}
        onFileSelect={handleFileSelect}
        onFileRemove={handleFileRemove}
        onAnalyze={handleAnalyze}
        isAnalyzing={isAnalyzing}
        error={error}
        onRetry={handleAnalyze}
        usageInfo={userUsage}
      />

      {/* 3. Live AI Verdict (rendered when analysis is ready) */}
      {analysisResult && (
        <AnalyzerResult
          result={analysisResult}
          imageUrl={analysisImage}
          onReset={handleReset}
        />
      )}

      {/* 4. Feature Breakdown: What You'll Get */}
      <AnalyzerFeatureGrid />

      {/* 5. Example Analysis Result Dashboard (shown when no live result is active) */}
      {!analysisResult && <AnalyzerExampleResult />}
    </AppShell>
  );
}
