"use client";

import React from "react";
import { FaLightbulb, FaBrain, FaHandshake, FaChartLine } from "react-icons/fa";

const CareersWelcome = () => {
    const cards = [
        {
            icon: <FaLightbulb size={24} className="text-[#8ed3e3]" />,
            title: "Innovation Everyday",
            description:
                "Work with advanced motion control systems, HMIs, embedded platforms, IoT integrations, and industrial automation solutions shaping India's manufacturing future.",
        },
        {
            icon: <FaBrain size={24} className="text-[#8ed3e3]" />,
            title: "Continuous Upskilling & R&D Exposure",
            description:
                "Teams regularly collaborate on new prototypes, testing environments, and next-gen controllers—driving real engineering breakthroughs.",
        },
        {
            icon: <FaHandshake size={24} className="text-[#8ed3e3]" />,
            title: "Supportive, Collaborative Culture",
            description:
                "Engineers, technicians, leaders, and fresh graduates work as one team, sharing ideas openly and supporting each other's success.",
        },
        {
            icon: <FaChartLine size={24} className="text-[#8ed3e3]" />,
            title: "High Career Mobility",
            description:
                "Whether you grow into product development, application engineering, automation integration, or technical leadership—your path evolves with you.",
        },
    ];

    return (
        <section className="bg-[#02101c] text-white py-20 px-6 md:px-12 font-outfit">
            <div className="max-w-7xl mx-auto">
                {/* Welcome Section */}
                <div className="text-center mb-24">
                    <h2 className="text-3xl md:text-5xl font-bold mb-8">
                        Welcome to <span className="text-[#8ed3e3]">Vignan Electronics!</span>
                    </h2>
                    <p className="text-gray-300 max-w-4xl mx-auto text-xs md:text-sm leading-relaxed uppercase tracking-widest font-medium opacity-80">
                        We Are An Innovative Company Specialized In Cutting-Edge Motion Control And Automation Solutions. Our Vision Is To Simplify The Lives Of Businesses And Manufacturers For An Ever-Better Future. We Are Looking For Passionate, Driven, And Skilled Professionals To Join Our Team.
                    </p>
                </div>

                {/* Expert Perspectives Section */}
                <div className="text-center mb-16">
                    <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] mb-4">
                        EXPERT PERSPECTIVES
                    </p>
                    <h3 className="text-3xl md:text-4xl font-bold mb-6">
                        Explore Our <span className="text-[#8ed3e3] relative inline-block">
                            Knowledge Center
                            <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#8ed3e3] opacity-50"></span>
                        </span>
                    </h3>
                    <p className="text-gray-400 max-w-3xl mx-auto text-sm md:text-base">
                        Discover In-Depth Guides, Technical Discussions, Case Studies, And Thought Leadership Designed To Empower Your Engineering And Operations Teams.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {cards.map((card, index) => (
                        <div
                            key={index}
                            className="bg-[#0a1a2a]/40 border border-[#1e293b] rounded-2xl p-8 flex flex-col sm:flex-row items-start gap-6 hover:border-[#8ed3e3]/30 transition-all duration-300 group"
                        >
                            <div className="flex-shrink-0">
                                <div className="w-14 h-14 rounded-xl bg-[#004e89]/30 flex items-center justify-center border border-[#8ed3e3]/10 group-hover:bg-[#004e89]/50 transition-colors">
                                    {card.icon}
                                </div>
                            </div>
                            <div>
                                <h4 className="text-xl font-bold mb-3">{card.title}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed font-light">
                                    {card.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CareersWelcome;
