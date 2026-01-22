"use client";

import React from "react";
import { FaCrosshairs, FaHandshake, FaUserFriends, FaPuzzlePiece, FaLightbulb } from "react-icons/fa";

const values = [
    {
        icon: <FaCrosshairs size={32} />,
        title: "Precision",
        description: "Engineering with accuracy, consistency, and performance at the core."
    },
    {
        icon: <FaHandshake size={32} />,
        title: "Reliability",
        description: "Solutions designed to last — backed by decades of field experience."
    },
    {
        icon: <FaUserFriends size={32} />,
        title: "Customer First",
        description: "Understanding real-world challenges and offering tailored solutions."
    },
    {
        icon: <FaPuzzlePiece size={32} />,
        title: "Integrity",
        description: "Transparency, trust & accountability in every engagement."
    },
    {
        icon: <FaLightbulb size={32} />,
        title: "Continuous Innovation",
        description: "Constant improvement across hardware, software, and IoT-enabled automation."
    }
];

const AboutValues = () => {
    return (
        <section className="bg-[#09243d] py-24 px-6 font-outfit relative overflow-hidden border-t border-white/5">
            {/* Background Grid Pattern */}
            {/* <div className="absolute inset-0 z-0 opacity-10"
                style={{
                    backgroundImage: `linear-gradient(#1e5b8c 2px, transparent 2px), linear-gradient(90deg, #1e5b8c 2px, transparent 2px)`,
                    backgroundSize: '60px 60px'
                }}>
            </div> */}

            <div className="max-w-[1400px] fade-in-up mx-auto text-center relative z-10">
                <p className="text-[#D7B264] text-xs font-bold tracking-widest uppercase mb-4">
                    Our Values
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-white">
                    The Principles That Guides Us
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
                    {values.map((item, index) => (
                        <div key={index} className="flex flex-col items-center text-center group">
                            {/* Icon Container */}
                            <div className="w-20 h-20 rounded-2xl bg-[#0c2e4e] flex items-center justify-center text-white mb-6 border border-[#1e5b8c] group-hover:bg-[#1e5b8c] transition-colors duration-300 shadow-[0_0_20px_rgba(30,91,140,0.3)]">
                                {item.icon}
                            </div>

                            <h3 className="text-xl font-bold text-white mb-3">
                                {item.title}
                            </h3>

                            <p className="text-sm text-gray-400 font-light leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutValues;
