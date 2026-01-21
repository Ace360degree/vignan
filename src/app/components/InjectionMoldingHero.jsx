"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function InjectionMoldingHero() {
    return (
        <section className="relative overflow-hidden bg-[#0a1929] py-40 md:py-62">
            {/* Background image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/injection-molding/factory-bg.png"
                    alt="Factory Background"
                    fill
                    className="object-cover"
                />
            </div>

            <div className="max-w-[86rem] mx-auto px-6 relative z-20">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
                    {/* Left content */}
                    <div className="w-full lg:w-1/2 text-white">
                        <div className="inline-flex items-center px-4 py-2 rounded-full border border-yellow-400/30 bg-yellow-400/10 text-xs mb-6">
                            <span className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></span>
                            <span className="text-yellow-400 font-medium tracking-wide">INJECTION MOLDING SOLUTIONS</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                            Injection
                            <br />
                            <span className="text-sky-300">Moulding</span> Solutions
                        </h1>

                        <p className="text-base md:text-lg text-white/90 max-w-xl mb-4 leading-relaxed">
                            Smart, intuitive, and high-performance controllers engineered for modern injection molding machines.
                        </p>

                        <p className="text-sm text-white/70 max-w-xl mb-8 leading-relaxed">
                            Vignan offers a complete range of HMIs and controllers suitable for toggle, direct-locking, vertical, and multi-material injection molding machines across tonnage capacities up to 2000T.
                        </p>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                            <Link
                                href="/products/injection"
                                className="theme-btn"
                            >
                                VIEW CONTROLLER RANGE
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center px-6 py-3 border border-white/30 hover:border-white/50 hover:bg-white/5 rounded-full text-sm font-semibold transition-all"
                            >
                                REQUEST ASSISTANCE
                            </Link>
                        </div>
                    </div>
                    {/* Right image - HMI Controller */}
                    <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                        {/* <div className="relative w-full max-w-[500px]">
                            <Image
                                src="/images/injection-molding/hmi-controller.png"
                                alt="HMI Controller"
                                width={600}
                                height={500}
                                className="w-full h-auto"
                            />
                        </div> */}
                    </div>

                </div>
            </div>

            {/* Bottom decorative border */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-30"></div>
        </section>
    );
}