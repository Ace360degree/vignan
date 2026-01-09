"use client";

import React from "react";
import { FaCogs } from "react-icons/fa";

const CommonFeatureGrid = ({
    badge,
    title,
    description,
    items = []
}) => {
    return (
        <section className="bg-[#02101c] text-white py-24 px-6 md:px-12 relative overflow-hidden">
            <div className="relative max-w-7xl mx-auto text-center z-10">
                {/* Heading */}
                {badge && (
                    <p className="text-[#F7C948] uppercase text-xs font-semibold tracking-widest mb-4">
                        {badge}
                    </p>
                )}

                <h2 className="text-3xl md:text-5xl font-bold mb-6 font-outfit">
                    {title}
                </h2>

                {description && (
                    <p className="text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed">
                        {description}
                    </p>
                )}

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="group relative h-[280px] rounded-2xl transition-all duration-300 hover:-translate-y-2"
                        >
                            {/* Outer Gradient Ring */}
                            <div className="absolute inset-0 rounded-2xl p-[3px] bg-gradient-to-b from-[#0c2e4e] to-[#73a4af] group-hover:from-[#93d4e3] group-hover:to-[#93d4e3] transition-all duration-300">

                                {/* Card Body */}
                                <div className="relative h-full w-full rounded-[14px] p-8 flex flex-col justify-center items-start text-left bg-gradient-to-b from-[#68ADCE] to-[#0c2e4e] overflow-hidden pt-2">

                                    {/* Icon */}
                                    <div className="mb-4 p-3 rounded-xl bg-[#0c2e4e]/40 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#93d4e3]/80">
                                        {item.icon || <FaCogs size={36} />}
                                    </div>

                                    {/* Text */}
                                    <h3 className="text-xl font-bold mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-white/90 leading-relaxed">
                                        {item.description}
                                    </p>

                                    {/* Inner Glow */}
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CommonFeatureGrid;
