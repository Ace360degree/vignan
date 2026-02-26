"use client";

import React from "react";

const SpecsTableSection = ({ product }) => {
    if (!product || !product.specs) return null;

    return (
        <section className="bg-[radial-gradient(circle_at_center,#05182a,#072138)] text-white py-24 px-6 md:px-12 relative overflow-hidden">
            {/* Background Grid Pattern (Simplified) */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: `radial-gradient(#7cc6ff 0.5px, transparent 0.5px)`, backgroundSize: '30px 30px' }} />

            <div className="relative max-w-5xl mx-auto z-10">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <p className="text-[#F7C948] uppercase text-xs font-semibold tracking-widest mb-4">
                        TECHNICAL DETAILS
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Specifications
                    </h2>
                </div>

                {/* Specifications Table Container */}
                <div className="rounded-2xl border border-blue-500/30 overflow-hidden bg-[#021b32]/40 backdrop-blur-md shadow-2xl">

                    {/* Table Header / Window Controls */}
                    <div className="p-4 flex items-center justify-between border-b border-blue-500/20 bg-[#0c2e4e]/60">
                        <div className="flex gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500/40" />
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500/40" />
                            <div className="w-2.5 h-2.5 rounded-full bg-blue-500/40" />
                        </div>
                        <span className="text-blue-300/80 text-[10px] font-bold tracking-[0.3em] uppercase">
                            Technical Specifications
                        </span>
                        <div className="w-10" /> {/* Spacer */}
                    </div>

                    {/* Table Content */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-blue-500/20">
                                    <th className="px-8 py-5 text-blue-300 font-bold text-xs uppercase tracking-widest w-1/3">
                                        Parameter
                                    </th>
                                    <th className="px-8 py-5 text-blue-300 font-bold text-xs uppercase tracking-widest">
                                        Value
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {product.specs
                                    .filter(spec => {
                                        const label = (spec.label || "").toLowerCase().replace(/[-\s]/g, '');
                                        // Ignore "wifi", "wi-fi", "suitable for", "best for"
                                        return label !== "wifi" && label !== "suitablefor" && label !== "bestfor";
                                    })
                                    .map((spec, index) => (
                                        <tr
                                            key={spec.id}
                                            className={`border-b border-blue-500/10 hover:bg-blue-500/5 transition-colors duration-200 ${index % 2 === 0 ? 'bg-transparent' : 'bg-blue-900/10'
                                                }`}
                                        >
                                            <td className="px-8 py-5 text-white/90 font-medium text-xs uppercase tracking-wider">
                                                {spec.label}
                                            </td>
                                            <td className="px-8 py-5 text-white font-bold text-xs uppercase tracking-wide">
                                                {spec.value}
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SpecsTableSection;
