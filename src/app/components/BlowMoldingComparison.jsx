"use client";

import React, { useRef } from "react";
import { FaCheck, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const BlowMoldingComparison = () => {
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
            name: "FLEXEM Single Station",
            specs: {
                "Model Feature": "Touch Screen",
                "Screen Size": '7" Touch TFT',
                "Suitable for Machines": "1- Station HDPE Blow",
                "I/O Compatibility": "Upto 24 Inputs/32 Outputs",
                "Proportional Valve compatibility": "Yes",
                "Machine Real-time Graphics": "Yes",
                "Year of Release": "2020"
            }
        },
        {
            name: "FLEXEM Double Station",
            specs: {
                "Model Feature": "Touch Screen",
                "Screen Size": '7" Touch TFT',
                "Suitable for Machines": "2- Station HDPE Blow",
                "I/O Compatibility": "Upto 32 Inputs/48 Outputs",
                "Proportional Valve compatibility": "Yes",
                "Machine Real-time Graphics": "Yes",
                "Year of Release": "2020"
            }
        },
        {
            name: "SSB-Blow",
            specs: {
                "Model Feature": "Ultra Mini Keypad",
                "Screen Size": '1" Character Display',
                "Suitable for Machines": "1- Station HDPE Blow",
                "I/O Compatibility": "Upto 16 Inputs/20 Outputs",
                "Proportional Valve compatibility": "-",
                "Machine Real-time Graphics": "-",
                "Year of Release": "2018"
            }
        }
    ];

    const features = [
        "Model Feature",
        "Screen Size",
        "Suitable for Machines",
        "I/O Compatibility",
        "Proportional Valve compatibility",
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
                    <p className="text-[#8ed3e3] uppercase text-xs tracking-widest font-semibold mb-4">
                        Blow Molding Solutions
                    </p>

                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8ed3e3] to-[#93d4e3]">Compare</span> All Models
                    </h2>

                    <p className="text-gray-300 max-w-2xl mx-auto">
                        A detailed side-by-side comparison of our specialized blow molding control systems.
                    </p>
                </div>

                {/* Comparison Grid */}
                <div className="relative flex flex-col md:flex-row gap-4 items-stretch justify-center w-full group/slider">

                    {/* Left Scroll Arrow */}
                    <button 
                        onClick={() => scroll("left")}
                        className="hidden md:flex absolute top-1/2 left-[15rem] z-20 -translate-y-1/2 w-12 h-12 items-center justify-center bg-[#0a1e30] border border-white/10 rounded-full text-white/50 hover:text-[#8ed3e3] hover:bg-[#0f2a42] hover:border-[#8ed3e3]/30 transition-all opacity-0 group-hover/slider:opacity-100 shadow-xl"
                        aria-label="Scroll Left"
                    >
                        <FaChevronLeft />
                    </button>

                    {/* Right Scroll Arrow */}
                    <button 
                        onClick={() => scroll("right")}
                        className="hidden md:flex absolute top-1/2 -right-6 z-20 -translate-y-1/2 w-12 h-12 items-center justify-center bg-[#0a1e30] border border-white/10 rounded-full text-white/50 hover:text-[#8ed3e3] hover:bg-[#0f2a42] hover:border-[#8ed3e3]/30 transition-all opacity-0 group-hover/slider:opacity-100 shadow-xl"
                        aria-label="Scroll Right"
                    >
                        <FaChevronRight />
                    </button>

                    {/* Feature Labels Pillar - Desktop Only */}
                    <div className="hidden md:flex flex-col gap-3 w-64 pt-[2px] flex-shrink-0">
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
                                    <div className="flex flex-col h-full gap-3 p-[2px] rounded-2xl bg-gradient-to-b from-white/5 to-transparent transition-colors hover:from-[#8ed3e3]/20">
                                        <div className="flex flex-col h-full gap-3 p-4 rounded-[14px] bg-[#031525] backdrop-blur-xl hover:bg-[#042038] transition-colors">

                                            {/* Model Name Card */}
                                            <div className="h-14 flex items-center justify-center rounded-xl bg-[#0f2a42]/60 border border-white/5 shadow-inner">
                                                <span className="text-md font-bold text-center px-2 text-white group-hover:text-[#8ed3e3] transition-colors">{product.name}</span>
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
                                                                <FaCheck className="text-[#8ed3e3] text-lg drop-shadow-[0_0_8px_rgba(142,211,227,0.5)]" />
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
            
            <style jsx>{`
                .custom-scrollbar::-webkit-scrollbar {
                    height: 8px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(15, 42, 66, 0.3);
                    border-radius: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(142, 211, 227, 0.4);
                    border-radius: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(142, 211, 227, 0.6);
                }
            `}</style>
        </section>
    );
};

export default BlowMoldingComparison;
