"use client";

import React from "react";
import Image from "next/image";
import {
    FaTachometerAlt,
    FaCogs,
    FaRobot,
    FaIndustry,
    FaBox,
    FaBolt
} from "react-icons/fa";

const applications = [
    {
        title: "Electrohydraulic valve control",
        image: "/images/edriver-cards/electrohydraulic-valve-control.png",
        icon: <FaTachometerAlt />,
    },
    {
        title: "Proportional and servo valve drive systems",
        image: "/images/edriver-cards/proportional-servo-valve-drive.png",
        icon: <FaCogs />,
    },
    {
        title: "Industrial automation panels",
        image: "/images/edriver-cards/industrial-automation.png",
        icon: <FaRobot />,
    },
    {
        title: "Injection molding auxiliary systems",
        image: "/images/edriver-cards/injection-molding-auxiliary.png",
        icon: <FaIndustry />,
    },
    {
        title: "Packaging machinery",
        image: "/images/edriver-cards/packaging-machinery.png",
        icon: <FaBox />,
    },
    {
        title: "Hydraulic power units (HPUs)",
        image: "/images/edriver-cards/hydraulic-power-units.png",
        icon: <FaBolt />,
    },
];

const DriverCardsCommonApplications = () => {
    return (
        <section className="py-24 px-6 md:px-12" style={{ background: "linear-gradient(to bottom, #09243d, #000204, #0b365c)" }}>
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <p className="text-[#D8B265] text-xs font-bold tracking-[0.4em] uppercase mb-4">
                        USE CASES
                    </p>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-outfit">
                        Common <span className="text-[#8ed3e3]">Applications</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
                        Our retrofit solutions are commonly used across various industrial applications.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {applications.map((app, index) => (
                        <div
                            key={index}
                            className="group relative rounded-3xl overflow-hidden bg-[#0a1a2a] border border-blue-900/30 transition-all duration-300 hover:border-cyan-500/50 hover:shadow-[0_0_40px_rgba(6,182,212,0.1)] flex flex-col"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl">
                                <Image
                                    src={app.image}
                                    alt={app.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#02101c]/40 to-transparent" />
                            </div>

                            {/* Card Footer */}
                            <div className="p-6 md:p-8 flex items-center gap-5 bg-[#0a1a2a]">
                                <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-[#8ed3e3] text-xl group-hover:bg-cyan-50 group-hover:text-[#02101c] transition-all duration-500">
                                    {app.icon}
                                </div>
                                <h3 className="text-white font-bold text-sm md:text-base font-outfit leading-tight group-hover:text-[#8ed3e3] transition-colors">
                                    {app.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DriverCardsCommonApplications;
