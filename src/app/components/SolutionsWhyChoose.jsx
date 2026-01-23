"use client";

import React from "react";
import { LuBadgeCheck } from "react-icons/lu";

const features = [
    {
        title: "OEM-Customizable Solutions",
        description: "Tailored interfaces, logic mapping, and control workflows for machine manufacturers.",
        icon: <LuBadgeCheck size={28} />
    },
    {
        title: "Scalable Across Machine Types",
        description: "Ideal for plastics, packaging, CNC, hydraulics, and specialized industrial machinery.",
        icon: <LuBadgeCheck size={28} />
    },
    {
        title: "Proven Reliability",
        description: "Thousands of installations across India and global markets with consistent uptime.",
        icon: <LuBadgeCheck size={28} />
    },
    {
        title: "Future-Ready Technology",
        description: "IoT connectivity, modern architecture, and continuous firmware enhancements.",
        icon: <LuBadgeCheck size={28} />
    }
];

const SolutionsWhyChoose = () => {
    return (
        <section className="bg-[#08223a] py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden">
            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-xs uppercase text-yellow-500 tracking-[0.3em] font-medium mb-4">
                        VALUE PROPOSITION
                    </p>
                    <h2 className="text-4xl md:text-5xl font-outfit font-semibold text-white leading-tight">
                        Why Partner with <span className="text-[#8ed3e3]">Vignan?</span>
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            className="group relative rounded-2xl p-8 bg-transparent border-[3px] border-cyan-400/30 hover:border-[#8ed3e3] hover:shadow-[0_0_30px_rgba(142,211,227,0.1)] transition-all duration-300 flex items-start gap-6"
                        >
                            {/* Icon Box */}
                            <div className="shrink-0 w-14 h-14 rounded-xl bg-[#0a2339] border border-cyan-400/20 flex items-center justify-center text-[#8ed3e3] group-hover:scale-110 group-hover:bg-[#8ed3e3] group-hover:text-[#02101c] transition-all duration-300">
                                {item.icon}
                            </div>

                            {/* Content */}
                            <div>
                                <h3 className="text-xl font-outfit font-bold text-white mb-2 group-hover:text-[#8ed3e3] transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SolutionsWhyChoose;
