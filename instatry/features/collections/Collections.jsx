"use client";

import React from "react";
import AppShell from "@/components/layout/AppShell";

export default function Collections() {
  return (
    <AppShell>
      <div className="py-12 text-center max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Collections
        </h1>
        <p className="text-gray-400">
          Your saved outfits, garments, and curated style looks.
        </p>
      </div>
    </AppShell>
  );
}
