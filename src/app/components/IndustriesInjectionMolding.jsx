"use client";

import React from "react";
import Image from "next/image";
import {
    LuTimer,
    LuStar,
    LuZap,
    LuActivity
} from "react-icons/lu";

const features = [
    {
        title: "Improved cycle time",
        icon: <LuTimer size={24} />
    },
    {
        title: "Consistent product quality",
        icon: <LuStar size={24} />
    },
    {
        title: "Energy-efficient, stable operations",
        icon: <LuZap size={24} />
    },
    {
        title: "Robust performance in demanding environments",
        icon: <LuActivity size={24} />
    }
];

const IndustriesInjectionMolding = () => {
    return (
        <section className="bg-[#02101c] py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden">
            {/* Background Glow Effect */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

                {/* Left Content */}
                <div>
                    <div className="inline-block px-4 py-1 rounded-full border border-gray-600 text-[10px] uppercase tracking-widest text-gray-300 mb-6 font-medium">
                        CORE FOCUS
                    </div>

                    <h2 className="text-4xl md:text-5xl font-outfit font-bold text-white mb-8">
                        Injection <span className="text-[#8ed3e3]">Moulding</span>
                    </h2>

                    <div className="space-y-6 text-gray-400 text-lg leading-relaxed mb-10">
                        <p>
                            Vignan Electronics is a market leader in injection molding automation, offering high-precision HMIs and controllers that ensure seamless production with reduced cycle times and consistent output quality.
                        </p>
                        <p>
                            Our IMM solutions help plastics manufacturers maintain reliable, high-speed operations while enhancing accuracy and long-term machine health.
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-4 bg-[#0a2339]/50 border border-cyan-500/20 rounded-xl p-4 hover:border-[#8ed3e3] hover:bg-[#0a2339] transition-all duration-300 group"
                            >
                                <div className="p-2 rounded-lg bg-[#02101c] text-[#8ed3e3] group-hover:bg-[#8ed3e3] group-hover:text-[#02101c] transition-colors">
                                    {feature.icon}
                                </div>
                                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                                    {feature.title}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Image */}
                <div className="relative h-[400px] lg:h-[500px] w-full rounded-3xl overflow-hidden border-2 border-[#8ed3e3]/20 shadow-[0_0_40px_rgba(142,211,227,0.1)] group">
                    <Image
                        src="/images/retrofit/retrofitapplications/2.png"
                        alt="Injection Molding Automation"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        unoptimized
                    />
                    {/* Inner Shadow Overlay */}
                    <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.6)] pointer-events-none" />
                </div>

            </div>
        </section>
    );
};

export default IndustriesInjectionMolding;
