"use client";

import React from "react";
import Link from "next/link";
import { FaCheck, FaTimes } from "react-icons/fa";

const comparisonData = {
    features: [
        { name: "Screen Size", values: ["10.1\"", "12\"", "7\"", "10.1\"", "10.1\""] },
        { name: "IoT Enabled", values: [true, true, false, true, false] },
        { name: "Suitable For", values: ["All IM", "All IM", "Toggle IM", "Blow/IM", "IM"] },
        { name: "I/O Support", values: ["High", "Very High", "Medium", "High", "Medium"] },
        { name: "Wi-Fi", values: [true, true, false, true, false] },
        { name: "Remote Diagnostics", values: [true, true, false, true, false] },
    ],
    models: ["SG101", "SG101", "SG101", "SG101", "SG101"],
};

const ModelComparison = () => {
    return (
        <section className="relative bg-[#02101c] text-white py-24 px-6 md:px-12 overflow-hidden">

            <div className="relative max-w-7xl mx-auto z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#F7C948] uppercase text-xs tracking-widest font-semibold mb-4">
                        Compare Models
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        A Quick <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7cc6ff] to-[#93d4e3]">Comparison</span>
                    </h2>

                    <p className="text-gray-300 max-w-2xl mx-auto">
                        Compare features across our controller lineup to find the perfect fit for your needs.
                    </p>
                </div>

                {/* Comparison Table Container */}
                <div className="overflow-x-auto pb-4">
                    <div className="min-w-[800px] grid grid-cols-6 gap-3">
                        {/* Header Row */}
                        <div className="bg-[#0f2a42]/60 backdrop-blur-md rounded-xl p-6 flex items-center justify-center border border-white/5 shadow-2xl">
                            <span className="text-xl font-bold text-white/90">Feature</span>
                        </div>
                        {comparisonData.models.map((model, idx) => (
                            <Link
                                key={idx}
                                href="/product/1"
                                className="bg-[#0f2a42]/60 backdrop-blur-md rounded-xl p-6 flex items-center justify-center border border-white/5 shadow-2xl hover:bg-[#0f2a42]/80 transition-all cursor-pointer"
                            >
                                <span className="text-xl font-bold text-[#7cc6ff]">{model}</span>
                            </Link>
                        ))}

                        {/* Feature Rows */}
                        {comparisonData.features.map((feature, fIdx) => (
                            <React.Fragment key={fIdx}>
                                {/* Feature Name */}
                                <div className="bg-[#0f2a42]/40 backdrop-blur-sm rounded-xl p-5 flex items-center justify-center border border-white/5">
                                    <span className="text-base font-medium text-white/80">{feature.name}</span>
                                </div>
                                {/* Feature Values */}
                                {feature.values.map((val, vIdx) => (
                                    <div
                                        key={vIdx}
                                        className="bg-[#0f2a42]/40 backdrop-blur-sm rounded-xl p-5 flex items-center justify-center border border-white/5"
                                    >
                                        {typeof val === "boolean" ? (
                                            val ? (
                                                <FaCheck className="text-[#7cc6ff] text-xl" />
                                            ) : (
                                                <FaTimes className="text-white/20 text-xl" />
                                            )
                                        ) : (
                                            <span className="text-base font-medium text-white/70">{val}</span>
                                        )}
                                    </div>
                                ))}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ModelComparison;
