"use client";

import React from "react";
import {
    FaBullseye,
    FaAward,
    FaWifi,
    FaCogs,
    FaDesktop,
    FaClock,
} from "react-icons/fa";

const cards = [
    {
        icon: <FaBullseye size={36} />,
        title: "Precision Control",
        description: "Advanced algorithms ensure high repeatability and stable injection cycles.",
    },
    {
        icon: <FaAward size={36} />,
        title: "Market Proven",
        description: "Trusted by 50+ OEMs and thousands of installations worldwide.",
    },
    {
        icon: <FaWifi size={36} />,
        title: "IoT Enabled",
        description: "Wi-Fi and Ethernet connectivity for remote monitoring and diagnostics.",
    },
    {
        icon: <FaCogs size={36} />,
        title: "All Machine Adaptable",
        description: "Toggle, direct-locking, vertical injection, and customized machines.",
    },
    {
        icon: <FaDesktop size={36} />,
        title: "User-Friendly Interface",
        description: "Graphical HMIs designed for operators and technicians.",
    },
    {
        icon: <FaClock size={36} />,
        title: "Long-term Reliability",
        description: "Rugged hardware built for continuous industrial operations.",
    },
];

const VisionCards = () => {
    return (
        <section className="bg-[#02101c] text-white py-24 px-6 md:px-12 relative overflow-hidden">


            <div className="relative max-w-7xl mx-auto text-center z-10">
                {/* Heading */}
                <p className="text-[#F7C948] uppercase text-xs font-semibold tracking-widest mb-4">
                    Why Choose Us
                </p>

                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Why <span className="text-[#8ed3e3]">Vignan</span> Controllers
                </h2>

                <p className="text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed">
                    Industry-leading solutions designed for performance, reliability, and ease of use.
                </p>

                {/* Cards Grid — 6 cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cards.map((card, index) => (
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
                                        {card.icon}
                                    </div>

                                    {/* Text */}
                                    <h3 className="text-xl font-bold mb-2">
                                        {card.title}
                                    </h3>
                                    <p className="text-sm text-white/90 leading-relaxed">
                                        {card.description}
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

export default VisionCards;
