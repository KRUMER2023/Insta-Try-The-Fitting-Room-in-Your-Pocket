import React from "react";
import Link from "next/link";
import { categoryStripItems } from "./data/homepageData";

export default function FeatureCategoryStrip() {
  return (
    <div className="max-w-6xl mx-auto px-6 -mt-8 relative z-20">
      <div className="bg-[#121217]/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/5 shadow-xl">
        {categoryStripItems.map((item, index) => (
          <Link
            key={item.title}
            href={item.route}
            className={`flex items-center gap-3 px-3 py-2 group hover:bg-white/[0.02] rounded-xl transition ${
              index > 0 ? "pt-3 sm:pt-2" : ""
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red group-hover:bg-brand-red/20 group-hover:border-brand-red/40 group-hover:scale-105 transition flex-shrink-0">
              {item.icon}
            </div>
            <div>
              <p className="text-sm font-semibold text-white group-hover:text-brand-red transition">
                {item.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
