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
      href: "/products/retrofit",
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
      href: "/products/drivers",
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
      href: "/products/other",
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
            <div key={i} style={{ background: c.bg }} className={`relative rounded-xl p-6 shadow-md flex flex-col justify-between`}>
              {/* icon aligned left above title */}
              <div className="mb-3 flex items-start gap-3">
                <div className="rounded-md p-2" style={{ background: 'rgba(0,0,0,0.06)' }}>
                  <img src={c.icon} alt={`icon-${i}`} className="w-10 h-10 object-contain" />
                </div>
              </div>

              <div className="pt-2 text-[#07172c]">
                <h3 className="font-semibold text-xl md:text-2xl mb-3 text-[#07172c]">{c.title}</h3>
                <p className="text-sm mb-4 leading-relaxed">{c.text}</p>
                <ul className="list-disc list-inside text-sm space-y-1 mb-6">
                  {c.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-4">
                <Link href={c.href} className="inline-flex items-center justify-between w-full px-5 py-3 bg-white/5 hover:bg-white/10 transition-colors rounded-full text-sm border border-[#07172c]/20">
                  <span className="text-xs font-semibold text-[#07172c] uppercase tracking-wide">{c.cta}</span>
                  <span className="ml-4 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0d273f] text-white">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}