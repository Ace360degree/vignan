"use client";

import React from "react";

const UseCasesSection = ({ product }) => {
    if (!product || !product.use_cases) return null;

    return (
        <section className="bg-[radial-gradient(circle_at_center,#070d20,#08243d)] text-white py-24 px-6 md:px-12 relative overflow-hidden">
            <div className="relative max-w-7xl mx-auto z-10 text-center">

                {/* Header */}
                <div className="mb-16">
                    <p className="text-[#F7C948] uppercase text-[10px] font-bold tracking-[0.4em] mb-3">
                        USE CASES
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 font-outfit">
                        Popular Applications for <span className="text-[#82caf9]">{product.name}</span>
                    </h2>
                </div>

                {/* Use Cases Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {product.use_cases.map((useCase) => (
                        <div
                            key={useCase.id}
                            className="group relative rounded-2xl overflow-hidden bg-[#0c2e4e]/20 border border-white/5 transition-all duration-300 hover:border-cyan-500/50 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[16/10] overflow-hidden">
                                <img
                                    src={useCase.image}
                                    alt={useCase.title}
                                    className="w-full h-full object-cover grayscale-[30%] opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#02101c] via-transparent to-transparent opacity-60" />
                            </div>

                            {/* Card Body */}
                            <div className="p-8 text-left space-y-3">
                                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                                    {useCase.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {useCase.description}
                                </p>
                            </div>

                            {/* Active/Hover Border Accent */}
                            <div className="absolute inset-0 border-2 border-cyan-500/0 group-hover:border-cyan-500/30 rounded-2xl pointer-events-none transition-all duration-300" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UseCasesSection;
