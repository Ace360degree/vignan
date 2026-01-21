"use client";

import React from "react";
import Image from "next/image";

export default function ApplicationsSection() {
  const applications = [
    {
      title: "Injection Molding",
      image: "/images/product-main/injection-molding.png",
      icon: "/images/product-main/factory.png",
      bgColor: "#d7b264",
    },
    {
      title: "Blow Molding",
      image: "/images/product-main/blow-moluding.png",
      icon: "/images/product-main/wind.png",
      bgColor: "#d7b264",
    },
    {
      title: "CNC Machinery",
      image: "/images/product-main/cnc-machinery.png",
      icon: "/images/product-main/cnc.png",
      bgColor: "#d7b264",
    },
    {
      title: "Packaging Automation",
      image: "/images/product-main/packaging-automation.png",
      icon: "/images/product-main/pack.png",
      bgColor: "#d7b264",
    },
    {
      title: "Hydraulic Presses",
      image: "/images/product-main/hydraulic-press.png",
      icon: "/images/product-main/press.png",
      bgColor: "#d7b264",
    },
    {
      title: "Tool Processing",
      image: "/images/product-main/tool-processing.png",
      icon: "/images/product-main/gears.png",
      bgColor: "#d7b264",
    },
  ];

  return (
    <section className="relative py-20 bg-transparent">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(#2974B3 1px, transparent 1px), linear-gradient(90deg, #2974B3 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}>
      </div>

      <div className="relative z-10 max-w-[86rem] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-sm text-yellow-400 uppercase tracking-wider mb-2">Applications</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            A Proven Legacy of <span className="text-yellow-400">Performance</span>
          </h2>
          <p className="text-sm text-white/80 max-w-3xl mx-auto">
            Our systems deliver <span className="font-semibold">thousands of cycles per day</span>, operating with precision and consistency that manufacturers rely on.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications.map((app, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer h-64 md:h-72"
            >
              {/* Background Image */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300 z-10"></div>
              <Image
                src={app.image}
                alt={app.title}
                fill
                className="object-cover"
                unoptimized
              />

              {/* Icon + Label (Bottom-left) */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-4 flex items-center gap-3">
                <div
                  style={{ background: app.bgColor }}
                  className="rounded-lg p-3 flex-shrink-0"
                >
                  <img src={app.icon} alt={`${app.title} icon`} className="w-8 h-8 object-contain" />
                </div>
                <h3 className="text-white font-semibold text-lg">{app.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
