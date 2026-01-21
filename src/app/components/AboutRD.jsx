"use client";

import React from "react";
import Image from "next/image";
import { FaMicrochip, FaWifi, FaCode, FaBolt } from "react-icons/fa"; // Importing relevant icons

const features = [
    {
        icon: <FaMicrochip />,
        text: "High-performance HMIs for injection & blow molding"
    },
    {
        icon: <FaWifi />,
        text: "IoT-enabled controllers for smart factory integration"
    },
    {
        icon: <FaMicrochip />,
        text: "Embedded electronics and driver cards"
    },
    {
        icon: <FaCode />,
        text: "Custom firmware and UI development"
    },
    {
        icon: <FaBolt />,
        text: "Energy-efficient automation systems"
    }
];

const AboutRD = () => {
    return (
        <section className="bg-[#02101c] py-32 px-6 font-outfit relative overflow-hidden">
            <div className="container fade-in-up max-w-screen-xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24 px-6 md:px-12">

                {/* === Left Side: Text Content === */}
                <div className="w-full md:w-1/2 text-left">
                    <p className="text-[#D7B264] text-xs font-bold tracking-widest uppercase mb-4">
                        Research & Development
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white leading-tight">
                        Engineering Tomorrow’s <br />
                        <span className="text-[#D7B264]">Automation Today</span>
                    </h2>

                    <p className="text-gray-300 text-sm md:text-base font-light mb-8 leading-relaxed">
                        Innovation powers Vignan’s growth. Our dedicated R&D team focuses on creating future-ready solutions that deliver measurable improvements in machine productivity and user experience.
                    </p>

                    {/* Features List */}
                    <div className="space-y-4">
                        {features.map((item, index) => (
                            <div key={index} className="flex items-center gap-4 p-5 rounded-xl border border-[#D7B264] bg-transparent hover:bg-white/10 transition-colors">
                                <div className="p-3 rounded-lg bg-[#D7B264]/20 text-[#D7B264]">
                                    {item.icon}
                                </div>
                                <span className="text-white text-base md:text-lg font-semibold">{item.text}</span>
                            </div>
                        ))}
                    </div>

                    <p className="text-gray-400 text-sm mt-8 leading-relaxed">
                        We invest nearly <span className="text-[#D7B264] font-bold">15% of our annual revenue</span> into R&D and collaborate with universities and technical institutions to nurture the next generation of automation engineers.
                    </p>
                </div>

                {/* === Right Side: Image with Badge === */}
                {/* Reusing AboutDetails layout style as requested */}
                <div className="relative w-full md:w-1/2 flex justify-center md:justify-end">

                    <div className="relative w-full max-w-[800px] aspect-[5/4] group cursor-pointer">
                        {/* Image Container with Overflow Hidden */}
                        <div className="absolute inset-0 rounded-3xl overflow-hidden opacity-50 transition-all duration-700 group-hover:opacity-100 group-hover:scale-[1.02]">
                            {/* Using business-people-meeting 1.png as placeholder since no specific R&D image was found in 'about' folder */}
                            <Image
                                src="/images/about/engineer.png"
                                alt="R&D Lab"
                                fill
                                className="object-cover"
                            />
                            {/* Overlay Gradient for Image */}
                            <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay"></div>
                        </div>

                        {/* Investment Badge - Overhanging */}
                        <div className="absolute -bottom-10 -left-5 bg-[#2974B3] text-white p-6 rounded-3xl shadow-xl text-center min-w-[160px] z-10">
                            <span className="block text-4xl font-bold">15%</span>
                            <span className="text-xs font-bold tracking-wider uppercase text-[#D7B264]">R&D Investment</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutRD;
