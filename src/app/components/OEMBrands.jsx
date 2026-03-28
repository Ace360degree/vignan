"use client";

import React from "react";
import BrandGrid from "./BrandGrid";

export default function OEMBrands() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#031b35] via-[#042540] to-[#021827] py-24">
      <div className="max-w-[86rem] mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start gap-12">
          {/* Left: Copy */}
          <div className="w-full lg:w-5/12 text-white fade-in-up">
            <p className="text-yellow-400 text-[11px] font-bold tracking-[0.25em] uppercase mb-3">PRODUCT ECOSYSTEM</p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-5">Trusted by retro fitters, <span className="text-sky-300">OEMs</span> worldwide</h2>
            <p className="text-white/80 text-sm md:text-base max-w-md">
              Our systems deliver <strong>thousands of cycles per day</strong>, operating with precision and consistency that manufacturers rely on.
            </p>
          </div>

          {/* Right: Logo Grid */}
          <div className="w-full lg:w-7/12 fade-in-up">
            <div className="rounded-3xl p-6 shadow-xl ring-1 ring-black/5">
              <BrandGrid />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}