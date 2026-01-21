"use client";

import React from "react";
import Image from "next/image";
import { FaCheckSquare } from "react-icons/fa"; // Using react-icons for the checkmark

const AboutDetails = () => {
    return (
        <section className="relative w-full bg-[#021B3A] py-20 px-6 overflow-hidden font-outfit">
            <div className="container fade-in-up mx-auto flex flex-col lg:flex-row items-center gap-16">

                {/* === Left Side: Image === */}
                <div className="relative w-full lg:w-1/2 flex justify-center lg:justify-end">
                    {/* Glow effect behind the image */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-blue-500/20 blur-[100px] rounded-full pointer-events-none"></div>

                    <div className="relative w-full max-w-[600px] aspect-[5/4] group cursor-pointer">
                        {/* Image Container with Overflow Hidden */}
                        <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl opacity-50 transition-all duration-700 group-hover:opacity-100 group-hover:scale-[1.02]">
                            <Image
                                src="/images/about/whoweare.png"
                                alt="Business team meeting"
                                fill
                                className="object-cover"
                            />
                            {/* Overlay Gradient for Image */}
                            <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay"></div>
                        </div>

                        {/* Founded Badge - Overhanging */}
                        <div className="absolute -bottom-10 -right-5 bg-[#2974B3] text-white p-4 rounded-3xl shadow-xl text-center min-w-[120px] z-10">
                            <span className="block text-4xl font-bold">1991</span>
                            <span className="text-xs font-bold tracking-wider uppercase text-[#D7B264]">Founded</span>
                        </div>
                    </div>
                </div>

                {/* === Right Side: Content === */}
                <div className="relative w-full lg:w-1/2 text-left text-white">
                    <p className="text-[#D7B264] text-sm font-bold tracking-widest uppercase mb-4">
                        Who We Are
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                        A Trusted Partner for <br />
                        Motion Control & Industrial Automation
                    </h2>

                    <div className="space-y-6 text-gray-300 text-base md:text-lg font-light leading-relaxed">
                        <p>
                            Founded in 1991, Vignan Electronics (P) Ltd. has grown into a market leader in servo-based and hydraulic-based motion control systems.
                        </p>
                        <p>
                            Our technologies power thousands of machines across India and international markets — from plastics and hydraulics to packaging, CNC, and specialized industrial automation.
                        </p>
                        <p>
                            We combine engineering depth with real-world application expertise, helping clients achieve:
                        </p>

                        {/* List */}
                        <ul className="space-y-3 mt-4">
                            {[
                                "Precise and stable machine performance",
                                "Reduced operational costs",
                                "Maximum uptime and long-term reliability",
                                "Seamless modernization of legacy equipment"
                            ].map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <div className="mt-1 text-[#D7B264]">
                                        <FaCheckSquare size={16} />
                                    </div>
                                    <span className="text-sm md:text-base">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="pt-4">
                            <button className="theme-btn">
                                See Our Approach
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutDetails;
