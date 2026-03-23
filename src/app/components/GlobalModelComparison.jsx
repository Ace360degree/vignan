"use client";

import React, { useRef } from "react";
import { FaCheck, FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const GlobalModelComparison = () => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        if (scrollRef.current) {
            const { current } = scrollRef;
            const scrollAmount = 300;
            if (direction === "left") {
                current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
            } else {
                current.scrollBy({ left: scrollAmount, behavior: "smooth" });
            }
        }
    };
    const products = [
        {
            name: "SG101",
            specs: {
                "Model Feature": "Popular Latest",
                "Screen Size": '10.1" TFT',
                "Machine Tonnage": "Upto 250T",
                "Machine Type": "Horizontal, Toggle/Direct Locking",
                "I/O Compatibility": "Upto 32 Inputs/48 Outputs",
                "Robot EuroMap67 Ready": "Yes",
                "Wi-Fi Ready": "Yes",
                "Machine Real-time Graphics": "Yes",
                "Year of Release": "2022"
            }
        },
        {
            name: "SG12",
            specs: {
                "Model Feature": "Flagship Premium",
                "Screen Size": '12.1" TFT',
                "Machine Tonnage": "Upto 1200T",
                "Machine Type": "Horizontal, Toggle/Direct Locking",
                "I/O Compatibility": "Upto 32 Inputs/48 Outputs",
                "Robot EuroMap67 Ready": "Yes",
                "Wi-Fi Ready": "Yes",
                "Machine Real-time Graphics": "Yes",
                "Year of Release": "2023"
            }
        },
        {
            name: "SS57",
            specs: {
                "Model Feature": "Best Seller",
                "Screen Size": '5.7" TFT',
                "Machine Tonnage": "Upto 200T",
                "Machine Type": "Horizontal/Vertical, Toggle/Direct Locking/Double Color/Insert/Rotary",
                "I/O Compatibility": "Upto 32 Inputs/48 Outputs",
                "Robot EuroMap67 Ready": "Yes",
                "Wi-Fi Ready": "-",
                "Machine Real-time Graphics": "-",
                "Year of Release": "2014"
            }
        },
        {
            name: "SV84",
            specs: {
                "Model Feature": "Most Advanced Controller",
                "Screen Size": '8.4" TFT',
                "Machine Tonnage": "Upto 1200T",
                "Machine Type": "Horizontal, Toggle/Direct Locking/Double Color/Two Platen/Compression Molding",
                "I/O Compatibility": "Upto 32 Inputs/64 Outputs",
                "Robot EuroMap67 Ready": "Yes",
                "Wi-Fi Ready": "-",
                "Machine Real-time Graphics": "Yes",
                "Year of Release": "2014"
            }
        },
        {
            name: "SV121",
            specs: {
                "Model Feature": "Touch Screen Controller",
                "Screen Size": '12.1" Touch TFT',
                "Machine Tonnage": "Upto 1200T",
                "Machine Type": "Horizontal, Toggle/Direct Locking/Double Color",
                "I/O Compatibility": "Upto 32 Inputs/64 Outputs",
                "Robot EuroMap67 Ready": "-",
                "Wi-Fi Ready": "-",
                "Machine Real-time Graphics": "Yes",
                "Year of Release": "2015"
            }
        },
        {
            name: "SUPER",
            specs: {
                "Model Feature": "Single Compact",
                "Screen Size": '5.7" TFT',
                "Machine Tonnage": "Upto 200T",
                "Machine Type": "Horizontal/Vertical, Toggle/Insert Molding",
                "I/O Compatibility": "Upto 24 Inputs/32 Outputs",
                "Robot EuroMap67 Ready": "-",
                "Wi-Fi Ready": "-",
                "Machine Real-time Graphics": "-",
                "Year of Release": "2016"
            }
        },
        {
            name: "SV7",
            specs: {
                "Model Feature": "Touch Compact",
                "Screen Size": '7" Touch TFT',
                "Machine Tonnage": "Upto 200T",
                "Machine Type": "Horizontal/Vertical, Toggle/Direct Locking/Compression Molding",
                "I/O Compatibility": "Upto 24 Inputs/40 Outputs",
                "Robot EuroMap67 Ready": "-",
                "Wi-Fi Ready": "-",
                "Machine Real-time Graphics": "-",
                "Year of Release": "2023"
            }
        },
        {
            name: "SA50",
            specs: {
                "Model Feature": "Economical Series",
                "Screen Size": '5" TFT',
                "Machine Tonnage": "Upto 150T",
                "Machine Type": "Horizontal/Vertical, Toggle/Direct Locking",
                "I/O Compatibility": "Upto 24 Inputs/40 Outputs",
                "Robot EuroMap67 Ready": "-",
                "Wi-Fi Ready": "-",
                "Machine Real-time Graphics": "-",
                "Year of Release": "2026"
            }
        },
        {
            name: "SSB",
            specs: {
                "Model Feature": "Ultra Mini",
                "Screen Size": '1" Character Display',
                "Machine Tonnage": "Upto 100T",
                "Machine Type": "Horizontal/Vertical, Toggle/Direct Locking",
                "I/O Compatibility": "Upto 16 Inputs/20 Outputs",
                "Robot EuroMap67 Ready": "-",
                "Wi-Fi Ready": "-",
                "Machine Real-time Graphics": "-",
                "Year of Release": "2018"
            }
        }
    ];

    const features = [
        "Model Feature",
        "Screen Size",
        "Machine Tonnage",
        "Machine Type",
        "I/O Compatibility",
        "Robot EuroMap67 Ready",
        "Wi-Fi Ready",
        "Machine Real-time Graphics",
        "Year of Release"
    ];

    const getSpecValue = (product, label) => {
        return product.specs[label] || "-";
    };

    return (
        <section className="relative bg-[#02101c] text-white py-24 px-6 md:px-12 overflow-hidden">
            <div className="relative max-w-[95rem] mx-auto z-10 w-full">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#F7C948] uppercase text-xs tracking-widest font-semibold mb-4">
                        Product Comparison
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7cc6ff] to-[#93d4e3]">Compare</span> All Models
                    </h2>

                    <p className="text-gray-300 max-w-2xl mx-auto">
                        A detailed breakdown of our injection molding solutions to help you choose the right fit.
                    </p>
                </div>

                {/* Comparison Grid */}
                <div className="relative flex flex-col md:flex-row gap-4 items-stretch justify-center w-full group/slider">

                    {/* Left Scroll Arrow */}
                    <button 
                        onClick={() => scroll("left")}
                        className="hidden md:flex absolute top-1/2 left-[15rem] z-20 -translate-y-1/2 w-12 h-12 items-center justify-center bg-[#0a1e30] border border-white/10 rounded-full text-white/50 hover:text-cyan-400 hover:bg-[#0f2a42] hover:border-cyan-500/30 transition-all opacity-0 group-hover/slider:opacity-100 shadow-xl"
                        aria-label="Scroll Left"
                    >
                        <FaChevronLeft />
                    </button>

                    {/* Right Scroll Arrow */}
                    <button 
                        onClick={() => scroll("right")}
                        className="hidden md:flex absolute top-1/2 -right-6 z-20 -translate-y-1/2 w-12 h-12 items-center justify-center bg-[#0a1e30] border border-white/10 rounded-full text-white/50 hover:text-cyan-400 hover:bg-[#0f2a42] hover:border-cyan-500/30 transition-all opacity-0 group-hover/slider:opacity-100 shadow-xl"
                        aria-label="Scroll Right"
                    >
                        <FaChevronRight />
                    </button>

                    {/* Feature Labels Pillar - Desktop Only */}
                    <div className="hidden md:flex flex-col gap-3 w-64 pt-[2px] flex-shrink-0">
                        {/* We add a spacer for the model name card */}
                        <div className="h-16 flex items-center px-6 rounded-xl bg-transparent border-transparent">
                            <span className="font-bold text-lg text-transparent">Model</span>
                        </div>
                        {features.map((feature, idx) => (
                            <div key={idx} className="h-16 flex items-center px-6 rounded-xl bg-[#0f2a42]/20 border border-white/5 shadow-sm">
                                <span className="text-white/80 font-medium text-sm">{feature}</span>
                            </div>
                        ))}
                    </div>

                    {/* Scrollable Container for Products */}
                    <div className="overflow-x-auto pb-6 w-full custom-scrollbar flex-1" ref={scrollRef}>
                        <div className="flex gap-4 w-max">
                            {products.map((product) => (
                                <div key={product.name} className="relative group flex-shrink-0 w-[240px] md:w-[260px]">
                                    <div className="flex flex-col h-full gap-3 p-[2px] rounded-2xl bg-gradient-to-b from-white/5 to-transparent transition-colors hover:from-cyan-500/20">
                                        <div className="flex flex-col h-full gap-3 p-4 rounded-[14px] bg-[#031525] backdrop-blur-xl hover:bg-[#042038] transition-colors">

                                            {/* Model Name Card */}
                                            <div className="h-14 flex items-center justify-center rounded-xl bg-[#0f2a42]/60 border border-white/5 shadow-inner">
                                                <span className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{product.name}</span>
                                            </div>

                                            {/* Feature Values */}
                                            {features.map((feature, fIdx) => {
                                                const val = getSpecValue(product, feature);
                                                const isYes = val === "Yes";
                                                const isNo = val === "-";
                                                return (
                                                    <div key={fIdx} className="flex flex-col gap-1">
                                                        <div className="md:hidden text-[10px] text-white/40 font-medium px-2 uppercase tracking-wider">
                                                            {feature}
                                                        </div>
                                                        <div className="h-auto min-h-[4rem] py-2 md:h-16 md:py-0 flex items-center justify-center rounded-xl bg-[#0f2a42]/30 border border-white/5 px-3">
                                                            {isYes ? (
                                                                <FaCheck className="text-cyan-400 text-lg drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]" />
                                                            ) : isNo ? (
                                                                <span className="text-white/20 text-lg font-bold">-</span>
                                                            ) : (
                                                                <span className="text-xs font-medium text-white/80 text-center leading-snug">{val}</span>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Minimal Custom Scrollbar CSS */}
            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    height: 8px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(15, 42, 66, 0.3);
                    border-radius: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(6, 182, 212, 0.4);
                    border-radius: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(6, 182, 212, 0.6);
                }
            `}</style>
        </section>
    );
};

export default GlobalModelComparison;
