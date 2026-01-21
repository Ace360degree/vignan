"use client";

import React from "react";
import Image from "next/image";

const AboutHero = () => {
    return (
        <div className="relative  w-full h-auto min-h-screen bg-gradient-to-b from-[#07172c] to-[#09253d] text-white pt-32 pb-32 px-6 overflow-hidden flex flex-col items-center justify-end">
            {/* Background Pattern and Image */}
            <div className="absolute fade-in-up inset-0 z-0 overflow-hidden">
                {/* Background Image - Centered and behind text */}
                <div className="hidden md:flex absolute w-full h-full inset-0 items-center justify-center ">
                    <div className="relative w-full h-full max-w-[1200px] scale-110 lg:scale-115">
                        <Image
                            src="/images/about/hero.png"
                            alt="Vignan Electronics Mobile Hero"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#07172c]/20 to-[#07172c] z-[1]"></div>
            </div>

            <div className="container fade-in-up mx-auto mt-20 md:mt-40 lg:mt-64 mb-10 flex flex-col items-center text-center relative z-10">
                {/* Pill Label */}
                <div className="inline-block border border-white/20 bg-white/5 backdrop-blur-sm rounded-full px-8 py-2 mb-6 mt-10">
                    <span className="text-xs md:text-sm tracking-[0.2em] font-medium uppercase text-white">
                        About Us
                    </span>
                </div>

                {/* Main Title */}
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 font-outfit uppercase drop-shadow-[0_8px_30px_rgba(0,0,0,0.8)] filter">
                    About <span className="text-[#3b82f6]">Vignan</span> <span className="text-[#D7B264]">Electronics</span>
                </h1>

                {/* Subtitle */}
                <h2 className="text-sm md:text-lg lg:text-xl text-[#D7B264] font-medium tracking-widest mb-8 uppercase max-w-4xl">
                    Precision. Reliability. Innovation for Modern Manufacturing.
                </h2>

                {/* Description */}
                <p className="max-w-3xl text-gray-300 mb-10 leading-relaxed text-sm md:text-base font-light">
                    For over three decades, Vignan Electronics has helped machine builders, OEMs, and manufacturers transform their operations with advanced motion control, HMIs, automation electronics, and custom-engineered solutions.
                    <br /><br className="hidden md:block" />
                    Our mission is simple — engineer smarter machines and empower industries to achieve exceptional performance.
                </p>

                {/* Buttons */}
                <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
                    <button className="theme-btn tracking-widest text-xs md:text-sm px-8 py-3 w-full md:w-auto">
                        Explore Solutions
                    </button>
                    <button className="px-8 py-3 text-xs md:text-sm tracking-widest uppercase border border-white rounded-full hover:bg-white hover:text-black transition w-full md:w-auto">
                        Learn More
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AboutHero;
