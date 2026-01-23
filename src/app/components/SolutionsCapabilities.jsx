"use client";

import React from "react";
import Image from "next/image";
import {
    FaCogs,
    FaMicrochip,
    FaNetworkWired,
    FaLeaf,
    FaChartLine,
    FaLaptopCode
} from "react-icons/fa";

const capabilitiesData = [
    {
        title: "Industrial Automation for Plastics",
        description: "Smart control systems designed for injection and blow molding machines, ensuring precision, repeatability, and enhanced production efficiency across diverse plastics manufacturing environments.",
        icon: <FaCogs size={28} />
    },
    {
        title: "Embedded System Design",
        description: "End-to-end design of embedded controllers, electronic driver cards, and machine interfaces engineered for stability, speed, and long-term reliability in industrial applications.",
        icon: <FaMicrochip size={28} />
    },
    {
        title: "Smart Factory & IoT Integration",
        description: "IoT-enabled controllers with data connectivity, live dashboards, real-time monitoring, and remote diagnostics—helping manufacturers transition to Industry 4.0 automation with ease.",
        icon: <FaNetworkWired size={28} />
    },
    {
        title: "Energy Monitoring & Optimization",
        description: "Solutions that analyze machine performance, optimize cycle times, and reduce energy consumption—empowering factories to operate more sustainably and cost-effectively.",
        icon: <FaLeaf size={28} />
    },
    {
        title: "Data Logging & Remote Diagnostics",
        description: "Advanced data-capture and remote-support capabilities that allow operators and OEMs to track machine behaviour, troubleshoot issues, and improve decision-making with actionable insights.",
        icon: <FaChartLine size={28} />
    },
    {
        title: "Firmware Upgrades & Custom UI",
        description: "Customizable HMI screens, firmware enhancements, and machine-specific interface designs tailored to OEM requirements, enabling a seamless and intuitive operator experience.",
        icon: <FaLaptopCode size={28} />
    }
];

const SolutionsCapabilities = () => {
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
                        OUR CAPABILITIES INCLUDE
                    </p>
                    <h2 className="text-4xl md:text-5xl font-outfit font-semibold text-white mb-6 leading-tight">
                        Comprehensive Automation Expertise
                    </h2>
                    <p className="text-gray-400 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
                        We deliver reliable automation solutions tailored to the specific demands of each industry
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {capabilitiesData.map((item, index) => (
                        <div
                            key={index}
                            className="group relative h-[400px] rounded-2xl overflow-hidden border-[3px] border-cyan-400/30 hover:border-[#8ed3e3] transition-all duration-500 hover:shadow-[0_0_30px_rgba(142,211,227,0.15)] flex flex-col justify-between p-8"
                        >
                            {/* Background Image (Random as requested) */}
                            <div className="absolute inset-0 z-0">
                                <Image
                                    src={`https://picsum.photos/600/400?random=${index + 20}`}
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

                            {/* Bottom Content: Button removed as it's not in the reference image provided, but I can add it if "exact same style" implies buttons too. The reference image DOES NOT have buttons. IndustriesGrid DOES. I will REMOVE buttons to match the Reference Image content better while keeping the style. */}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SolutionsCapabilities;
