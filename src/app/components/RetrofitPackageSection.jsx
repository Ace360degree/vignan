"use client";

import React from "react";

const retrofitPackages = [
    {
        id: "A",
        title: "Modern PLC & HMI Upgrade",
        description: "New-generation touchscreen HMIs with enhanced graphics, programmable controls, and real-time production visibility.",
        tags: ["Touchscreen interfaces", "Programmable controls", "Real-time visibility"],
        image: "/images/injection-molding.png"
    },
    {
        id: "B",
        title: "Complete Electrical Revamp",
        description: "Rewiring, new sensor interfaces, valve driver upgrades, encoder/buzzer integration, and safety circuits.",
        tags: ["Full rewiring", "Sensor interfaces", "Real-time visibility"],
        image: "/images/automation.png"
    },
    {
        id: "C",
        title: "Machine Diagnostics & Error Reporting",
        description: "Daily logs, alarms, SPC-based reporting, and performance analytics for proactive maintenance.",
        tags: ["Daily production logs", "SPC reporting", "Performance analytics"],
        image: "/images/data-logging.png"
    },
    {
        id: "D",
        title: "Smart Factory & IoT Integration",
        description: "Connect your machines to the cloud for remote monitoring, advanced analytics, and seamless factory-wide data integration.",
        tags: ["MQTT Support", "Remote Monitoring", "Factory-wide data"],
        image: "/images/smart-factory-iot.png"
    }
];

const RetrofitPackageSection = () => {
    return (
        <section className="relative bg-[#02101c] py-24 px-6 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-500/5 blur-[120px]" />
            </div>

            <div className="max-w-[80rem] mx-auto relative z-10">
                <div className="text-center mb-16">
                    <p className="text-[#D8B265] text-[11px] font-bold tracking-[0.25em] uppercase mb-4">
                        COMPLETE SOLUTIONS
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-outfit">
                        What's Included in a <span className="text-cyan-300">Retrofit Package?</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
                        Our comprehensive retrofit packages include everything you need for a complete machine transformation.
                    </p>
                </div>

                {/* Card Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {retrofitPackages.map((pkg) => (
                        <div
                            key={pkg.id}
                            className="group relative h-[400px] rounded-[1.5rem] overflow-hidden border border-white/10 hover:border-cyan-300/50 transition-all duration-500 shadow-2xl"
                        >
                            {/* Background Image */}
                            <div className="absolute inset-0 z-0">
                                <img
                                    src={pkg.image}
                                    alt={pkg.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#02101c] via-[#02101c]/80 to-transparent" />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                            </div>

                            {/* Card Content */}
                            <div className="relative z-10 h-full p-8 flex flex-col justify-between">
                                {/* ID Badge */}
                                <div>
                                    <div className="w-12 h-12 rounded-xl bg-cyan-300/20 backdrop-blur-md border border-cyan-300/30 flex items-center justify-center text-cyan-300 text-2xl font-bold font-outfit">
                                        {pkg.id}
                                    </div>
                                </div>

                                {/* Text & Tags */}
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 font-outfit">
                                        {pkg.title}
                                    </h3>
                                    <p className="text-gray-300 text-sm md:text-base mb-8 line-clamp-2 md:line-clamp-none">
                                        {pkg.description}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2">
                                        {pkg.tags.map((tag, i) => (
                                            <span
                                                key={i}
                                                className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-[10px] md:text-xs font-medium text-cyan-300 uppercase tracking-wider"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Border Glow on Hover */}
                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default RetrofitPackageSection;
