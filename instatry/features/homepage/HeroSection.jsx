import React from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import GlassCard from "@/components/common/GlassCard";
import { socialProofAvatars } from "./data/homepageData";

export default function HeroSection() {
  const recommendedThumbnails = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDDvlwc_R3J6BBaQLtUA9JIcxpNhyi1l0W1w8vckSRMX9nZMNi61qvh9CXUtQT9eAZSNG88CPf_Sw3sjAJv6wPDSKCijLUpzULsDT3DgKm2pyPYpuRlCNbLMWsKUUzts7denA_rMBro7DiNEcwFNH22D3yNfQ9E5C8K61FI3EsGIiOYahfzdpPCAVBtOE_TBBGUI-WkTofFHutuWdJ2cjZgVVoJv0Q5mKdMc4mbs8bRBlNSFDFFc5ZUXw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDaobBsT6oStVLzHmV0T3MMjQmdSHd6ZjLeRYJqugjyKBDTLF1Wp_UjS4jCq6K-yaNVkFf0yAg6b4AFKd4ts4aYPiHJ9LdwUX-Y3eMgnm2yg5X9vL_mZb4oCBu6RN6E5N5r2yHvutpUVvUIV7sIyM-T2w7vFjlWX69zs5gsUrDGON8f3TKz3fk9nXkEGGlc78-pAiccVToQ2peAr5o4lwKI-cdszmOmBUcUl6ZSHSGqViVcIMloqSHBIw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDwUayDiq1EHjtN8L-I8_r_wS4bjz2aM-PUZlleoGnavyfvZZx0Ncb0YN2uFjWoeII9WMqPk1UNGHN8_JRV-z7u7ClJ9ceijl-ec9nrnokhEvRvwv4Fx0-zzYdjx9Tbm2h5F7LwHGuwoEzYrclWYCD3JGc-VXZYYrO3LjRTAxE0gIiCfihXDodMQlhAUovRPe58gON_GzSabEFFwO0RN6aQ1ETyXPaY-Lkb9L40abJJTqgKpsUcA90c2A",
  ];

  return (
    <section className="relative pt-12 pb-24 radial-bg overflow-hidden border-b border-white/5" id="home">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Hero Left Column: Copy & CTAs */}
        <div className="lg:col-span-6 space-y-7">
          {/* Tagline Pill */}
          <Badge>AI-POWERED FASHION EXPERIENCE</Badge>

          {/* Main Hero Headings */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-none">
            See It.<br />
            <span className="text-brand-red">Try It.</span><br />
            Style It.
          </h1>

          {/* Hero Subtitle */}
          <p className="text-gray-400 text-base sm:text-lg max-w-xl leading-relaxed">
            Experience fashion in a smarter way. Virtually try on outfits, understand your style, get personalized recommendations, and discover looks made for you.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="/instatry/try-on" size="lg" variant="primary">
              Try InstaTry <span>✦</span>
            </Button>
            <Button href="#features" size="lg" variant="secondary">
              Explore Features <span>→</span>
            </Button>
          </div>

          {/* Social Proof Avatars */}
          <div className="pt-6 border-t border-white/10 flex items-center gap-4">
            <div className="flex -space-x-2">
              {socialProofAvatars.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt={`Fashion user ${index + 1}`}
                  className="w-9 h-9 rounded-full ring-2 ring-[#08080A] object-cover"
                />
              ))}
            </div>
            <div>
              <p className="text-xs text-gray-400">Loved by fashion enthusiasts</p>
              <p className="text-sm font-bold text-white tracking-wide">Next-Gen Styling</p>
            </div>
          </div>
        </div>

        {/* Hero Right Column: Interactive UI Showcase Mockup */}
        <div className="lg:col-span-6 relative flex justify-center items-center min-h-[500px]">
          {/* Ambient Crimson Halo Rings */}
          <div className="absolute w-80 sm:w-96 h-80 sm:h-96 rounded-full border border-brand-red/30 bg-brand-crimson/10 blur-xl pointer-events-none" />
          <div className="absolute w-96 sm:w-[450px] h-96 sm:h-[450px] rounded-full border border-brand-red/20 pointer-events-none" />

          {/* Central Fashion Model Feature Image */}
          <div className="relative z-10 flex items-center justify-center">
            <img
              src="/Landing_Page_Hero_Section_Flex_image.jpeg"
              alt="InstaTry AI Fashion Showcase"
              className="w-full max-w-[440px] sm:max-w-[480px] h-auto object-contain rounded-3xl drop-shadow-[0_25px_60px_rgba(0,0,0,0.9)] transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          {/* Floating Badge 1: AI Style Match (Top-Left) */}
          <GlassCard className="absolute top-4 left-2 sm:left-6 z-20 p-3.5 shadow-xl w-44">
            <p className="text-[11px] text-gray-400 font-medium">AI Style Match</p>
            <div className="flex items-center justify-between mt-1">
              <span className="text-2xl font-black text-emerald-400">92%</span>
              <div className="w-8 h-8 rounded-full border-2 border-emerald-400/30 border-t-emerald-400 flex items-center justify-center">
                <span className="text-[9px] text-emerald-400">✦</span>
              </div>
            </div>
          </GlassCard>

          {/* Floating Badge 2: Recommended Looks (Mid-Left) */}
          <GlassCard className="absolute bottom-16 -left-2 sm:left-4 z-20 p-3 shadow-xl w-48">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] text-gray-400 font-medium">Recommended Looks</span>
              <span className="text-xs font-bold text-brand-red">3</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {recommendedThumbnails.map((thumb, idx) => (
                <img
                  key={idx}
                  src={thumb}
                  alt={`Look item ${idx + 1}`}
                  className="w-full h-14 rounded-lg object-cover"
                />
              ))}
            </div>
          </GlassCard>

          {/* Floating Badge 3: Virtual Try-On Ready (Top-Right) */}
          <GlassCard className="absolute top-12 right-2 sm:right-6 z-20 px-4 py-3 shadow-xl">
            <p className="text-[11px] text-gray-400">Virtual Try-On</p>
            <div className="flex items-center gap-2 mt-0.5">
              <p className="text-base font-bold text-white">Ready</p>
              <span className="text-brand-red text-xs">✦</span>
            </div>
          </GlassCard>

          {/* Floating Badge 4: Style Analysis (Bottom-Right) */}
          <GlassCard className="absolute bottom-10 -right-2 sm:right-6 z-20 p-4 shadow-xl w-44">
            <p className="text-[11px] text-gray-400">Style Analysis</p>
            <p className="text-base font-bold text-emerald-400">Great</p>
            {/* Stylized Waveform Chart Graphic */}
            <div className="flex items-end gap-1 h-6 mt-2">
              <div className="w-1.5 h-2 bg-emerald-400/40 rounded-full" />
              <div className="w-1.5 h-4 bg-emerald-400 rounded-full" />
              <div className="w-1.5 h-6 bg-brand-red rounded-full" />
              <div className="w-1.5 h-3 bg-emerald-400 rounded-full" />
              <div className="w-1.5 h-5 bg-emerald-400 rounded-full" />
              <div className="w-1.5 h-2 bg-emerald-400/50 rounded-full" />
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
