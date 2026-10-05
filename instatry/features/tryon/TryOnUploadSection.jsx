"use client";

import React from "react";
import TryOnUploadCard from "./TryOnUploadCard";

export default function TryOnUploadSection({
  userImage,
  garmentImage,
  onUserImageSelect,
  onUserImageRemove,
  onGarmentImageSelect,
  onGarmentImageRemove,
}) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 sm:my-10">
      {/* Card 1: YOUR PHOTO */}
      <TryOnUploadCard
        title="YOUR PHOTO"
        subtitle="Upload a clear front-facing photo for best results."
        icon="user"
        imagePreview={userImage}
        onImageSelect={onUserImageSelect}
        onImageRemove={onUserImageRemove}
        defaultPlaceholderLabel="Your photo preview"
      />

      {/* Card 2: GARMENT */}
      <TryOnUploadCard
        title="GARMENT"
        subtitle="Upload any outfit image you want to try on."
        icon="garment"
        imagePreview={garmentImage}
        onImageSelect={onGarmentImageSelect}
        onImageRemove={onGarmentImageRemove}
        defaultPlaceholderLabel="Garment preview"
      />
    </section>
  );
}
