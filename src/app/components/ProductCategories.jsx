"use client";

import React from "react";
import Link from "next/link";

export default function ProductCategories() {
  const cards = [
    {
      title: "Injection Molding Machine HMIs",
      bg: "#d7b264",
      textColor: "#07172c",
      icon: "/images/product-main/icon1.png",
      text: "High-performance HMIs & controllers designed for toggle and direct-locking injection molding machines up to 2000T.",
      bullets: [
        "Advanced touchscreen HMIs",
        "Real-time machine monitoring",
        "Wi-Fi / IoT-enabled remote access",
        "Precise, stable process control",
      ],
      href: "/injection-molding",
      cta: "VIEW PRODUCTS",
    },
    {
      title: "Retrofit Solutions",
      bg: "#8ed3e3",
      textColor: "#07172c",
      icon: "/images/product-main/icon2.png",
      text: "Upgrade existing or legacy machines with modern PLCs, intuitive interfaces, and production-ready automation.",
      bullets: [
        "Plug-and-integrate retrofit PLCs",
        "Supports multiple OEM machine types",
        "Quick commissioning",
        "Successful deployments Globally",
      ],
      href: "/retrofit",
      cta: "VIEW RETROFIT SOLUTIONS",
    },
    {
      title: "Electronic Drivers",
      bg: "#d7b264",
      textColor: "#07172c",
      icon: "/images/product-main/icon3.png",
      text: "Analog & digital electrohydraulic driver cards engineered for precise open/closed-loop valve control.",
      bullets: [
        "Advanced touchscreen HMIs",
        "Real-time machine monitoring",
        "Wi-Fi / IoT-enabled remote access",
        "Precise, stable process control",
      ],
      href: "/electronic-driver-cards",
      cta: "VIEW PRODUCTS",
    },
    {
      title: "Other Automation Solutions",
      bg: "#8ed3e3",
      textColor: "#07172c",
      icon: "/images/product-main/icon4.png",
      text: "Specialised controllers and modules for packaging, CNC machines, diamond tools, and industrial software.",
      bullets: [
        "Packaging & labelling automation",
        "CNC control systems",
        "Diamond tool press controllers",
        "HMI/SCADA industrial s/w modules",
      ],
      href: "/other-solutions",
      cta: "VIEW RETROFIT SOLUTIONS",
    },
  ];

  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-[86rem] mx-auto px-6">
        <div className="text-center mb-10">
          <div className="text-sm text-yellow-300 uppercase tracking-wider">Product Categories</div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2">Complete Industrial <span className="text-sky-300">Automation Solutions</span></h2>
          <p className="mt-3 text-sm text-white/80 max-w-2xl mx-auto">From controllers to drivers, we offer comprehensive solutions for every manufacturing need.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c, i) => (
            <Link
              key={i}
              href={c.href}
              style={{ background: c.bg }}
              className="group relative rounded-[2rem] p-8 shadow-2xl flex flex-col justify-between transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:-translate-y-2 cursor-pointer border border-white/5 no-underline"
            >
              {/* Header with Title and Arrow */}
              <div className="flex justify-between items-start gap-4 mb-6">
                <h3 className="font-bold text-2xl md:text-2xl text-[#07172c] leading-tight font-outfit">
                  {c.title}
                </h3>
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#07172c] flex items-center justify-center text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="transition-transform duration-500 group-hover:scale-200">
                    <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              {/* Icon and Description */}
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center backdrop-blur-sm border border-black/5">
                  <img src={c.icon} alt={`icon-${i}`} className="w-7 h-7 object-contain opacity-80" />
                </div>

                <p className="text-[#07172c]/80 text-[15px] leading-relaxed font-medium">
                  {c.text}
                </p>

                <ul className="space-y-2 pt-2">
                  {c.bullets.slice(0, 3).map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-[#07172c]/70 text-sm font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#07172c]/30 mt-1.5 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Link */}
              <div className="mt-8">
                <span className="inline-block text-[#07172c] text-xs font-bold uppercase tracking-[0.2em] border-b-2 border-[#07172c]/10 group-hover:border-[#07172c] transition-all pb-1">
                  {c.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}