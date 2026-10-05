"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ASSISTANT_SIDEBAR_NAV } from "./data/assistantData";

function SidebarIcon({ name, active }) {
  switch (name) {
    case "assistant":
      return (
        <svg
          className={`w-5 h-5 flex-shrink-0 ${
            active
              ? "text-white drop-shadow-[0_0_6px_rgba(255,42,75,0.8)]"
              : "text-slate-400 group-hover:text-slate-200"
          } stroke-[1.8]`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <rect height="10" rx="3" strokeWidth="1.8" width="18" x="3" y="11" />
          <circle cx="8.5" cy="16" fill="currentColor" r="1.2" />
          <circle cx="15.5" cy="16" fill="currentColor" r="1.2" />
          <path
            d="M12 4v3M9 4a3 3 0 0 1 6 0M2 15h1M21 15h1"
            strokeLinecap="round"
            strokeWidth="1.8"
          />
        </svg>
      );
    case "dashboard":
      return (
        <svg
          className="w-5 h-5 flex-shrink-0 text-slate-400 group-hover:text-slate-200 stroke-[1.8]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9.5z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tryon":
      return (
        <svg
          className="w-5 h-5 flex-shrink-0 text-slate-400 group-hover:text-slate-200 stroke-[1.8]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M16 3l4 3.5-2 3.5-3-2V20H9V8L6 10 4 6.5 8 3h8z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "collections":
      return (
        <svg
          className="w-5 h-5 flex-shrink-0 text-slate-400 group-hover:text-slate-200 stroke-[1.8]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

export default function AssistantSidebar({
  isCollapsed = false,
  onToggleCollapse,
  onNewChat,
}) {
  const pathname = usePathname();

  return (
    <aside
      aria-label="Assistant Workspace Navigation"
      className={`h-full flex flex-col justify-between border-r border-[#1e141a]/80 bg-[#07070b]/95 bg-gradient-to-b from-[#0a0709] via-[#07070b] to-[#090507] backdrop-blur-2xl z-20 transition-all duration-300 relative flex-shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.6)] ${
        isCollapsed ? "w-[72px] sm:w-[76px]" : "w-[260px] lg:w-[285px]"
      }`}
    >
      {/* Navigation Menu Items */}
      <div className="p-3 sm:p-4 pt-6">
        {/* New Chat Button */}
        {onNewChat && (
          <button
            type="button"
            onClick={onNewChat}
            title={isCollapsed ? "Start New Chat" : undefined}
            className={`w-full mb-4 flex items-center gap-2.5 px-3.5 py-3 rounded-2xl border border-white/10 hover:border-[#ff2a4b]/60 bg-white/[0.03] hover:bg-[#ff2a4b]/10 text-white transition-all text-[13.5px] font-medium cursor-pointer shadow-sm ${
              isCollapsed ? "justify-center" : ""
            }`}
          >
            <svg
              className="w-4 h-4 text-[#ff2a4b] stroke-[2.2] flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
            {!isCollapsed && <span>New Chat</span>}
          </button>
        )}

        <nav className="space-y-2">
          {ASSISTANT_SIDEBAR_NAV.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.id === "assistant" && pathname.startsWith("/instatry/assistant"));

            return (
              <Link
                key={item.id}
                href={item.href}
                title={isCollapsed ? item.label : undefined}
                className={`flex items-center gap-3.5 px-3.5 py-3 rounded-2xl transition-all group ${
                  isCollapsed ? "justify-center" : ""
                } ${
                  isActive
                    ? "border border-[#ff2a4b]/80 bg-[#ff2a4b]/10 text-white shadow-[0_0_14px_-1px_rgba(255,42,75,0.45),inset_0_0_10px_-2px_rgba(255,42,75,0.2)]"
                    : "text-slate-300 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <SidebarIcon name={item.icon} active={isActive} />
                </div>
                {!isCollapsed && (
                  <span
                    className={`text-[14px] tracking-wide whitespace-nowrap overflow-hidden text-ellipsis ${
                      isActive
                        ? "font-medium text-white"
                        : "font-normal text-slate-300 group-hover:text-white"
                    }`}
                  >
                    {item.label}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Sidebar Action: Collapse */}
      <div className="p-3 sm:p-4 border-t border-white/[0.06] bg-[#07070b]/40">
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={`w-full flex items-center gap-3 text-slate-400 hover:text-slate-200 transition-colors text-sm font-medium tracking-wide py-2.5 px-2.5 rounded-xl hover:bg-white/[0.04] cursor-pointer ${
            isCollapsed ? "justify-center" : ""
          }`}
        >
          <svg
            className={`w-4 h-4 text-slate-400 stroke-[2.2] transition-transform duration-300 flex-shrink-0 ${
              isCollapsed ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M18.75 19.5l-7.5-7.5 7.5-7.5m-6 15L5.25 12l7.5-7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {!isCollapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  );
}
