import React from "react";
import { howItWorksSteps } from "./data/homepageData";

export default function HowItWorksSection() {
  return (
    <section className="py-24 border-b border-white/5 bg-[#0A0A0E]" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          From idea to outfit<br />in three simple steps.
        </h2>

        {/* Step Pipeline Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {howItWorksSteps.map((item, index) => (
            <div key={item.step} className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-crimson/20 border border-brand-red flex items-center justify-center text-brand-red flex-shrink-0 shadow-lg shadow-brand-red/10">
                  {item.icon}
                </div>
                {index < 2 && (
                  <div className="h-[1px] flex-1 border-t border-dashed border-white/20 hidden md:block" />
                )}
              </div>
              <div>
                <p className="text-xs font-bold text-brand-red">{item.step}</p>
                <h3 className="text-lg font-bold text-white mt-1">{item.title}</h3>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
