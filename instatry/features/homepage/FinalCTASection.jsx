import React from "react";
import Button from "@/components/ui/Button";

export default function FinalCTASection() {
  const modelPortrait =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDP5QUaXXpeaXHRUIyYcQQz86I3orL4jq3-tnZliFAJmlsZweiAmqvqw_iDwRPT-UUbJc_F1lI8GpojMnq67HOXyD07jueevuQWPdZcFgJ9Tu4mrpyu_Ck7z1QGCkSNy71PB6jts4Sil6Wh2jKX8XxVLEvPw1OyJZBM063DR3HA-M4LEapCgehLiZe-CcHdS06ttCKV4m8A4Ci6Q_sdsf4OcSZ5qiCdo5REZvoCjKZ53cEcKmqp5qo2Rg";

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden border border-brand-red/40 bg-gradient-to-r from-brand-crimson/25 via-[#181119] to-brand-crimson/15 p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          {/* Left Model Cutout & Heading */}
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-brand-red shadow-lg shadow-brand-red/30 flex-shrink-0">
              <img
                src={modelPortrait}
                alt="Model Portrait"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Ready to discover<br className="hidden sm:inline" />your style?
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 max-w-md">
                Your next favorite outfit might be one AI conversation away.
              </p>
            </div>
          </div>

          {/* CTA Button & Footnote */}
          <div className="flex flex-col items-center md:items-end gap-2">
            <Button href="/instatry/try-on" size="xl" variant="primary">
              Start with InstaTry <span>✦</span>
            </Button>
            <p className="text-[11px] text-gray-400">
              Create your personalized fashion experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
