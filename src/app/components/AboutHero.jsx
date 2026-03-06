"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const AboutHero = () => {
    return (
        <div className="relative w-full min-h-screen bg-gradient-to-b from-[#07172c] to-[#09253d] text-white overflow-hidden flex items-center">

            {/* ── Background Accent Image ── */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="relative w-full h-full">
                    <Image
                        src="/images/about/bg-accent.png"
                        alt=""
                        fill
                        className="object-cover object-center opacity-40"
                        priority
                    />
                </div>
            </div>

            {/* ── Gradient Image (on top of accent) ── */}
            <div className="absolute inset-0 z-[1] pointer-events-none">
                <div className="relative w-full h-full">
                    <Image
                        src="/images/about/Gradient.png"
                        alt=""
                        fill
                        className="object-cover opacity-80 object-center"
                        priority
                    />
                </div>
            </div>

            {/* ── Dark Gradient Overlay ── */}
            {/* <div className="absolute inset-0 z-[2] bg-gradient-to-r from-[#07172c]/20 via-[#07172c]/20 to-transparent" /> */}

            {/* ── Main Content ── */}
            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-10 pt-28 pb-16">

                {/* LEFT: Text Content */}
                <div className="w-full md:w-[40%] flex flex-col items-start text-left">

                    {/* Pill Label */}
                    <div className="inline-block border border-[#d7b264] rounded-full px-5 py-2 mb-8">
                        <span className="text-xs tracking-[0.25em] font-semibold uppercase text-white">
                            About Us
                        </span>
                    </div>

                    {/* Main Title */}
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold font-outfit uppercase leading-none mb-5 tracking-tight">
                        <span className="text-white">About </span>
                        <span className="text-[#3b82f6]">Vignan</span>
                        <br />
                        <span className="text-[#D7B264]">Electronics</span>
                    </h1>

                    {/* Subtitle */}
                    <h2 className="text-base md:text-xl lg:text-2xl text-[#D7B264] font-bold tracking-widest mb-7 uppercase leading-snug">
                        Precision. Reliability. Innovation
                        <br />For Modern Manufacturing.
                    </h2>

                    {/* Description */}
                    <p className="text-gray-300 mb-4 leading-relaxed text-sm md:text-base max-w-lg">
                        For over three decades, Vignan Electronics has helped
                        machine builders, OEMs, and manufacturers transform
                        their operations with advanced motion control, HMIs,
                        automation electronics, and custom-engineered
                        solutions.
                    </p>
                    <p className="text-gray-300 mb-9 leading-relaxed text-sm md:text-base max-w-lg">
                        Our mission is simple — engineer smarter machines and empower
                        industries to achieve exceptional performance.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-row gap-4 flex-wrap">
                        <Link href="/Solutions" className="theme-btn tracking-widest text-xs px-7 py-3 inline-block">
                            Explore Solutions
                        </Link>
                        <Link
                            href="/about#details"
                            className="px-7 py-3 text-xs tracking-widest uppercase border border-white/60 rounded-full hover:bg-white hover:text-black transition font-bold text-white"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>

                {/* RIGHT: Hero Product Image */}
                <div className="w-full md:w-[60%] flex justify-center md:justify-end items-center relative">
                    <div className="relative w-full max-w-[860px] h-[520px] md:h-[820px]">
                        <Image
                            src="/images/about/hero-right.png"
                            alt="Vignan Electronics Products"
                            fill
                            className="object-contain object-right drop-shadow-[0_0_40px_rgba(56,189,248,0.15)]"
                            priority
                        />
                    </div>
                </div>

            </div>

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#09253d] to-transparent z-[2] pointer-events-none" />
        </div>
    );
};

export default AboutHero;
