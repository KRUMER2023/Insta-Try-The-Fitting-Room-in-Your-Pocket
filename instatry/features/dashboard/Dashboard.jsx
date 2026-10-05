"use client";

import React from "react";
import AppShell from "@/components/layout/AppShell";

export default function Dashboard() {
  return (
    <AppShell>
      <div className="py-12 text-center max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
          Dashboard
        </h1>
        <p className="text-gray-400">
          Welcome to your personal InstaTry fashion hub. Access your virtual fitting room, style analyzer, and fashion assistant.
        </p>
      </div>
    </AppShell>
  );
}
