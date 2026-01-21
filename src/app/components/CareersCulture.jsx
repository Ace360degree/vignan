"use client";

import React from "react";
import Image from "next/image";

const CareersCulture = () => {
    const pillars = [
        {
            title: "Collaboration in Every Motion",
            description:
                "Teams work cross-functionally—from hardware and firmware to R&D and customer support—to craft seamless automation solutions.",
            image: "/images/careers/culture1.png", // Placeholder for actual image
        },
        {
            title: "A Community That Inspires",
            description:
                "We are a close-knit organisation built on trust, mentorship, and shared success. Every employee contributes to India's industrial automation journey.",
            image: "/images/careers/culture2.png", // Placeholder for actual image
        },
        {
            title: "Nurturing Talent, Building Leaders",
            description:
                "From fresh engineers to experienced professionals, we equip every individual with the tools, exposure, and opportunities needed to thrive.",
            image: "/images/careers/culture3.png", // Placeholder for actual image
        },
    ];

    return (
        <section className="bg-[#02101c] text-white py-24 px-6 md:px-12 font-outfit relative overflow-hidden">
            {/* Grid Pattern Background */}
            <div className="absolute inset-0 pointer-events-none opacity-40"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, rgba(142, 211, 227, 0.2) 1.5px, transparent 1.5px),
                        linear-gradient(to bottom, rgba(142, 211, 227, 0.2) 1.5px, transparent 1.5px)
                    `,
                    backgroundSize: '80px 80px'
                }}>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-20">
                    <p className="text-[#D4AF37] uppercase text-[10px] md:text-xs font-bold tracking-[0.3em] mb-4">
                        VALUES
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Our <span className="text-[#8ed3e3]">Culture Pillars</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-base font-medium">
                        Learn More About What Is Shaping Our Working Culture
                    </p>
                </div>

                {/* Pillars Zigzag Layout */}
                <div className="space-y-32">
                    {pillars.map((pillar, index) => (
                        <div
                            key={index}
                            className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                } items-center gap-12 md:gap-24`}
                        >
                            {/* Image Container */}
                            <div className="w-full md:w-1/2 relative group">
                                <div className="relative w-full h-full aspect-[16/9] rounded-[2.5rem] overflow-hidden ">
                                    <Image
                                        src={pillar.image}
                                        alt={pillar.title}
                                        fill
                                        className="object-contain w-full h-full brightness-50 group-hover:brightness-100 transition-all duration-700"
                                    />
                                </div>
                            </div>

                            {/* Text Container */}
                            <div className="w-full md:w-5/12 text-left">
                                <h3 className="text-2xl md:text-3xl font-bold mb-6 relative inline-block">
                                    {pillar.title}
                                    {index === 1 && (
                                        <span className="absolute bottom-1 left-0 w-full h-0.5 bg-[#8ed3e3] opacity-30"></span>
                                    )}
                                </h3>
                                <p className="text-gray-300 text-base md:text-lg leading-relaxed font-light">
                                    {pillar.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CareersCulture;
