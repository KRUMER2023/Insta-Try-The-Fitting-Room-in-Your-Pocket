import React from "react";
import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";
import { collectionCards } from "./data/homepageData";

export default function FeaturesSection() {
  const tryOnImages = {
    model:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAcOuNX91XzRZEatBLOuvyy1j9-8IjfzrfSJ5JLLSqw6o8sSlChdYgjCF9gLf9CJkQCEA2ToSQey60RqCJv5Hgx4AquPi1ntDwIDOBncxRa6EA8g1pjdhydb3K6WQYJzKO_5J5kj7CyC5KwkSxLK85G7LCf1BjVeVWL5f-SEzp8Dj3-WK4yD1AGj1AFlzVqjLlopQPUZ-JKpqBGliiDt4FhoH6kXAoV_yDGEhd1JW5YWIrk153JIMAt-A",
    garment:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCxwnkbJ0mkRwlzWShH487U1ls3BYSAbUccmhC9ORo5hMtqabGZ0xloCQJPLLv_PsBtAqE01bywjX5cIZo-RLRtHVHJybUFsvvLtn53FCJudpmDgyLJ4mWwUkP-qpUAAxmonVrNAtAjjPuKarlLfJ7QSN7JuQznV_bv8ceNGWA76pAvgLLQQbjGfhx2iWySdqt3bpnL0AHvwsAy-6r5G2MC6QlU78VVd-HkAB8oM4FU97WYgCXrzozjqg",
  };

  const chatImages = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCCHathjoK6-ppBrTDkiOPhqIcyS1rPhBmhvxqkF4vJ_Msvf0bBZ1-E__3ncn8BYynnL_LdDFtcsgiPAAs70vzPsspSjfTAuHTWg3FRxRGun-o4A2dqD7VMunUqMW4i6St49ZQy4YfgU_dD4twNYvSaHbvc1b7GgmInSZb2QDzwCV176Njevj--n1RdKMZjC__pMk1k3AREZYLwqy3TP1dnkbSKkhEnRnt1IW964gEZYYkklHdVXdU-Zw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAov5yOiyD0yfQRO3OmZXE33i1HE6htImrP3FP0IPpd1NFba2mlfeWd2DA5B-qjc6Zndpsc5ixCTJcjRfuA28EpLR6ClhYG8rgkguciS1OBFHrAnxZX36HR07YUytrIldkisajNENkl1YDwgPAsI3_5FQ4-P0xCKWpQ7i7IWzJrgGKPsrpaTspzSB_ML02d5tFJ-Q9cFjaxFhfhH--vnm7bQkF4xbacEAU7NTXjLZYs5BoZ6Cd1F8t5UA",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAGBCk4KrxSlncDfc-ui9IFkKTDXlyUhdWbjRVCEUd98B7vRVL70I5lM3MgrK0yPCJwi8bYDMzNwnG_AaAxeSKs0GCjT7yeuI7E1GKiTu4I2qagRfmT0RtVIsllrhKKUvWvFHEWk6pJbsQVYMfgWqGPRN0W8RxLhAt6AbQG4tXQpeJKMO_1zMxQ7L1_g_Qzy6c4xSqEUzBOXl4v0NnD__YH93mDyuH21lgGsCKRuzqBDSJlBNkzHj3yVA",
  ];

  const analyzedLookImage =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCu0ilVoE6Nz5eirNkP-uZbFJV0OjRvYoK5VyKaCnVN6cL5yJ973XwqnjQ2RHdv0xtVRJCb6Qb5kWo6TXSH6DGgyDLZtZ9ywP0hkfP_-64PjbSGFFydPuwMOdZteDYdOWpJNBnWF-oO_rPdq3u-y1H-2DAC8h5s-77wOxEHsTK0t37rwOaXHE5XX7cm5j2sd9eyecBn9minsvTK-7oCU9QQ2nnTm9KzeEOZrf3PjKYv1EpmV8Ps-GEECg";

  const recommendationImages = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBPIUr-6zedK3NOiyNIiWfUx0fRm3njah0g1-M2HfiuSnmuDiuWsKn_q1KtBS9teBCONL_prLUFsJBpd8Zy7TEyLKIQ4EuTUWhf2uJ4zSDyDE8b4Rs4e4Vz_71dkkNlobF33ST91XJkHAhDtB4X9wA6C_R49J4XoPqg8DstG469nQ6ONbNGuTKwh7lpjfLeLBTHYbXkGR6o62BGmSKAYfhFEC1au3BRWVXVEXRwwpnl58Dp4PGngWzekw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCAgBL4yOi-a0ibMbLmW8uYCE5XEYJEsN_30ZLVGyIOsAA2VQSR8McWnoLBFl0xrYS9lbHTk8fa9Vq4YXjIh2HXpToNaYbm6lcImPz53ICROa4BhRhwUAzkzJrt7Xo66Cv_VxkbLLeGVeFJbYdmjhwt_gY3x42dt5feovnwLFuPugxOmN81PFbHVs6_aCQY3w54_RLJUG1hCsv7GjXslRGrjjFjTiIcI3wvK_Q-5ix8wCm2KM4j8J8iYA",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDJhbzoD9C_gVT5tUJADUJUxZD3P6jr__KyvovYUH6gbJU01Gqyw9mETvoapUcBfASxqrpyQ70hD-CVcWUqJOfoKOFuVFGLFLNzvxQL5Tesr-X11qIXG5FVlf_G5Kliyn0qXGCrjdgJm72g18WrcFq_snmTJPjUcAbul96w4Fmzjr1mhwpsFULvjCE09DWxv3WD6T_p-Rdb4d19biPTzRhxthIfpHE4XvSYazKymuykYtoBg7KmTcECYg",
  ];

  return (
    <section className="py-24 border-b border-white/5" id="features">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Section Header */}
        <SectionHeading
          title="Everything you need to discover your style."
          subtitle="Powered by AI, designed around you."
        />

        {/* Feature Row 1: 01 & 02 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 01: AI Virtual Try-On */}
          <div className="bg-[#111116] border border-white/10 hover:border-brand-red/30 transition rounded-3xl p-6 sm:p-8 flex flex-col justify-between group">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-red uppercase tracking-wider">
                01
              </span>
              <h3 className="text-2xl font-bold text-white">AI Virtual Try-On</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                Upload your photo and a garment. See how it looks on you with AI-powered realistic try-on.
              </p>
              <Link
                href="/instatry/try-on"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:text-white transition pt-2"
              >
                Try It Now <span>→</span>
              </Link>
            </div>

            {/* Visual Mockup */}
            <div className="relative mt-8 h-64 rounded-2xl overflow-hidden border border-white/10 bg-black/40">
              <img
                src={tryOnImages.model}
                alt="AI Virtual Try On Preview"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-500"
              />
              <div className="absolute bottom-3 right-3 w-16 h-20 rounded-xl overflow-hidden border border-white/30 shadow-lg">
                <img
                  src={tryOnImages.garment}
                  alt="Try on Garment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Card 02: AI Fashion Assistant */}
          <div className="bg-[#111116] border border-white/10 hover:border-brand-red/30 transition rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-red uppercase tracking-wider">
                02
              </span>
              <h3 className="text-2xl font-bold text-white">AI Fashion Assistant</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                Chat with your personal AI stylist. Get answers, outfit ideas and styling advice anytime.
              </p>
              <Link
                href="/instatry/assistant"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:text-white transition pt-2"
              >
                Chat Now <span>→</span>
              </Link>
            </div>

            {/* Chat UI Preview */}
            <div className="mt-8 h-64 rounded-2xl border border-white/10 bg-[#16161D] p-4 flex flex-col justify-between">
              <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-red" />
                <span className="text-xs font-bold text-white">AI Stylist</span>
              </div>
              <div className="space-y-2">
                <div className="bg-[#21212B] text-gray-200 text-xs px-3.5 py-2 rounded-2xl max-w-xs self-start">
                  What should I wear to a dinner date?
                </div>
                <div className="bg-brand-red/20 border border-brand-red/30 text-white text-xs px-3.5 py-2 rounded-2xl max-w-xs ml-auto">
                  Here are some top picks for you ✨
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                {chatImages.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`Chat recommendation ${i + 1}`}
                    className="h-16 w-full object-cover rounded-lg"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Feature Row 2: 03 & 04 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card 03: Outfit Analyzer */}
          <div className="bg-[#111116] border border-white/10 hover:border-brand-red/30 transition rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-red uppercase tracking-wider">
                03
              </span>
              <h3 className="text-2xl font-bold text-white">Outfit Analyzer</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                Upload an outfit and get a detailed analysis of its style, color harmony, and overall look.
              </p>
              <Link
                href="/instatry/assistant"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:text-white transition pt-2"
              >
                Analyze Now <span>→</span>
              </Link>
            </div>

            {/* Score & Stats Widget */}
            <div className="mt-8 grid grid-cols-12 gap-3 items-center bg-[#171720] border border-white/10 rounded-2xl p-4">
              <div className="col-span-6 space-y-2">
                <p className="text-[10px] uppercase font-bold text-gray-400">Outfit Score</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-white">87</span>
                  <span className="text-xs text-gray-400">/ 100</span>
                </div>
                <div className="space-y-1 text-[11px] pt-1 border-t border-white/10">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Color Harmony:</span>
                    <span className="text-emerald-400 font-semibold">Excellent</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Style:</span>
                    <span className="text-gray-200">Casual</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Balance:</span>
                    <span className="text-emerald-400 font-semibold">Strong</span>
                  </div>
                </div>
              </div>
              <div className="col-span-6 h-36 rounded-xl overflow-hidden">
                <img
                  src={analyzedLookImage}
                  alt="Analyzed look photo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Card 04: AI Recommendations */}
          <div className="bg-[#111116] border border-white/10 hover:border-brand-red/30 transition rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-red uppercase tracking-wider">
                04
              </span>
              <h3 className="text-2xl font-bold text-white">AI Recommendations</h3>
              <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                Tell us your preferences and react. Get personalized outfit recommendations just for you.
              </p>
              <Link
                href="/instatry/assistant"
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:text-white transition pt-2"
              >
                Get Recommendations <span>→</span>
              </Link>
            </div>

            {/* Recommendations Multi-card Strip */}
            <div className="mt-8 grid grid-cols-3 gap-2.5">
              {recommendationImages.map((src, idx) => (
                <div key={idx} className="rounded-xl overflow-hidden border border-white/10 h-44">
                  <img
                    src={src}
                    alt={`Curated Look ${idx + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Feature Row 3: 05 Collections & Favorites (Wide Card) */}
        <div className="bg-[#111116] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-lg">
              <span className="text-xs font-bold text-brand-red uppercase tracking-wider">
                05
              </span>
              <h3 className="text-2xl font-bold text-white">Collections &amp; Favorites</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Save the looks you love, organize them into collections, and come back whenever inspiration strikes.
              </p>
            </div>
            <Link
              href="/instatry/collections"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-red hover:text-white transition"
            >
              View Collections <span>→</span>
            </Link>
          </div>

          {/* 4 Collection Cards Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
            {collectionCards.map((col) => (
              <div
                key={col.title}
                className="group relative rounded-2xl overflow-hidden border border-white/10 aspect-[3/4] bg-black/40 cursor-pointer"
              >
                <img
                  src={col.src}
                  alt={`${col.title} collection`}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-4">
                  <p className="font-bold text-white text-sm sm:text-base">{col.title}</p>
                  <p className="text-[11px] text-gray-300">{col.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
