"use client";

import React from "react";
import Image from "next/image";
import { FaBrain, FaCogs } from "react-icons/fa";

const AdvancedFeaturesSection = () => {
    return (
        <section className="relative bg-[#02101c] text-white py-24 px-6 md:px-12 overflow-hidden">


            <div className="relative max-w-7xl mx-auto z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#F7C948] uppercase text-xs tracking-widest font-semibold mb-4">
                        Advanced Capabilities
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Advanced Features
                    </h2>

                    <p className="text-gray-300 max-w-3xl mx-auto">
                        Choose from our lineup of high-performance HMIs designed to meet diverse
                        machine and production needs.
                    </p>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                    {/* ================= CARD 1 ================= */}
                    <div className="group relative border-3 border-[#668f99] rounded-2xl overflow-hidden min-h-[420px]">

                        {/* Solid Blue Border */}
                        <div className="absolute inset-0 rounded-2xl p-[2px] bg-[#7cc6ff]/70 group-hover:bg-[#93d4e3] transition-all duration-300 shadow-[0_0_30px_rgba(124,198,255,0.15)]" />

                        {/* Card Body */}
                        <div className="relative rounded-[14px] h-full p-8 bg-gradient-to-b from-[#0f3554] to-[#020f1d] overflow-hidden flex flex-col justify-end">

                            {/* Background Image */}
                            <div className="absolute inset-0 opacity-30">
                                <Image
                                    src="/images/injection-molding/hmi-controller.png"
                                    alt="Real-Time Production Intelligence"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="relative z-10 max-w-md pb-4">
                                <div className="w-14 h-14 mb-6 rounded-xl bg-[#0c2e4e]/50 flex items-center justify-center text-[#7cc6ff]">
                                    <FaBrain size={26} />
                                </div>

                                <h3 className="text-xl font-bold mb-3">
                                    Real-Time Production Intelligence
                                </h3>

                                <p className="text-sm text-white/90 leading-relaxed">
                                    Live data on cycle time, pressure, temperature, and alarms to
                                    elevate operational visibility. Monitor every aspect of your
                                    production in real-time with intuitive dashboards.
                                </p>
                            </div>

                            {/* Inner Glow */}
                            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                        </div>
                    </div>

                    {/* ================= CARD 2 ================= */}
                    <div className="group relative border-3 border-[#668f99] rounded-2xl overflow-hidden min-h-[420px]">

                        {/* Solid Blue Border */}
                        <div className="absolute inset-0 rounded-2xl p-[2px] bg-[#7cc6ff]/70 group-hover:bg-[#93d4e3] transition-all duration-300 shadow-[0_0_30px_rgba(124,198,255,0.15)]" />

                        {/* Card Body */}
                        <div className="relative rounded-[14px] h-full p-8 bg-gradient-to-b from-[#0f3554] to-[#020f1d] overflow-hidden flex flex-col justify-end">

                            {/* Background Image */}
                            <div className="absolute inset-0 opacity-30">
                                <Image
                                    src="/images/injection-molding/hmi-controller.png"
                                    alt="OEM & Retrofit Compatibility"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="relative z-10 max-w-md pb-4">
                                <div className="w-14 h-14 mb-6 rounded-xl bg-[#0c2e4e]/50 flex items-center justify-center text-[#7cc6ff]">
                                    <FaCogs size={26} />
                                </div>

                                <h3 className="text-xl font-bold mb-3">
                                    OEM & Retrofit Compatibility
                                </h3>

                                <p className="text-sm text-white/90 leading-relaxed mb-5">
                                    Controllers support integration with leading machine
                                    manufacturers worldwide.
                                </p>

                                {/* OEM Pills */}
                                <div className="flex flex-wrap gap-2">
                                    {[
                                        "JSW",
                                        "Engel",
                                        "Negri Bossi",
                                        "Windsor",
                                        "Toshiba",
                                        "Arburg",
                                        "Electronica",
                                    ].map((oem) => (
                                        <span
                                            key={oem}
                                            className="px-3 py-1 text-[11px] rounded-full bg-[#1e5b8c]/60 text-white"
                                        >
                                            {oem}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Inner Glow */}
                            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AdvancedFeaturesSection;
