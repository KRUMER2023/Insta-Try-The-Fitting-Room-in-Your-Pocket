"use client";

import React from "react";
import Link from "next/link";
import { Show, UserButton } from "@clerk/nextjs";
import TopLeftLogo from "./TopLeftLogo";
import TopRightUserName from "./TopRightUserName";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-40 w-full px-6 lg:px-16 py-3.5 flex items-center justify-between border-b border-white/5 bg-[#050607]/80 backdrop-blur-md">
      {/* Brand Logo */}
      <TopLeftLogo />

      {/* Top Right Auth & CTA */}
      <div className="flex items-center gap-4 sm:gap-6">
        <Show when="signed-out">
          <Link
            href="/sign-in"
            className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-200"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide text-white bg-brand-red hover:brightness-110 transition-all duration-200 shadow-[0_0_15px_rgba(229,25,75,0.4)] hover:shadow-[0_0_20px_rgba(229,25,75,0.7)]"
          >
            Try Now <span className="ml-1.5 text-sm leading-none font-bold">→</span>
          </Link>
        </Show>

        <Show when="signed-in">
          <div className="flex items-center gap-3">
            <TopRightUserName />
            <UserButton
              appearance={{
                elements: {
                  avatarBox:
                    "w-9 h-9 ring-2 ring-brand-red/40 hover:ring-brand-red transition",
                },
              }}
            />
          </div>
        </Show>
      </div>
    </header>
  );
}
