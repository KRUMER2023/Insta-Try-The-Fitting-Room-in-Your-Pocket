"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/features/tryon/data/tryOnData";

function NavIcon({ name, active }) {
  const iconClass = active
    ? "w-5 h-5 text-brand-red drop-shadow-[0_0_8px_rgba(229,25,75,0.8)]"
    : "w-5 h-5 text-gray-400 group-hover:text-white transition-colors";

  switch (name) {
    case "dashboard":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth={active ? "2" : "1.8"} viewBox="0 0 24 24">
          <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tryon":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth={active ? "2" : "1.8"} viewBox="0 0 24 24">
          <path d="M7 7h10l2 5v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7l2-5zM10 7a2 2 0 014 0" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "analyzer":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth={active ? "2" : "1.8"} viewBox="0 0 24 24">
          <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "recommendation":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth={active ? "2" : "1.8"} viewBox="0 0 24 24">
          <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "assistant":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth={active ? "2" : "1.8"} viewBox="0 0 24 24">
          <path d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "collections":
      return (
        <svg className={iconClass} fill="none" stroke="currentColor" strokeWidth={active ? "2" : "1.8"} viewBox="0 0 24 24">
          <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Global Application Navigation"
      className="fixed bottom-5 sm:bottom-6 inset-x-0 z-50 flex justify-center px-3 sm:px-4 pointer-events-none"
    >
      <div className="bg-[#0A0B0F]/90 backdrop-blur-xl border border-white/10 rounded-full px-4 sm:px-7 py-2.5 flex items-center justify-center gap-4 sm:gap-8 shadow-2xl shadow-black/80 pointer-events-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href || (item.id === "try-on" && pathname.startsWith("/instatry/try-on"));

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-label={item.label}
              className={`flex flex-col items-center gap-1 relative group py-1 px-1.5 sm:px-2 transition-all ${
                isActive ? "text-brand-red font-semibold" : "text-gray-400 hover:text-white"
              }`}
            >
              <NavIcon name={item.icon} active={isActive} />
              
              {/* Desktop Label */}
              <span
                className={`hidden sm:inline-block text-[10px] tracking-wide ${
                  isActive ? "text-brand-red font-semibold" : "text-gray-400 group-hover:text-white"
                }`}
              >
                {item.label}
              </span>

              {/* Active Indicator Bar */}
              {isActive && (
                <span className="absolute -bottom-2.5 w-6 sm:w-7 h-[2.5px] bg-brand-red rounded-full shadow-[0_0_10px_#E5194B]" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
