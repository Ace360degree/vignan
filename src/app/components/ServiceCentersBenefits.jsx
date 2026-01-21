"use client";

import React from 'react';
import { FaUserCog, FaCloudDownloadAlt, FaMicrochip, FaUserCheck, FaSyncAlt, FaTools } from 'react-icons/fa';

const ServiceCentersBenefits = () => {
    const benefits = [
        {
            title: "Service Engineers",
            description: "On-field technical support and precision machine diagnostics by experts.",
            icon: <FaUserCog />
        },
        {
            title: "Firmware Updates",
            description: "Access to latest system updates and controller optimizations.",
            icon: <FaCloudDownloadAlt />
        },
        {
            title: "Wiring Instruction",
            description: "Detailed wiring sets and guidance for seamless system integration.",
            icon: <FaMicrochip />
        },
        {
            title: "Machine Commissioning Support",
            description: "Expert assistance during initial setup and machine start-up.",
            icon: <FaUserCheck />
        },
        {
            title: "Legacy Controller Replacement",
            description: "Modernizing older machines with new-generation Vignan controllers.",
            icon: <FaSyncAlt />
        },
        {
            title: "Troubleshooting for HMI / CNC / Packaging",
            description: "Specialized support for diverse automation categories and complex issues.",
            icon: <FaTools />
        }
    ];

    return (
        <section className="bg-[#02101c] py-24 px-6 md:px-12 font-outfit relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] mb-4">
                        OUR SERVICES
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
                        What Our Service <span className="text-[#8ed3e3]">Centers Provide</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto font-medium leading-relaxed mb-16">
                        Learn more about what our Service Centers can do for you.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {benefits.map((benefit, idx) => (
                        <div
                            key={idx}
                            className="bg-[#0a1a2a]/40 backdrop-blur-sm border border-blue-900/20 rounded-2xl p-8 hover:border-[#8ed3e3]/30 transition-all duration-300 group h-full"
                        >
                            <div className="flex gap-6">
                                <div className="w-12 h-12 rounded-lg bg-blue-900/20 border border-blue-800/30 flex items-center justify-center text-blue-300 text-xl shrink-0 group-hover:bg-[#8ed3e3]/10 group-hover:border-[#8ed3e3]/20 group-hover:text-[#8ed3e3] transition-all">
                                    {benefit.icon}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#8ed3e3] transition-colors leading-tight">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm leading-relaxed font-medium">
                                        {benefit.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceCentersBenefits;
