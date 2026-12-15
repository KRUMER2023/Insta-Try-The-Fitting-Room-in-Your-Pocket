"use client";
import { Agentation } from "agentation"; // UI ANNOTATION TOOL
import React from "react";
import AppHeader from "./AppHeader";
import BottomNav from "./BottomNav";

export default function AppShell({
  children,
  showBottomNav = true,
  fullWidth = false,
  className = "",
}) {
  return (
    <div
      data-app-shell={fullWidth && !showBottomNav ? "full" : "scroll"}
      className={`${
        fullWidth && !showBottomNav
          ? "relative flex-1 w-full min-h-0 overflow-hidden"
          : "relative min-h-screen"
      } bg-[#050607] text-[#E2E8F0] selection:bg-brand-red selection:text-white flex flex-col`}
    >
      {process.env.NODE_ENV === "development" && <Agentation />} {/* UI ANNOTATION TOOL */}
      {/* Ambient Atmospheric Lighting */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_75%_30%,rgba(229,25,75,0.18)_0%,rgba(217,4,41,0.06)_35%,transparent_70%)]" />
      <div className="pointer-events-none fixed top-1/2 left-0 w-[450px] h-[450px] bg-red-950/15 blur-[120px] rounded-full" />
      
      {/* Global Top Header */}
      <div className="flex-shrink-0 z-40">
        <AppHeader />
      </div>

      {/* Main Content */}
      {fullWidth ? (
        <main className={`relative z-10 flex-1 w-full min-h-0 overflow-hidden flex flex-col ${className}`}>
          {children}
        </main>
      ) : (
        <main
          className={`relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-12 pt-6 sm:pt-8 ${
            showBottomNav ? "pb-28 sm:pb-36" : "pb-8"
          } ${className}`}
        >
          {children}
        </main>
      )}

      {/* Global Floating Bottom Dock */}
      {showBottomNav && <BottomNav />}
    </div>
  );
}
