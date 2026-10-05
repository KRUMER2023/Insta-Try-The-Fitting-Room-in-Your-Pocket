"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { useMutation, useQuery, useAction } from "convex/react";
import { api } from "@/convex/_generated/api";
import AppShell from "@/components/layout/AppShell";
import TryOnHero from "./TryOnHero";
import TryOnUploadSection from "./TryOnUploadSection";
import TryOnGenerateButton from "./TryOnGenerateButton";
import TryOnResult from "./TryOnResult";
import TryOnBenefits from "./TryOnBenefits";
import TryOnUpgrade from "./TryOnUpgrade";

export default function TryOn() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useUser();

  // Local file & preview state
  const [userFile, setUserFile] = useState(null);
  const [userPreview, setUserPreview] = useState(null);
  const [garmentFile, setGarmentFile] = useState(null);
  const [garmentPreview, setGarmentPreview] = useState(null);

  // Active generation tracking
  const [currentTryOnId, setCurrentTryOnId] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [generationError, setGenerationError] = useState(null);

  // Convex API hooks
  const getOrCreateUser = useMutation(api.users.getOrCreateCurrentUser);
  const generateUploadUrl = useMutation(api.tryOns.generateUploadUrl);
  const createTryOn = useMutation(api.tryOns.createTryOn);
  const runGenerateResult = useAction(api.tryonActions.generateResult);

  // Reactive subscription to active try-on session
  const activeTryOn = useQuery(
    api.tryOns.getTryOn,
    currentTryOnId ? { tryOnId: currentTryOnId } : "skip"
  );

  const handleUserImageSelect = (file, previewUrl) => {
    setUserFile(file);
    setUserPreview(previewUrl);
    setGenerationError(null);
  };

  const handleUserImageRemove = () => {
    setUserFile(null);
    setUserPreview(null);
    setGenerationError(null);
  };

  const handleGarmentImageSelect = (file, previewUrl) => {
    setGarmentFile(file);
    setGarmentPreview(previewUrl);
    setGenerationError(null);
  };

  const handleGarmentImageRemove = () => {
    setGarmentFile(null);
    setGarmentPreview(null);
    setGenerationError(null);
  };

  const handleGenerate = async () => {
    if (!isLoaded) return;

    if (!isSignedIn) {
      router.push("/sign-in");
      return;
    }

    if (!userFile || !garmentFile) {
      alert("Please upload both your photo and a garment image.");
      return;
    }

    try {
      setIsUploading(true);
      setGenerationError(null);

      // 1. Ensure user record exists in Convex
      await getOrCreateUser();

      // 2. Upload User Photo to Convex Storage
      const userUploadUrl = await generateUploadUrl();
      const userUploadRes = await fetch(userUploadUrl, {
        method: "POST",
        headers: { "Content-Type": userFile.type || "image/jpeg" },
        body: userFile,
      });

      if (!userUploadRes.ok) {
        throw new Error("Failed to upload person image to storage");
      }

      const { storageId: personStorageId } = await userUploadRes.json();

      // 3. Upload Garment Photo to Convex Storage
      const garmentUploadUrl = await generateUploadUrl();
      const garmentUploadRes = await fetch(garmentUploadUrl, {
        method: "POST",
        headers: { "Content-Type": garmentFile.type || "image/jpeg" },
        body: garmentFile,
      });

      if (!garmentUploadRes.ok) {
        throw new Error("Failed to upload garment image to storage");
      }

      const { storageId: garmentStorageId } = await garmentUploadRes.json();

      // 4. Create Try-On Record
      const newTryOnId = await createTryOn({
        personImage: personStorageId,
        garmentImage: garmentStorageId,
      });

      setCurrentTryOnId(newTryOnId);
      setIsUploading(false);

      // 5. Trigger AI Generation Action in Node environment
      const actionResult = await runGenerateResult({ tryOnId: newTryOnId });

      if (!actionResult.success && actionResult.error) {
        setGenerationError(actionResult.error);
      }
    } catch (err) {
      console.error("Try-on pipeline error:", err);
      setIsUploading(false);
      setGenerationError(
        err instanceof Error ? err.message : "An unexpected error occurred during try-on."
      );
    }
  };

  const isProcessing =
    isUploading ||
    (activeTryOn && activeTryOn.status === "processing");

  const resultImageUrl =
    activeTryOn?.status === "completed" ? activeTryOn.resultImageUrl : null;

  const currentError =
    generationError ||
    (activeTryOn?.status === "failed" ? activeTryOn.error : null);

  return (
    <AppShell>
      {/* 1. Hero Section */}
      <TryOnHero />

      {/* 2. Dual Upload Section (Photo + Garment) */}
      <TryOnUploadSection
        userImage={userPreview}
        garmentImage={garmentPreview}
        onUserImageSelect={handleUserImageSelect}
        onUserImageRemove={handleUserImageRemove}
        onGarmentImageSelect={handleGarmentImageSelect}
        onGarmentImageRemove={handleGarmentImageRemove}
      />

      {/* 3. Primary Generate CTA Button */}
      <TryOnGenerateButton
        onClick={handleGenerate}
        disabled={!userFile || !garmentFile}
        loading={isProcessing}
      />

      {/* 4. Result Stage & Best Practice Tips */}
      <TryOnResult
        resultImage={resultImageUrl}
        loading={isProcessing}
        error={currentError}
        onRetry={handleGenerate}
      />

      {/* 5. Brand Benefits Grid */}
      <TryOnBenefits />

      {/* 6. Pro Upgrade Banner */}
      <TryOnUpgrade />
    </AppShell>
  );
}
