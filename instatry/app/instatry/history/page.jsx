"use client";

import React from "react";
import AppShell from "@/components/layout/AppShell";

export default function Page() {
  return (
    <AppShell>
      <div className="py-12 text-center max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Try-On History
        </h1>
        <p className="text-gray-400">
          View and revisit your past virtual fitting room sessions and generated outfit previews.
        </p>
      </div>
    </AppShell>
  );
}
