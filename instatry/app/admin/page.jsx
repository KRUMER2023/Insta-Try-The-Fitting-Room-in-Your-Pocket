"use client";

import React from "react";
import { useUser, UserButton } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import Link from "next/link";
import TopLeftLogo from "@/components/layout/TopLeftLogo";
import TopRightUserName from "@/components/layout/TopRightUserName";

export default function AdminPage() {
  const { isLoaded, isSignedIn } = useUser();
  const currentUser = useQuery(api.users.current);
  const stats = useQuery(api.admin.getOverviewStats);

  if (!isLoaded || currentUser === undefined) {
    return (
      <div className="min-h-screen bg-[#07080B] flex items-center justify-center text-white">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-brand-red" />
      </div>
    );
  }

  if (!isSignedIn || !currentUser?.isAdmin) {
    return (
      <div className="min-h-screen bg-[#07080B] flex items-center justify-center p-6 text-center text-white relative">
        <div className="absolute top-6 left-6">
          <TopLeftLogo />
        </div>
        <div className="max-w-md bg-[#0D0E15] border border-rose-500/30 rounded-3xl p-8 shadow-2xl">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-500 mb-4">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h1 className="text-xl font-black uppercase tracking-tight text-white mb-2">
            Access Restricted
          </h1>
          <p className="text-sm text-gray-400 mb-6">
            Administrator privileges are required to view this dashboard. Your account is currently assigned the role of{" "}
            <span className="text-rose-400 font-semibold">{currentUser?.role || "user"}</span>.
          </p>
          <Link
            href="/instatry/dashboard"
            className="inline-block w-full py-3 px-6 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-white/10 hover:bg-white/15 border border-white/10 transition-colors"
          >
            Return to App Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07080B] text-white p-6 sm:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[#1A1C24] mb-8">
          <div className="flex items-center gap-4">
            <TopLeftLogo href="/admin" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/30">
                  Admin Privilege Active
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
                System Administration
              </h1>
              <p className="text-sm text-gray-400 mt-1">
                Live metrics, user privileges, and AI testing analytics.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <TopRightUserName />
            <UserButton
              appearance={{
                elements: {
                  avatarBox:
                    "w-9 h-9 ring-2 ring-brand-red/40 hover:ring-brand-red transition",
                },
              }}
            />
            <Link
              href="/instatry/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase text-gray-300 hover:text-white bg-[#12141C] border border-[#232733] hover:border-brand-red/50 transition-colors"
            >
              <span>← Back to App</span>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-[#0B0C10] border border-[#1A1C24] rounded-2xl p-5 shadow-lg">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Total Registered Users
            </span>
            <span className="text-3xl font-black text-white">{stats?.totalUsers ?? "-"}</span>
            <div className="text-xs text-gray-500 mt-2">
              {stats?.adminCount ?? 0} Admins • {stats?.paidCount ?? 0} Paid • {stats?.freeCount ?? 0} Free
            </div>
          </div>

          <div className="bg-[#0B0C10] border border-[#1A1C24] rounded-2xl p-5 shadow-lg">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Virtual Try-On Jobs
            </span>
            <span className="text-3xl font-black text-brand-red">{stats?.totalTryOns ?? "-"}</span>
            <div className="text-xs text-gray-500 mt-2">
              {stats?.completedTryOns ?? 0} Completed • {stats?.failedTryOns ?? 0} Failed
            </div>
          </div>

          <div className="bg-[#0B0C10] border border-[#1A1C24] rounded-2xl p-5 shadow-lg">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              AI Outfit Analyses
            </span>
            <span className="text-3xl font-black text-emerald-400">{stats?.totalAnalyses ?? "-"}</span>
            <div className="text-xs text-gray-500 mt-2">Gemini 3.1 Flash-Lite</div>
          </div>

          <div className="bg-[#0B0C10] border border-[#1A1C24] rounded-2xl p-5 shadow-lg">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              AI Quota Policy
            </span>
            <span className="text-2xl font-black text-amber-400">UNLIMITED</span>
            <div className="text-xs text-gray-500 mt-2">Bypasses normal Free/Paid limit</div>
          </div>
        </div>
      </div>
    </div>
  );
}
