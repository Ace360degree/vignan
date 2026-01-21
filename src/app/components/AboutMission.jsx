"use client";

import React from "react";
import Image from "next/image";

const AboutMission = () => {
    return (
        <section className="bg-[#02101c] py-32 px-6 font-outfit relative overflow-hidden">
            <div className="container fade-in-up mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24 align-middle">

                {/* === Left Side: Image with Glow === */}
                <div className="relative w-full md:w-1/2 flex justify-center md:justify-end group cursor-pointer">
                    {/* Image Container with Glow */}
                    <div className="relative rounded-3xl overflow-hidden bg-[#02101c] opacity-50 transition-all duration-700 group-hover:opacity-100 group-hover:scale-[1.02]">
                        <Image
                            src="/images/about/business-people-meeting 2.png"
                            alt="Mission - Business people meeting"
                            width={600}
                            height={400}
                            className="object-cover relative z-10"
                        />
                        {/* Inner Overlay for "Holographic" feel */}
                        <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay z-20"></div>
                    </div>
                </div>

                {/* === Right Side: Text Content === */}
                <div className="w-full md:w-1/2 text-left">
                    <p className="text-[#D7B264] text-xs font-bold tracking-widest uppercase mb-4">
                        Our Mission
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold leading-tight text-white">
                        To deliver advanced, reliable, and cost-efficient motion control solutions that empower industries to achieve operational excellence.
                    </h2>
                </div>

            </div>
        </section>
    );
};

export default AboutMission;
