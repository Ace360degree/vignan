"use client";

import React from "react";

const FloatingButtons = () => {
    return (
        <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[9999] flex flex-col gap-4 items-end pointer-events-none">
            {/* Download Brochure Button */}
            <a
                href="/assets/docs/download.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto cursor-pointer flex items-center justify-center rounded-l-lg transition-all duration-300 hover:pr-2 hover:opacity-80 group shadow-lg"
                style={{
                    background: "linear-gradient(180deg, #2974B3 0%, #68ADCE 63%, #97D0DA 82%, #FFB07B 100%)",
                    writingMode: "vertical-rl",
                    textOrientation: "mixed",
                    width: "5px",
                    padding: "10px 12px",
                    textDecoration: "none"
                }}
            >
                <span className="text-white font-outfit text-[10px] md:text-[12px] font-bold tracking-[0.1em] uppercase rotate-180">
                    Download Brochure
                </span>
            </a>

            {/* Download Documents Button */}
            <a
                href="/Support/downloads"
                className="pointer-events-auto cursor-pointer flex items-center justify-center rounded-l-lg transition-all duration-300 hover:pr-2 hover:opacity-80 group shadow-lg border-2 border-white/30 bg-[#07172c]/80 backdrop-blur-sm"
                style={{
                    writingMode: "vertical-rl",
                    textOrientation: "mixed",
                    width: "5px",
                    padding: "10px 12px",
                    textDecoration: "none"
                }}
            >
                <span className="text-white font-outfit text-[10px] md:text-[12px] font-bold tracking-[0.1em] uppercase rotate-180">
                    Download Documents
                </span>
            </a>
            {/* Why Vignan Button */}
            <a
                href="/#why-vignan"
                className="pointer-events-auto cursor-pointer flex items-center justify-center rounded-l-lg transition-all duration-300 hover:pr-2 hover:opacity-80 group shadow-lg border-2 border-white/30 bg-[#07172c]/80 backdrop-blur-sm"
                style={{
                    writingMode: "vertical-rl",
                    textOrientation: "mixed",
                    width: "5px",
                    padding: "10px 12px",
                    textDecoration: "none"
                }}
            >
                <span className="text-white font-outfit text-[10px] md:text-[12px] font-bold tracking-[0.1em] uppercase rotate-180">
                    Why Vignan ?
                </span>
            </a>
        </div>
    );
};

export default FloatingButtons;
