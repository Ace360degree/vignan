"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const brands = [
    { name: "ENGEL", file: "engel.png" },
    { name: "JSW", file: "jsw.png" },
    { name: "ARBURG", file: "arburg.png" },
    { name: "NEGRI BOSSI", file: "negribossi.png" },
    { name: "TOSHIBA", file: "toshiba.png" },
    { name: "Sumitomo", file: "sumitomo.png" },
    { name: "BOYE", file: "boye.png" },
    { name: "Cincinnati", file: "cincinnati.png" },
    { name: "WMG", file: "wmg.png" },
    { name: "electronica", file: "electronica.png" },
    { name: "NIGATA", file: "nigata.png" },
    { name: "REMO", file: "remo.png" },
    // { name: "HMT", file: "hmt.png" },
    { name: "NISSEI", file: "nissei.png" },
    { name: "PASL", file: "PASL.jpeg" },
    { name: "FERROMATIC", file: "Ferromatic.jpeg" },
    { name: "TEDRICK", file: "Tedrick.jpeg" },
    { name: "RANASONS", file: "Ranasons.jpeg" },
    { name: "JAGMOHAN", file: "Jagmohan.jpeg" },
    { name: "CMP", file: "CMP.jpeg" },
    { name: "LTDEMAG", file: "LTDemag.jpeg" }

];

const SupportedBrands = () => {
    return (
        <section className="relative overflow-hidden bg-[#02101c] py-24 px-6 border-y border-white/5">
            {/* Background Gradients */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-blue-500/10 to-transparent blur-[120px]" />
            </div>

            <div className="max-w-[80rem] mx-auto relative z-10">
                <div className="text-center mb-16">
                    <p className="text-[#D8B265] text-[11px] font-bold tracking-[0.25em] uppercase mb-4">
                        COMPATIBILITY
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-outfit">
                        Supported <span className="text-[#8ed3e3]">Machine</span> Brands
                    </h2>
                    <p className="text-gray-400 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
                        We retrofit machines across leading OEM brands. Our solutions adapt seamlessly to most hydraulic and
                        servo-hydraulic injection moulding machines, regardless of age or control type.
                    </p>
                </div>

                {/* Brand Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-16">
                    {brands.map((brand, index) => (
                        <div
                            key={brand.name}
                            className="bg-white rounded-[2rem] p-6 h-28 flex items-center justify-center shadow-lg hover:shadow-cyan-500/10 transition-all duration-300 group overflow-hidden"
                        >
                            <Image
                                src={`/images/product-main/brands/${brand.file}`}
                                alt={`${brand.name} logo`}
                                width={160}
                                height={60}
                                className="w-full h-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                            />
                        </div>
                    ))}
                </div>

                {/* Bottom CTA Pill */}
                <div className="flex justify-center">
                    <Link
                        href="/Contact"
                        className="theme-btn flex items-center gap-3 pr-8 pl-2 py-2 hover:scale-105 transition-all duration-300 group"
                    >
                        <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                            <span className="w-2.5 h-2.5 rounded-full bg-white group-hover:bg-blue-200 transition-colors" />
                        </div>
                        <span className="text-[10px] md:text-xs font-bold tracking-wider">
                            DON'T SEE YOUR MACHINE? CONTACT US FOR A CUSTOM EVALUATION
                        </span>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default SupportedBrands;
