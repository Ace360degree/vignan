"use client";

import React from "react";
import {
    LuShieldCheck,
    LuTouchpad,
    LuSettings2,
    LuPuzzle,
    LuBadgeCheck
} from "react-icons/lu";

const features = [
    {
        title: "Proven Stability & Reliability",
        description: "Engineered for harsh factory environments and continuous 24/7 operation.",
        icon: <LuShieldCheck size={28} />
    },
    {
        title: "Easy, Operator-Friendly Interfaces",
        description: "Optimized process parameters and machine-specific interface design.",
        icon: <LuTouchpad size={28} />
    },
    {
        title: "OEM-Customizable Solutions",
        description: "Custom screens, process logic, and machine-specific workflows for unique needs.",
        icon: <LuSettings2 size={28} />
    },
    {
        title: "Retrofit + New Machine Support",
        description: "Scalable solutions upgrade aging machines and enhance new-generation systems.",
        icon: <LuPuzzle size={28} />
    },
    {
        title: "Proven Integration",
        description: "Thousands of successful installations across India and global markets.",
        icon: <LuBadgeCheck size={28} />
    }
];

const IndustriesWhyChoose = () => {
    return (
        <section
            className="py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden"
            style={{
                background: "radial-gradient(ellipse at 50% 100%, #050919 0%, #08243d 100%)"
            }}
        >
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-xs uppercase text-yellow-500 tracking-[0.3em] font-medium mb-4">
                        TRUSTED PARTNER
                    </p>
                    <h2 className="text-4xl md:text-5xl font-outfit font-semibold text-white leading-tight">
                        Why Industry Leaders Choose <span className="text-[#8ed3e3]">Vignan</span>
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            className="group relative rounded-2xl p-8 bg-transparent border border-cyan-400/30 hover:border-[#8ed3e3] hover:shadow-[0_0_30px_rgba(142,211,227,0.1)] transition-all duration-300 flex flex-col items-start h-full"
                        >
                            {/* Icon Box */}
                            <div className="w-12 h-12 rounded-xl bg-[#0a2339] border border-cyan-400/20 flex items-center justify-center text-[#8ed3e3] mb-6 group-hover:scale-110 group-hover:bg-[#8ed3e3] group-hover:text-[#02101c] transition-all duration-300">
                                {item.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-lg font-outfit font-bold text-white mb-4 group-hover:text-[#8ed3e3] transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustriesWhyChoose;
