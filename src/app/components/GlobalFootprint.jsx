"use client";

import React from "react";

const stats = [
    { value: "15 +", label: "Countries" },
    { value: "500+", label: "Installations" },
    { value: "98%", label: "Uptime Achieved" },
    { value: "24/7", label: "Support Available" },
];

const GlobalFootprint = () => {
    return (
        <section className="relative bg-[#02101c] py-16 md:py-24 px-6 overflow-hidden md:min-h-[900px] flex flex-col justify-center">
            {/* Background World Map */}
            <div className="absolute inset-0 z-0 select-none pointer-events-none">
                <img
                    src="/images/retrofit/map.jpeg"
                    alt="World Map"
                    className="w-full h-full object-contain md:object-cover object-right md:object-center -mt-40 -ml-20 scale-190 md:mt-0 md:ml-0 md:scale-100"
                />
            </div>

            {/* Background Pattern / Grid (Subtle) */}
            <div className="absolute inset-0 z-[1] opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

            <div className="max-w-7xl mx-auto w-full relative z-10">
                {/* Header */}
                <div className="text-center mb-12 md:mb-32">
                    <p className="text-[#D8B265] text-[10px] md:text-[11px] font-bold tracking-[0.3em] uppercase mb-5">
                        WORLDWIDE PRESENCE
                    </p>
                    <h2 className="text-3xl md:text-6xl font-bold text-white mb-6 md:mb-8 font-outfit tracking-tight">
                        Global <span className="text-[#8ed3e3]">Installation</span> Footprint
                    </h2>
                    <p className="text-gray-400 text-xs md:text-lg max-w-3xl mx-auto leading-relaxed font-light">
                        Retrofit solutions deployed across the globe, ensuring improved machine uptime, stable processing, and enhanced control accuracy.
                    </p>
                </div>

                {/* Placeholder for map spacing (to push cards lower) */}
                <div className="h-[200px] md:h-[400px]" />

                {/* Stats Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="relative overflow-hidden group bg-gradient-to-br from-blue-900/10 to-transparent backdrop-blur-xl border border-blue-500/20 rounded-[2rem] p-8 md:p-10 flex flex-col items-start justify-center hover:border-cyan-300/40 transition-all duration-500 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"
                        >
                            {/* Animated Accent Line */}
                            <div className="absolute top-0 left-0 w-1/2 h-[2px] bg-gradient-to-r from-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <p className="text-3xl md:text-5xl font-bold text-white mb-4 font-outfit tracking-tighter">
                                {stat.value}
                            </p>
                            <p className="text-[11px] md:text-[13px] font-bold tracking-[0.2em] text-[#D8B265] uppercase">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GlobalFootprint;
