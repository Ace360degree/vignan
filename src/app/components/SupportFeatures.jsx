"use client";

import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';

const SupportFeatures = () => {
    const features = [
        {
            title: "Centralized Support Experience",
            description: "Find everything in one place — manuals, tutorials, firmware, and expert assistance.",
        },
        {
            title: "Reliable Documentation",
            description: "Engineered for technicians & OEMs with precise technical specifications.",
        },
        {
            title: "Fast Troubleshooting",
            description: "Through comprehensive guides & video tutorials for quick problem resolution.",
        },
        {
            title: "Secure Downloads",
            description: "Gated form ensures validated users and quality lead capture.",
        },
        {
            title: "Future-Ready Structure",
            description: "Scalable support architecture built for continuous improvement.",
        },
        {
            title: "Expert Technical Team",
            description: "Available for direct support on installation, firmware, and configuration.",
        }
    ];

    return (
        <section className="bg-[#071424] py-24 px-6 md:px-12 font-outfit relative overflow-hidden">
            {/* GRID BACKGROUND from IndustriesSection */}
            <div
                className="absolute inset-0 opacity-40"
                style={{
                    backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="max-w-7xl mx-auto relative z-10 text-center">
                <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] mb-4">
                    Why Choose Us
                </p>
                <h2 className="text-4xl md:text-5xl font-bold mb-20 text-white">
                    Why <span className="text-[#8ed3e3]">Vignan Support?</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="bg-[#0a1a2a]/40 backdrop-blur-md border border-white/5 rounded-2xl p-8 text-left hover:border-[#8ed3e3]/30 transition-all duration-300 group"
                        >
                            <div className="flex gap-5">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-xl bg-[#8ed3e3]/10 border border-[#8ed3e3]/20 flex items-center justify-center text-[#8ed3e3] group-hover:bg-[#8ed3e3] group-hover:text-[#071424] transition-all duration-300">
                                        <FaCheckCircle className="text-xl" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#8ed3e3] transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm leading-relaxed font-medium">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SupportFeatures;
