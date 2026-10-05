import React from "react";
import { traditionalPoints, instaTryPoints } from "./data/homepageData";

export default function ComparisonSection() {
  return (
    <section className="py-24 border-b border-white/5 bg-[#09090C]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Headings */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why InstaTry?
          </h2>
          <p className="text-gray-400 text-sm">More than just another fashion tool.</p>
        </div>

        {/* Right Side-by-Side Comparison Container */}
        <div className="lg:col-span-8 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Traditional Column */}
            <div className="bg-[#121217] border border-white/5 rounded-2xl p-6 space-y-4">
              <h3 className="text-sm font-bold text-gray-300 pb-3 border-b border-white/5">
                Traditional Experience
              </h3>
              <ul className="space-y-3 text-xs text-gray-400">
                {traditionalPoints.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <span className="text-red-400 font-bold">✕</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* InstaTry Column */}
            <div className="bg-gradient-to-b from-[#240c15] to-[#141219] border border-brand-red/40 rounded-2xl p-6 space-y-4 shadow-xl shadow-brand-red/10">
              <h3 className="text-sm font-bold text-brand-red pb-3 border-b border-brand-red/20">
                InstaTry Experience
              </h3>
              <ul className="space-y-3 text-xs text-gray-200">
                {instaTryPoints.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Central "VS" Badge */}
          <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#08080A] border border-white/20 items-center justify-center text-[10px] font-black text-white shadow-xl">
            VS
          </div>
        </div>
      </div>
    </section>
  );
}
