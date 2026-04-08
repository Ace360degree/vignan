"use client";

import React, { useState, useEffect } from "react";

const ProductNavigation = () => {
    const [activeSection, setActiveSection] = useState("");

    const navItems = [
        { id: "key-features", label: "Key Features" },
        { id: "specifications", label: "Specifications" },
        { id: "unboxing", label: "What's in the Box" },
        { id: "technical-documents", label: "Technical Documents" },
        { id: "product-comparison", label: "Product Comparison" },
        { id: "application", label: "Application" },
        { id: "in-action", label: "In action" },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const navHeight = 80; // approximate height of the sticky nav
            const scrollPosition = window.scrollY + navHeight + 20;

            let currentActive = "";

            for (const item of navItems) {
                const element = document.getElementById(item.id);
                if (element) {
                    const offsetTop = element.offsetTop;
                    // For the last element or elements close to bottom
                    if (scrollPosition >= offsetTop) {
                        currentActive = item.id;
                    }
                }
            }

            if (currentActive) {
                setActiveSection(currentActive);
            }
        };

        window.addEventListener("scroll", handleScroll);
        // Initial check after a short delay to ensure DOM is fully rendered
        setTimeout(handleScroll, 100);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const navHeight = 80;
            const y = element.getBoundingClientRect().top + window.scrollY - navHeight;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    return (
        <div className="sticky top-[80px] z-40 bg-[#06192b] backdrop-blur-md py-8 border-b border-white/5 shadow-lg w-full overflow-x-auto no-scrollbar">
            <div className="max-w-[90rem] mx-auto px-6 flex items-center md:justify-center gap-3 xl:gap-4 w-max min-w-full md:w-auto">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => scrollToSection(item.id)}
                        className={`whitespace-nowrap px-5 py-2 rounded-full text-sm transition-all duration-300 border ${activeSection === item.id
                            ? "bg-white text-black border-white font-medium shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                            : "text-white border-white/40 hover:border-white hover:bg-white/10"
                            }`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ProductNavigation;
