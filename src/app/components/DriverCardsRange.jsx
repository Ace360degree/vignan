"use client";

import React from "react";
import { FaBolt, FaSync, FaMicrochip, FaLayerGroup } from "react-icons/fa";

const productRange = [
    {
        id: "01",
        icon: <FaBolt />,
        title: "Proportional Amplifier Card",
        image: "/images/edriver-cards/cards/amplifiercard.png",
        headline: "Precision control for electro-hydraulic proportional valves.",
        description: "High-stability amplifier designed for accurate PWM control and industrial valve management.",
        capabilities: [
            "PWM Or Linear Drive Control",
            "24VDC Input Supply",
            "High Precision Signal Processing",
            "Adjustable Gain & Bias",
            "Supports All Major Valve Brands"
        ],
        bestSuited: "Injection moulding, hydraulic presses, precision motion systems."
    },
    {
        id: "02",
        icon: <FaSync />,
        title: "Amplifier Card with LVDT Feedback",
        image: "/images/edriver-cards/cards/relaydrivercard.png",
        headline: "Integrated closed-loop precision with LVDT monitoring.",
        description: "Specifically designed for valves and cylinders requiring accurate position feedback for robust closed-loop control.",
        capabilities: [
            "LVDT Position Feedback",
            "Closed-Loop Control Modes",
            "High Stability Error Sensing",
            "24VDC Operating Power",
            "Fast Response Characteristics"
        ],
        bestSuited: "High-end servo-proportional systems, synchronized cylinders, fine positioning."
    },
    {
        id: "03",
        icon: <FaMicrochip />,
        title: "Compressor & Digital Output Extension Card",
        image: "/images/edriver-cards/cards/transistordrivercard.png",
        headline: "Versatile digital expansion for auxiliary machine controls.",
        description: "Expands your system's output capabilities for compressor management and general digital control tasks.",
        capabilities: [
            "8 Digital Outputs",
            "Compressor Signal Timing",
            "Opto-Isolated Protection",
            "24VDC System Integration",
            "High Reliability Operation"
        ],
        bestSuited: "Packaging machines, compressor units, auxiliary I/O expansion."
    },
    {
        id: "04",
        icon: <FaLayerGroup />,
        title: "Relay, Transistor & Track Card",
        image: "/images/edriver-cards/cards/triacdrivercard.png",
        headline: "Hybrid output solution for diverse switching requirements.",
        description: "A unified card providing relay and transistor outputs along with tracking capabilities for versatile machine automation.",
        capabilities: [
            "Hybrid Output: Relay & Transistor",
            "Tracking Signal Isolation",
            "Multiple Output Rating Options",
            "Modular Design Format",
            "Rugged Industrial Build"
        ],
        bestSuited: "CNC machines, general purpose automation, hybrid switching loads."
    }
];

const DriverCardsRange = () => {
    return (
        <section className="py-24 px-6 md:px-12" style={{ background: "radial-gradient(circle, #060d21, #09253e)" }}>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-20">
                    <p className="text-[#D8B265] text-xs font-bold tracking-[0.4em] uppercase mb-4">
                        PRODUCT RANGE
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-outfit">
                        Our <span className="text-[#8ed3e3]">Driver Cards</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
                        Comprehensive electronic driver solutions for every industrial application.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {productRange.map((product) => (
                        <div
                            key={product.id}
                            className="relative bg-[#051625] border border-blue-900/30 rounded-[2.5rem] p-8 md:p-10 transition-all duration-500 hover:border-cyan-500/40 hover:bg-[#071d2e] shadow-2xl group flex flex-col"
                        >
                            {/* Top Row: Icon/Number and Title */}
                            <div className="flex items-start gap-5 mb-8">
                                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-[#8ed3e3] text-2xl group-hover:bg-[#8ed3e3] group-hover:text-[#02101c] transition-all duration-500">
                                    {product.icon}
                                </div>
                                <div>
                                    <span className="text-cyan-500/60 text-xs font-bold font-outfit tracking-widest">{product.id}</span>
                                    <h3 className="text-2xl md:text-3xl font-bold text-white font-outfit leading-tight mt-1">
                                        {product.title}
                                    </h3>
                                </div>
                            </div>

                            {/* Image Box */}
                            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden mb-8 border border-blue-900/30 bg-blue-900/10 p-4">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#02101c] via-transparent to-transparent opacity-60" />
                            </div>

                            {/* Content */}
                            <div className="flex-grow flex flex-col">
                                <h4 className="text-[#8ed3e3] font-bold text-lg mb-4 leading-snug">
                                    {product.headline}
                                </h4>
                                <p className="text-gray-400 text-sm md:text-base mb-8 leading-relaxed font-light">
                                    {product.description}
                                </p>

                                {/* Key Capabilities Box */}
                                <div className="bg-[#02101c]/60 border border-blue-900/20 rounded-2xl p-6 mb-8 group-hover:border-cyan-500/20 transition-colors">
                                    <h5 className="text-[#D8B265] text-[11px] font-bold tracking-widest uppercase mb-4">
                                        KEY CAPABILITIES
                                    </h5>
                                    <ul className="space-y-3">
                                        {product.capabilities.map((cap, i) => (
                                            <li key={i} className="flex items-start gap-3 text-white/80 text-xs md:text-sm">
                                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 flex-shrink-0" />
                                                {cap}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Best Suited For */}
                                <div className="mb-10">
                                    <h5 className="text-[#D8B265] text-[11px] font-bold tracking-widest uppercase mb-3">
                                        BEST SUITED FOR
                                    </h5>
                                    <p className="text-gray-400 text-sm italic">
                                        {product.bestSuited}
                                    </p>
                                </div>

                                {/* CTA Button */}
                                <div className="mt-auto">
                                    <button className="theme-btn w-full py-4 text-xs tracking-[0.2em]">
                                        DOWNLOAD OVERVIEW PDF
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DriverCardsRange;
