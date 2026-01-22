"use client";

import React from "react";
import { FiMaximize, FiCheckCircle, FiSettings, FiTrendingUp, FiRepeat, FiTool } from "react-icons/fi";

const items = [
  {
    icon: <FiMaximize size={28} color="#fff" />,
    text: "Compact, ergonomic designs"
  },
  {
    icon: <FiCheckCircle size={28} color="#fff" />,
    text: "Durability in harsh production area"
  },
  {
    icon: <FiSettings size={28} color="#fff" />,
    text: "Features tailored to industrial needs"
  },
  {
    icon: <FiTrendingUp size={28} color="#fff" />,
    text: "long product life cycles"
  },
  {
    icon: <FiRepeat size={28} color="#fff" />,
    text: "High accuracy and stable control loops"
  },
  {
    icon: <FiTool size={28} color="#fff" />,
    text: "Easy serviceability"
  }
];

const WhyTrustPerformance = () => (
  <section className="relative w-full bg-[#0A2235] py-20 px-6 font-outfit overflow-hidden">
    {/* Background Grid Pattern */}
    <div className="absolute inset-0 z-0 opacity-10"
      style={{
        backgroundImage: `linear-gradient(#1e5b8c 2px, transparent 2px), linear-gradient(90deg, #1e5b8c 2px, transparent 2px)`,
        backgroundSize: '60px 60px'
      }}>
    </div>

    <div className="max-w-[1100px] fade-in-up mx-auto relative z-10">
      <div className="text-center mb-6">
        <p className="text-xs tracking-[.175em] text-[#D7B264] font-semibold uppercase mb-1">Why Industries Trust Vignan</p>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
          A Proven Legacy of <span className="text-[#D7B264]">Performance</span>
        </h2>
        <p className="max-w-2xl mx-auto text-white/90 text-sm">
          Our systems deliver <span className="font-bold text-white">thousands of cycles per day</span>, operating with precision and consistency that manufacturers rely on.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex items-center p-5 rounded-xl border border-[#D7B264] bg-white/5"
          >
            <span className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#A99D74]/30 text-white mr-4 text-2xl">
              {item.icon}
            </span>
            <span className="text-white font-semibold text-lg">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyTrustPerformance;
