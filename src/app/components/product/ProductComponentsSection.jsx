"use client";

import React from "react";

const ProductComponentsSection = ({ product }) => {
    if (!product || !product.components) return null;

    return (
        <section className="bg-[#02101c] text-white py-24 px-6 md:px-12 relative overflow-hidden">
            <div className="relative max-w-7xl mx-auto z-10">

                {/* Section Header */}
                <div className="text-center mb-20">
                    <p className="text-[#F7C948] uppercase text-[10px] font-bold tracking-[0.4em] mb-3">
                        PRODUCT COMPONENTS
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        What's in the box
                    </h2>
                </div>

                {/* Components List */}
                <div className="space-y-24 md:space-y-32">
                    {product.components.map((comp, index) => (
                        <div
                            key={comp.id}
                            className={`flex flex-col md:flex-row items-center gap-12 lg:gap-24 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Image Container */}
                            <div className="w-full md:w-1/2 group">
                                <div className="relative rounded-[2rem] overflow-hidden border border-blue-500/30 p-[1px] bg-gradient-to-br from-blue-500/20 to-transparent shadow-[0_0_40px_rgba(59,130,246,0.1)]">
                                    <div className="relative rounded-[2rem] overflow-hidden aspect-[16/9]">
                                        <img
                                            src={comp.image}
                                            alt={comp.title}
                                            className="w-full h-full object-cover opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100"
                                        />
                                        {/* Blue overlay tint on hover */}
                                        <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                    </div>
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className="w-full md:w-1/2 space-y-6">
                                <h3 className="text-2xl md:text-3xl font-bold text-white font-outfit">
                                    {comp.title}
                                </h3>
                                <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                                    {comp.description}
                                </p>

                                {/* Visual Accent */}
                                <div className="w-12 h-1 bg-gradient-to-r from-blue-500 to-transparent rounded-full opacity-50" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductComponentsSection;
