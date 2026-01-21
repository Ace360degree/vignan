"use client";

import React from "react";

const ProductAssistanceForm = ({
    badge = "Get Assistance",
    title = <>Need help choosing the <span className="text-[#8ed3e3]">right controller?</span></>,
    subtitle = "Whether you're upgrading a legacy machine or specifying a controller for a new project, our engineers can guide you to the perfect solution.",
    showControllerSelect = false,
    formTitle = "REQUEST A QUOTE",
    mainBtnText = "Submit Enquiry",
    secondaryBtnText = null
}) => {
    return (
        <section className="relative w-full py-28 px-6 bg-gradient-to-b from-[#061629] via-[#071d33] to-[#061629] overflow-hidden">

            {/* Background glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-cyan-500/10 blur-[180px]" />
            </div>

            <div className="relative max-w-4xl mx-auto text-center text-white">
                <p className="text-xs tracking-widest text-yellow-400 uppercase mb-4">
                    {badge}
                </p>

                <h2 className="text-3xl md:text-4xl font-outfit font-semibold mb-6">
                    {title}
                </h2>

                <p className="max-w-2xl mx-auto text-gray-300 text-sm md:text-base mb-14">
                    {subtitle}
                </p>

                {/* Form Card */}
                <div className="relative mx-auto max-w-xl rounded-2xl border border-cyan-300/50 bg-white/5 backdrop-blur-xl p-8 md:p-10 shadow-[0_0_40px_rgba(0,180,255,0.15)]">

                    <h3 className="text-lg tracking-widest text-[#8ed3e3] mb-6 font-outfit text-center">
                        {formTitle}
                    </h3>

                    <form className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        {/* Inputs */}
                        {["Your Name", "Company", "Phone", "Email"].map((placeholder, i) => (
                            <input
                                key={i}
                                type="text"
                                placeholder={placeholder}
                                className="bg-transparent border border-cyan-300/40 rounded-full px-5 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition"
                            />
                        ))}

                        {/* Machine Type Select */}
                        <div className={`relative ${showControllerSelect ? "md:col-span-1" : "md:col-span-2"}`}>
                            <select
                                className="w-full bg-transparent border border-cyan-300/40 rounded-full px-5 pr-12 py-3 text-sm text-white focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition appearance-none"
                            >
                                <option className="bg-[#071d33]">Machine Type</option>
                                <option className="bg-[#071d33]">Injection Molding Machine</option>
                                <option className="bg-[#071d33]">Blow Molding Machine</option>
                                <option className="bg-[#071d33]">CNC Machine</option>
                                <option className="bg-[#071d33]">Hydraulic Press</option>
                                <option className="bg-[#071d33]">Packaging Machine</option>
                                <option className="bg-[#071d33]">Other</option>
                            </select>

                            {/* Yellow Dropdown Arrow */}
                            <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-yellow-400 text-xs">
                                ▼
                            </span>
                        </div>

                        {/* Optional Controller Select */}
                        {showControllerSelect && (
                            <div className="relative md:col-span-1">
                                <select
                                    className="w-full bg-transparent border border-cyan-300/40 rounded-full px-5 pr-12 py-3 text-sm text-white focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition appearance-none"
                                >
                                    <option className="bg-[#071d33]">Select Controller</option>
                                    <option className="bg-[#071d33]">Vignan SG101</option>
                                    <option className="bg-[#071d33]">Vignan SG200</option>
                                    <option className="bg-[#071d33]">Vignan Elite Series</option>
                                    <option className="bg-[#071d33]">Other</option>
                                </select>

                                {/* Yellow Dropdown Arrow */}
                                <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-yellow-400 text-xs">
                                    ▼
                                </span>
                            </div>
                        )}

                        {/* Required Solution */}
                        <input
                            type="text"
                            placeholder="Required Solution"
                            className="md:col-span-2 bg-transparent border border-cyan-300/40 rounded-full px-5 py-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition"
                        />

                        {/* Message */}
                        <textarea
                            rows={4}
                            placeholder="Your Message"
                            className="md:col-span-2 bg-transparent border border-cyan-300/40 rounded-xl px-5 py-4 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/20 transition resize-none"
                        />

                        {/* Button */}
                        <div className="md:col-span-2 mt-4 space-y-4">
                            <button className="theme-btn w-full py-3 tracking-widest text-sm flex items-center justify-center gap-2">
                                {mainBtnText}
                                {mainBtnText === "Request a demo" && <span className="text-white">🚀</span>}
                            </button>

                            {secondaryBtnText && (
                                <button className="w-full py-3 border border-cyan-300/40 rounded-full text-xs font-bold tracking-widest text-white uppercase hover:bg-white/5 transition-all">
                                    {secondaryBtnText}
                                </button>
                            )}
                        </div>

                    </form>
                </div>
            </div>
        </section>
    );
};

export default ProductAssistanceForm;
