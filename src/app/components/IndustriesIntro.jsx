"use client";

import React from "react";
import Image from "next/image";
import { LuPlay, LuLightbulb, LuMonitor } from "react-icons/lu";

const IndustriesIntro = () => {
    return (
        <section className="bg-[#02101c] py-24 px-6 md:px-12 lg:px-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left Side - Image */}
                <div className="relative h-[400px] lg:h-[500px] w-full rounded-2xl overflow-hidden border border-cyan-500/20 shadow-[0_0_30px_rgba(34,211,238,0.1)] group">
                    <Image
                        src="/images/industries/left.png"
                        alt="Vignan Industrial Automation"
                        fill
                        className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                        unoptimized
                    />
                    {/* Overlay effect matching the reference's dark tech feel */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#02101c] via-transparent to-transparent opacity-60" />
                </div>

                {/* Right Side - Content */}
                <div className="flex flex-col gap-8">

                    {/* Main Description Box */}
                    <div className="border border-white/10 bg-white/5 rounded-2xl p-8 md:p-10 backdrop-blur-sm">
                        <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            At Vignan Electronics, we specialize in providing stable, cost-effective motion control and automation solutions for industries where precision and uptime are essential.
                        </p>
                        <p className="text-gray-300 text-base leading-relaxed mb-6">
                            With <span className="text-[#8ed3e3] font-semibold">decades of engineering experience</span>, we support machine builders and OEMs with intelligent controllers designed to improve productivity, deliver consistent product quality, and ensure seamless long-term machine performance.
                        </p>
                        <p className="text-gray-300 text-base leading-relaxed">
                            Our technology adapts effortlessly to both new machines and legacy systems, making Vignan a <span className="text-[#8ed3e3] font-semibold">trusted partner</span> across diverse manufacturing environments.
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Item 1 */}
                        <div className="border border-cyan-500/30 bg-[#061629] rounded-xl p-6 flex flex-col items-start hover:border-[#8ed3e3] transition-colors group">
                            <div className="bg-[#8ed3e3] p-2 rounded-lg text-[#02101c] mb-4 group-hover:scale-110 transition-transform">
                                <LuPlay size={24} />
                            </div>
                            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2">
                                MOTION CONTROL
                            </h4>
                            <p className="text-gray-400 text-[10px] uppercase tracking-wide">
                                stable, cost-effective solutions
                            </p>
                        </div>

                        {/* Item 2 */}
                        <div className="border border-cyan-500/30 bg-[#061629] rounded-xl p-6 flex flex-col items-start hover:border-[#8ed3e3] transition-colors group">
                            <div className="bg-[#8ed3e3] p-2 rounded-lg text-[#02101c] mb-4 group-hover:scale-110 transition-transform">
                                <LuLightbulb size={24} />
                            </div>
                            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2">
                                INTELLIGENT CONTROLLERS
                            </h4>
                            <p className="text-gray-400 text-[10px] uppercase tracking-wide">
                                Improved productivity & quality
                            </p>
                        </div>

                        {/* Item 3 */}
                        <div className="border border-cyan-500/30 bg-[#061629] rounded-xl p-6 flex flex-col items-start hover:border-[#8ed3e3] transition-colors group">
                            <div className="bg-[#8ed3e3] p-2 rounded-lg text-[#02101c] mb-4 group-hover:scale-110 transition-transform">
                                <LuMonitor size={24} />
                            </div>
                            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-2">
                                LEGACY + NEW SYSTEMS
                            </h4>
                            <p className="text-gray-400 text-[10px] uppercase tracking-wide">
                                effortless adaptation
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default IndustriesIntro;
