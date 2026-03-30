"use client";

import React from "react";
import { FaCircleCheck } from "react-icons/fa6";
import Link from "next/link";

const OtherSolutionsDetails = ({
    image,
    imageRight = false,
    isDarker = false,
    badge,
    title,
    description,
    capabilitiesTitle = "CAPABILITIES INCLUDE:",
    capabilities = [],
    industries = [],
    ctaText = "ENQUIRE ABOUT THIS SOLUTION",
    ctaLink = "/Contact"
}) => {
    return (
        <section className={`py-24 px-6 md:px-12 ${isDarker ? "bg-[#01080e]" : "bg-[#02101c]"}`}>
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-20">
                {/* Image Section */}
                <div className={`w-full md:w-1/2 ${imageRight ? "md:order-2" : "md:order-1"}`}>
                    <div className="relative group">
                        {/* Glow Effect */}
                        <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl">
                            <img
                                src={image}
                                alt="Solution Illustration"
                                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                            />
                            {/* Reflection Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Content Section */}
                <div className={`w-full md:w-1/2 ${imageRight ? "md:order-1" : "md:order-2"}`}>
                    {/* Badge */}
                    {badge && (
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                            <span className="text-[10px] font-bold tracking-widest text-white uppercase">
                                {badge}
                            </span>
                        </div>
                    )}

                    {/* Title */}
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight font-outfit">
                        {title}
                    </h2>

                    {/* Description */}
                    <div className="space-y-4 mb-10">
                        {Array.isArray(description) ? (
                            description.map((para, idx) => (
                                <p key={idx} className="text-gray-300 leading-relaxed text-lg font-light">
                                    {para}
                                </p>
                            ))
                        ) : (
                            <p className="text-gray-300 leading-relaxed text-lg font-light">
                                {description}
                            </p>
                        )}
                    </div>

                    {/* Capabilities */}
                    {capabilities.length > 0 && (
                        <div className="mb-10">
                            <h4 className="text-white text-xs font-black tracking-widest mb-6 uppercase">
                                {capabilitiesTitle}
                            </h4>
                            <div className="grid grid-cols-1 gap-4">
                                {capabilities.map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3">
                                        <FaCircleCheck className="text-[#8ed3e3] w-5 h-5 flex-shrink-0" />
                                        <span className="text-gray-200 text-base">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Industries */}
                    {industries.length > 0 && (
                        <div className="flex flex-wrap items-center gap-4 mb-12">
                            <span className="text-gray-400 text-sm font-medium">industries</span>
                            {industries.map((ind, idx) => (
                                <span
                                    key={idx}
                                    className="px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-300 text-xs font-semibold"
                                >
                                    {ind}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* CTA */}
                    <Link
                        href={ctaLink}
                        className="theme-btn px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase inline-block"
                    >
                        {ctaText}
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default OtherSolutionsDetails;
