"use client";

import React from "react";
import Image from "next/image";
import {
    LuLayers,
    LuWind,
    LuCar,
    LuPackage,
    LuCpu,
    LuSettings,
    LuPill,
    LuDisc,
    LuFactory,
    LuArrowRight
} from "react-icons/lu";

const industriesData = [
    {
        title: "Injection Molding",
        description: "Automation controllers engineered for high-speed IMM machines, ensuring consistent melt flow, cycle accuracy, and part quality.",
        icon: <LuLayers size={28} />,
        hidden: false
    },
    {
        title: "Blow Molding + Packaging",
        description: "Advanced HMI interfaces for single and double-station blow molding machines with precise parison control and operational efficiency.",
        icon: <LuWind size={28} />,
        hidden: false
    },
    {
        title: "Rubber Molding",
        description: "Precision-driven automation solutions designed for rubber processing applications requiring consistent quality, controlled cycles, and reliable machine performance.",
        icon: <LuDisc size={28} />,
        hidden: false
    },
    {
        title: "Automotive Components",
        description: "Stable control systems supporting critical component manufacturing workflows, from molding to metal-forming and assembly.",
        icon: <LuCar size={28} />,
        hidden: false
    },
    {
        title: "Packaging & FMCG",
        description: "Solutions that power filling, labeling, sealing, weighing, and packaging-line automation with accuracy and ease of use.",
        icon: <LuPackage size={28} />,
        hidden: false
    },
    {
        title: "Electronics & Electrical",
        description: "Precision driver cards and HMIs used in electrohydraulic, CNC & specialized assembly equipment for small-component production.",
        icon: <LuCpu size={28} />,
        hidden: false
    },
    {
        title: "Tooling, CNC & Metal-Forming",
        description: "Reliable control modules for hydraulic presses, punching systems, and CNC machinery—ensuring consistency and operator-friendly performance.",
        icon: <LuSettings size={28} />,
        hidden: true
    },
    {
        title: "Pharmaceutical Machinery",
        description: "High-stability control interfaces for blister packaging, labeling, dosing, and automated pharma equipment requiring stringent reliability.",
        icon: <LuPill size={28} />,
        hidden: true
    },
    {
        title: "General Industrial Manufacturing",
        description: "Stable control systems supporting critical component manufacturing workflows, from molding to metal-forming and assembly.",
        icon: <LuFactory size={28} />,
        hidden: true
    }
];

const IndustriesGrid = () => {
    return (
        <section className="bg-[#02101c] py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden">
            {/* Background Grain Effect matching other sections */}
            <div className="absolute inset-0 opacity-5 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#0ea5e9 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-xs uppercase text-yellow-500 tracking-[0.3em] font-medium mb-4">
                        TAILORED SOLUTIONS
                    </p>
                    <h2 className="text-4xl md:text-5xl font-outfit font-semibold text-white mb-6 leading-tight">
                        Industries <span className="text-[#8ed3e3]">We Support</span>
                    </h2>
                    <p className="text-gray-400 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
                        We deliver reliable automation solutions tailored to the specific demands of each industry
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {industriesData.filter(item => !item.hidden).map((item, index) => (
                        <div
                            key={index}
                            className="group relative h-[400px] rounded-2xl overflow-hidden border border-cyan-400/30 hover:border-[#8ed3e3] transition-all duration-500 hover:shadow-[0_0_30px_rgba(142,211,227,0.15)] flex flex-col justify-between p-8"
                        >
                            {/* Background Image (Random for now as requested) */}
                            <div className="absolute inset-0 z-0">
                                <Image
                                    src={`https://picsum.photos/600/400?random=${index + 10}`}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60"
                                    unoptimized
                                />
                                {/* Gradient Overlay for readability */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#02101c] via-[#02101c]/80 to-[#02101c]/40" />
                            </div>

                            {/* Top Content: Icon + Title */}
                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-xl bg-[#8ed3e3] flex items-center justify-center text-[#02101c] mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    {item.icon}
                                </div>
                                <h3 className="text-2xl font-outfit font-bold text-white mb-4 group-hover:text-[#8ed3e3] transition-colors leading-snug">
                                    {item.title}
                                </h3>
                                <p className="text-gray-300 text-sm leading-relaxed mb-6 line-clamp-4">
                                    {item.description}
                                </p>
                            </div>

                            {/* Bottom Content: Button */}
                            <div className="relative z-10 mt-auto">
                                <button className="flex items-center gap-2 px-6 py-2 rounded-full border border-gray-500 text-gray-300 text-xs uppercase tracking-widest hover:border-[#8ed3e3] hover:text-[#8ed3e3] hover:bg-[#8ed3e3]/5 transition-all duration-300">
                                    know more
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustriesGrid;
