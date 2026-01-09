"use client";

import React from "react";

const MatchedSolutionsTable = ({
    badge = "RECOMMENDED CONTROLLERS FOR EACH APPLICATION",
    title = <>Matched Solutions for <span className="text-[#8ed3e3]">Your Machinery</span></>,
    data = []
}) => {
    return (
        <section className="bg-[#02101c] py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-xs uppercase text-yellow-500 tracking-[0.3em] font-medium mb-4">
                        {badge}
                    </p>
                    <h2 className="text-4xl md:text-5xl font-outfit font-semibold text-white leading-tight">
                        {title}
                    </h2>
                </div>

                {/* Table Layout */}
                <div className="border-2 border-cyan-400/30 rounded-3xl overflow-hidden bg-transparent">
                    {/* Table Heading */}
                    <div className="grid grid-cols-1 md:grid-cols-2 bg-[#0a1a2a]/80 py-6 px-10 border-b border-cyan-400/30">
                        <div className="text-[#8ed3e3] font-outfit font-bold tracking-[0.2em] text-sm uppercase">
                            APPLICATION
                        </div>
                        <div className="text-[#8ed3e3] font-outfit font-bold tracking-[0.2em] text-sm uppercase md:text-left">
                            RECOMMENDED VIGNAN MODELS
                        </div>
                    </div>

                    {/* Table Rows */}
                    <div className="divide-y divide-cyan-400/20">
                        {data.map((row, index) => (
                            <div
                                key={index}
                                className="grid grid-cols-1 md:grid-cols-2 py-8 px-10 hover:bg-cyan-400/5 transition-colors group"
                            >
                                <div className="text-white font-outfit font-bold text-lg uppercase tracking-wide mb-4 md:mb-0 group-hover:text-[#8ed3e3] transition-colors">
                                    {row.application}
                                </div>
                                <div className="text-gray-300 font-medium tracking-wider text-base uppercase leading-relaxed group-hover:text-white transition-colors">
                                    {row.models}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MatchedSolutionsTable;
