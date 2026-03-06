"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const AboutHero = () => {
    return (
        <div className="relative w-full bg-[#021f40] min-h-screen text-white overflow-hidden flex items-center">

            {/* ── Background Image ── */}
            <Image
                src="/images/about/bg.png"
                alt=""
                fill
                className="object-cover object-center"
                priority
            />

            {/* ── Main Content ── */}
            <div className="relative  z-10 w-full max-w-[86rem] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-20 pt-28 pb-16">

                {/* LEFT: Text Content */}
                <div className="w-full ml-15 md:w-[40%] flex flex-col items-start text-left">

                    {/* Pill Label */}
                    <div className="inline-block border border-[#d7b264] rounded-full px-5 py-2 mb-8">
                        <span className="text-xs tracking-[0.25em] font-semibold uppercase text-white">
                            About Us
                        </span>
                    </div>

                    {/* Main Title */}
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold font-outfit uppercase leading-none mb-5 tracking-tight">
                        <span className="whitespace-nowrap">
                            <span className="text-white">About </span>
                            <span className="text-[#3b82f6]">Vignan</span>
                        </span>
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
                <div className="w-full ml-20 md:w-[60%] flex justify-center md:justify-end items-center relative">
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


        </div>
    );
};

export default AboutHero;
