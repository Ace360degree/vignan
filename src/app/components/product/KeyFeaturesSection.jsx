"use client";

import React from "react";
import {
    FaDesktop,
    FaWifi,
    FaChartLine,
    FaCogs,
    FaShieldAlt,
    FaUsb,
    FaDatabase,
} from "react-icons/fa";

const KeyFeaturesSection = ({ product }) => {
    // Mapping of PrimeIcons to React Icons
    const renderIcon = (iconStr) => {
        const size = 32;
        if (!iconStr || typeof iconStr !== 'string') return <FaCogs size={size} />;

        if (iconStr.includes('pi-desktop')) return <FaDesktop size={size} />;
        if (iconStr.includes('pi-wifi')) return <FaWifi size={size} />;
        if (iconStr.includes('pi-chart-line')) return <FaChartLine size={size} />;
        if (iconStr.includes('pi-cog')) return <FaCogs size={size} />;
        if (iconStr.includes('pi-shield')) return <FaShieldAlt size={size} />;
        if (iconStr.includes('pi-database')) return <FaDatabase size={size} />;
        if (iconStr.includes('pi-usb')) return <FaUsb size={size} />;

        return <FaCogs size={size} />;
    };

    // Logic to get features with icons
    const features = product.key_features?.map((f) => ({
        title: f.title,
        description: f.description,
        icon: renderIcon(f.icon),
    })) || product.features?.slice(0, 6).map((f) => ({
        title: f.feature?.split(':')[0] || "Key Feature",
        description: f.feature?.split(':')[1] || f.feature,
        icon: <FaCogs size={32} />,
    })) || [];

    return (
        <section className="bg-[#02101c] text-white py-24 px-6 md:px-12 relative overflow-hidden">
            <div className="relative max-w-7xl mx-auto text-center z-10">
                {/* Heading */}
                <p className="text-[#F7C948] uppercase text-xs font-semibold tracking-widest mb-4">
                    MAIN TECHNICAL ADVANTAGES
                </p>

                <h2 className="text-3xl md:text-5xl font-bold mb-6">
                    Key Features
                </h2>

                <p className="text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed">
                    Industry-leading solutions designed for performance, reliability, and ease of use.
                </p>

                {/* Cards Grid — Exact styling from VisionCards.jsx */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group relative h-[280px] rounded-2xl transition-all duration-300 hover:-translate-y-2"
                        >
                            {/* Outer Gradient Ring - Exactly from VisionCards */}
                            <div className="absolute inset-0 rounded-2xl p-[3px] bg-gradient-to-b from-[#0c2e4e] to-[#73a4af] group-hover:from-[#93d4e3] group-hover:to-[#93d4e3] transition-all duration-300">

                                {/* Card Body - Exactly from VisionCards */}
                                <div className="relative h-full w-full rounded-[14px] p-8 flex flex-col justify-center items-start text-left bg-gradient-to-b from-[#68ADCE] to-[#0c2e4e] overflow-hidden pt-2">

                                    {/* Icon - Exactly from VisionCards */}
                                    <div className="mb-4 p-3 rounded-xl bg-[#0c2e4e]/40 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#93d4e3]/80">
                                        {feature.icon || <FaCogs size={36} />}
                                    </div>

                                    {/* Text - Exactly from VisionCards */}
                                    <h3 className="text-xl font-bold mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm text-white/90 leading-relaxed">
                                        {feature.description}
                                    </p>

                                    {/* Inner Glow - Exactly from VisionCards */}
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default KeyFeaturesSection;
