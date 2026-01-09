"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const products = [
    {
        tag: "POPULAR",
        title: "SG101",
        subtitle: "10.1\" HMI | New Generation Controller",
        features: [
            "Real-time monitoring",
            "Wi-Fi enabled",
            "High clarity 1024×600 display",
        ],
    },
    {
        tag: "PREMIUM",
        title: "SG121",
        subtitle: "12\" HMI | Premium Controller",
        features: [
            "Extended I/O support",
            "Advanced diagnostics",
            "Multi-protocol connectivity",
        ],
    },
    {
        title: "SUPER",
        subtitle: "7\" HMI | Toggle Machine Specialist",
        features: [
            "Compact design",
            "Toggle machine optimized",
            "Cost-effective solution",
        ],
    },
    {
        tag: "VERSATILE",
        title: "FLEXEM",
        subtitle: "10.1\" HMI | Versatile Controller",
        features: [
            "Blow & IM compatible",
            "Flexible configuration",
            "Modern interface",
        ],
    },
    {
        title: "SV84",
        subtitle: "7\" HMI | Compact Controller",
        features: [
            "Space-saving design",
            "Essential features",
            "Easy integration",
        ],
    },
    {
        title: "SS57",
        subtitle: "5.7\" HMI | Entry-Level Controller",
        features: [
            "Budget-friendly",
            "Core functionality",
            "Simple operation",
        ],
    },
    {
        title: "SSB / I/O Systems",
        subtitle: "4 Line Display",
        features: [
            "Scalable I/O options",
            "PLC integration",
            "Industrial grade",
        ],
    },
    {
        title: "AMPLIFIER CARD",
        subtitle: "Accessory Module",
        features: [
            "Signal amplification",
            "System expansion",
            "OEM compatible",
        ],
    },
    {
        title: "40 I/O Board System",
        subtitle: "16-Bit Microchip® DSP Processor",
        features: [
            "Onsite programmable",
            "Advanced Adaptive PID control",
            "4 Nos. digitally user calibrated",
        ],
    },
    {
        title: "32 I/O Board System",
        subtitle: "16-Bit Microchip® DSP Processor",
        features: [
            "Onsite programmable",
            "Advanced Adaptive PID control",
            "4 Nos. digitally user calibrated",
        ],
    },
    {
        title: "64 I/O Board System",
        subtitle: "32-Bit ARM-Cortex M4 Embedded Processor",
        features: [
            "Field-programmable",
            "8 Nos. digitally user calibrated",
            "Single board form with LED indication",
        ],
    },
];

const InjectionMoldingSection = () => {
    return (
        <section className="relative bg-[#02101c] text-white py-24 px-6 md:px-12 overflow-hidden">


            <div className="relative max-w-7xl mx-auto z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#F7C948] uppercase text-xs font-semibold tracking-widest mb-4">
                        Our Products
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Controller Range for <span className="text-[#7cc6ff]">Injection Molding</span>
                    </h2>

                    <p className="text-gray-300 max-w-3xl mx-auto">
                        Choose from our lineup of high-performance HMIs designed to meet diverse machine and production needs.
                    </p>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {products.map((product, index) => (
                        <Link
                            href={`/product/${index + 1}`}
                            key={index}
                            className="group relative rounded-2xl transition-all duration-300 hover:-translate-y-1"
                        >
                            {/* Outer Glow Border */}
                            <div className="absolute inset-0 rounded-2xl p-[3px] bg-gradient-to-b from-[#0c2e4e] to-[#73a4af] group-hover:from-[#93d4e3] group-hover:to-[#93d4e3]" />

                            {/* Card */}
                            <div className="relative rounded-[14px] p-6 md:p-8 bg-gradient-to-b from-[#0f3554] to-[#020f1d] flex gap-6">

                                {/* Image */}
                                <div className="flex-shrink-0">
                                    <Image
                                        src="/images/injection-molding/hmi-controller.png"
                                        alt={product.title}
                                        width={140}
                                        height={140}
                                        className="rounded-md"
                                    />
                                </div>

                                {/* Content */}
                                <div className="flex flex-col justify-between flex-1">

                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-xl font-bold">{product.title}</h3>
                                            {product.tag && (
                                                <span className="text-[10px] px-3 py-1 rounded-full bg-[#1e5b8c] text-white tracking-widest">
                                                    {product.tag}
                                                </span>
                                            )}
                                        </div>

                                        <p className="text-sm text-[#7cc6ff] mb-4">
                                            {product.subtitle}
                                        </p>

                                        <ul className="text-sm text-white/90 space-y-1">
                                            {product.features.map((f, i) => (
                                                <li key={i}>• {f}</li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Buttons */}
                                    <div className="flex gap-4 mt-6">
                                        <button className="theme-btn tracking-widest" href={`/product/${index + 1}`}>
                                            VIEW DETAILS
                                        </button>
                                        <button className="px-5 py-4 text-xs rounded-full border border-white/40 text-white tracking-widest hover:opacity-90 hover:scale-105 active:scale-95">
                                            DOWNLOAD PDF
                                        </button>
                                    </div>
                                </div>

                                {/* Inner Glow */}
                                <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InjectionMoldingSection;
