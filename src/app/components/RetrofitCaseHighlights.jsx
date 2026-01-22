"use client";

import React from "react";
import { FaArrowRight } from "react-icons/fa";

const cases = [
    {
        number: "1",
        label: "Process optimization",
        title: "350T Engel",
        details: "Retrofitted with SG101 & 40 I/O module",
        highlight: "40% faster cycle times",
    },
    {
        number: "2",
        label: "Machine",
        title: "150T Toshiba",
        details: "Upgraded with IoT monitoring",
        highlight: "Remote diagnostics enabled",
    },
    {
        number: "3",
        label: "Machine",
        title: "Legacy Cincinnati",
        details: "Converted with Vignan relay & driver modules",
        highlight: "Modern control interface",
    },
];

const RetrofitCaseHighlights = () => {
    return (
        <section className="bg-[#02101c] py-20 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#D8B265] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        SUCCESS STORIES
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-outfit">
                        Retrofit Case <span className="text-[#8ed3e3]">Highlights</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
                        Real examples of machines transformed by Vignan retrofit solutions.
                    </p>
                </div>

                {/* Case Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cases.map((item, index) => (
                        <div
                            key={index}
                            className="relative bg-[#051625] border border-blue-900/30 rounded-[2rem] p-8 md:p-10 pt-12 transition-all duration-300 hover:border-cyan-500/50 hover:bg-[#071d2e] shadow-2xl group"
                        >
                            {/* Number Bubble */}
                            <div className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-blue-900/80 border border-blue-500/30 flex items-center justify-center text-[#8ed3e3] font-bold text-lg backdrop-blur-md group-hover:bg-cyan-500 group-hover:text-[#02101c] transition-all duration-500">
                                {item.number}
                            </div>

                            <p className="text-[#D8B265] text-[10px] md:text-[11px] font-bold tracking-[0.2em] uppercase mb-4">
                                {item.label}
                            </p>
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 font-outfit tracking-tight">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 text-sm md:text-base font-light mb-8 leading-relaxed">
                                {item.details}
                            </p>

                            <div className="flex items-center gap-3 text-[#8ed3e3] font-medium">
                                <FaArrowRight className="text-xs" />
                                <span className="text-sm md:text-base tracking-wide">
                                    {item.highlight}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RetrofitCaseHighlights;
