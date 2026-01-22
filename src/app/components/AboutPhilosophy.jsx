"use client";

import React from "react";
import { FaUsers, FaCogs, FaCubes, FaLeaf } from "react-icons/fa";

const cards = [
    {
        icon: <FaUsers size={40} />,
        title: "User-centric interfaces",
        description: "Design for ease of operation & intuitive control",
    },
    {
        icon: <FaCogs size={40} />,
        title: "Robust Hardware",
        description: "Industry-tested components that perform in demanding conditions",
    },
    {
        icon: <FaCubes size={40} />,
        title: "Modular System",
        description: "Scalable control systems adaptable to multiple machine types",
    },
    {
        icon: <FaLeaf size={40} />,
        title: "Sustainable Engineering",
        description: "Solutions that reduce waste and energy consumption",
    },
];

const AboutPhilosophy = () => {
    return (
        <section className="bg-gradient-to-b from-[#05192c] to-[#08233c] text-white py-24 px-6 md:px-12 relative overflow-hidden">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 z-0 opacity-10"
                style={{
                    backgroundImage: `linear-gradient(#1e5b8c 2px, transparent 2px), linear-gradient(90deg, #1e5b8c 2px, transparent 2px)`,
                    backgroundSize: '60px 60px'
                }}>
            </div>

            <div className="max-w-7xl fade-in-up mx-auto text-center relative z-10">
                <p className="text-[#D7B264] uppercase text-xs font-bold tracking-widest mb-4">
                    Philosophy We Believe
                </p>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Many Solutions, <span className="text-[#D7B264]">One Vision</span>: Reliable Automation for All
                </h2>
                <p className="text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed">
                    At Vignan, we believe innovation should be practical, accessible, and engineered for long-term success.
                    This philosophy has made Vignan a preferred choice for machine builders who seek performance without complexity.
                </p>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cards.map((card, index) => {
                        const isYellow = index % 2 !== 0; // Alternating pattern

                        // Define styles based on card type
                        const styles = isYellow ? {
                            // Yellow Card
                            borderGradient: "bg-gradient-to-b from-[#7c570cff] to-[#bb8019ff]", // Dark Top -> Light Bottom
                            hoverBorder: "group-hover:from-[#ea9f1e] group-hover:to-[#ea9f1e]",
                            cardGradient: "bg-gradient-to-b from-[#D7B264] to-[#5c4008]", // Light Top -> Dark Bottom
                            iconBg: "bg-[#5c4008]/40",
                            iconHover: "group-hover:bg-[#ea9f1e]/80"
                        } : {
                            // Blue Card
                            borderGradient: "bg-gradient-to-b from-[#0c2e4e] to-[#73a4afff]", // Dark Top -> Light Bottom
                            hoverBorder: "group-hover:from-[#93d4e3] group-hover:to-[#93d4e3]",
                            cardGradient: "bg-gradient-to-b from-[#68ADCE] to-[#0c2e4e]", // Light Top -> Dark Bottom
                            iconBg: "bg-[#0c2e4e]/40",
                            iconHover: "group-hover:bg-[#93d4e3]/80"
                        };

                        return (
                            <div key={index} className="group relative h-[280px] rounded-2xl transition-all duration-300 hover:-translate-y-2">
                                {/* Ring/Border Container */}
                                <div className={`absolute inset-0 rounded-2xl p-[3px] transition-all duration-300 ${styles.borderGradient} ${styles.hoverBorder}`}>
                                    {/* Card Content Container */}
                                    <div className={`relative h-full w-full rounded-[14px] p-8 flex flex-col justify-end text-left items-start overflow-hidden ${styles.cardGradient}`}>
                                        {/* Icon */}
                                        <div className={`mb-4 text-white p-3 rounded-xl backdrop-blur-sm transition-colors duration-300 ${styles.iconBg} ${styles.iconHover}`}>
                                            {card.icon}
                                        </div>

                                        {/* Text */}
                                        <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                                        <p className="text-sm font-light text-white/90 leading-relaxed">
                                            {card.description}
                                        </p>

                                        {/* Subtle Glow Effect inside card */}
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default AboutPhilosophy;
