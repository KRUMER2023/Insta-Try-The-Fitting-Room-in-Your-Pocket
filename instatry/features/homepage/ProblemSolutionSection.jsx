import React from "react";
import { problemItems } from "./data/homepageData";

export default function ProblemSolutionSection() {
  return (
    <section className="py-20 border-b border-white/5 bg-[#09090C]">
      <div className="max-w-7xl mx-auto px-6 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Problem Intro Heading */}
          <div className="lg:col-span-4 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">
              Fashion Shouldn&apos;t Be<br />a Guessing Game.
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Choosing an outfit online often means imagining how it might look, figuring out what matches, and searching endlessly.
            </p>
          </div>

          {/* Problem Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {problemItems.map((item) => (
              <div
                key={item.title}
                className="bg-[#121217] border border-white/5 hover:border-white/15 transition p-5 rounded-2xl space-y-2.5"
              >
                <span className="w-7 h-7 rounded-full bg-brand-red/20 text-brand-red flex items-center justify-center text-xs font-bold">
                  ✕
                </span>
                <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Solution Banner */}
        <div className="rounded-2xl border border-brand-red/30 bg-gradient-to-r from-brand-darkRed/30 via-[#16141A] to-[#121217] p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl shadow-brand-red/5">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-red">
              <span>✦</span> INSTATRY CHANGES THAT.
            </div>
            <p className="text-lg sm:text-xl font-bold text-white mt-1">
              One AI platform that understands you and your style.
            </p>
          </div>
          <span className="text-brand-red text-xl sm:text-2xl hidden sm:block">✦</span>
        </div>
      </div>
    </section>
  );
}
