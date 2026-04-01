"use client";

import React from "react";
import Link from "next/link";

const CommonHero = ({
    backgroundImage,
    badge,
    title,
    description,
    primaryBtn,
    secondaryBtn,
    showStats = false,
    stats = [],
    rightContent
}) => {
    const contentWrapperClass = rightContent ? "w-full lg:w-1/2" : "max-w-3xl";

    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Image with Tint */}
            <div className="absolute inset-0 z-0">
                <img
                    src={backgroundImage}
                    alt="Hero Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a2a] via-[#0a1a2a]/60 to-transparent" />
                <div className="absolute inset-0 bg-[#02101c]/10" />
            </div>

            <div className="relative z-20 max-w-[86rem] mx-auto px-6 md:px-10 w-full pt-12">
                <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-16`}>
                    <div className={contentWrapperClass}>
                        {/* Badge */}
                        {badge && (
                            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/5 backdrop-blur-sm mb-10">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                                <span className="text-xs font-bold tracking-[0.1em] text-white uppercase">
                                    {badge}
                                </span>
                            </div>
                        )}

                        {/* Title */}
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-[1.1] font-outfit">
                            {title}
                        </h1>

                        {/* Description */}
                        <div className="space-y-6 mb-12">
                            {Array.isArray(description) ? (
                                description.map((para, idx) => (
                                    <p key={idx} className="text-lg md:text-xl text-gray-300 leading-relaxed font-light max-w-2xl">
                                        {para}
                                    </p>
                                ))
                            ) : (
                                <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light max-w-2xl">
                                    {description}
                                </p>
                            )}
                        </div>

                        {/* Stats List (Toggleable) */}
                        {showStats && stats.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
                                {stats.map((stat, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center gap-4 p-4 rounded-xl bg-blue-900/20 border border-blue-500/20 backdrop-blur-md"
                                    >
                                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-300">
                                            {stat.icon}
                                        </div>
                                        <div>
                                            <div className="text-xl font-bold text-white leading-tight">
                                                {stat.value}
                                            </div>
                                            <div className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                                                {stat.label}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            {primaryBtn && (
                                <Link
                                    href={primaryBtn.link || "#"}
                                    className="theme-btn px-8 py-4 text-xs font-bold tracking-widest uppercase text-center"
                                >
                                    {primaryBtn.text}
                                </Link>
                            )}
                            {secondaryBtn && (
                                <Link
                                    href={secondaryBtn.link || "#"}
                                    className="px-8 py-4 rounded-full border border-white/40 text-xs font-bold tracking-widest uppercase text-white hover:bg-white hover:text-black transition-all duration-300 text-center"
                                >
                                    {secondaryBtn.text}
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Right Content */}
                    {rightContent && (
                        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                            {rightContent}
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Gradient Overlay */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#02101c] to-transparent z-10 pointer-events-none" />
        </section>
    );
};

export default CommonHero;
