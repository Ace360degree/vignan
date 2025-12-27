"use client";

import React from "react";
import {
    FaUsers,
    FaCogs,
    FaCubes,
    FaLeaf,
    FaSlidersH,
    FaShieldAlt,
} from "react-icons/fa";

const cards = [
    {
        icon: <FaUsers size={36} />,
        title: "User-centric Interfaces",
        description: "Designed for ease of operation with intuitive control layouts.",
    },
    {
        icon: <FaCogs size={36} />,
        title: "Robust Hardware",
        description: "Industry-tested components built to perform in demanding conditions.",
    },
    {
        icon: <FaCubes size={36} />,
        title: "Modular System",
        description: "Scalable control systems adaptable to multiple machine types.",
    },
    {
        icon: <FaLeaf size={36} />,
        title: "Sustainable Engineering",
        description: "Solutions that reduce waste and optimize energy consumption.",
    },
    {
        icon: <FaSlidersH size={36} />,
        title: "Flexible Configuration",
        description: "Easily configurable systems tailored to diverse applications.",
    },
    {
        icon: <FaShieldAlt size={36} />,
        title: "Long-term Reliability",
        description: "Built for continuous operation in industrial environments.",
    },
];

const VisionCards = () => {
    return (
        <section className="bg-[#02101c] text-white py-24 px-6 md:px-12 relative overflow-hidden">


            <div className="relative max-w-7xl mx-auto text-center z-10">
                {/* Heading */}
                <p className="text-[#F7C948] uppercase text-xs font-semibold tracking-widest mb-4">
                    Philosophy We Believe
                </p>

                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Many Solutions, <span className="text-[#7cc6ff]">One Vision</span>: Reliable Automation for All
                </h2>

                <p className="text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed">
                    At Vignan, we believe innovation should be practical, accessible, and engineered
                    for long-term success. This philosophy drives every solution we design.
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
