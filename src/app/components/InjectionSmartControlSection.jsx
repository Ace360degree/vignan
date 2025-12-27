"use client";

import React from "react";
import {
    FaCogs,
    FaProjectDiagram,
    FaBolt,
    FaLanguage,
} from "react-icons/fa";

const features = [
    {
        icon: <FaCogs size={22} />,
        label: "ENHANCED PRODUCTIVITY",
    },
    {
        icon: <FaProjectDiagram size={22} />,
        label: "PROCESS INTEGRATION",
    },
    {
        icon: <FaBolt size={22} />,
        label: "ENERGY MONITORING",
    },
    {
        icon: <FaLanguage size={22} />,
        label: "MULTI-LANGUAGE UI",
    },
];

const InjectionSmartControlSection = () => {
    return (
        <section className="relative h-[560px] md:h-[620px] w-full overflow-hidden text-white">

            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('/images/injection-molding/bg1.png')",
                }}
            />

            {/* Dark Overlay */}
            {/* <div className="absolute inset-0 bg-gradient-to-r from-[#020f1d]/95 via-[#021b32]/90 to-[#021b32]/70" /> */}

            {/* Content */}
            <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-12 flex items-center">
                <div className="max-w-2xl">

                    {/* Pill */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-[#7cc6ff]/40 bg-[#021b32]/70 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-[#F7C948]" />
                        <span className="text-xs tracking-widest font-semibold text-[#F7C948]">
                            SMART MANUFACTURING
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-6">
                        Smart Control for Every{" "}
                        <span className="text-[#7cc6ff]">Injection Moulding</span>{" "}
                        Requirement
                    </h1>

                    {/* Description */}
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-10">
                        Our controllers integrate seamlessly with new and existing machines,
                        delivering stable cycle control, intuitive operations, and enhanced
                        productivity across your entire production line.
                    </p>

                    {/* Feature Icons */}
                    <div className="flex flex-wrap gap-8">
                        {features.map((item, index) => (
                            <div key={index} className="flex flex-col items-center text-center gap-3">
                                <div className="w-14 h-14 rounded-full border border-[#7cc6ff] flex items-center justify-center text-[#7cc6ff] bg-[#021b32]/60 backdrop-blur-sm">
                                    {item.icon}
                                </div>
                                <p className="text-[11px] tracking-widest text-white/80 max-w-[120px]">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            {/* Border Accent */}
            <div className="absolute inset-0 border border-[#1e5b8c]/60 pointer-events-none" />
        </section>
    );
};

export default InjectionSmartControlSection;
