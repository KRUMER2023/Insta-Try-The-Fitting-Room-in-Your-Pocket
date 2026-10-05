import React from "react";
import { galleryImages } from "./data/homepageData";

export default function StyleGallerySection() {
  return (
    <section className="py-20 border-b border-white/5 overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Endless styles.<br />Endless possibilities.
        </h2>
      </div>

      {/* 5-Column Fashion Photography Gallery Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-7xl mx-auto px-6">
        {galleryImages.map((item, idx) => (
          <div
            key={idx}
            className={`h-64 sm:h-72 rounded-2xl overflow-hidden border border-white/10 ${
              item.extraClass || ""
            }`}
          >
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-full object-cover hover:scale-105 transition duration-300"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
