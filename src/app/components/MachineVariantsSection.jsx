"use client";

import React from "react";
import Image from "next/image";

const variants = [
    {
        image: "/images/injection-molding/MachinePC.jpeg",
        title: "Machine Process Control",
        items: [
            "Standard Horizontal & Vertical IMM",
            "2-Platen IMM",
            "Rotary IMM",
        ],
        icon: "/images/injection-molding/1.png",
        iconHover: "/images/injection-molding/1-hover.png"
    },
    {
        image: "/images/injection-molding/Adv-config.jpeg",
        title: "Advanced Configurations",
        items: [
            "Double Color IMM",
            "Hybrid IMM",
            "Swivel Locking IMM",
        ],
        icon: "/images/injection-molding/2.png",
        iconHover: "/images/injection-molding/2-hover.png"
    },
    {
        image: "/images/injection-molding/SpecializedM.jpeg",
        title: "Specialized Machines",
        items: [
            "Vertical Insert IMM",
            "2 Station Slider IMM",
            "Rubber Moulding Machines",
        ],
        icon: "/images/injection-molding/3.png",
        iconHover: "/images/injection-molding/3-hover.png"
    },
];

export default function MachineVariantsSection() {
    return (
        <section className="relative bg-[#06192B] text-white py-20 px-4 md:px-10 overflow-hidden">

            {/* Glow Background */}
            <div className="absolute inset-0">
                <div className="absolute top-1/2 left-1/2 w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 bg-[#0a3a6e]/30 blur-[140px] rounded-full" />
            </div>

            <div className="relative max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#F7C948] text-xs tracking-widest mb-3 uppercase">
                        BUILT FOR DIVERSE MACHINE SETUPS
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Machine <span className="text-[#7cc6ff]">Variants</span> We Support
                    </h2>

                    <p className="text-gray-300 max-w-2xl mx-auto text-sm md:text-base">
                        We provide control and automation solutions across a wide range of injection moulding machine configurations.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {variants.map((variant, index) => (
                        <div
                            key={index}
                            className="group relative rounded-2xl overflow-hidden border-[3px] border-[#8ED3E3]/40 hover:border-[#4ab8d4] transition-all duration-500 hover:-translate-y-2 cursor-pointer"
                        >

                            {/* Image */}
                            <div className="relative h-[460px]">
                                <Image
                                    src={variant.image}
                                    alt={variant.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                                />

                                {/* Dark overlay */}
                                <div className="absolute inset-0 bg-[#06192B]/40" />
                            </div>

                            {/* Glass Content Box */}
                            <div className="absolute bottom-4 left-4 right-4 z-10 rounded-xl p-5 bg-[linear-gradient(180deg,_rgba(41,116,179,1)_0%,_rgba(29,105,173,0.55)_100%)] border border-[#4ab8d4]/30 shadow-[0_0_25px_rgba(74,184,212,0.15)] transition-all duration-500 group-hover:shadow-[0_0_35px_rgba(74,184,212,0.35)]">

                                {/* Icon */}
                                <div className="w-11 h-11 rounded-lg bg-[#8ED3E3]/90 flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#021f3f]">

                                    <div className="relative w-8 h-8 group-hover:scale-110 transition-transform duration-300">

                                        <Image
                                            src={variant.icon}
                                            alt=""
                                            fill
                                            className="object-contain transition-opacity duration-300 group-hover:opacity-0"
                                        />

                                        <Image
                                            src={variant.iconHover}
                                            alt=""
                                            fill
                                            className="object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                        />

                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className="text-white font-semibold text-lg mb-3 group-hover:text-[#8ed3e3] transition">
                                    {variant.title}
                                </h3>

                                {/* List */}
                                <ul className="space-y-1.5">
                                    {variant.items.map((item, i) => (
                                        <li key={i} className="flex gap-2 text-sm text-white/80 group-hover:text-white">
                                            <span className="text-[#4ab8d4]">↗</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                            </div>

                            {/* Border Glow */}
                            <div className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition duration-500 border border-[#4ab8d4]/60 shadow-[0_0_40px_rgba(74,184,212,0.3)]" />

                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}