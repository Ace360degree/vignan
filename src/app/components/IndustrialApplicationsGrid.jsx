"use client";

import React from "react";
import Image from "next/image";

const IndustrialApplicationsGrid = ({
    badge = "WHERE VIGNAN SOLUTIONS ARE USED",
    title = <>Industrial Applications <span className="text-[#8ed3e3]">We Power</span></>,
    description = "Our control systems and electronic modules are engineered to integrate seamlessly with critical machine types across manufacturing environments.",
    items = []
}) => {
    return (
        <section className="bg-[#02101c] py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden">
            {/* Background Grain/Grid Effect */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#0ea5e9 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-xs uppercase text-yellow-500 tracking-[0.3em] font-medium mb-4">
                        {badge}
                    </p>
                    <h2 className="text-4xl md:text-5xl font-outfit font-semibold text-white mb-6 leading-tight">
                        {title}
                    </h2>
                    <p className="text-gray-400 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
                        {description}
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="group relative h-[450px] rounded-2xl overflow-hidden border-3 border-[#8ed3e3]/50 flex flex-col justify-end p-8 transition-all duration-500 hover:border-[#8ed3e3]"
                        >
                            {/* Card Background Image */}
                            <div className="absolute inset-0 z-0">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    unoptimized
                                />
                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#02101c] via-[#02101c]/60 to-transparent" />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                            </div>

                            {/* Icon Badge (Top Left) - Light blue background with dark icon per reference */}
                            <div className="absolute top-6 left-6 z-20 w-14 h-14 rounded-xl bg-[#8ed3e3] flex items-center justify-center text-[#02101c] shadow-[0_0_20px_rgba(34,211,238,0.3)] group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>

                            {/* Content */}
                            <div className="relative z-10">
                                <h3 className="text-2xl font-outfit font-bold text-white mb-3 group-hover:text-[#8ed3e3] transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-3">
                                    {item.description}
                                </p>

                                {/* Tags Section */}
                                <div className="space-y-3">
                                    <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                                        Ideal for :
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {item.tags.map((tag, tagIndex) => (
                                            <span
                                                key={tagIndex}
                                                className="px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-[10px] text-[#8ed3e3] font-medium whitespace-nowrap"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustrialApplicationsGrid;
