"use client";

import React from "react";
import { FaDollarSign, FaCogs, FaAward, FaHeadset } from "react-icons/fa";

const benefits = [
    {
        badge: "Save up to 70%",
        title: "Cost Advantage",
        description: "Retrofit solutions cost a fraction of a new machine purchase, maximizing your ROI.",
        icon: <FaDollarSign className="text-[#8ed3e3] text-2xl" />,
    },
    {
        badge: "Tailored solutions",
        title: "High Customization",
        description: "Every retrofit is tailored based on machine tonnage, type, and customer production requirements.",
        icon: <FaCogs className="text-[#8ed3e3] text-2xl" />,
    },
    {
        badge: "Premium quality",
        title: "OEM-Level Performance",
        description: "Legacy machines perform at par with modern control systems, matching new machine capabilities.",
        icon: <FaAward className="text-[#8ed3e3] text-2xl" />,
    },
    {
        badge: "35+ years expertise",
        title: "Reliable Support",
        description: "Our service team and support network ensure long-term assistance and parts availability.",
        icon: <FaHeadset className="text-[#8ed3e3] text-2xl" />,
    },
];

const RetrofitBenefits = () => {
    return (
        <section className="bg-[#02101c] py-20 px-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#D8B265] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                        STANDING OUT
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold text-white font-outfit">
                        Benefits of Choosing{" "}
                        <span className="text-[#8ed3e3]">Vignan Retrofit</span>
                    </h2>
                </div>

                {/* Benefits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <div
                            key={index}
                            className="relative group bg-[#051625] border border-blue-900/30 rounded-2xl p-8 pt-16 pb-12 min-h-[340px] md:min-h-[380px] flex flex-col transition-all duration-300 hover:border-cyan-500/50 hover:bg-[#071d2e]"
                        >
                            {/* Floating Badge */}
                            <div className="absolute -top-3 left-6">
                                <span className="bg-[#8ed3e3]/20 text-[#8ed3e3] text-[10px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-full border border-cyan-500/30 backdrop-blur-sm">
                                    {benefit.badge}
                                </span>
                            </div>

                            {/* Icon Placeholder */}
                            <div className="w-14 h-14 rounded-xl bg-blue-900/20 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                {benefit.icon}
                            </div>

                            <h3 className="text-xl font-bold text-white mb-4 font-outfit">
                                {benefit.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed font-light">
                                {benefit.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RetrofitBenefits;
