"use client";

import React from "react";
import { FaTimes, FaCheck, FaChevronRight } from "react-icons/fa";

const beforePoints = [
    "Unstable cycle times",
    "High downtime",
    "Limited parameter display",
    "Manual reporting",
    "High maintenance costs",
];

const afterPoints = [
    "Consistent processing",
    "Touchscreen control",
    "Automatic reporting",
    "Energy monitoring",
    "Better productivity",
];

const RetrofitComparison = () => {
    return (
        <section className="bg-[#02101c] py-20 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#D8B265] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        COMPARISON
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-outfit">
                        The <span className="text-[#8ed3e3]">Transformation</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
                        See how Vignan Retrofit solutions transform your legacy machines into modern, high-performance assets.
                    </p>
                </div>

                <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-0">
                    {/* Before Card */}
                    <div className="w-full lg:w-1/2 lg:pr-12">
                        <div className="bg-red-950/10 border border-red-500/20 rounded-[2rem] p-8 md:p-12 relative group hover:border-red-500/40 transition-all duration-500">
                            <div className="flex items-center gap-6 mb-10">
                                <div className="w-16 h-16 rounded-2xl bg-red-500/20 flex items-center justify-center border border-red-500/30 group-hover:bg-red-500/30 transition-colors">
                                    <FaTimes className="text-red-400 text-3xl" />
                                </div>
                                <h3 className="text-2xl md:text-3xl font-bold text-white font-outfit">
                                    Before <span className="text-red-400">Retrofit</span>
                                </h3>
                            </div>

                            <ul className="space-y-6">
                                {beforePoints.map((point, index) => (
                                    <li key={index} className="flex items-center gap-4 text-gray-400 group/item">
                                        <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20 group-hover/item:border-red-500/40 transition-all">
                                            <FaTimes className="text-red-400 text-sm" />
                                        </div>
                                        <span className="text-sm md:text-base font-light">{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Arrow Divider */}
                    <div className="relative z-10 flex items-center justify-center -my-4 lg:my-0 lg:-mx-8">
                        <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-cyan-400 flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.5)] animate-pulse lg:scale-110">
                            <FaChevronRight className="text-[#02101c] text-2xl md:text-3xl rotate-90 lg:rotate-0" />
                        </div>
                    </div>

                    {/* After Card */}
                    <div className="w-full lg:w-1/2 lg:pl-12">
                        <div className="bg-cyan-950/10 border border-cyan-500/20 rounded-[2rem] p-8 md:p-12 relative group hover:border-cyan-500/40 transition-all duration-500">
                            <div className="flex items-center gap-6 mb-10">
                                <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center border border-cyan-500/30 group-hover:bg-cyan-500/30 transition-colors">
                                    <FaCheck className="text-cyan-400 text-3xl" />
                                </div>
                                <h3 className="text-2xl md:text-3xl font-bold text-white font-outfit">
                                    After <span className="text-[#8ed3e3]">Retrofit</span>
                                </h3>
                            </div>

                            <ul className="space-y-6">
                                {afterPoints.map((point, index) => (
                                    <li key={index} className="flex items-center gap-4 text-gray-300 group/item">
                                        <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 group-hover/item:border-cyan-500/40 transition-all">
                                            <FaCheck className="text-cyan-400 text-sm" />
                                        </div>
                                        <span className="text-sm md:text-base font-light">{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RetrofitComparison;
